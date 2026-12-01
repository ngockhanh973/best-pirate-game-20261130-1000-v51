// HUD: two cream chart-paper panels. Left: the ship's name and the
// running numbers. Right: heel, speed, wind — the three numbers that
// decide whether the guns hit. Nothing else competes with them.
import { PAPER, PAPER_EDGE, INK, OK_GREEN, STORM_RED } from './tokens.js';
import { windLabel } from './wind.js';
import { cargoLabel } from './cargo.js';
import { SHIP_NAME } from './tokens.js';

export function drawHudLeft(ctx, st, x, y) {
  ctx.save();
  ctx.fillStyle = PAPER;
  ctx.strokeStyle = PAPER_EDGE;
  ctx.lineWidth = 3;
  roundRect(ctx, x, y, 470, 148, 12);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = INK;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  // Headline 55 px: at 300 px wide it still reads 13 px (top-1 rule 4).
  // Panel 470 wide: "LANTERNDUSK" at 55 px measures ~415 px, so 400
  // would clip the final K.
  ctx.font = 'bold 55px Georgia, serif';
  ctx.fillText('LANTERNDUSK', x + 18, y + 60);
  ctx.font = 'bold 24px Georgia, serif';
  ctx.fillText(`GOLD ${st.gold.toLocaleString('en-US')}`, x + 18, y + 90);
  ctx.font = 'bold 22px Georgia, serif';
  ctx.fillText(`HULL ${st.hull}%`, x + 18, y + 118);
  hullBar(ctx, x + 150, y + 102, 130, 16, st.hull);
  ctx.font = 'bold 19px Georgia, serif';
  ctx.fillText(cargoLabel(st), x + 18, y + 140);
  ctx.restore();
}

export function drawHudRight(ctx, st, x, y) {
  ctx.save();
  ctx.fillStyle = PAPER;
  ctx.strokeStyle = PAPER_EDGE;
  ctx.lineWidth = 3;
  roundRect(ctx, x, y, 400, 148, 12);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = INK;
  ctx.textAlign = 'left';
  ctx.font = 'bold 30px Georgia, serif';
  ctx.fillText(`HEEL ${st.heel}°`, x + 18, y + 40);
  ctx.fillText(`SPEED ${st.speed.toFixed(1)} kn`, x + 18, y + 76);
  ctx.fillText(`WIND ${windLabel(st)} kt`, x + 18, y + 112);
  ctx.font = 'bold 19px Georgia, serif';
  ctx.fillText(`Reload ${st.reload.toFixed(1)}s · Kills ${st.kills} · Ports ${st.ports}/6`, x + 18, y + 128);
  ctx.restore();
}

export function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

export function hullBar(ctx, x, y, w, h, pct) {
  ctx.save();
  ctx.fillStyle = '#fff';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2;
  ctx.fillRect(x, y, w, h);
  ctx.strokeRect(x, y, w, h);
  ctx.fillStyle = pct > 50 ? OK_GREEN : STORM_RED;
  ctx.fillRect(x + 2, y + 2, ((w - 4) * pct) / 100, h - 4);
  ctx.restore();
}
