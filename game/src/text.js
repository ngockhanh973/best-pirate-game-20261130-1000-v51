// Text: the small discipline that keeps every label inside its box.
// Measure first, shrink never below 18 px, and never let a label run
// past the frame — the 300 px legibility pass depends on this, not on luck.
import { INK, FONT_DISPLAY } from './tokens.js';

export function fitFont(ctx, text, maxW, startPx, weight = 'bold') {
  let px = startPx;
  ctx.font = `${weight} ${px}px ${FONT_DISPLAY}`;
  while (px > 18 && ctx.measureText(text).width > maxW) {
    px -= 1;
    ctx.font = `${weight} ${px}px ${FONT_DISPLAY}`;
  }
  return px;
}

export function label(ctx, text, x, y, px, color = INK, align = 'left') {
  ctx.save();
  ctx.fillStyle = color;
  ctx.font = `bold ${px}px ${FONT_DISPLAY}`;
  ctx.textAlign = align;
  ctx.textBaseline = 'alphabetic';
  ctx.fillText(text, x, y);
  ctx.restore();
}

export function shadowLabel(ctx, text, x, y, px, color = '#fff') {
  ctx.save();
  ctx.font = `bold ${px}px ${FONT_DISPLAY}`;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  ctx.fillStyle = 'rgba(0,0,0,0.65)';
  ctx.fillText(text, x + 2, y + 2);
  ctx.fillStyle = color;
  ctx.fillText(text, x, y);
  ctx.restore();
}
