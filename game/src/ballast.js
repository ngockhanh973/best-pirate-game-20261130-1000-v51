// Ballast: cargo is weight, weight is heel, heel bends the guns.
// 44 t of 120 t (37%) rides at 14°; after the dump the hold reads 60 t (50%).
import { CANON } from './canon.js';

export function ballastFor(heelDeg) {
  if (heelDeg <= 14) return { tonnes: CANON.ballastStart, pct: 37 };
  if (heelDeg <= 17) return { tonnes: 52, pct: 43 };
  if (heelDeg <= 20) return { tonnes: 56, pct: 47 };
  return { tonnes: CANON.ballastEnd, pct: 50 };
}

export function ballastLabel(st) {
  const b = st.dumped
    ? { tonnes: CANON.ballastEnd, pct: 50 }
    : { tonnes: CANON.ballastStart, pct: 37 };
  return `BALLAST ${b.tonnes}t / ${CANON.ballastMax}t · HEEL ${st.heel}°`;
}

export function ballastFraction(st) {
  return (st.dumped ? CANON.ballastEnd : CANON.ballastStart) / CANON.ballastMax;
}
