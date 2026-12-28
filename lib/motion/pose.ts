/** What the person at the desk does, and when. */

export type Pose = "type" | "grab" | "sip" | "hold" | "chin";

/** The near arm, in the drawing's units. The tilt of the mug is in degrees. */
export type Arm = {
  readonly elbowX: number;
  readonly elbowY: number;
  readonly handX: number;
  readonly handY: number;
  readonly mugTilt: number;
};

export const POSES: Record<Pose, Arm> = {
  type: { elbowX: 128, elbowY: 277, handX: 252, handY: 274, mugTilt: 0 },
  grab: { elbowX: 120, elbowY: 292, handX: 74, handY: 271, mugTilt: 0 },
  sip: { elbowX: 150, elbowY: 293, handX: 206, handY: 190, mugTilt: -10 },
  hold: { elbowX: 140, elbowY: 293, handX: 196, handY: 246, mugTilt: 0 },
  chin: { elbowX: 152, elbowY: 294, handX: 196, handY: 207, mugTilt: 0 },
};

/** Where the pupils rest, as an offset from the middle of the eyes. */
export type Look = readonly [x: number, y: number];

/** One glance per layer of the stack, from Idea to AI. */
export const GLANCE_AT_LAYER: readonly Look[] = [[5, -4], [6, -1], [6, 1], [5, 3]];

export const LOOK_AT_KEYBOARD: Look = [4, 4];

export const LOOK_UP: Look = [5, -4];

export function holdsMug(pose: Pose): boolean {
  return pose === "sip" || pose === "hold";
}

/** While the idea takes shape: types, thinks with the chin on the hand, and drinks. */
function thinkingPose(secondsOnLevel: number): Pose {
  const second = secondsOnLevel % 13;
  if (second >= 1.6 && second < 4.6) return "chin";
  if (second >= 8.6 && second < 11.4) return "sip";
  return "type";
}

/** While building: types, with a sip now and then. */
function workingPose(secondsOnLevel: number): Pose {
  const second = secondsOnLevel % 12;
  return second >= 6.4 && second < 9.2 ? "sip" : "type";
}

/** While the AI works alone: drinks coffee. */
function waitingPose(secondsOnLevel: number): Pose {
  return secondsOnLevel % 6.4 < 3 ? "sip" : "hold";
}

/** Level 0 is the idea, 1 and 2 are work, 3 is the AI. */
export function poseFor(level: number, secondsOnLevel: number): Pose {
  switch (level) {
    case 0:
      return thinkingPose(secondsOnLevel);
    case 3:
      return waitingPose(secondsOnLevel);
    default:
      return workingPose(secondsOnLevel);
  }
}

export type Move = { pose: Pose; seconds: number; mugAfter?: boolean };

/** The hand passes by the desk to take or leave the mug, so a change of `holdsMug` goes through `grab`. */
export function movesBetween(from: Pose, to: Pose, mugInHand: boolean): Move[] {
  if (from === to) return [];
  if (holdsMug(to) === mugInHand) return [{ pose: to, seconds: 0.6 }];
  return [
    { pose: "grab", seconds: 0.55, mugAfter: holdsMug(to) },
    { pose: to, seconds: 0.75 },
  ];
}

export function easeInOutCubic(progress: number): number {
  return progress < 0.5 ? 4 * progress ** 3 : 1 - (-2 * progress + 2) ** 3 / 2;
}

function between(from: number, to: number, share: number): number {
  return from + (to - from) * share;
}

export function blendArms(from: Arm, to: Arm, share: number): Arm {
  return {
    elbowX: between(from.elbowX, to.elbowX, share),
    elbowY: between(from.elbowY, to.elbowY, share),
    handX: between(from.handX, to.handX, share),
    handY: between(from.handY, to.handY, share),
    mugTilt: between(from.mugTilt, to.mugTilt, share),
  };
}
