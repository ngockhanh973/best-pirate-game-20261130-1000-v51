// Portrait medallion: Captain Ilsa Karrow's face, big enough to read
// at 300 px (top-1 rule 8). Gold rim, night-teal ground, tricorn and
// smile. The caller draws the name under it. Name: tokens.CAPTAIN.
import { CAPTAIN, GOLD, AMBER } from './tokens.js';

export function drawPortrait(ctx, x, y, r) {
  ctx.save();
  // Warm halo behind the medallion.
  const halo = ctx.createRadialGradient(x, y, r * 0.4, x, y, r + 20);
  halo.addColorStop(0, 'rgba(232, 163, 61, 0.30)');
  halo.addColorStop(1, 'rgba(232, 163, 61, 0)');
  ctx.fillStyle = halo;
  ctx.beginPath();
  ctx.arc(x, y, r + 20, 0, Math.PI * 2);
  ctx.fill();
  // Ground + rim.
  const g = ctx.createRadialGradient(x - r * 0.3, y - r * 0.35, r * 0.1, x, y, r);
  g.addColorStop(0, '#16424a');
  g.addColorStop(1, '#081f22');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = GOLD;
  ctx.lineWidth = 4;
  ctx.stroke();
  // Shoulders / coat.
  ctx.fillStyle = '#223349';
  ctx.beginPath();
  ctx.moveTo(x - r * 0.62, y + r);
  ctx.quadraticCurveTo(x, y + r * 0.28, x + r * 0.62, y + r);
  ctx.closePath();
  ctx.fill();
  // Face.
  ctx.fillStyle = '#e8c39a';
  ctx.beginPath();
  ctx.arc(x, y - r * 0.08, r * 0.4, 0, Math.PI * 2);
  ctx.fill();
  // Hair.
  ctx.fillStyle = '#3a2a18';
  ctx.beginPath();
  ctx.arc(x, y - r * 0.16, r * 0.4, Math.PI, Math.PI * 2);
  ctx.fill();
  // Tricorn.
  ctx.fillStyle = '#14100c';
  ctx.beginPath();
  ctx.ellipse(x, y - r * 0.42, r * 0.52, r * 0.13, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(x - r * 0.3, y - r * 0.42);
  ctx.quadraticCurveTo(x, y - r * 0.78, x + r * 0.3, y - r * 0.42);
  ctx.closePath();
  ctx.fill();
  // Eyes + smile.
  ctx.fillStyle = '#1a1a1a';
  ctx.beginPath();
  ctx.arc(x - r * 0.15, y - r * 0.08, r * 0.035, 0, Math.PI * 2);
  ctx.arc(x + r * 0.15, y - r * 0.08, r * 0.035, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#7a4a28';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(x, y + r * 0.1, r * 0.14, 0.15 * Math.PI, 0.85 * Math.PI);
  ctx.stroke();
  // Gold coat button.
  ctx.fillStyle = AMBER;
  ctx.beginPath();
  ctx.arc(x, y + r * 0.62, r * 0.05, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

export function captainName() {
  return CAPTAIN;
}
