/** Geometry of the routes the visitors walk on the Albedo model. */

import type { Door, Point } from "./albedo-routes.ts";

export type PointOnRoute = { x: number; y: number; facingRight: boolean };

/** list[index] may be undefined for the compiler; this fails loudly instead. */
export function valueAt<Value>(list: readonly Value[], index: number): Value {
  const value = list[index];
  if (value === undefined) throw new RangeError(`No entry ${index} in a list of ${list.length}`);
  return value;
}

/** For each point, the distance walked from the start of the route. */
export function cumulativeLengths(points: readonly Point[]): number[] {
  const lengths: number[] = [];
  let walked = 0;
  let [previousX, previousY] = valueAt(points, 0);
  for (const [x, y] of points) {
    walked += Math.hypot(x - previousX, y - previousY);
    lengths.push(walked);
    [previousX, previousY] = [x, y];
  }
  return lengths;
}

export function totalLength(lengths: readonly number[]): number {
  return valueAt(lengths, lengths.length - 1);
}

export function pointAt(points: readonly Point[], lengths: readonly number[], distance: number): PointOnRoute {
  let next = 1;
  while (next < lengths.length - 1 && valueAt(lengths, next) < distance) next++;
  const [startX, startY] = valueAt(points, next - 1);
  const [endX, endY] = valueAt(points, next);
  const startLength = valueAt(lengths, next - 1);
  const share = (distance - startLength) / (valueAt(lengths, next) - startLength || 1);
  return { x: startX + (endX - startX) * share, y: startY + (endY - startY) * share, facingRight: endX >= startX };
}

/** Positive on one side of the door line and negative on the other. */
function sideOfDoor([[doorX, doorY], [doorEndX, doorEndY]]: Door, [x, y]: Point): number {
  return (doorEndX - doorX) * (y - doorY) - (doorEndY - doorY) * (x - doorX);
}

/** Distance along the route at which it crosses its door line. */
export function doorDistance(points: readonly Point[], lengths: readonly number[], door: Door): number {
  const startSide = sideOfDoor(door, valueAt(points, 0));
  let next = 1;
  while (next < points.length - 1 && sideOfDoor(door, valueAt(points, next)) * startSide > 0) next++;
  const sideBefore = sideOfDoor(door, valueAt(points, next - 1));
  const sideAfter = sideOfDoor(door, valueAt(points, next));
  const share = sideBefore / (sideBefore - sideAfter);
  const lengthBefore = valueAt(lengths, next - 1);
  return lengthBefore + share * (valueAt(lengths, next) - lengthBefore);
}
