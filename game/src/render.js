// Render: one frame, one shot. Live play re-renders every tick with
// the clock running; a staged shot renders once, frozen, deterministic.
import { drawShot1 } from './shot1.js';
import { drawShot2 } from './shot2.js';
import { drawShot3 } from './shot3.js';
import { drawShot4 } from './shot4.js';

export function drawFrame(ctx, st, shot, seed) {
  ctx.clearRect(0, 0, 1280, 800);
  if (shot === 1) drawShot1(ctx, st, seed);
  else if (shot === 2) drawShot2(ctx, st, seed);
  else if (shot === 3) drawShot3(ctx, st, seed);
  else drawShot4(ctx, st, seed);
}

export function shotForPhase(phase) {
  if (phase === 'port') return 2;
  if (phase === 'battle') return 3;
  if (phase === 'tally') return 4;
  return 1;
}
