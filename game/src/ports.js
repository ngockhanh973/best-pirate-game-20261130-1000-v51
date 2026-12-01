// Ports: six of them, one chart, one voyage.
// Copperlaw (home) → Marrow Cay → Gullrest → Saltpire → Wreckbell → Blacktide.
export const PORTS = [
  { id: 'copperlaw', name: 'COPPERLAW', x: 0.06, y: 0.78, note: 'Cheap cacao — load deep, sell far.' },
  { id: 'marrow', name: 'MARROW', x: 0.3, y: 0.42, note: 'Shallow cay, sharp reef.' },
  { id: 'gullrest', name: 'GULLREST', x: 0.58, y: 0.45, note: 'Next port of call.' },
  { id: 'saltpire', name: 'SALTPIRE', x: 0.9, y: 0.45, note: 'Salt and powder.' },
  { id: 'wreckbell', name: 'WRECKBELL', x: 0.42, y: 0.78, note: 'Where the crates went over.' },
  { id: 'blacktide', name: 'BLACKTIDE', x: 0.88, y: 0.82, note: 'Do not anchor after dark.' },
];

export const ROUTE = ['copperlaw', 'marrow', 'gullrest', 'saltpire'];

export function portById(id) {
  return PORTS.find((p) => p.id === id);
}

// Which port the gold ring circles on the chart, per shot (M3).
export function ringPortId(shot) {
  if (shot === 1 || shot === 2) return 'gullrest';
  return 'saltpire';
}
