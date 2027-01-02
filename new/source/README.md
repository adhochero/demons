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
| Places, doors, the stick | `40-game.js`. Evening, night, the sunset in the house and the camera in scenes: `41-evening.js`. Rooms you can walk into: `42-church.js` |
| Moving, rolling, hugging | `43-moves.js` |
| Fights, every devil's attacks, the spells | `44-fight.js`, the second half of `48-devils.js` |
| Devils in the wild: where they live, who is sick and when | `45-wild.js`, `48-devils.js` |
| The mill, animals, the village and its people | `46`, `47`, `49` |
| Everything people say that isn't the story, and who can see her cast (`SEES`) | `50-talk.js` |
| Props, rooms and pictures for the story | `51-stage.js` |
| People who need something, and the list for each day (`plan_`) | `52-jobs.js`, `54e-jobs.js` |
| Gathering, brewing, his recipe book, her bag | `53-bag.js` |
| **The story** | `54a-tutor.js` (how the beginning is taught), `54b-tale.js` (helpers for scenes), `54c-road.js` (scene 1), `54d-part1.js` (scenes 2 to 5), `54f-run.js` (notes, the hunter's fire, the list for jumping to a part) |
| Gestures, the bar over a devil, the signs for the spells | `54g-hands.js` |
| Her familiars, what she wears, the start screen, what you hear, the map and her own book | `55` to `58` |

`voices/` is what people say. Every line in the game has been spoken, in a language that doesn't exist. `lines.txt` has all of them: which part, who, how, and the line. `speak.py` speaks the ones that are new (it needs the speech models that `tools/models.py` describes), `small.py` makes the little things like "hm" and a laugh, and `pack.py` puts everything together: the sound goes into `../voices/`, next to the page, and the list of it into `data/snd.say.json`. So when a line changes in `src/`, change it in `lines.txt`, too. Until it has been spoken, that person says another one of theirs that sounds about the same.

`world/` is how the new part of the map is drawn: `core.js` and `fill.js` place everything, `story_models.js` has the new church, the graveyard wall, the gravedigger's hut and the last lantern. It builds on the recorded world of the old version (`../../source/world`).

`tests/` has the players that go through the story by themselves: `play.py` (fast), `real.py` (with real touches), `again.py` (closes the page in the middle and opens it again), `old.py` (goes on with saves from the version before), `pics.py` and `shots.py` (pictures of single moments), `newlook.py` (the random look of a new game), `roads.py` (how often devils stand on a road), `cost.py` (what it costs to draw).

## A day

A day has a list. It's made in the morning and nothing new comes onto it once it's full. When all of it is done the evening comes, people say good night, and it stays evening until she's home. Inside, the sun goes down in the windows, and then it's night. What belongs to the night is on the list all day, but it can't be done before. The next day comes when she has slept. Nothing of this runs on a clock, see `DAY` in `41-evening.js`.
