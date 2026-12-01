# TIDEWRAKE — LANTERNDUSK

[![make.fun](https://make.fun/badge/best-pirate-game-20261130-1000.svg)](https://make.fun/c/best-pirate-game-20261130-1000)
[![rank](https://make.fun/badge/best-pirate-game-20261130-1000/ngockhanh973/best-pirate-game-20261130-1000-v51/rank.svg)](https://make.fun/c/best-pirate-game-20261130-1000)
[![reward](https://make.fun/badge/best-pirate-game-20261130-1000/ngockhanh973/best-pirate-game-20261130-1000-v51/reward.svg)](https://make.fun/c/best-pirate-game-20261130-1000)

A complete pirate game for the [best-pirate-game-20261130-1000](https://make.fun/c/best-pirate-game-20261130-1000) bounty on make.fun. One voyage, four moments: sail, port, battle, tally.

## The game

You captain the brig **BRINE MERIDIAN** under Captain Ilsa Karrow, sailing out of Copperlaw Reach across a charted dusk sea. The twist is ballast: **cargo is weight, weight is heel, and heel bends your guns**.

- **Sail** — heel 14°, speed 9.2 kn, wind NW 14 kt. The cannon arc bends with the heel and misses the CRIMSON SLOOP. A storm brews NE, gusts 26 kt. Gullrest waits ahead.
- **Port** — pick 1 of 3: CACAO +12 crates (−180 g, heel 14° → 20°, speed 9.2 → 7.8 kn), POWDER +8 kegs, or CREW +6 hands. Every tradeoff is priced before you pay.
- **Battle** — the sloop hits first (−69, hull 31%). Dump 6 crates overboard and the guns level: heel 20° → 9°, speed 7.8 → 8.4 kn. The broadside strikes twice (−29 ×2), the prize is 1,400 g.
- **Tally** — the ledger adds up in public: 1,240 − 180 + 1,400 + 640 − 240 = **2,860 g**. New best. Pick the next voyage: north, east, or south.

The storm is a threat you can see — black cloud, slanting rain, lightning — not a number on a gauge. The dusk backdrop (teal sea, cratered amber moon, moon road) was generated with Scenario and ships as a local file; every label is drawn by code.

## How to play

Open `game/index.html` in a desktop browser (or `node serve.ts` and visit `http://localhost:8080`). No network request, no build step.

| Key | Action |
| --- | --- |
| `2` | Dock at Copperlaw Reach |
| `1` / `2` / `3` | Buy CACAO / POWDER / CREW in port |
| `Space` | Sail on · fire broadside |
| `C` | Dump cargo to level the guns |
| `D` | Close the tally |
| `W` / `A` / `S` / `D` | Work the helm (heel answers at once) |

Staged shots for the screenshots: `game/index.html?shot=1` … `?shot=4` (add `&seed=51`).

## Files

- `game/` — the playable game as static files (`index.html` + `src/` modules + `assets/sky-sea.jpg`)
- `screenshots/` — four real renders of the game's own code
- `main.ts` — copies `game/` + `screenshots/` and writes `dossier.json` with the vendored make.fun library
- `vendor/makefun-game.ts` — the kit's library, byte-identical

## License

MIT. See `LICENSE`.
