// Brig: the whole ship turns on ONE heel angle (M5, and the v50 rule).
// Hull, both masts, all six sails, rigging and gunports live inside a
// single rotate — the ship heels as one body, never in pieces.
import { HULL, HULL_EDGE, SAIL, SAIL_SHADE, AMBER_DEEP, GOLD } from './tokens.js';
import { drawCaptain } from './captain.js';
import { drawLitWindows } from './windows.js';

export function shipWidthPx() {
  return 670;
}

function sail(ctx, x, y, w, h) {
  // Canvas shading, never flat: pale at the top, shade at the foot.
  const g = ctx.createLinearGradient(0, y, 0, y + h);
  g.addColorStop(0, '#f8ecd0');
  g.addColorStop(1, SAIL_SHADE);
  ctx.fillStyle = g;
  ctx.strokeStyle = HULL;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.rect(x, y, w, h);
  ctx.fill();
  ctx.stroke();
  ctx.strokeStyle = SAIL_SHADE;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(x, y + h / 3);
  ctx.lineTo(x + w, y + h / 3);
  ctx.moveTo(x, y + (2 * h) / 3);
  ctx.lineTo(x + w, y + (2 * h) / 3);
  ctx.stroke();
}

export function drawShip(ctx, cx, cy, heelDeg, t) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate((heelDeg * Math.PI) / 180);
  // Hull: a deep sheer curve, gold trim, gunports. Depth ~86 px so the
  // brig reads as a ship, not a slide. Shaded top-to-bottom, never flat.
  const hg = ctx.createLinearGradient(0, -38, 0, 56);
  hg.addColorStop(0, '#4a3520');
  hg.addColorStop(0.55, HULL);
  hg.addColorStop(1, '#221809');
  ctx.fillStyle = hg;
  ctx.strokeStyle = HULL_EDGE;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(-335, -30);
  ctx.quadraticCurveTo(0, -8, 335, -38);
  ctx.quadraticCurveTo(315, 30, 195, 44);
  ctx.quadraticCurveTo(0, 56, -275, 42);
  ctx.quadraticCurveTo(-335, 32, -335, -30);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  // Gold waterline stripe along the sheer.
  ctx.strokeStyle = GOLD;
  ctx.globalAlpha = 0.8;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(-330, 22);
  ctx.quadraticCurveTo(0, 46, 330, 20);
  ctx.stroke();
  ctx.globalAlpha = 1;
  ctx.fillStyle = GOLD;
  for (let i = 0; i < 7; i++) {
    ctx.beginPath();
    ctx.arc(-270 + i * 88, 14, 7, 0, Math.PI * 2);
    ctx.fill();
  }
  // Lit windows (top-1 rule 3): warm amber glass on a night ship.
  drawLitWindows(ctx);
  // Stern lanterns.
  ctx.fillStyle = AMBER_DEEP;
  ctx.fillRect(-328, -46, 14, 16);
  ctx.fillRect(-306, -46, 14, 16);
  // Six square sails, fore and main.
  sail(ctx, -272, -178, 150, 78);
  sail(ctx, -272, -92, 150, 66);
  sail(ctx, -272, -18, 150, 10);
  sail(ctx, 62, -198, 168, 82);
  sail(ctx, 62, -108, 168, 70);
  sail(ctx, 62, -30, 168, 12);
  // Masts AFTER the sails, so they read as spars holding the canvas.
  ctx.strokeStyle = '#2a1c0e';
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.moveTo(-190, 30);
  ctx.lineTo(-190, -180);
  ctx.moveTo(150, 30);
  ctx.lineTo(150, -200);
  ctx.stroke();
  // Rigging.
  ctx.strokeStyle = 'rgba(30, 20, 10, 0.85)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(-190, -178);
  ctx.lineTo(-335, 8);
  ctx.moveTo(-190, -178);
  ctx.lineTo(-60, 14);
  ctx.moveTo(150, -198);
  ctx.lineTo(335, -2);
  ctx.moveTo(150, -198);
  ctx.lineTo(-40, 16);
  ctx.stroke();
  // Captain Ilsa Karrow amidships between the masts, heeling with the ship.
  drawCaptain(ctx, -40, -21);
  ctx.restore();
}
