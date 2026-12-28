import assert from "node:assert/strict";
import { test } from "node:test";
import { cameraOffset, levelPosition, litLevelFor } from "../lib/motion/levels.ts";

test("the end of a scene stays on its last level", () => {
  assert.equal(Math.floor(levelPosition(1, 4)), 3);
  assert.equal(Math.floor(levelPosition(7, 4)), 3);
  assert.equal(Math.floor(levelPosition(-1, 4)), 0);
});

test("the crowd starts with nobody lit", () => {
  assert.equal(litLevelFor("devfortress", 0), -1);
  assert.equal(litLevelFor("alamops", 0), 0);
});

test("the camera never shows past either edge of a scene", () => {
  assert.equal(cameraOffset(900, 400, 0), 0);
  assert.equal(cameraOffset(900, 400, 0.5), -250);
  assert.equal(cameraOffset(900, 400, 1), -500);
  assert.equal(cameraOffset(405, 400, 1), 0);
});
