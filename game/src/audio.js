// Audio: all sound is synthesized — no files, no network.
// Cannon boom (noise burst + low sine), wreckbell (struck triangle),
// coin (two bright pings), click (short blip). Silent until a key is
// pressed; headless shot mode never touches the context.
let ctx = null;

function ac() {
  if (ctx) return ctx;
  try {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
  } catch {
    return null;
  }
  return ctx;
}

function tone(freq, dur, type, gain, when = 0) {
  const c = ac();
  if (!c) return;
  const o = c.createOscillator();
  const g = c.createGain();
  o.type = type;
  o.frequency.value = freq;
  g.gain.setValueAtTime(gain, c.currentTime + when);
  g.gain.exponentialRampToValueAtTime(0.001, c.currentTime + when + dur);
  o.connect(g);
  g.connect(c.destination);
  o.start(c.currentTime + when);
  o.stop(c.currentTime + when + dur + 0.05);
}

export const sfx = {
  cannon() {
    const c = ac();
    if (!c) return;
    const len = c.sampleRate * 0.5;
    const buf = c.createBuffer(1, len, c.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len);
    const src = c.createBufferSource();
    src.buffer = buf;
    const g = c.createGain();
    g.gain.value = 0.5;
    src.connect(g);
    g.connect(c.destination);
    src.start();
    tone(70, 0.4, 'sine', 0.5);
  },
  bell() {
    tone(880, 0.5, 'triangle', 0.25);
    tone(1320, 0.4, 'triangle', 0.15, 0.08);
  },
  coin() {
    tone(988, 0.12, 'sine', 0.2);
    tone(1319, 0.2, 'sine', 0.2, 0.09);
  },
  click() {
    tone(440, 0.06, 'square', 0.08);
  },
};
