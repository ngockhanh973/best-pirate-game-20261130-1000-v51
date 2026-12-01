// Rain + lightning: the storm cell, drawn over the AI sky so the
// weather reads in every shot, not only in the banner text.
import { rainDrops } from './storm.js';

export function drawRain(ctx, seed, cell, count) {
  const drops = rainDrops(seed, count, 560, 420);
  ctx.save();
  // Far layer: short, faint, slow — depth behind the near rain.
  ctx.strokeStyle = 'rgba(200, 220, 235, 0.22)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  for (const d of drops) {
    if (d.len > 22) continue;
    const x = cell.x - 280 + d.x;
    const y = cell.y - 120 + d.y * 0.7;
    ctx.moveTo(x, y);
    ctx.lineTo(x - 5, y + d.len * 0.7);
  }
  ctx.stroke();
  // Near layer: long, bright streaks.
  ctx.strokeStyle = 'rgba(200, 220, 235, 0.5)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  for (const d of drops) {
    const x = cell.x - 280 + d.x;
    const y = cell.y - 120 + d.y * 0.7;
    ctx.moveTo(x, y);
    ctx.lineTo(x - 8, y + d.len);
  }
  ctx.stroke();
  ctx.restore();
}

export function drawLightning(ctx, x, y0, y1) {
  ctx.save();
  ctx.strokeStyle = '#ffe9a8';
  ctx.lineJoin = 'round';
  // Glow pass, then the bright core.
  ctx.globalAlpha = 0.3;
  ctx.lineWidth = 9;
  ctx.beginPath();
  ctx.moveTo(x, y0);
  ctx.lineTo(x - 14, y0 + 60);
  ctx.lineTo(x + 8, y0 + 120);
  ctx.lineTo(x - 18, y0 + 190);
  ctx.lineTo(x + 2, y1);
  ctx.stroke();
  ctx.globalAlpha = 1;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(x, y0);
  ctx.lineTo(x - 14, y0 + 60);
  ctx.lineTo(x + 8, y0 + 120);
  ctx.lineTo(x - 18, y0 + 190);
  ctx.lineTo(x + 2, y1);
  ctx.stroke();
  ctx.restore();
}

export function drawStormCloud(ctx, cell) {
  ctx.save();
  // Cloud shading: dark belly, a faintly lighter crown — never one flat blob.
  for (const [dx, dy, r] of [[-70, 0, 62], [0, -14, 78], [72, 2, 60], [-20, 18, 66], [40, 20, 58]]) {
    const g = ctx.createRadialGradient(cell.x + dx, cell.y + dy - r * 0.25, r * 0.1, cell.x + dx, cell.y + dy, r);
    g.addColorStop(0, 'rgba(38, 42, 66, 0.88)');
    g.addColorStop(1, 'rgba(16, 18, 34, 0.88)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.ellipse(cell.x + dx, cell.y + dy, r, r * 0.55, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}
