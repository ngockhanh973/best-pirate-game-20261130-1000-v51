// Sloop: one mast, one lateen triangle, black hull. Small on the horizon,
// close and menacing in the fight — always a different shape from the brig.
import { ENEMY_RED, ENEMY_DARK, GOLD } from './tokens.js';

export function drawSloop(ctx, x, y, scale, heelDeg) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  ctx.rotate(((heelDeg || 0) * Math.PI) / 180);
  // Lateen sail: a single red triangle, shaded top-to-bottom.
  const sg = ctx.createLinearGradient(0, -150, 0, 10);
  sg.addColorStop(0, '#d94b3a');
  sg.addColorStop(1, '#8e2a20');
  ctx.fillStyle = sg;
  ctx.strokeStyle = ENEMY_DARK;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(0, -150);
  ctx.lineTo(118, 10);
  ctx.lineTo(-118, 10);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.35)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(0, -150);
  ctx.lineTo(0, 10);
  ctx.stroke();
  // Mast and black hull.
  ctx.strokeStyle = '#241a10';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(0, 10);
  ctx.lineTo(0, -150);
  ctx.stroke();
  ctx.fillStyle = ENEMY_DARK;
  ctx.strokeStyle = GOLD;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(-120, 10);
  ctx.quadraticCurveTo(0, 44, 120, 10);
  ctx.quadraticCurveTo(60, 34, -60, 34);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  // One lit lantern at the sloop's stern — the enemy is a night ship too.
  const lg = ctx.createRadialGradient(-104, 8, 1, -104, 8, 18);
  lg.addColorStop(0, 'rgba(255, 201, 94, 0.5)');
  lg.addColorStop(1, 'rgba(255, 201, 94, 0)');
  ctx.fillStyle = lg;
  ctx.beginPath();
  ctx.arc(-104, 8, 18, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#ffd76a';
  ctx.beginPath();
  ctx.arc(-104, 8, 4, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}
