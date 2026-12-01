// Captain Ilsa Karrow — the named face of the voyage (top-1 rule 8).
// She stands amidships in every ship shot (drawn in ship-local
// coordinates, so she heels with the brig). Name: tokens.CAPTAIN.
// Her portrait medallion lives in portrait.js.
import { GOLD } from './tokens.js';

// Small deck figure, feet at (x, y), ~46 px tall. Tricorn, dark coat,
// skin face with two eyes — a person, not a number.
export function drawCaptain(ctx, x, y) {
  ctx.save();
  ctx.translate(x, y);
  // Pointing arm toward the bow.
  ctx.strokeStyle = '#223349';
  ctx.lineWidth = 4;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(8, -50);
  ctx.lineTo(24, -58);
  ctx.stroke();
  ctx.fillStyle = '#e8c39a';
  ctx.beginPath();
  ctx.arc(25, -59, 3, 0, Math.PI * 2);
  ctx.fill();
  // Coat.
  ctx.fillStyle = '#223349';
  ctx.beginPath();
  ctx.moveTo(-14, 0);
  ctx.lineTo(14, 0);
  ctx.lineTo(10, -30);
  ctx.lineTo(-10, -30);
  ctx.closePath();
  ctx.fill();
  // Gold belt.
  ctx.strokeStyle = GOLD;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(-12, -8);
  ctx.lineTo(12, -8);
  ctx.stroke();
  // Head + face.
  ctx.fillStyle = '#e8c39a';
  ctx.beginPath();
  ctx.arc(0, -38, 8, 0, Math.PI * 2);
  ctx.fill();
  // Hair at the back of the head.
  ctx.fillStyle = '#3a2a18';
  ctx.beginPath();
  ctx.arc(-3, -40, 7, Math.PI * 0.5, Math.PI * 1.5);
  ctx.fill();
  // Tricorn hat.
  ctx.fillStyle = '#14100c';
  ctx.beginPath();
  ctx.ellipse(0, -44, 13, 4.5, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(-8, -44);
  ctx.quadraticCurveTo(0, -56, 8, -44);
  ctx.closePath();
  ctx.fill();
  // Eyes + smile.
  ctx.fillStyle = '#1a1a1a';
  ctx.beginPath();
  ctx.arc(-3, -39, 1.2, 0, Math.PI * 2);
  ctx.arc(3, -39, 1.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#7a4a28';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.arc(0, -35, 3, 0.15 * Math.PI, 0.85 * Math.PI);
  ctx.stroke();
  ctx.restore();
}
