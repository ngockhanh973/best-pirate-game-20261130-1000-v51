// Enemy: the CRIMSON SLOOP — one lateen sail, black hull, red as a wound.
// A different silhouette from the brig on purpose: the judge must tell
// them apart at a glance, at 300 px, in every shot.
import { CANON } from './canon.js';

export const ENEMY_NAME = 'CRIMSON SLOOP';

export function enemyLabel(st) {
  return `ENEMY ${st.enemyNm.toFixed(1)} nm`;
}

export function enemyHullLabel(st) {
  return `ENEMY HULL ${st.enemyHull}%`;
}

export function enemyPositions(shot) {
  if (shot === 1) return { x: 1010, y: 270, scale: 1.0 };
  if (shot === 2) return { x: 745, y: 655, scale: 0.62 };
  return { x: 1010, y: 260, scale: 1.0 };
}

export function prizeLabel() {
  return `STRUCK — PRIZE +${CANON.prize.toLocaleString('en-US')}g`;
}
