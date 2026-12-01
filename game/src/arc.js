// Arc: the cannon's parabola on the water. Heel bends it sideways —
// at 14° it visibly misses the sloop; level at 9° it runs straight home.
// Muzzle at the bow, peak at ~60% of the run, rings where it should land.
import { GOLD } from './tokens.js';
import { arcBendPx, arcPeak } from './cannon.js';

export function arcPoints(muzzle, target, heelDeg, steps) {
  const bend = arcBendPx(heelDeg);
  const peak = arcPeak(heelDeg);
  const pts = [];
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const x = muzzle.x + (target.x - muzzle.x) * t + Math.sin(t * Math.PI) * bend * 0.4;
    // Skewed rise: the peak lands near 60% of the run, not halfway.
    const y = muzzle.y + (target.y - muzzle.y) * t - Math.sin(Math.PI * Math.pow(t, 1.3)) * peak;
    pts.push({ x, y });
  }
  return pts;
}

export function drawArc(ctx, muzzle, target, heelDeg, alpha) {
  const pts = arcPoints(muzzle, target, heelDeg, 40);
  ctx.save();
  // Glow pass, then the bright core: the arc must read over busy water.
  ctx.globalAlpha = alpha * 0.35;
  ctx.strokeStyle = GOLD;
  ctx.lineWidth = 13;
  ctx.lineJoin = 'round';
  ctx.beginPath();
  ctx.moveTo(pts[0].x, pts[0].y);
  for (const p of pts) ctx.lineTo(p.x, p.y);
  ctx.stroke();
  ctx.globalAlpha = alpha;
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(pts[0].x, pts[0].y);
  for (const p of pts) ctx.lineTo(p.x, p.y);
  ctx.stroke();
  ctx.restore();
  // Rings on the water where the shot is aimed.
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.strokeStyle = 'rgba(246, 232, 200, 0.9)';
  ctx.lineWidth = 2;
  for (const r of [22, 44, 66]) {
    ctx.beginPath();
    ctx.arc(target.x, target.y, r, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.fillStyle = '#b3312a';
  ctx.beginPath();
  ctx.arc(target.x, target.y, 7, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

export function muzzleFlash(ctx, muzzle) {
  ctx.save();
  ctx.fillStyle = '#ffd76a';
  ctx.beginPath();
  ctx.arc(muzzle.x, muzzle.y, 16, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#fff3c4';
  ctx.beginPath();
  ctx.arc(muzzle.x, muzzle.y, 8, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}
