// Shot 1 — SAIL. The thesis in one glance: cargo is ballast, the arc
// bends with the heel and misses, the storm is coming, Gullrest waits.
// Ship 670 px wide (M5), moon rising behind the fore sail.
import { drawBackdrop } from './backdrop.js';
import { drawSea } from './sea.js';
import { drawShip } from './ship.js';
import { drawSloop } from './sloop.js';
import { drawArc } from './arc.js';
import { drawHudLeft, drawHudRight } from './hud.js';
import { drawCompass } from './compass.js';
import { drawChart } from './chart.js';
import { drawBallastPill, drawChartPill } from './gauge.js';
import { drawWake, drawCourseLine } from './wake.js';
import { drawRain, drawLightning, drawStormCloud } from './rain.js';
import { drawFog } from './fog.js';
import { drawVignette } from './vignette.js';
import { drawBeacon, drawNextPill, drawRouteThread } from './beacon.js';
import { drawStormBanner } from './banner.js';
import { pill, pillCentered } from './panels.js';
import { label } from './text.js';
import { CONFIG } from './config.js';
import { ENEMY_NAME } from './enemy.js';

export function drawShot1(ctx, st, seed) {
  const cell = CONFIG.stormCells[1];
  drawBackdrop(ctx, 1280, 800);
  drawSea(ctx, seed, 1280, 800);
  drawVignette(ctx, 1280, 800);
  drawStormCloud(ctx, cell);
  drawRain(ctx, seed, cell, 90);
  drawLightning(ctx, 1215, 180, 330);
  drawFog(ctx, seed, 1280, 800);

  // Marrow Cay: island and label clear of the sails by construction.
  ctx.save();
  ctx.fillStyle = '#d9c69a';
  ctx.beginPath();
  ctx.ellipse(55, 242, 45, 11, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#f6e8c8';
  ctx.font = 'bold 20px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.fillText('MARROW CAY', 8, 196);
  ctx.restore();

  drawWake(ctx, seed, 45, 360, 1280);
  drawCourseLine(ctx, 150, 560, 620);
  drawShip(ctx, 380, 400, st.heel, st.time);
  drawSloop(ctx, 995, 355, 1.0, 0);
  drawArc(ctx, { x: 714, y: 444 }, { x: 810, y: 335 }, st.heel, 1);

  drawHudLeft(ctx, st, 12, 10);
  drawHudRight(ctx, st, 868, 10);
  drawBeacon(ctx, 600, 108);
  drawNextPill(ctx, 640, 92);
  drawRouteThread(ctx, 600, 124, 596, 168);
  drawStormBanner(ctx, 1, 880, 162);
  pillCentered(ctx, 690, 170, 'ARC BENDS WITH HEEL — MISS', 'bold 20px Georgia, serif');
  label(ctx, ENEMY_NAME, 975, 418, 21, '#f6e8c8', 'center');

  drawChart(ctx, CONFIG.chartBoxes[1], 1);
  drawCompass(ctx, 1172, 418, st);
  pillCentered(ctx, 290, 612, 'ENEMY 2.1 nm', 'bold 22px Georgia, serif');
  label(ctx, 'COPPERLAW REACH', 12, 712, 55, '#f6e8c8', 'left');
  label(ctx, 'WASD HELM · SPACE FIRE · C DUMP', 12, 740, 20, '#f6e8c8', 'left');
  drawChartPill(ctx, 12, 748, 500);
  drawBallastPill(ctx, st, 524, 748, 744);
}
