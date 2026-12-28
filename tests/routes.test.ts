import assert from "node:assert/strict";
import { test } from "node:test";
import { ALBEDO_ROUTES } from "../lib/motion/albedo-routes.ts";
import { cumulativeLengths, doorDistance, pointAt, totalLength, valueAt } from "../lib/motion/routes.ts";

/** In units of the overlay drawing. */
const DOOR_TOLERANCE = 1;

test("every visitor route crosses its own door", () => {
  assert.equal(ALBEDO_ROUTES.doors.length, ALBEDO_ROUTES.paths.length);
  for (const [index, points] of ALBEDO_ROUTES.paths.entries()) {
    const door = valueAt(ALBEDO_ROUTES.doors, index);
    const lengths = cumulativeLengths(points);
    const crossing = doorDistance(points, lengths, door);

    assert.ok(crossing > 0 && crossing < totalLength(lengths), `route ${index}: ${crossing}`);
    const { x, y } = pointAt(points, lengths, crossing);
    const [[doorX, doorY], [doorEndX, doorEndY]] = door;
    const cross = (doorEndX - doorX) * (y - doorY) - (doorEndY - doorY) * (x - doorX);
    const distanceToDoor = Math.abs(cross) / Math.hypot(doorEndX - doorX, doorEndY - doorY);
    assert.ok(distanceToDoor <= DOOR_TOLERANCE, `route ${index}: ${distanceToDoor} from its door`);
  }
});

test("every visitor starts on a route that exists", () => {
  for (const walker of ALBEDO_ROUTES.walkers) {
    const points = valueAt(ALBEDO_ROUTES.paths, walker.route);
    const lengths = cumulativeLengths(points);

    assert.ok(walker.distance >= 0 && walker.distance < totalLength(lengths), `${walker.route}: ${walker.distance}`);
  }
});
