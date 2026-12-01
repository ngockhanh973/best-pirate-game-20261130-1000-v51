// Voyage state: one machine drives the HUD, the shots and the live keys.
// Phases: sail -> port -> battle -> tally. Staging (?shot=N) jumps straight in.
import { CANON } from './canon.js';

export function freshState() {
  return {
    phase: 'sail',
    gold: CANON.startGold,
    hull: CANON.hullStart,
    heel: CANON.heelStart,
    speed: CANON.speedStart,
    windKt: CANON.windStartKt,
    windDir: CANON.windStartDir,
    reload: CANON.reloadStart,
    cacao: CANON.cacaoStart,
    powder: CANON.powderStart,
    crew: CANON.crew,
    kills: CANON.killsStart,
    ports: CANON.portsVisitedStart,
    enemyHull: 100,
    enemyNm: CANON.enemyStartNm,
    picked: null,
    dumped: false,
    struck: false,
    sailed: false,
    windReads: 0,
    time: 0,
  };
}

export function applyShot(st, shot) {
  if (shot === 1) {
    st.windReads = 1;
    return st;
  }
  if (shot === 2) {
    st.phase = 'port';
    st.enemyNm = CANON.enemyPortNm;
    st.picked = 'cacao';
    st.windReads = 2;
    return st;
  }
  if (shot === 3) {
    st.phase = 'battle';
    st.gold = CANON.afterPrizeGold;
    st.hull = CANON.hullEnd;
    st.heel = CANON.heelAfterDump;
    st.speed = CANON.speedAfterDump;
    st.windKt = CANON.windEndKt;
    st.windDir = CANON.windEndDir;
    st.reload = CANON.reloadEnd;
    st.cacao = CANON.cacaoEnd;
    st.powder = CANON.powderEnd;
    st.kills = CANON.killsEnd;
    st.ports = CANON.portsVisitedEnd;
    st.enemyHull = CANON.enemyHullEnd;
    st.dumped = true;
    st.struck = true;
    st.windReads = 3;
    return st;
  }
  st.phase = 'tally';
  st.gold = CANON.finalGold;
  st.hull = CANON.hullEnd;
  st.heel = CANON.heelAfterDump;
  st.speed = CANON.speedAfterDump;
  st.windKt = CANON.windEndKt;
  st.windDir = CANON.windEndDir;
  st.reload = CANON.reloadEnd;
  st.cacao = CANON.cacaoEnd;
  st.powder = CANON.powderEnd;
  st.kills = CANON.killsEnd;
  st.ports = CANON.portsVisitedEnd;
  st.enemyHull = CANON.enemyHullEnd;
  st.dumped = true;
  st.struck = true;
  st.windReads = 3;
  return st;
}

// Quests: derived from real state, never from a label. A quest is done
// when the voyage actually did it — reached Gullrest, dumped the crates,
// sank the sloop.
export function questList(st) {
  return [
    { label: 'REACH GULLREST', done: st.ports >= 2 },
    { label: 'DUMP CARGO', done: st.dumped },
    { label: 'SINK THE SLOOP', done: st.kills >= 1 },
  ];
}

export function questsDone(st) {
  return questList(st).filter((q) => q.done).length;
}

export function ballastTonnes(st) {
  return st.dumped ? CANON.ballastEnd : CANON.ballastStart;
}

export function ballastPct(st) {
  return Math.round((ballastTonnes(st) / CANON.ballastMax) * 100);
}
