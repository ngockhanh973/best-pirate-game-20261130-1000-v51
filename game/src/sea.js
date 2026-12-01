// Sea: the vector layer over the AI water — chart grid, two swell layers
// (far faint rollers, near bright ones), the moon's road, and bow foam.
// The painted sea does the beauty; this layer does the "charted" identity.
import { drawChartGrid, swellLines } from './swell.js';
import { childRng } from './random.js';
import { MOON_GLOW } from './tokens.js';

export function drawSea(ctx, seed, w, h) {
  drawChartGrid(ctx, w, h);
  const far = swellLines(seed, 'far', 14, w, 300, 430);
  const near = swellLines(seed, 'near', 26, w, 430, h - 20);
  ctx.save();
  for (const l of far) {
    ctx.strokeStyle = `rgba(210, 235, 220, ${l.a * 0.6})`;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(l.x, l.y);
    ctx.quadraticCurveTo(l.x + l.len / 2, l.y - 6 + l.lift, l.x + l.len, l.y);
    ctx.stroke();
  }
  for (const l of near) {
    ctx.strokeStyle = `rgba(210, 235, 220, ${l.a})`;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(l.x, l.y);
    ctx.quadraticCurveTo(l.x + l.len / 2, l.y - 6 + l.lift, l.x + l.len, l.y);
    ctx.stroke();
  }
  ctx.restore();
  // Foam flecks where the bow cuts the water (shots 1/3; hidden behind
  // the cards in shot 2, so the same sea code serves every shot).
  const frng = childRng(seed, 'foam');
  ctx.save();
  ctx.strokeStyle = 'rgba(240, 250, 245, 0.35)';
  ctx.lineWidth = 2;
  for (let i = 0; i < 12; i++) {
    const fx = 600 + frng() * 220;
    const fy = 440 + frng() * 120;
    const fr = 4 + frng() * 5;
    ctx.beginPath();
    ctx.arc(fx, fy, fr, Math.PI, 0);
    ctx.stroke();
  }
  ctx.restore();
  // Moon road: a soft gold column under the AI moon at x 320, its
  // edges fading so no hard seam cuts the sea.
  ctx.save();
  const g = ctx.createRadialGradient(346, 560, 20, 346, 560, 320);
  g.addColorStop(0, MOON_GLOW);
  g.addColorStop(0.6, 'rgba(232, 163, 61, 0.12)');
  g.addColorStop(1, 'rgba(232, 163, 61, 0)');
  ctx.fillStyle = g;
  ctx.fillRect(120, 288, 460, h - 288);
  ctx.restore();
}
