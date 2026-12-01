// Wind: what the sails feel. NW 14 kt on the way out, W 18 kt in the fight.
// The change of wind is the change of sailing: a new heading, a new arc.
import { CANON } from './canon.js';

export function windLabel(st) {
  return `${st.windDir} ${st.windKt}`;
}

export function windArrowAngle(st) {
  // Compass bearing the wind blows FROM, in radians on the rose.
  const dirs = { N: -90, NE: -45, E: 0, SE: 45, S: 90, SW: 135, W: 180, NW: -135 };
  return ((dirs[st.windDir] ?? -135) * Math.PI) / 180;
}

export function windShiftNote() {
  return `WIND ${CANON.windStartDir} ${CANON.windStartKt} → ${CANON.windEndDir} ${CANON.windEndKt}`;
}

export function gustKt(st) {
  return st.windKt + CANON.stormGustAdd;
}
