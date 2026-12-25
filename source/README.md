# How the page is built

The site shows one file, `../index.html`. It holds the whole game, with the world and the coven packed into it, so it isn't meant to be edited by hand. Change the files in here and build it again.

## You need

- Python 3 with `numpy`, `opencv-python` and `playwright` (then `playwright install chromium`)
- Node and `npm install` in this folder
- `gcc`, only for changes inside the coven

## Build

| What changed | Files | Then run |
| --- | --- | --- |
| Rules, movement, fights, places, where devils live | `page/game.py`, `base.html` | `./build.sh` |
| Bars, grimoire, map and jar | `page/screen.py`, `page/ui/` | `./build.sh` |
| How the world or the coven is drawn on screen | `page/build.py`, `page/rt_*.js` | `./build.sh` |
| The world outside | `world/core.js` (ground, roads, water), `world/fill.js` (what stands where), `world/town.js`, `world/kit.js`, `world/houses.js`, `world/props*.js` (models) | `./rebuild-world.sh` |
| The inside of the coven | `world/room.js`, `world/room2.js`, light strengths in `world/light/mix.json` | `./rebuild-coven.sh` |

`build.sh` takes a few seconds, `rebuild-world.sh` about a minute and `rebuild-coven.sh` about 5 minutes. All three write `../index.html`, or another file if you name one.

## How it fits together

- `base.html` is the game as it was before the big world. It still holds the characters, the devils, the fights and the controls. `page/build.py` takes it and swaps in the world, the coven, `page/game.py` and `page/screen.py`.
- The world is worked out ahead of time. `world/wbuild.py` makes a draft page, `page/cook_make.py` and `page/cook2.py` write down everything it places, and `page/pack.py` packs that into `page/world.bin`.
- The coven's light is worked out ahead of time by `world/light/bake.c`, and `page/pack_room.py` packs the room into `page/coven.bin`.
- The spot you mark on the map, the shortest way there and the lights that lead you are in `page/ui/guide.js`. It gets the ground from `survey()` in `page/rt_b.js`.
- Small things are only there to look at, she walks straight over them. Outside they are named in `SMALL` in `page/cook2.py`, inside the coven they are the ones made inside `soft()` in `world/room2.js`.
- If a place moves, also change its name spot in `page/game.py` (`PLACES`), its devils (`haunts`) and its drawing on the map in `page/ui/map.js`. Rivers, roads and trees on the map follow by themselves.

## Checks

Run these from `tests/`, with the page as the first argument, for example `python3 fight.py ../../index.html`.

- `fight.py` every devil fights exactly as in `base.html`
- `reach.py`, `bridges.py`, `door.py`, `wander.py`, `run.py` walking around the world and the coven (`reach.py`, `bridges.py` and `run.py` need `rebuild-world.sh` to have run once)
- `smalls.py` small things don't stop her, big things do (needs `rebuild-world.sh` to have run once)
- `uireal.py`, `uifight.py` the screen, with real touches and in a fight
- `pagesheet.py`, `uisizes.py`, `look.py`, `inlook.py`, `docpics.py` pictures
- `perf.py` start-up time and how much is drawn
