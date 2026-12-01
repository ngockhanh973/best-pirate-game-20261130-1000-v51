// Crew: 24 hands. They eat wages at the tally — 24 × 10 g = 240 g —
// and they are the reason the guns reload at all.
import { CANON } from './canon.js';

export function wagesTotal(crew) {
  return crew * CANON.wagePerHand;
}

export function crewLabel(st) {
  return `CREW ${st.crew}`;
}

export function reloadFor(crew, powder) {
  if (powder >= 16) return CANON.reloadPowder;
  if (crew >= 30) return CANON.reloadCrew;
  return CANON.reloadStart;
}
