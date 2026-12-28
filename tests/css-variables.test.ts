import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

const SOURCE_FOLDERS = ["app", "components", "lib", "drawings"];

const SOURCE_FILE = /\.(ts|tsx|svg)$/;

const VARIABLE_USE = /var\(\s*(--[\w-]+)/g;

function readSources(folderName: string): string[] {
  const folder = fileURLToPath(new URL(`../${folderName}`, import.meta.url));
  return readdirSync(folder, { recursive: true, encoding: "utf8" })
    .filter((path) => SOURCE_FILE.test(path))
    .map((path) => readFileSync(join(folder, path), "utf8"));
}

test("every variable the stylesheet uses is set somewhere", () => {
  const stylesheet = readFileSync(new URL("../app/globals.css", import.meta.url), "utf8");
  const usedNames = new Set([...stylesheet.matchAll(VARIABLE_USE)].map(([, name]) => name));
  const places = [stylesheet.replace(VARIABLE_USE, ""), ...SOURCE_FOLDERS.flatMap(readSources)];

  const missingNames = [...usedNames].filter((name) => {
    // The lookahead keeps --c from being found inside a longer name.
    const wholeName = new RegExp(`${name}(?![\\w-])`);
    return !places.some((text) => wholeName.test(text));
  });

  assert.ok(usedNames.size > 0);
  assert.deepEqual(missingNames, [], `never set: ${missingNames.join(", ")}`);
});
