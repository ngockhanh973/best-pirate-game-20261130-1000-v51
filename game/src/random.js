// Deterministic dice: one seed per shot, so every render matches the last.
// procedural-gen rule: ONE stream per system, derived from the shot seed
// by hashing the system tag — adding a decoration roll in one system must
// never reshuffle another system's layout.
export function mulberry32(seed) {
  let a = seed >>> 0;
  return function next() {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Child stream for one system: FNV-1a over the tag, mixed into the seed.
export function childRng(seed, tag) {
  let h = 0x811c9dc5;
  for (let i = 0; i < tag.length; i++) {
    h ^= tag.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return mulberry32((seed >>> 0) ^ (h >>> 0));
}

export function range(rng, lo, hi) {
  return lo + rng() * (hi - lo);
}

export function pick(rng, list) {
  return list[Math.floor(rng() * list.length)];
}

// Value noise in 1-D: a lattice hashed from the seed, smoothstep between
// lattice points. Used for wave heights and cloud drift — continuous,
// deterministic, and different per system because the seed is derived.
function lattice(seed, i) {
  let h = (seed ^ Math.imul(i, 0x9e3779b1)) >>> 0;
  h = Math.imul(h ^ (h >>> 15), 0x85ebca6b);
  h ^= h >>> 13;
  return ((h >>> 0) / 4294967296) * 2 - 1;
}

export function valueNoise1(seed, x) {
  const i = Math.floor(x);
  const f = x - i;
  const a = lattice(seed, i);
  const b = lattice(seed, i + 1);
  const u = f * f * (3 - 2 * f);
  return a + (b - a) * u;
}
