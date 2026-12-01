// Wake: the helm answers at once. A curving foam trail behind the stern
// and a straight dashed course line ahead — the ship holds its heading
// even while the sea tries to take it.
import { mulberry32, range } from './random.js';

export function drawWake(ctx, seed, sternX, sternY, w) {
  const rng = mulberry32(seed * 31 + 5);
  ctx.save();
  ctx.strokeStyle = 'rgba(230, 245, 235, 0.55)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(sternX, sternY);
  ctx.quadraticCurveTo(sternX - 120, sternY + 26, sternX - 260, sternY + 12);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(230, 245, 235, 0.3)';
  ctx.lineWidth = 2;
  for (let i = 0; i < 5; i++) {
    const x = sternX - range(rng, 20, 240);
    const y = sternY + range(rng, 8, 30);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x - range(rng, 20, 50), y + 2);
    ctx.stroke();
  }
  ctx.restore();
}

export function drawCourseLine(ctx, x0, y, x1) {
  ctx.save();
  ctx.strokeStyle = 'rgba(246, 232, 200, 0.75)';
  ctx.lineWidth = 2;
  ctx.setLineDash([12, 10]);
  ctx.beginPath();
  ctx.moveTo(x0, y);
  ctx.lineTo(x1, y);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.fillStyle = 'rgba(246, 232, 200, 0.9)';
  ctx.beginPath();
  ctx.moveTo(x1, y);
  ctx.lineTo(x1 - 14, y - 6);
  ctx.lineTo(x1 - 14, y + 6);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}
