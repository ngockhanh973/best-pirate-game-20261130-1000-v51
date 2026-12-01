// Banners: the storm and the dump, each as its own pill so no line
// ever shares a box with another line. Shot 3's DUMP banner is two
// separate pills by design — the title and the numbers never collide.
import { STORM_BANNERS } from './storm.js';
import { redBanner, redBannerCentered, pillCentered } from './panels.js';

export function drawStormBanner(ctx, shot, x, y) {
  return redBanner(ctx, x, y, STORM_BANNERS[shot], 'bold 24px Georgia, serif');
}

export function drawDumpBanners(ctx, cx) {
  // Headline 55 px (top-1 rule 4): "DUMP CARGO" is the 2-word headline;
  // "TO LEVEL GUNS" is cut from the image rather than shrinking the type.
  // The title sits at y 100 and the numbers at y 181 so the arc's peak
  // (y ~259) clears both pills entirely.
  const a = pillCentered(ctx, cx, 100, 'DUMP CARGO', 'bold 55px Georgia, serif');
  const b = pillCentered(ctx, cx, 181, 'HEEL 20° → 9° · SPEED 7.8 → 8.4 kn', 'bold 22px Georgia, serif');
  return { a, b };
}

export function drawBeforePill(ctx, x, y) {
  return pillCentered(ctx, x, y, 'BEFORE — HEEL 20° · WIDE', 'bold 20px Georgia, serif');
}

export function drawAfterPill(ctx, x, y) {
  return pillCentered(ctx, x, y, 'AFTER DUMP — HEEL 9° · ON TARGET', 'bold 20px Georgia, serif');
}
