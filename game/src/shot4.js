// Shot 4 — TALLY. The debrief is the weapon: the ledger adds up in
// public, two mini-charts show the run's shape, and three voyages wait.
// Gold 2,860. New best.
import { drawBackdrop } from './backdrop.js';
import { drawChart } from './chart.js';
import { drawBallastPill, drawChartPill } from './gauge.js';
import { drawLedger } from './ledger.js';
import { drawMiniCharts } from './minichart.js';
import { label } from './text.js';
import { pillCentered } from './panels.js';
import { NEXT_VOYAGES, CANON } from './canon.js';
import { drawPortrait } from './portrait.js';
import { questList, questsDone } from './state.js';
import { drawVignette } from './vignette.js';
import { INK, PAPER, PAPER_EDGE, STORM_RED, AMBER_DEEP, GOLD } from './tokens.js';
import { roundRect } from './hud.js';

export function drawShot4(ctx, st, seed) {
  drawBackdrop(ctx, 1280, 800);
  drawVignette(ctx, 1280, 800);
  ctx.save();
  const pg = ctx.createLinearGradient(0, 15, 0, 730);
  pg.addColorStop(0, PAPER);
  pg.addColorStop(1, '#eed9a8');
  ctx.fillStyle = pg;
  ctx.strokeStyle = PAPER_EDGE;
  ctx.lineWidth = 4;
  roundRect(ctx, 85, 15, 1110, 715, 20);
  ctx.fill();
  ctx.stroke();
  ctx.restore();

  label(ctx, 'THE TALLY', 640, 84, 56, INK, 'center');
  label(ctx, 'GOLD 2,860', 640, 126, 34, AMBER_DEEP, 'center');
  pillCentered(ctx, 640, 140, '★ NEW BEST', 'bold 22px Georgia, serif');

  // Voyage grade (top-1 rule 14): one giant letter for the whole run.
  ctx.save();
  ctx.fillStyle = AMBER_DEEP;
  ctx.strokeStyle = GOLD;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(150, 125, 55, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#fff3c4';
  ctx.font = 'bold 88px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(CANON.voyageGrade, 150, 128);
  ctx.restore();
  label(ctx, 'VOYAGE GRADE', 150, 196, 14, INK, 'center');

  // The captain, big, top-right of the debrief.
  drawPortrait(ctx, 1090, 120, 55);
  label(ctx, 'ILSA KARROW', 1090, 192, 16, INK, 'center');

  drawChart(ctx, { x: 120, y: 205, w: 450, h: 185 }, 4);
  label(ctx, 'Copperlaw Reach → Gullrest → Saltpire', 120, 418, 20, INK);
  drawMiniCharts(ctx, 120, 440);
  label(ctx, 'PORTS 2/6 · KILLS 1 · RELOAD 4.1s', 120, 592, 22, INK);
  label(ctx, 'LEG 2 — THROUGH THE STORM · GUSTS 26 kt', 120, 622, 20, STORM_RED);

  // Quests + wind reads + the big numbers (top-1 rules 13/14): all from
  // real state — questList, windReads, CANON — never from a label.
  // Kept short so no line reaches the voyage options at x 640.
  const quests = questList(st);
  const tick = (q) => (q.done ? '✓' : '○');
  label(ctx, `${tick(quests[0])} ${quests[0].label} · ${tick(quests[1])} ${quests[1].label}`, 120, 652, 18, INK);
  label(ctx, `${tick(quests[2])} ${quests[2].label} · WIND READS ${st.windReads}/${CANON.windReadsMax} · QUESTS ${questsDone(st)}/3`, 120, 682, 18, INK);
  label(ctx, `6 PORTS · 24 CREW · 18 CRATES · ${CANON.legsTotal} LEGS`, 120, 712, 20, INK);

  const endY = drawLedger(ctx, 640, 230, 46);
  label(ctx, 'HULL 31% · HEEL 20° → 9° · WIND NW 14 → W 18', 640, endY + 42, 22, INK);
  label(ctx, 'NEXT VOYAGE — PICK 1 OF 3', 640, endY + 82, 26, INK);
  NEXT_VOYAGES.forEach((v, i) => {
    label(ctx, v, 640, endY + 114 + i * 28, 20, INK);
  });

  drawChartPill(ctx, 12, 748, 500);
  drawBallastPill(ctx, st, 524, 748, 744);
}
