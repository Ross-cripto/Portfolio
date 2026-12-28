/** A scene is a part of the page that advances through levels with the scroll. */

import { cameraOffset, litLevelFor, SCENE_NAMES, type SceneName } from "./levels.ts";

export type Scene = {
  readonly element: HTMLElement;
  readonly name: SceneName;
  readonly levels: number;
  level: number;
  visible: boolean;
  /** Everything that changes with the level: drawn parts and their labels. */
  readonly parts: (HTMLElement | SVGElement)[];
  readonly notes: HTMLElement[];
  readonly camera: HTMLElement | null;
  /**
   * The hero has two: the whole track on wide screens, and only its stack (data-pin) up to 980px.
   * The stylesheet makes the first child of one of them sticky.
   */
  readonly pinCandidates: HTMLElement[];
  /** The element whose scroll drives the scene while its stage is stuck to the screen. */
  pin: HTMLElement | null;
};

const NO_LEVEL_YET = -1;

/** A scene that has no level yet counts as being on its first. */
export function shownLevel(scene: Scene): number {
  return Math.max(0, scene.level);
}

export function createScene(element: HTMLElement): Scene | null {
  const name = SCENE_NAMES.find((sceneName) => sceneName === element.dataset.scene);
  if (!name) return null;
  return {
    element,
    name,
    levels: Number(element.dataset.levels),
    level: NO_LEVEL_YET,
    visible: true,
    parts: [...element.querySelectorAll<HTMLElement | SVGElement>("[data-level]")],
    notes: [...element.querySelectorAll<HTMLElement>("[data-only-level]")],
    camera: element.querySelector<HTMLElement>(".camera"),
    pinCandidates: [element, ...element.querySelectorAll<HTMLElement>("[data-pin]")],
    pin: null,
  };
}

function markPart(part: HTMLElement | SVGElement, litLevel: number): void {
  const partLevel = Number(part.dataset.level);
  part.classList.toggle("is-current", partLevel === litLevel);
  part.classList.toggle("is-done", partLevel < litLevel);
  part.classList.toggle("is-next", partLevel > litLevel);
  part.querySelector(":scope > button")?.setAttribute("aria-pressed", String(partLevel === litLevel));
}

// The two hop animations are identical: swapping the class is what restarts the hop on every step.
function moveRobot(scene: Scene, level: number): void {
  const robot = scene.element.querySelector<SVGElement>(".robot");
  const robotTrack = robot?.querySelector<SVGElement>(".robot-track");
  if (!robot || !robotTrack) return;
  robot.classList.toggle("hops-odd", level % 2 === 1);
  robot.classList.toggle("hops-even", level % 2 === 0);
  robotTrack.style.transform = `translateX(calc(var(--robot-step) * ${level}))`;
}

export function moveCamera(scene: Scene, isPinnedLayout: boolean): void {
  const { camera } = scene;
  const cameraWindow = camera?.parentElement;
  if (!camera || !cameraWindow) return;
  const centers = (camera.dataset.camera ?? "").split(",").map(Number);
  const center = centers[shownLevel(scene)];
  if (center === undefined) return;
  const offset = isPinnedLayout ? cameraOffset(camera.offsetWidth, cameraWindow.clientWidth, center / 100) : 0;
  camera.style.transform = offset ? `translateX(${offset}px)` : "";
}

/** Returns whether the scene was on another level. */
export function showLevel(scene: Scene, level: number, isPinnedLayout: boolean): boolean {
  if (level === scene.level) return false;
  scene.level = level;
  const litLevel = litLevelFor(scene.name, level);
  for (const part of scene.parts) markPart(part, litLevel);
  for (const note of scene.notes) note.style.display = Number(note.dataset.onlyLevel) === level ? "" : "none";
  if (scene.name === "alamops") moveRobot(scene, level);
  moveCamera(scene, isPinnedLayout);
  return true;
}

function holdsStickyStage(element: HTMLElement): boolean {
  const stage = element.firstElementChild;
  return stage !== null && getComputedStyle(stage).position === "sticky";
}

export function findPin(scene: Scene): HTMLElement | null {
  return scene.pinCandidates.find(holdsStickyStage) ?? null;
}
