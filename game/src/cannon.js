// Cannon: one broadside, two hits, 29 damage each. The enemy's hull
// falls 100 → 42, and the prize is 1,400 g. Reload is 3.6 s on the way
// out, 4.1 s in the fight — a tired crew after the storm.
import { CANON } from './canon.js';

export function volleyDamage() {
  return CANON.volleyDamage * 2;
}

export function enemyHullAfter() {
  return 100 - volleyDamage();
}

export function fireBroadside(st) {
  if (st.struck) return st;
  st.enemyHull = enemyHullAfter();
  st.gold = CANON.afterPrizeGold;
  st.kills = CANON.killsEnd;
  st.ports = CANON.portsVisitedEnd;
  st.powder = CANON.powderEnd;
  st.struck = true;
  return st;
}

// Parabola control: heel bends the arc sideways; level guns fly true.
export function arcBendPx(heelDeg) {
  return heelDeg * 9;
}

export function arcPeak(heelDeg) {
  return 150 - heelDeg * 4;
}
