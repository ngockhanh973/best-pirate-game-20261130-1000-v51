// Beacon: the destination you can see (M3). A gold diamond hangs over
// Gullrest on the route, the NEXT: GULLREST pill names it, and a dashed
// red thread runs from the diamond down to the chart's ringed port.
import { GOLD, PAPER, INK } from './tokens.js';
import { pill } from './panels.js';

export function drawBeacon(ctx, x, y) {
  ctx.save();
  ctx.strokeStyle = 'rgba(217, 164, 65, 0.5)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(x, y, 34, 0, Math.PI * 2);
  ctx.stroke();
  ctx.fillStyle = GOLD;
  ctx.strokeStyle = PAPER;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(x, y - 16);
  ctx.lineTo(x + 12, y);
  ctx.lineTo(x, y + 16);
  ctx.lineTo(x - 12, y);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#7a4d0d';
  ctx.beginPath();
  ctx.arc(x, y, 4, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

export function drawNextPill(ctx, x, y) {
  return pill(ctx, x, y, 'NEXT: GULLREST', 'bold 22px Georgia, serif');
}

export function drawRouteThread(ctx, x0, y0, x1, y1) {
  ctx.save();
  ctx.strokeStyle = 'rgba(179, 49, 42, 0.9)';
  ctx.lineWidth = 2.5;
  ctx.setLineDash([8, 8]);
  ctx.beginPath();
  ctx.moveTo(x0, y0);
  ctx.lineTo(x1, y1);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.restore();
}
