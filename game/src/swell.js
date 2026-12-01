// Swell: the charted sea. Long two-tone rollers under the hull, a faint
// chart grid laid over the water, and the moon's road glittering down it.
import { childRng, range, valueNoise1 } from './random.js';
import { SEA_LINE } from './tokens.js';

export function swellLines(seed, layer, count, w, y0, y1) {
  const rng = childRng(seed, 'swell-' + layer);
  const lines = [];
  for (let i = 0; i < count; i++) {
    const x = range(rng, 0, w);
    const y = range(rng, y0, y1);
    lines.push({
      x,
      y,
      len: range(rng, 60, 190),
      // Wave crest height follows 1-D value noise along x: rollers rise
      // and fall in smooth swells instead of random dashes.
      a: range(rng, 0.08, 0.22),
      lift: valueNoise1(seed, x / 240) * 5,
    });
  }
  return lines;
}

export function drawChartGrid(ctx, w, h) {
  ctx.save();
  ctx.strokeStyle = SEA_LINE;
  ctx.lineWidth = 1;
  for (let x = 80; x < w; x += 80) {
    ctx.beginPath();
    ctx.moveTo(x, 300);
    ctx.lineTo(x, h);
    ctx.stroke();
  }
  for (let y = 320; y < h; y += 80) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(w, y);
    ctx.stroke();
  }
  ctx.restore();
}
