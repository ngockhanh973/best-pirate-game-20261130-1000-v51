// Chart: the six-port inset. Route in gold, visited ports filled,
// the next port ringed (M3) — a destination you can see, not a menu.
import { PORTS, ROUTE, ringPortId } from './ports.js';
import { GOLD, INK, PAPER, STORM_RED } from './tokens.js';

export function drawChart(ctx, box, shot) {
  ctx.save();
  const g = ctx.createLinearGradient(0, box.y, 0, box.y + box.h);
  g.addColorStop(0, '#0d2f33');
  g.addColorStop(1, '#081f22');
  ctx.fillStyle = g;
  ctx.strokeStyle = STORM_RED;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.rect(box.x, box.y, box.w, box.h);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = STORM_RED;
  ctx.font = 'bold 24px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  ctx.fillText('CHART — 6 PORTS', box.x + 14, box.y + 32);

  const px = (p) => box.x + 20 + p.x * (box.w - 40);
  const py = (p) => box.y + 44 + p.y * (box.h - 74);

  ctx.strokeStyle = GOLD;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ROUTE.forEach((id, i) => {
    const p = PORTS.find((q) => q.id === id);
    if (i === 0) ctx.moveTo(px(p), py(p));
    else ctx.lineTo(px(p), py(p));
  });
  ctx.stroke();

  const ring = ringPortId(shot);
  for (const p of PORTS) {
    const x = px(p);
    const y = py(p);
    ctx.fillStyle = GOLD;
    ctx.beginPath();
    ctx.arc(x, y, 6, 0, Math.PI * 2);
    ctx.fill();
    if (p.id === ring) {
      ctx.strokeStyle = GOLD;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(x, y, 14, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.fillStyle = PAPER;
    ctx.font = 'bold 15px Georgia, serif';
    ctx.textAlign = 'center';
    // Clamp the label inside the box: a port at the edge keeps its name.
    const lx = Math.max(box.x + 48, Math.min(box.x + box.w - 48, x));
    ctx.fillText(p.name, lx, y + (p.y > 0.6 ? 30 : -14));
  }
  ctx.restore();
}

export function chartLabels() {
  return PORTS.map((p) => p.name);
}
