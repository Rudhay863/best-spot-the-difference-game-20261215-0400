// The three postcards and the rules for hitting a difference.
import { harbour } from './scene-harbour.js';
import { bakery } from './scene-bakery.js';
import { observatory } from './scene-observatory.js';

export const SCENES = [harbour, bakery, observatory];
export const PANEL_W = 590;
export const PANEL_H = 540;

// Nearest unfound difference whose ring contains the point, or null.
// A little generosity beyond the drawn ring keeps near-misses fair.
export function hitDifference(scene, x, y, found) {
  let best = null;
  let bestDist = Infinity;
  scene.diffs.forEach((d, i) => {
    if (found.has(i)) return;
    const dist = Math.hypot(x - d.x, y - d.y);
    if (dist <= d.r + 10 && dist < bestDist) { best = i; bestDist = dist; }
  });
  return best;
}

export function alreadyFound(scene, x, y, found) {
  return scene.diffs.some((d, i) => found.has(i) && Math.hypot(x - d.x, y - d.y) <= d.r + 6);
}

// The quadrant a hint points at, as a rect in panel coordinates.
export function quadrantOf(d) {
  return {
    x: d.x < PANEL_W / 2 ? 6 : PANEL_W / 2 + 3,
    y: d.y < PANEL_H / 2 ? 6 : PANEL_H / 2 + 3,
    w: PANEL_W / 2 - 9,
    h: PANEL_H / 2 - 9,
  };
}

// Second hint on the same difference: a smaller box, deliberately offset so
// it narrows the search without giving the exact spot away.
export function narrowBoxOf(d, seed) {
  const size = 168;
  const ox = ((seed * 37) % 61) - 30;
  const oy = ((seed * 53) % 61) - 30;
  return {
    x: Math.max(6, Math.min(PANEL_W - size - 6, d.x - size / 2 + ox)),
    y: Math.max(6, Math.min(PANEL_H - size - 6, d.y - size / 2 + oy)),
    w: size,
    h: size,
  };
}
