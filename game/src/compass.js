// Compass: a rose that always shows where the wind comes from.
// Shot 1 points NW; after the storm it points W. The needle is the
// wind arrow, so the rose is a control, not decoration.
import { windArrowAngle } from './wind.js';
import { PAPER, INK, STORM_RED, GOLD } from './tokens.js';

export function drawCompass(ctx, x, y, st) {
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = '#14100c';
  ctx.strokeStyle = GOLD;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(0, 0, 62, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = PAPER;
  ctx.font = 'bold 20px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('N', 0, -42);
  ctx.fillText('S', 0, 42);
  ctx.fillText('W', -42, 0);
  ctx.fillText('E', 42, 0);
  const a = windArrowAngle(st);
  ctx.save();
  ctx.rotate(a);
  ctx.fillStyle = STORM_RED;
  ctx.beginPath();
  ctx.moveTo(38, 0);
  ctx.lineTo(-8, -9);
  ctx.lineTo(-8, 9);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = PAPER;
  ctx.beginPath();
  ctx.moveTo(-38, 0);
  ctx.lineTo(8, -9);
  ctx.lineTo(8, 9);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
  ctx.fillStyle = GOLD;
  ctx.beginPath();
  ctx.arc(0, 0, 7, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}
