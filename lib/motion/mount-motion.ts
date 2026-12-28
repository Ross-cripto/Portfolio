/** Brings the page to life: scroll, buttons, the running clock and what stops it. */

import { pauseButtonLabels } from "../../content/site.ts";
import { PAUSE_ICON_PATH, PLAY_ICON_PATH } from "../icon-paths.ts";
import { flowProgress, levelPosition, pinnedProgress, trailProgress } from "./levels.ts";
import { PINNED_LAYOUT, REDUCED_MOTION } from "./media.ts";
import { createPerson } from "./person.ts";
import { createScene, findPin, moveCamera, showLevel, shownLevel, type Scene } from "./scenes.ts";
import { createVisitors } from "./visitors.ts";

/** A frame after a long gap, such as a hidden tab, moves no further than this. */
const LONGEST_FRAME_SECONDS = 0.05;

function showPauseState(button: Element, isPaused: boolean): void {
  const label = button.querySelector("[data-pause-label]");
  if (label) label.textContent = isPaused ? pauseButtonLabels.play : pauseButtonLabels.pause;
  button.querySelector("path")?.setAttribute("d", isPaused ? PLAY_ICON_PATH : PAUSE_ICON_PATH);
}

function drawTrail(scene: Scene, position: number): void {
  scene.element.style.setProperty("--trail-progress", trailProgress(scene.level, position).toFixed(3));
}

/** Returns the function that removes every listener, observer and pending frame. */
export function mountMotion(page: HTMLElement): () => void {
  const listeners = new AbortController();
  const { signal } = listeners;
  const pinnedLayout = matchMedia(PINNED_LAYOUT);
  const reducedMotion = matchMedia(REDUCED_MOTION);
  const scenes = [...page.querySelectorAll<HTMLElement>("[data-scene]")]
    .map((element) => createScene(element))
    .filter((scene) => scene !== null);
  const hero = scenes.find((scene) => scene.name === "hero");
  const person = createPerson(page.querySelector(".person"));
  const visitors = createVisitors(page.querySelector(".model-overlay"));
  const pauseButton = page.querySelector("[data-pause]");
  let isPaused = false;
  let readRequest = 0;
  let frameRequest = 0;
  let lastFrame = performance.now();

  function setLevel(scene: Scene, level: number): void {
    const changed = showLevel(scene, level, pinnedLayout.matches);
    if (changed && scene === hero) person?.restartLevel();
  }

  function readScene(scene: Scene): void {
    const box = (scene.pin ?? scene.element).getBoundingClientRect();
    const progress = scene.pin ? pinnedProgress(box, innerHeight) : flowProgress(box, innerHeight);
    const position = levelPosition(progress, scene.levels);
    setLevel(scene, Math.floor(position));
    if (scene.name === "albedo") drawTrail(scene, position);
  }

  function readScroll(): void {
    readRequest = 0;
    if (reducedMotion.matches) return;
    for (const scene of scenes) readScene(scene);
  }

  function requestScrollRead(): void {
    if (!readRequest) readRequest = requestAnimationFrame(readScroll);
  }

  /** With reduced motion a scene shows complete; the hero keeps the layer that was picked. */
  function stillLevel(scene: Scene): number {
    return scene === hero ? shownLevel(scene) : scene.levels - 1;
  }

  function applyLayout(): void {
    for (const scene of scenes) {
      scene.pin = pinnedLayout.matches ? findPin(scene) : null;
      if (reducedMotion.matches) setLevel(scene, stillLevel(scene));
      moveCamera(scene, pinnedLayout.matches);
    }
    readScroll();
  }

  // A pinned hero is driven by the scroll, so picking a layer scrolls to it.
  function pickLayer(level: number): void {
    if (!hero) return;
    if (!hero.pin) {
      setLevel(hero, level);
      return;
    }
    const box = hero.pin.getBoundingClientRect();
    // The middle of the level, so that rounding never lands on its neighbour.
    const target = ((level + 0.5) / hero.levels) * (box.height - innerHeight);
    scrollTo({ top: scrollY + box.top + target, behavior: "smooth" });
  }

  function togglePause(button: Element): void {
    isPaused = !isPaused;
    page.classList.toggle("is-paused", isPaused);
    showPauseState(button, isPaused);
  }

  function advanceScene(scene: Scene, seconds: number): void {
    switch (scene.name) {
      case "hero":
        person?.advance(seconds, shownLevel(scene));
        return;
      case "albedo":
        visitors?.advance(seconds);
        return;
    }
  }

  function frame(now: number): void {
    frameRequest = requestAnimationFrame(frame);
    const seconds = Math.min(LONGEST_FRAME_SECONDS, (now - lastFrame) / 1000);
    lastFrame = now;
    if (isPaused || reducedMotion.matches) return;
    for (const scene of scenes) {
      if (scene.visible) advanceScene(scene, seconds);
    }
  }

  const visibility = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      const scene = scenes.find(({ element }) => element === entry.target);
      if (!scene) continue;
      scene.visible = entry.isIntersecting;
      scene.element.classList.toggle("is-offscreen", !scene.visible);
    }
  });
  for (const scene of scenes) visibility.observe(scene.element);

  window.addEventListener("scroll", requestScrollRead, { passive: true, signal });
  window.addEventListener("resize", applyLayout, { signal });
  pinnedLayout.addEventListener("change", applyLayout, { signal });
  reducedMotion.addEventListener("change", applyLayout, { signal });
  for (const button of page.querySelectorAll<HTMLElement>("[data-pick]")) {
    button.addEventListener("click", () => pickLayer(Number(button.dataset.pick)), { signal });
  }
  pauseButton?.addEventListener("click", () => togglePause(pauseButton), { signal });
  applyLayout();
  frameRequest = requestAnimationFrame(frame);

  return function unmount() {
    listeners.abort();
    visibility.disconnect();
    cancelAnimationFrame(readRequest);
    cancelAnimationFrame(frameRequest);
  };
}
