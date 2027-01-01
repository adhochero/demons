# The new story: how this page is built

`../index.html` holds the whole game in one file. Change the files in here and put it together again:

```
python3 build.py ../index.html
```

That only needs Python 3. `src/` is joined in the order of the numbers, and whatever is in `data/` goes where `@@DATA:name@@` stands.

Her home is called The apothecary in the game. In the code it's the coven. The old version of the game, with the old story, is in the folder above and isn't touched by any of this. Its saves and the saves of this one don't know about each other (`demons2-…`).

## Where things are

| What | File in `src/` |
| --- | --- |
| The page itself and how everything looks that isn't 3D | `00-head.html` |
| Sounds, and the player for the recorded ones | `10-sound.js`, `20-page.js` |
| What is saved, all the sliders | `30-pack.js` |
| Light, colors, models, people, devils, effects | `31` to `39` |
| Places, doors, the stick | `40-game.js`. Evening, night and the camera in scenes: `41-evening.js`. Rooms you can walk into: `42-church.js` |
| Moving, rolling, hugging | `43-moves.js` |
| Fights, every devil's attacks, the spells | `44-fight.js`, the second half of `48-devils.js` |
| Devils in the wild: where they live, who is sick and when | `45-wild.js`, `48-devils.js` |
| The mill, animals, the village and its people | `46`, `47`, `49` |
| Everything people say that isn't the story, and who can see her cast (`SEES`) | `50-talk.js` |
| Props, rooms and pictures for the story | `51-stage.js` |
| People who need something | `52-jobs.js`, `54e-jobs.js` |
| Gathering, brewing, his recipe book, her bag | `53-bag.js` |
| **The story** | `54a-tutor.js` (how the beginning is taught), `54b-tale.js` (helpers for scenes), `54c-road.js` (scene 1), `54d-part1.js` (scenes 2 to 5), `54f-run.js` (notes, the hunter's fire, the list for jumping to a part) |
| Gestures, the bar over a devil, the signs for the spells | `54g-hands.js` |
| Her familiars, what she wears, the start screen, what you hear, the map and her own book | `55` to `58` |

`world/` is how the new part of the map is drawn: `core.js` and `fill.js` place everything, `story_models.js` has the new church, the graveyard wall, the gravedigger's hut and the last lantern. It builds on the recorded world of the old version (`../../source/world`).

`tests/` has the players that go through the story by themselves: `play.py` (fast), `real.py` (with real touches), `again.py` (closes the page in the middle and opens it again), `pics.py` (pictures of single moments).
