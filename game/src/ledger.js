// Ledger: the tally adds up in public. Start 1,240, port −180,
// prize +1,400, cargo 18 × 35 = +640, wages 24 × 10 = −240.
// Final gold 2,860. No "PROFIT 2,040g" anywhere — the run is the story.
import { LEDGER, CANON } from './canon.js';
import { INK } from './tokens.js';

export function ledgerSum() {
  return LEDGER.reduce((n, r) => n + r.value, 0);
}

export function ledgerChecksOut() {
  return ledgerSum() === CANON.finalGold;
}

export function fmtSigned(v) {
  return `${v < 0 ? '−' : '+'}${Math.abs(v).toLocaleString('en-US')}`;
}

export function drawLedger(ctx, x, y, rowH) {
  ctx.save();
  ctx.fillStyle = INK;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  ctx.font = 'bold 34px Georgia, serif';
  ctx.fillText('LEDGER', x, y);
  let yy = y + 52;
  for (const [i, row] of LEDGER.entries()) {
    ctx.font = 'bold 23px Georgia, serif';
    ctx.fillText(row.label, x, yy);
    ctx.textAlign = 'right';
    const sign = i === 0 ? '' : row.value < 0 ? '-' : '+';
    ctx.fillText(`${sign}${Math.abs(row.value).toLocaleString('en-US')}`, x + 470, yy);
    ctx.textAlign = 'left';
    yy += rowH;
  }
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(x, yy - 14);
  ctx.lineTo(x + 470, yy - 14);
  ctx.stroke();
  ctx.font = 'bold 26px Georgia, serif';
  ctx.fillText('FINAL GOLD', x, yy + 22);
  ctx.textAlign = 'right';
  ctx.fillText(CANON.finalGold.toLocaleString('en-US'), x + 470, yy + 22);
  ctx.restore();
  return yy + 22;
}
