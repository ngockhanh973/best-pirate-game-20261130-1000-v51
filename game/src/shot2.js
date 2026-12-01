// Shot 2 — PORT. The decision: three cards, every tradeoff priced.
// CACAO is picked; the heel pill below already shows 14° → 20°.
// The PICK line sits on a cream pill now — red on open sea was unreadable.
import { drawBackdrop } from './backdrop.js';
import { drawSea } from './sea.js';
import { drawShip } from './ship.js';
import { drawSloop } from './sloop.js';
import { drawBallastPill, drawChartPill } from './gauge.js';
import { drawRain, drawStormCloud } from './rain.js';
import { drawFog } from './fog.js';
import { drawVignette } from './vignette.js';
import { drawPortrait } from './portrait.js';
import { CANON } from './canon.js';
import { drawStormBanner } from './banner.js';
import { pill, pillCentered, redBannerCentered } from './panels.js';
import { label } from './text.js';
import { drawCard, CARDS } from './pick.js';
import { CONFIG } from './config.js';
import { INK, PAPER, PAPER_EDGE, STORM_RED } from './tokens.js';
import { roundRect } from './hud.js';

function pickPill(ctx, cx, y, text) {
  ctx.save();
  ctx.font = 'bold 28px Georgia, serif';
  const w = ctx.measureText(text).width + 36;
  const h = 40;
  ctx.fillStyle = PAPER;
  ctx.strokeStyle = PAPER_EDGE;
  ctx.lineWidth = 3;
  roundRect(ctx, cx - w / 2, y, w, h, 20);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = STORM_RED;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, cx, y + 21);
  ctx.restore();
}

function heelPill(ctx, cx, y) {
  ctx.save();
  const w = 340;
  const h = 64;
  ctx.fillStyle = PAPER;
  ctx.strokeStyle = PAPER_EDGE;
  ctx.lineWidth = 3;
  roundRect(ctx, cx - w / 2, y, w, h, 32);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = INK;
  ctx.textAlign = 'center';
  ctx.font = 'bold 22px Georgia, serif';
  ctx.fillText('HEEL 14° → 20°', cx, y + 27);
  ctx.font = 'bold 17px Georgia, serif';
  ctx.fillText('CACAO 12 · POWDER 8 · CREW 24', cx, y + 51);
  ctx.restore();
}

export function drawShot2(ctx, st, seed) {
  const cell = CONFIG.stormCells[2];
  drawBackdrop(ctx, 1280, 800);
  drawSea(ctx, seed, 1280, 800);
  drawVignette(ctx, 1280, 800);
  drawStormCloud(ctx, cell);
  drawRain(ctx, seed, cell, 70);
  drawFog(ctx, seed, 1280, 800);

  label(ctx, 'COPPERLAW REACH', 640, 82, 56, '#f6e8c8', 'center');
  label(ctx, 'Cheap cacao — load deep, sell far.', 640, 116, 22, '#f6e8c8', 'center');
  drawStormBanner(ctx, 2, 277, 128);
  pillCentered(ctx, 1140, 48, `WIND READS ${st.windReads}/${CANON.windReadsMax}`, 'bold 18px Georgia, serif');
  pickPill(ctx, 640, 182, 'PICK 1 OF 3 — GOLD 1,240');
  pillCentered(ctx, 1140, 128, 'ENEMY 4.5 nm', 'bold 20px Georgia, serif');

  const xs = [145, 475, 805];
  CARDS.forEach((card, i) => {
    drawCard(ctx, card, xs[i], 240, 330, 380, card.id === st.picked);
  });

  // Captain's portrait panel (top-1 rule 8): the face behind the orders.
  ctx.save();
  ctx.fillStyle = PAPER;
  ctx.strokeStyle = PAPER_EDGE;
  ctx.lineWidth = 3;
  roundRect(ctx, 16, 140, 124, 140, 12);
  ctx.fill();
  ctx.stroke();
  ctx.restore();
  drawPortrait(ctx, 78, 180, 26);
  label(ctx, 'ILSA', 78, 222, 16, INK, 'center');
  label(ctx, 'KARROW', 78, 242, 16, INK, 'center');
  label(ctx, 'CAPTAIN', 78, 264, 12, INK, 'center');

  ctx.save();
  ctx.translate(130, 695);
  ctx.scale(0.34, 0.34);
  drawShip(ctx, 0, 0, 0, 0);
  ctx.restore();
  label(ctx, 'LANTERNDUSK', 130, 734, 20, '#f6e8c8', 'center');
  heelPill(ctx, 500, 640);
  drawSloop(ctx, 790, 655, 0.62, 0);
  label(ctx, 'CRIMSON SLOOP', 790, 700, 20, '#f6e8c8', 'center');
  redBannerCentered(ctx, 1085, 637, 'SAIL ON', 'bold 26px Georgia, serif');

  drawChartPill(ctx, 12, 748, 500);
  drawBallastPill(ctx, st, 524, 748, 744);
}
