// Panels: the cream pill and the red banner. Every label in the game
// sits on one of these two — text never floats bare on the painted sea,
// which is what kept the v50 banners readable at 300 px.
import { PAPER, PAPER_EDGE, INK, STORM_BG } from './tokens.js';
import { roundRect } from './hud.js';

export function pill(ctx, x, y, text, font, pad = 16) {
  ctx.save();
  ctx.font = font;
  const w = ctx.measureText(text).width + pad * 2;
  const h = parseInt(font.match(/(\d+)px/)[1], 10) + 18;
  // Chart paper shading: pale top, deeper cream at the foot.
  const g = ctx.createLinearGradient(0, y, 0, y + h);
  g.addColorStop(0, PAPER);
  g.addColorStop(1, '#e9d5a3');
  ctx.fillStyle = g;
  ctx.strokeStyle = PAPER_EDGE;
  ctx.lineWidth = 2.5;
  roundRect(ctx, x, y, w, h, h / 2);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = INK;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, x + w / 2, y + h / 2 + 1);
  ctx.restore();
  return { x, y, w, h };
}

export function pillCentered(ctx, cx, y, text, font, pad = 16) {
  ctx.save();
  ctx.font = font;
  const w = ctx.measureText(text).width + pad * 2;
  const h = parseInt(font.match(/(\d+)px/)[1], 10) + 18;
  return pill(ctx, cx - w / 2, y, text, font, pad);
}

export function redBanner(ctx, x, y, text, font, pad = 18) {
  ctx.save();
  ctx.font = font;
  const w = ctx.measureText(text).width + pad * 2;
  const h = parseInt(font.match(/(\d+)px/)[1], 10) + 18;
  const g = ctx.createLinearGradient(0, y, 0, y + h);
  g.addColorStop(0, '#c23a30');
  g.addColorStop(1, '#8e231c');
  ctx.fillStyle = g;
  ctx.strokeStyle = '#7e1f19';
  ctx.lineWidth = 2;
  roundRect(ctx, x, y, w, h, h / 2);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#fff';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, x + w / 2, y + h / 2 + 1);
  ctx.restore();
  return { x, y, w, h };
}

export function redBannerCentered(ctx, cx, y, text, font, pad = 18) {
  ctx.save();
  ctx.font = font;
  const w = ctx.measureText(text).width + pad * 2;
  return redBanner(ctx, cx - w / 2, y, text, font, pad);
}
