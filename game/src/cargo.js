// Cargo: cacao crates are the ballast you can throw away.
// 12 crates out, +12 bought in port, 6 dumped in the fight, 18 sold at the end.
import { CANON } from './canon.js';

export function cargoLabel(st) {
  return `CACAO ${st.cacao} · POWDER ${st.powder} · CREW ${st.crew}`;
}

export function cargoValue(st) {
  return st.cacao * CANON.cargoRate;
}

export function dumpCrates(st) {
  if (st.dumped) return st;
  st.cacao = Math.max(0, st.cacao - CANON.cacaoDumped);
  st.heel = CANON.heelAfterDump;
  st.speed = CANON.speedAfterDump;
  st.dumped = true;
  return st;
}

export function buyCacao(st) {
  if (st.picked) return st;
  st.gold -= CANON.portCost;
  st.cacao = CANON.cacaoAfterPort;
  st.heel = CANON.heelLoaded;
  st.speed = CANON.speedLoaded;
  st.picked = 'cacao';
  return st;
}
