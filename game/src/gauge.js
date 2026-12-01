// Gauge: the ballast bar in the footer. The pill always shows the
// CURRENT heel — 14° before the buy, 9° after the dump — never a stale one.
import { PAPER, PAPER_EDGE, INK, STORM_RED } from './tokens.js';
import { ballastLabel, ballastFraction } from './ballast.js';
import { roundRect } from './hud.js';

export function drawBallastPill(ctx, st, x, y, w) {
  ctx.save();
  ctx.fillStyle = PAPER;
  ctx.strokeStyle = PAPER_EDGE;
  ctx.lineWidth = 3;
  roundRect(ctx, x, y, w, 44, 22);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = INK;
  ctx.font = 'bold 21px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText(ballastLabel(st), x + 16, y + 23);
  const frac = ballastFraction(st);
  const bx = x + w - 150;
  ctx.fillStyle = '#fff';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2;
  ctx.fillRect(bx, y + 13, 96, 18);
  ctx.strokeRect(bx, y + 13, 96, 18);
  ctx.fillStyle = STORM_RED;
  ctx.fillRect(bx + 2, y + 15, 92 * frac, 14);
  ctx.fillStyle = STORM_RED;
  ctx.textAlign = 'left';
  ctx.fillText(`${Math.round(frac * 100)}%`, bx + 104, y + 23);
  ctx.restore();
}

export function drawChartPill(ctx, x, y, w) {
  ctx.save();
  ctx.fillStyle = PAPER;
  ctx.strokeStyle = PAPER_EDGE;
  ctx.lineWidth = 3;
  roundRect(ctx, x, y, w, 44, 22);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = INK;
  ctx.font = 'bold 19px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText('CHART OF THE SIX PORTS — LANTERNDUSK', x + 16, y + 23);
  ctx.restore();
}
