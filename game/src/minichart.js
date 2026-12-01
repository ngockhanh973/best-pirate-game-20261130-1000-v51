// Mini-charts: heel 14 → 20 → 9 and wind 14 → 14 → 18, three points
// each, all three labels inside the box. The run's shape in two glances.
import { HEEL_SERIES, WIND_SERIES } from './canon.js';
import { INK, STORM_RED } from './tokens.js';

function drawMini(ctx, box, title, series, color, unit) {
  ctx.save();
  ctx.fillStyle = '#fff';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2;
  ctx.fillRect(box.x, box.y, box.w, box.h);
  ctx.strokeRect(box.x, box.y, box.w, box.h);
  ctx.fillStyle = STORM_RED;
  ctx.font = 'bold 17px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.fillText(title, box.x + 8, box.y + 20);
  const lo = Math.min(...series);
  const hi = Math.max(...series);
  const span = Math.max(1, hi - lo);
  const px = (i) => box.x + 30 + (i * (box.w - 60)) / (series.length - 1);
  const py = (v) => box.y + 34 + ((hi - v) / span) * (box.h - 62);
  ctx.strokeStyle = color;
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  series.forEach((v, i) => {
    if (i === 0) ctx.moveTo(px(i), py(v));
    else ctx.lineTo(px(i), py(v));
  });
  ctx.stroke();
  ctx.font = 'bold 16px Georgia, serif';
  ctx.textAlign = 'center';
  series.forEach((v, i) => {
    ctx.fillStyle = '#fff';
    ctx.strokeStyle = color;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(px(i), py(v), 6, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = color;
    const ly = i === 1 ? py(v) - 12 : py(v) + 22;
    ctx.fillText(String(v), px(i), ly);
  });
  ctx.restore();
}

export function drawMiniCharts(ctx, x, y) {
  drawMini(ctx, { x, y, w: 215, h: 110 }, 'HEEL (°)', HEEL_SERIES, STORM_RED, '°');
  drawMini(ctx, { x: x + 235, y, w: 215, h: 110 }, 'WIND kt', WIND_SERIES, '#22301f', 'kt');
}
