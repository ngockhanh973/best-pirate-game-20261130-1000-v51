// Shots: four frozen moments, staged from the same state machine.
// ?shot=1..4 (and &seed=) reproduces each one exactly; window.__shotReady
// fires after the first painted frame, so the camera never catches a half
// frame. Live keys move the same machine forward instead.
import { applyShot, freshState } from './state.js';

export function shotState(shot, seed) {
  const st = freshState();
  st.time = seed;
  return applyShot(st, shot);
}

export function shotTitle(shot) {
  return ['', 'SAIL', 'PORT', 'BATTLE', 'TALLY'][shot] || 'SAIL';
}

export function parseShot() {
  const q = new URLSearchParams(window.location.search);
  const n = parseInt(q.get('shot') || '1', 10);
  const shot = n >= 1 && n <= 4 ? n : 1;
  const seed = parseInt(q.get('seed') || '51', 10) || 51;
  return { shot, seed };
}
