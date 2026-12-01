// Shot 3 — BATTLE. Break, diagnose, fix, in one frame: the enemy hit
// first (−69, hull 31%), the crew dumped six crates, the guns levelled
// (heel 20° → 9°) and the broadside struck home (−29 ×2, prize 1,400 g).
// Two arcs: the bent ghost of the old heel, and the straight bright one.
import { drawBackdrop } from './backdrop.js';
import { drawSea } from './sea.js';
import { drawShip } from './ship.js';
import { drawSloop } from './sloop.js';
import { drawArc, muzzleFlash } from './arc.js';
import { drawHudLeft, drawHudRight } from './hud.js';
import { drawCompass } from './compass.js';
import { drawChart } from './chart.js';
import { drawBallastPill, drawChartPill } from './gauge.js';
import { drawRain, drawLightning, drawStormCloud } from './rain.js';
import { drawFog } from './fog.js';
import { drawVignette } from './vignette.js';
import { CANON } from './canon.js';
import { drawDumpBanners, drawBeforePill, drawAfterPill, drawStormBanner } from './banner.js';
import { drawCrates, drawWreckbellCaption } from './crates.js';
import { pillCentered, redBannerCentered, redBanner } from './panels.js';
import { label, shadowLabel } from './text.js';
import { CONFIG } from './config.js';

function splashes(ctx, x, y) {
  ctx.save();
  ctx.strokeStyle = 'rgba(240, 250, 245, 0.9)';
  ctx.lineWidth = 3;
  for (const [dx, h] of [[-30, 26], [0, 38], [34, 22]]) {
    ctx.beginPath();
    ctx.arc(x + dx, y, 12, Math.PI, 0);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x + dx - 12, y);
    ctx.lineTo(x + dx - 16, y - h);
    ctx.moveTo(x + dx + 12, y);
    ctx.lineTo(x + dx + 16, y - h);
    ctx.stroke();
  }
  ctx.restore();
}

export function drawShot3(ctx, st, seed) {
  const cell = CONFIG.stormCells[3];
  drawBackdrop(ctx, 1280, 800);
  drawSea(ctx, seed, 1280, 800);
  drawVignette(ctx, 1280, 800);
  drawStormCloud(ctx, cell);
  drawRain(ctx, seed, cell, 110);
  drawLightning(ctx, 1215, 190, 340);
  drawFog(ctx, seed, 1280, 800);

  ctx.save();
  ctx.fillStyle = '#d9c69a';
  ctx.beginPath();
  ctx.ellipse(55, 244, 42, 11, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#f6e8c8';
  ctx.font = 'bold 19px Georgia, serif';
  ctx.textAlign = 'left';
  // Two lines: the fore sail's left edge reaches x~100 at this height
  // (heel 9 deg), so one line "MARROW CAY" (~125 px) loses its "Y"
  // under the sail. "MARROW" ends at x~83, "CAY" at x~48 — both clear.
  // Baselines 210/231: clear of the BEFORE pill (bottom 191) above and
  // the island ellipse (top 233) below.
  ctx.fillText('MARROW', 8, 210);
  ctx.fillText('CAY', 8, 231);
  ctx.restore();

  // Chart + compass BEFORE the banners: the dark chart box must never
  // cover a pill drawn earlier.
  drawChart(ctx, { x: 795, y: 500, w: 460, h: 205 }, 3);
  drawCompass(ctx, 1172, 430, st);

  drawShip(ctx, 380, 400, st.heel, st.time);
  drawSloop(ctx, 1000, 355, 1.0, 0);
  // Ghost of the old heel, then the levelled shot.
  drawArc(ctx, { x: 717, y: 415 }, { x: 830, y: 330 }, 20, 0.28);
  drawArc(ctx, { x: 717, y: 415 }, { x: 830, y: 330 }, st.heel, 1);
  muzzleFlash(ctx, { x: 717, y: 415 });
  splashes(ctx, 950, 388);

  drawHudLeft(ctx, st, 12, 10);
  drawHudRight(ctx, st, 868, 10);
  drawDumpBanners(ctx, 600);
  drawStormBanner(ctx, 3, 880, 162);
  pillCentered(ctx, 675, 48, `WIND READS ${st.windReads}/${CANON.windReadsMax}`, 'bold 18px Georgia, serif');
  drawBeforePill(ctx, 166, 162);
  drawAfterPill(ctx, 300, 632);
  pillCentered(ctx, 640, 632, 'ENEMY HULL 42%', 'bold 20px Georgia, serif');
  // "−29 ×2" and STRUCK live on open sea (right of the "−29" pill,
  // below the sloop), never on the chart box.
  redBannerCentered(ctx, 730, 545, '−29 ×2', 'bold 20px Georgia, serif');
  redBannerCentered(ctx, 920, 440, 'STRUCK — PRIZE +1,400g', 'bold 20px Georgia, serif');
  redBannerCentered(ctx, 640, 592, '−29', 'bold 26px Georgia, serif');

  shadowLabel(ctx, '−69', 95, 322, 30, '#ff6b5e');
  label(ctx, 'CRIMSON SLOOP', 1000, 420, 21, '#f6e8c8', 'center');

  drawCrates(ctx, 180, 688);
  drawWreckbellCaption(ctx, 850, 686);
  drawChartPill(ctx, 12, 748, 500);
  drawBallastPill(ctx, st, 524, 748, 744);
}
