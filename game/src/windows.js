// Lit windows: warm amber glass on a night ship (top-1 rule 3).
// One soft halo behind the stern row, three panes, and two glowing
// cabin portholes between the masts. Drawn in ship-local coordinates.
export function drawLitWindows(ctx) {
  ctx.save();
  const glow = ctx.createRadialGradient(-304, -5, 4, -304, -5, 55);
  glow.addColorStop(0, 'rgba(255, 201, 94, 0.35)');
  glow.addColorStop(1, 'rgba(255, 201, 94, 0)');
  ctx.fillStyle = glow;
  ctx.fillRect(-360, -60, 112, 110);
  ctx.restore();
  ctx.fillStyle = '#ffc95e';
  ctx.strokeStyle = '#8a6b3a';
  ctx.lineWidth = 2;
  for (const wx of [-326, -304, -282]) {
    ctx.fillRect(wx, -14, 12, 18);
    ctx.strokeRect(wx, -14, 12, 18);
  }
  // Two glowing cabin portholes between the masts.
  for (const px of [-60, 20]) {
    const pg = ctx.createRadialGradient(px, -10, 1, px, -10, 16);
    pg.addColorStop(0, 'rgba(255, 201, 94, 0.4)');
    pg.addColorStop(1, 'rgba(255, 201, 94, 0)');
    ctx.fillStyle = pg;
    ctx.beginPath();
    ctx.arc(px, -10, 16, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#ffd76a';
    ctx.beginPath();
    ctx.arc(px, -10, 6, 0, Math.PI * 2);
    ctx.fill();
  }
}
