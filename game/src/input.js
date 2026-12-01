// Input: the live voyage. 2 docks at Copperlaw, 1 buys the cacao,
// Space sails on and fires, C dumps the crates, D closes the tally.
// WASD works the helm — heel answers at once, which is the whole game.
// Every helm touch is a wind read (READ THE WIND, capped at 5 a voyage).
// In a staged shot (?shot=N) keys are ignored: the frame stays frozen.
import { CANON } from './canon.js';
import { buyCacao, dumpCrates } from './cargo.js';
import { fireBroadside } from './cannon.js';
import { sfx } from './audio.js';

export function bindKeys(game) {
  window.addEventListener('keydown', (ev) => {
    if (game.staged) return;
    const st = game.state;
    const k = ev.key.toLowerCase();
    if (k === ' ' || k === 'enter') ev.preventDefault();
    if (st.phase === 'sail' && k === '2') {
      st.phase = 'port';
      st.enemyNm = 4.5;
      sfx.click();
    } else if (st.phase === 'port' && (k === '1' || k === '2' || k === '3')) {
      if (k === '1') {
        buyCacao(st);
        sfx.coin();
      } else {
        st.picked = k === '2' ? 'powder' : 'crew';
        sfx.click();
      }
    } else if (st.phase === 'port' && k === ' ') {
      // Sailing into the fight: the sloop hits first (−69 hull), the
      // wind veers W 18, Gullrest counts as the second port, and the
      // tired crew reloads in 4.1 s. Same numbers as the staged battle.
      st.phase = 'battle';
      st.hull = CANON.hullEnd;
      st.reload = CANON.reloadEnd;
      st.ports = CANON.portsVisitedEnd;
      st.windKt = 18;
      st.windDir = 'W';
      sfx.click();
    } else if (st.phase === 'battle' && k === 'c') {
      dumpCrates(st);
      sfx.bell();
    } else if (st.phase === 'battle' && k === ' ') {
      fireBroadside(st);
      sfx.cannon();
    } else if (st.phase === 'battle' && k === 'd') {
      st.phase = 'tally';
      st.gold = CANON.finalGold;
      sfx.coin();
    } else if ((k === 'a' || k === 'arrowleft') && st.phase !== 'tally') {
      st.heel = Math.max(5, st.heel - 1);
      st.windReads = Math.min(CANON.windReadsMax, (st.windReads || 0) + 1);
    } else if ((k === 'd' || k === 'arrowright') && st.phase !== 'tally') {
      st.heel = Math.min(25, st.heel + 1);
      st.windReads = Math.min(CANON.windReadsMax, (st.windReads || 0) + 1);
    }
    game.render();
  });
}
