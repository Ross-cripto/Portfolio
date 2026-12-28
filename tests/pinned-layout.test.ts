import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { PINNED_LAYOUT } from "../lib/motion/media.ts";

const stylesheet = readFileSync(new URL("../app/globals.css", import.meta.url), "utf8");

/** Any one of these marks a query as pinned, so a query that loses one of the others is still checked. */
const PINNED_CONDITIONS = ["min-height: 540px", "prefers-reduced-motion: no-preference", "scripting: enabled"];

const WIDTH_CONDITION = /^\((?:min|max)-width: \d+px\) and /;

test("the stylesheet and the scripts agree on when the layout is pinned", () => {
  const pinnedQueries = stylesheet
    .split("\n")
    .filter((line) => line.startsWith("@media") && PINNED_CONDITIONS.some((condition) => line.includes(condition)))
    .map((line) => line.replace("@media ", "").replace(" {", ""));

  assert.ok(pinnedQueries.length > 0);
  for (const query of pinnedQueries) assert.equal(query.replace(WIDTH_CONDITION, ""), PINNED_LAYOUT);
});
