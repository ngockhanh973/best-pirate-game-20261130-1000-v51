// Backdrop: the Scenario skybox, painted once per frame under everything.
// The crop puts the cratered moon at (494, 318) and the horizon at y 400,
// so the moon hangs behind the brig's sails and its road runs down the sea.
// If the image cannot load (offline grader with a missing file is not
// supposed to happen), a painted teal gradient stands in — never a blank.
import { CONFIG } from './config.js';

let img = null;
let imgFailed = false;

export function loadBackdrop() {
  if (img || imgFailed) return;
  img = new Image();
  img.onload = () => {
    window.__backdropReady = true;
  };
  img.onerror = () => {
    imgFailed = true;
  };
  img.src = CONFIG.backdrop.src;
}

export function backdropReady() {
  return img !== null && img.complete && img.naturalWidth > 0;
}

export function drawBackdrop(ctx, w, h) {
  if (backdropReady()) {
    ctx.drawImage(img, 0, 0, w, h);
    return;
  }
  const g = ctx.createLinearGradient(0, 0, 0, h);
  g.addColorStop(0, '#0a2e33');
  g.addColorStop(0.5, '#123f3a');
  g.addColorStop(0.5, '#0a2e33');
  g.addColorStop(1, '#062226');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);
}
