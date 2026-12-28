/** Scroll position to level, without touching the page. */

export const SCENE_NAMES = ["hero", "devfortress", "alamops", "innovacion-fiscal", "albedo"] as const;

export type SceneName = (typeof SCENE_NAMES)[number];

type Box = { readonly top: number; readonly height: number };

/** Keeps the end of a scene on its last level instead of one past it. */
const LAST_MOMENT = 0.9999;

/** A scene this little wider than its window stays still. */
const CAMERA_SLACK = 8;

/** Share of the screen height where the top of a scene starts it, and where its bottom ends it. */
const FLOW_START = 0.86;
const FLOW_END = 0.74;

const ALBEDO_ROUTES_LEVEL = 1;

/** Above 1, so the routes are complete before their level ends. */
const TRAIL_SPEED = 1.35;

export function pinnedProgress(box: Box, viewportHeight: number): number {
  return -box.top / Math.max(1, box.height - viewportHeight);
}

/** For a scene that is not pinned: it advances while it crosses the screen. */
export function flowProgress(box: Box, viewportHeight: number): number {
  return (viewportHeight * FLOW_START - box.top) / (box.height + viewportHeight * (FLOW_START - FLOW_END));
}

/** 2.4 means "level 2, 40% of the way through it". */
export function levelPosition(progress: number, levels: number): number {
  return Math.max(0, Math.min(LAST_MOMENT, progress)) * levels;
}

/** The crowd lights up one ring per level and its first level is "nobody yet", so its parts run one level behind. */
export function litLevelFor(sceneName: SceneName, level: number): number {
  return sceneName === "devfortress" ? level - 1 : level;
}

/** Albedo draws the visitors' routes while its second level goes by. */
export function trailProgress(level: number, position: number): number {
  if (level !== ALBEDO_ROUTES_LEVEL) return 1;
  return Math.min(1, (position - ALBEDO_ROUTES_LEVEL) * TRAIL_SPEED);
}

/** How far left a scene wider than its window has to move so that `center` (0 to 1 of its width) sits in the middle. */
export function cameraOffset(sceneWidth: number, windowWidth: number, center: number): number {
  const spare = sceneWidth - windowWidth;
  if (spare <= CAMERA_SLACK) return 0;
  const shift = Math.round(Math.max(0, Math.min(spare, center * sceneWidth - windowWidth / 2)));
  // Negating a zero shift would give -0.
  return shift === 0 ? 0 : -shift;
}
