// Storm: a threat you can SEE, not a number on a gauge (M4).
// One black cell per shot, rain slanting across it, one lightning fork.
// Gusts are base wind + 12 kt; inside the cell the heel runs 6° deeper.
import { CANON } from './canon.js';
import { childRng, range } from './random.js';

export function stormGust(baseKt) {
  return baseKt + CANON.stormGustAdd;
}

export function stormHeel(heel, insideCell) {
  return insideCell ? heel + 6 : heel;
}

export const STORM_BANNERS = {
  1: 'STORM AHEAD — GUSTS 26 kt',
  2: 'STORM BREWING NE — GUSTS 26 kt · SAIL BEFORE IT HITS',
  3: 'STORM GUST 26 kt',
  4: 'LEG 2 — THROUGH THE STORM · GUSTS 26 kt',
};

export function rainDrops(seed, count, w, h) {
  const rng = childRng(seed, 'rain');
  const drops = [];
  for (let i = 0; i < count; i++) {
    drops.push({ x: range(rng, 0, w), y: range(rng, 0, h), len: range(rng, 14, 30) });
  }
  return drops;
}
