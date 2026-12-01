// Vignette: the third depth layer. A soft darkening at the frame edges
// pulls the eye to the ship and sells the night — drawn over the sea,
// under every panel and label, so it never dims a word.
export function drawVignette(ctx, w, h) {
  ctx.save();
  const g = ctx.createRadialGradient(w / 2, h / 2, h * 0.35, w / 2, h / 2, h * 0.85);
  g.addColorStop(0, 'rgba(4, 10, 12, 0)');
  g.addColorStop(0.75, 'rgba(4, 10, 12, 0)');
  g.addColorStop(1, 'rgba(4, 10, 12, 0.30)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);
  ctx.restore();
}
