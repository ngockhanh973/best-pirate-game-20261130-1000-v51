// Crates: six cacao crates overboard, and the wreckbell that rang for
// them. The caption sits on its own dark pill — white text on open sea
// was the one line v50 left unreadable, and v51 does not repeat it.
import { CANON } from './canon.js';

export function drawCrates(ctx, x, y) {
  ctx.save();
  for (let i = 0; i < CANON.cacaoDumped; i++) {
    const cx = x + i * 52;
    const cy = y + (i % 2 === 0 ? 0 : 8);
    ctx.fillStyle = '#8a6b3a';
    ctx.strokeStyle = '#4a3418';
    ctx.lineWidth = 2;
    ctx.fillRect(cx, cy, 42, 42);
    ctx.strokeRect(cx, cy, 42, 42);
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx + 42, cy + 42);
    ctx.moveTo(cx + 42, cy);
    ctx.lineTo(cx, cy + 42);
    ctx.stroke();
  }
  ctx.restore();
}

export function drawWreckbellCaption(ctx, cx, y) {
  const text = 'WRECKBELL SOUND — 6 CRATES OVERBOARD';
  ctx.save();
  ctx.font = 'bold 22px Georgia, serif';
  const w = ctx.measureText(text).width + 36;
  ctx.fillStyle = 'rgba(10, 20, 22, 0.85)';
  ctx.strokeStyle = '#d9a441';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(cx - w / 2, y, w, 34, 17);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#f6e8c8';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, cx, y + 18);
  ctx.restore();
  return { x: cx - w / 2, y, w, h: 34 };
}
