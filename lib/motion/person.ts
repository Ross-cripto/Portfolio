/** Animates the person at the desk by moving the parts of drawings/person.svg. */

import {
  blendArms,
  easeInOutCubic,
  GLANCE_AT_LAYER,
  LOOK_AT_KEYBOARD,
  LOOK_UP,
  movesBetween,
  poseFor,
  POSES,
  type Arm,
  type Look,
  type Move,
  type Pose,
} from "./pose.ts";

export const RIG_PARTS = [
  "head",
  "eyebrows",
  "pupils",
  "eyes-open",
  "eyes-closed",
  "far-forearm",
  "far-hand",
  "mug",
  "near-forearm",
  "near-upper-arm",
  "near-hand-open",
  "near-hand-closed",
] as const;

const GLANCE_CYCLE_SECONDS = 6;
const GLANCE_START_SECONDS = 4.2;
const BLINK_SECONDS = 0.13;

type Rig = Record<(typeof RIG_PARTS)[number], SVGElement>;

export type Person = {
  restartLevel(): void;
  advance(seconds: number, level: number): void;
};

function isCompleteRig(rig: Partial<Rig>): rig is Rig {
  return RIG_PARTS.every((partName) => rig[partName] !== undefined);
}

function findRig(drawing: Element | null): Rig | null {
  const rig: Partial<Rig> = {};
  for (const partName of RIG_PARTS) {
    rig[partName] = drawing?.querySelector<SVGElement>(`[data-rig="${partName}"]`) ?? undefined;
  }
  return isCompleteRig(rig) ? rig : null;
}

function place(part: SVGElement, x: number, y: number, extraTransform = ""): void {
  part.setAttribute("transform", `translate(${x.toFixed(1)} ${y.toFixed(1)})${extraTransform}`);
}

function drawLimb(part: SVGElement, startX: number, startY: number, endX: number, endY: number): void {
  part.setAttribute("d", `M${startX.toFixed(1)} ${startY.toFixed(1)}L${endX.toFixed(1)} ${endY.toFixed(1)}`);
}

function show(part: SVGElement, visible: boolean): void {
  part.style.display = visible ? "" : "none";
}

/** Vertical offset of a typing hand; negative is up. */
function typingLift(clock: number, speed: number, phase: number): number {
  return -Math.abs(Math.sin(clock * speed + phase)) * 3.4;
}

/** Between 1.8 and 4.8 seconds, uneven so that the blinks don't look like a loop. */
function secondsToNextBlink(clock: number): number {
  return 1.8 + ((clock * 7) % 3);
}

function headTiltTarget(pose: Pose, level: number, clock: number): number {
  if (pose === "sip") return -4;
  if (pose === "chin") return 5;
  return Math.sin(clock * 1.3) * 1.8 + (level === 2 ? 2 : 0);
}

function lookTarget(pose: Pose, level: number, clock: number, isTyping: boolean): Look {
  if (pose === "chin") return LOOK_UP;
  const watchesKeyboard = isTyping && clock % GLANCE_CYCLE_SECONDS <= GLANCE_START_SECONDS;
  if (watchesKeyboard) return LOOK_AT_KEYBOARD;
  return GLANCE_AT_LAYER[level] ?? LOOK_AT_KEYBOARD;
}

function browLift(pose: Pose): number {
  if (pose === "chin") return -4;
  return pose === "sip" ? -2 : 0;
}

/** Fixed points of drawings/person.svg, in its units. */
const NEAR_SHOULDER = { x: 98, y: 250 };
const FAR_ELBOW = { x: 272, y: 284 };
const FAR_HAND_ON_KEYS = { x: 298, y: 272 };
const MUG_ON_DESK = { x: 40, y: 272 };
const MUG_FROM_HAND = { x: -34, y: 1 };
const NECK = { x: 205, y: 200 };

function animateRig(rig: Rig): Person {
  let clock = 0;
  let secondsOnLevel = 0;
  let untilBlink = 2;
  /** The pose the arm is in, or on its way to. */
  let pose: Pose = "type";
  let arm: Arm = POSES.type;
  let armBefore: Arm = arm;
  let moves: Move[] = [];
  let moveProgress = 0;
  let mugInHand = false;
  let headTilt = 0;
  let look: Look = [4, 3];

  function hasSettledIn(target: Pose): boolean {
    return pose === target && moves.length === 0;
  }

  function advanceArm(seconds: number, level: number): void {
    if (moves.length === 0) {
      moves = movesBetween(pose, poseFor(level, secondsOnLevel), mugInHand);
      armBefore = arm;
      moveProgress = 0;
    }
    const move = moves[0];
    if (!move) return;
    moveProgress = Math.min(1, moveProgress + seconds / move.seconds);
    arm = blendArms(armBefore, POSES[move.pose], easeInOutCubic(moveProgress));
    pose = move.pose;
    if (moveProgress < 1) return;
    if (move.mugAfter !== undefined) mugInHand = move.mugAfter;
    moves.shift();
    armBefore = arm;
    moveProgress = 0;
  }

  function drawFarArm(isOnKeyboard: boolean): void {
    const isWorking = isOnKeyboard || !mugInHand;
    const handX = FAR_HAND_ON_KEYS.x + (isWorking ? Math.sin(clock * 1.7) * 4 : 0);
    const handY = FAR_HAND_ON_KEYS.y + (isWorking ? typingLift(clock, 10, 1.3) : 0);
    place(rig["far-hand"], handX, handY, " rotate(-8)");
    drawLimb(rig["far-forearm"], FAR_ELBOW.x, FAR_ELBOW.y, handX, handY);
  }

  function drawMug(handX: number, handY: number): void {
    if (!mugInHand) {
      rig.mug.setAttribute("transform", `translate(${MUG_ON_DESK.x} ${MUG_ON_DESK.y})`);
      return;
    }
    place(rig.mug, handX + MUG_FROM_HAND.x, handY + MUG_FROM_HAND.y, ` rotate(${arm.mugTilt.toFixed(1)})`);
  }

  function drawArms(isTyping: boolean): void {
    const handX = arm.handX + (isTyping ? Math.sin(clock * 2.3) * 5 : 0);
    const handY = arm.handY + (isTyping ? typingLift(clock, 12, 0) : 0);
    // An open hand on the keys, a closed one everywhere else.
    const isOnKeyboard = pose === "type";
    drawLimb(rig["near-upper-arm"], NEAR_SHOULDER.x, NEAR_SHOULDER.y, arm.elbowX, arm.elbowY);
    drawLimb(rig["near-forearm"], arm.elbowX, arm.elbowY, handX, handY);
    show(rig["near-hand-open"], isOnKeyboard);
    show(rig["near-hand-closed"], !isOnKeyboard);
    const visibleHand = isOnKeyboard ? rig["near-hand-open"] : rig["near-hand-closed"];
    place(visibleHand, handX, handY);
    drawFarArm(isOnKeyboard);
    drawMug(handX, handY);
  }

  function drawEyes(seconds: number): void {
    untilBlink -= seconds;
    if (untilBlink < -BLINK_SECONDS) untilBlink = secondsToNextBlink(clock);
    const isSipping = hasSettledIn("sip");
    const eyesClosed = untilBlink < 0 || isSipping;
    show(rig["eyes-closed"], eyesClosed);
    show(rig["eyes-open"], !eyesClosed);
  }

  function drawFace(seconds: number, level: number, isTyping: boolean): void {
    headTilt += (headTiltTarget(pose, level, clock) - headTilt) * Math.min(1, seconds * 5);
    const nod = isTyping ? Math.abs(Math.sin(clock * 3)) * 1.6 : 0;
    rig.head.setAttribute("transform", `rotate(${headTilt.toFixed(2)} ${NECK.x} ${NECK.y}) translate(0 ${nod.toFixed(1)})`);
    const [targetX, targetY] = lookTarget(pose, level, clock, isTyping);
    const [lookX, lookY] = look;
    const catchUp = Math.min(1, seconds * 9);
    look = [lookX + (targetX - lookX) * catchUp, lookY + (targetY - lookY) * catchUp];
    place(rig.pupils, look[0], look[1]);
    drawEyes(seconds);
    rig.eyebrows.setAttribute("transform", `translate(0 ${browLift(pose)})`);
  }

  return {
    restartLevel() {
      secondsOnLevel = 0;
    },
    advance(seconds, level) {
      clock += seconds;
      secondsOnLevel += seconds;
      advanceArm(seconds, level);
      const isTyping = hasSettledIn("type");
      drawArms(isTyping);
      drawFace(seconds, level, isTyping);
    },
  };
}

/** Returns null when the drawing or one of its parts is missing, so that the rest of the page keeps moving. */
export function createPerson(drawing: Element | null): Person | null {
  const rig = findRig(drawing);
  return rig ? animateRig(rig) : null;
}
