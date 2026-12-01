// Fog: low banks drifting over the sea at the frame edges. They soften
// the AI horizon where a panel meets it, and they sell the night damp.
import { childRng, range } from './random.js';

export function drawFog(ctx, seed, w, h) {
  const rng = childRng(seed, 'fog');
  ctx.save();
  for (let i = 0; i < 6; i++) {
    const x = range(rng, 0, w);
    const y = range(rng, h - 180, h - 30);
    const rx = range(rng, 120, 260);
    const g = ctx.createRadialGradient(x, y, 0, x, y, rx);
    g.addColorStop(0, 'rgba(180, 210, 200, 0.10)');
    g.addColorStop(1, 'rgba(180, 210, 200, 0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.ellipse(x, y, rx, 26, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}
