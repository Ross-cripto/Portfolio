import assert from "node:assert/strict";
import { test } from "node:test";
import { movesBetween } from "../lib/motion/pose.ts";

test("the hand passes by the desk to take and to leave the mug", () => {
  assert.deepEqual(movesBetween("type", "sip", false), [
    { pose: "grab", seconds: 0.55, mugAfter: true },
    { pose: "sip", seconds: 0.75 },
  ]);
  assert.deepEqual(movesBetween("hold", "type", true), [
    { pose: "grab", seconds: 0.55, mugAfter: false },
    { pose: "type", seconds: 0.75 },
  ]);
  assert.deepEqual(movesBetween("sip", "hold", true), [{ pose: "hold", seconds: 0.6 }]);
  assert.deepEqual(movesBetween("type", "type", false), []);
});
