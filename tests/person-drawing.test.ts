import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { RIG_PARTS } from "../lib/motion/person.ts";

const drawing = readFileSync(new URL("../drawings/person.svg", import.meta.url), "utf8");

test("the drawing has every part the animation moves", () => {
  for (const partName of RIG_PARTS) {
    assert.equal(drawing.split(`data-rig="${partName}"`).length - 1, 1, partName);
  }
});
