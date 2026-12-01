// Pick: three cards, one choice. CACAO is picked — the gold badge sits
// on its top edge, the card glows, and the heel pill below already shows
// the consequence: 14° → 20°. Every tradeoff is priced before you pay.
import { CANON } from './canon.js';
import { PAPER, PAPER_EDGE, INK, STORM_RED, STORM_BG } from './tokens.js';
import { roundRect } from './hud.js';

export const CARDS = [
  {
    id: 'cacao', name: 'CACAO', sub: '+12 crates', price: '−180g',
    lines: ['HEEL 14° → 20°', 'SPEED 9.2 → 7.8 kn', 'GOLD → 1,060'],
    key: 'Press 1 · ENTER to buy',
  },
  {
    id: 'powder', name: 'POWDER', sub: '+8 kegs', price: '−140g',
    lines: ['RELOAD 3.6s → 1.6s', 'HEEL 14° → 17°', 'AMMO FOR 8 VOLLEYS'],
    key: 'Press 2 · ENTER to buy',
  },
  {
    id: 'crew', name: 'CREW', sub: '+6 hands', price: '−200g',
    lines: ['RELOAD 3.6s → 2.6s', 'SPEED 9.2 → 9.8 kn', 'WAGES +60g A VOYAGE'],
    key: 'Press 3 · ENTER to buy',
  },
];

export function drawCard(ctx, card, x, y, w, h, picked) {
  ctx.save();
  const g = ctx.createLinearGradient(0, y, 0, y + h);
  g.addColorStop(0, PAPER);
  g.addColorStop(1, '#eed9a8');
  ctx.fillStyle = g;
  ctx.strokeStyle = picked ? STORM_RED : PAPER_EDGE;
  ctx.lineWidth = picked ? 5 : 3;
  roundRect(ctx, x, y, w, h, 16);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = INK;
  ctx.textAlign = 'center';
  ctx.font = 'bold 34px Georgia, serif';
  ctx.fillText(card.name, x + w / 2, y + 62);
  ctx.fillStyle = STORM_RED;
  ctx.font = 'bold 22px Georgia, serif';
  ctx.fillText(card.sub, x + w / 2, y + 94);
  ctx.fillStyle = INK;
  ctx.font = 'bold 46px Georgia, serif';
  ctx.fillText(card.price, x + w / 2, y + 168);
  ctx.strokeStyle = PAPER_EDGE;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(x + 30, y + 196);
  ctx.lineTo(x + w - 30, y + 196);
  ctx.stroke();
  ctx.font = 'bold 21px Georgia, serif';
  card.lines.forEach((ln, i) => ctx.fillText(ln, x + w / 2, y + 232 + i * 32));
  ctx.font = 'bold 18px Georgia, serif';
  ctx.fillText(card.key, x + w / 2, y + h - 26);
  if (picked) {
    ctx.fillStyle = STORM_BG;
    ctx.strokeStyle = '#7e1f19';
    ctx.lineWidth = 2;
    roundRect(ctx, x + w / 2 - 78, y - 22, 156, 40, 20);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#fff';
    ctx.font = 'bold 21px Georgia, serif';
    ctx.fillText('✓ PICKED', x + w / 2, y + 6);
  }
  ctx.restore();
}
