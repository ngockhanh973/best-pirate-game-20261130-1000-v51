// Fixed stage config: one canvas, one size, every shot framed the same way.
import { W, H } from './tokens.js';

export const CONFIG = {
  width: W,
  height: H,
  seed: 51,
  // Ship geometry on the sail/battle shots (screen px).
  ship: { cx: 350, cy: 400, hullHalf: 325, mastFore: -190, mastMain: 150 },
  // Storm cell per shot: where the black cloud + rain + lightning live.
  stormCells: {
    1: { x: 1010, y: 150, r: 150, dir: 'NE' },
    2: { x: 1080, y: 110, r: 130, dir: 'NE' },
    3: { x: 1080, y: 190, r: 150, dir: 'NE' },
    4: null,
  },
  // Chart inset boxes per shot.
  chartBoxes: {
    1: { x: 795, y: 490, w: 460, h: 215 },
    3: { x: 795, y: 490, w: 460, h: 215 },
    4: { x: 120, y: 205, w: 450, h: 185 },
  },
  // Compass rose positions per shot.
  compass: { 1: { x: 1155, y: 390 }, 3: { x: 1155, y: 400 } },
  // AI backdrop: cropped so the moon sits at (320, 206) and the horizon at y 288.
  backdrop: { src: 'assets/sky-sea.jpg', moonX: 320, moonY: 206, horizonY: 288 },
};
