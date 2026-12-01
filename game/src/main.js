// Boot: TIDEWRAKE. Canvas 1280×800, one state machine, four staged
// moments and one live voyage. The AI dusk backdrop loads under the
// vector sea; if it is late, the frame waits for it (800 ms at most),
// then paints and raises window.__shotReady for the camera.
import { CONFIG } from './config.js';
import { W, H } from './tokens.js';
import { freshState, ballastTonnes } from './state.js';
import { parseShot, shotState } from './shots.js';
import { drawFrame, shotForPhase } from './render.js';
import { bindKeys } from './input.js';
import { loadBackdrop, backdropReady } from './backdrop.js';
import { ledgerChecksOut } from './ledger.js';

const canvas = document.getElementById('sea');
const ctx = canvas.getContext('2d');
const { shot, seed } = parseShot();
const staged = new URLSearchParams(window.location.search).has('shot');

const game = {
  state: staged ? shotState(shot, seed) : freshState(),
  shot: staged ? shot : 1,
  seed,
  staged,
  render() {
    const s = staged ? this.shot : shotForPhase(this.state.phase);
    drawFrame(ctx, this.state, s, this.seed);
  },
};

loadBackdrop();
if (!ledgerChecksOut()) console.error('TIDEWRAKE: ledger does not add up');
bindKeys(game);

let ready = false;
function paint() {
  game.render();
  if (!ready) {
    ready = true;
    window.__shotReady = true;
    window.__game = game;
  }
}

function waitForBackdrop(t0) {
  if (backdropReady() || Date.now() - t0 > 800) {
    paint();
    if (!staged) {
      const tick = () => {
        game.state.time += 0.016;
        game.render();
        requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }
    return;
  }
  setTimeout(() => waitForBackdrop(t0), 50);
}
waitForBackdrop(Date.now());

// Probe surface for the measure script: real numbers, read off the state.
window.__probe = () => {
  const st = game.state;
  return {
    phase: st.phase,
    gold: st.gold,
    hull: st.hull,
    heel: st.heel,
    speed: st.speed,
    wind: `${st.windDir} ${st.windKt}`,
    reload: st.reload,
    cacao: st.cacao,
    powder: st.powder,
    crew: st.crew,
    kills: st.kills,
    ports: st.ports,
    enemyHull: st.enemyHull,
    ballast: ballastTonnes(st),
    windReads: st.windReads,
    dumped: st.dumped,
    struck: st.struck,
    ledgerOk: ledgerChecksOut(),
    shot: game.shot,
  };
};
