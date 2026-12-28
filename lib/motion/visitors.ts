/** The people who walk the routes of the Albedo model, and the counters at its doors. */

import { ALBEDO_ROUTES, type Door, type Point } from "./albedo-routes.ts";
import { cumulativeLengths, doorDistance, pointAt, totalLength, valueAt } from "./routes.ts";

/** Visitors fade in and out over this many units at both ends of a route. */
const FADE_DISTANCE = 40;

type Route = { points: readonly Point[]; lengths: number[]; totalLength: number; distanceToDoor: number };

type Visitor = { element: SVGElement; route: number; distance: number; speed: number };

export type Visitors = { advance(seconds: number): void };

function buildRoute(points: readonly Point[], door: Door): Route {
  const lengths = cumulativeLengths(points);
  return { points, lengths, totalLength: totalLength(lengths), distanceToDoor: doorDistance(points, lengths, door) };
}

function findVisitors(overlay: Element): Visitor[] {
  const visitors: Visitor[] = [];
  for (const element of overlay.querySelectorAll<SVGElement>("[data-walker]")) {
    const walker = ALBEDO_ROUTES.walkers[Number(element.dataset.walker)];
    if (walker) visitors.push({ element, ...walker });
  }
  return visitors;
}

function drawVisitor({ element, distance }: Visitor, route: Route): void {
  const { x, y, facingRight } = pointAt(route.points, route.lengths, distance);
  element.setAttribute("transform", `translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${facingRight ? 1 : -1} 1)`);
  element.style.opacity = Math.min(1, distance / FADE_DISTANCE, (route.totalLength - distance) / FADE_DISTANCE).toFixed(2);
}

export function createVisitors(overlay: Element | null): Visitors | null {
  if (!overlay) return null;
  const routes = ALBEDO_ROUTES.paths.map((points, index) => buildRoute(points, valueAt(ALBEDO_ROUTES.doors, index)));
  // One counter per route, in the same order.
  const counters = [...overlay.querySelectorAll<SVGElement>("[data-door-count]")].map((element) => ({
    element,
    count: Number(element.textContent),
  }));
  const visitors = findVisitors(overlay);

  function countEntry(routeIndex: number): void {
    const counter = counters[routeIndex];
    if (!counter) return;
    counter.count += 1;
    counter.element.textContent = String(counter.count);
  }

  return {
    advance(seconds) {
      for (const visitor of visitors) {
        const route = routes[visitor.route];
        if (!route) continue;
        const before = visitor.distance;
        visitor.distance += visitor.speed * seconds;
        if (before < route.distanceToDoor && visitor.distance >= route.distanceToDoor) countEntry(visitor.route);
        if (visitor.distance >= route.totalLength) visitor.distance -= route.totalLength;
        drawVisitor(visitor, route);
      }
    },
  };
}
