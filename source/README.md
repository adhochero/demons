# How the page is built

The site shows one file, `../index.html`. It holds the whole game, with the world and the coven packed into it, so it isn't meant to be edited by hand. Change the files in here and build it again.

## You need

- Python 3 with `numpy`, `opencv-python` and `playwright` (then `playwright install chromium`)
- Node and `npm install` in this folder
- `gcc`, only for changes inside the coven

## Build

| What changed | Files | Then run |
| --- | --- | --- |
| Rules, movement, fights, places | `page/game.py`, `base.html` | `./build.sh` |
| Devils in the wild: where they live, what they do, how they take to her | `page/wild/` | `./build.sh` |
| The people of the village: how they look, where they go, what they do | `page/wild/folk.js`, `page/wild/town.js` | `./build.sh` |
| The first five minutes: the old witch, the boat, what you learn and in which order, and what she says | `page/tutor.py`, `page/wild/tutor.js`, `elder.js`, `props.js`, `page/ui/tutor.css`, `tutor.html` | `./build.sh` |
| The small quests: who had a fright, where, and what they say | `page/asks.py`, `page/wild/ask.js`, `page/wild/lines.js` | `./build.sh` |
| What moves by itself: animals, water, flames, signs, the pot in the coven | `page/lively.py`, `page/wild/wind.js`, `beasts.js`, `herd.js`, `brew.js` | `./build.sh` |
| Bars, grimoire and map | `page/screen.py`, `page/ui/` | `./build.sh` |
| How the world or the coven is drawn on screen | `page/build.py`, `page/rt_*.js` | `./build.sh` |
| The world outside | `world/core.js` (ground, roads, water), `world/fill.js` (what stands where), `world/town.js`, `world/kit.js`, `world/houses.js`, `world/props*.js` (models) | `./rebuild-world.sh` |
| The inside of the coven | `world/room.js`, `world/room2.js`, light strengths in `world/light/mix.json` | `./rebuild-coven.sh` |

`build.sh` takes a few seconds, `rebuild-world.sh` about a minute and `rebuild-coven.sh` about 5 minutes. All three write `../index.html`, or another file if you name one.

## How it fits together

- `base.html` is the game as it was before the big world. It still holds the characters, the devils, the fights and the controls. `page/build.py` takes it and swaps in the world, the coven, `page/game.py` and `page/screen.py`, then `page/steady.py`, which makes it play the same at any frame rate, then `page/fear.py` with the berserk devils and the hugs, `page/death.py`, which makes Death one of the devils out there, `page/beside.py`, which keeps the one that goes along with her as big as it is in the wild, `page/feel.py` with small things that were tuned after playing on a phone, `page/witch.py`, which gives the witch the look and the faces she has now, `page/folk.py` with the people of the village, `page/fierce.py`, which makes the fights last and hit back, `page/circle.py` with what comes after a fight: a circle, a hug and the binding, or a slash, `page/talk.py` with talking to people, `page/mill.py` with the first quest, and at the end `page/lively.py` with everything that moves by itself.
- The world is worked out ahead of time. `world/wbuild.py` makes a draft page, `page/cook_make.py` and `page/cook2.py` write down everything it places, and `page/pack.py` packs that into `page/world.bin`.
- The coven's light is worked out ahead of time by `world/light/bake.c`, and `page/pack_room.py` packs the room into `page/coven.bin`.
- The spot you mark on the map, the shortest way there and the lights that lead you are in `page/ui/guide.js`. It gets the ground from `survey()` in `page/rt_b.js`.
- Small things are only there to look at, she walks straight over them. Outside they are named in `SMALL` in `page/cook2.py`, inside the coven they are the ones made inside `soft()` in `world/room2.js`.
- If a place moves, also change its name spot in `page/game.py` (`PLACES`), its devils (`HOMES` in `page/wild/main.js`) and its drawing on the map in `page/ui/map.js`. Rivers, roads and trees on the map follow by themselves.

## Devils in the wild

Every group has a home, a piece of country it keeps to. They only exist while she is within about 50 metres, otherwise their bodies are used by others.

- `main.js` has the homes (`HOMES`), how each kind walks, runs and helps its friends (`NATURE`), and the words the habits are written in (`go`, `face_`, `leap`, `hold`, `stroll`, `sleep`).
- `poses.js` has the poses. A pose is a few extra turns on top of what the body in `base.html` does anyway.
- `habits.js` has what each kind does by itself. A habit is a short script: walk there, take this pose, wait, take that one. The number in front says how often it comes up.
- `together.js` has what a group does together: roaming, tag, a quarrel, sleeping in a heap, a show, a fencing match.
- `live.js` has how they take to her: from far off (`CURIOUS`), close by (`MEET`), and when she attacks one (`hit`: who joins, who runs, three at most).
- `fear.js` has the berserk ones, `smoke.js` the smoke they are covered in, `hug.js` the hugs. `page/fear.py` puts all three into the game.
- `beside.js` has the one that goes along with her. `page/beside.py` puts it in.

Out of places that are equally good they mostly take one she can see (`shown`), so there is something to watch on a small screen too. They have their own dice, so a fight never depends on what goes on around it.

## The witch

`page/wild/witch.js` has her model, `page/witch.py` puts it in and decides which face she makes.

- All her colors are in `WITCH` at the top, so another scarf, hair or eye color is one line.
- She has five faces on one sheet: calm, blink, set on something (locked on or casting), hurt (hit, knocked down or out of breath) and happy (hugging). They are drawn with the devils' brushes. `eyeW` is her eye: wider than tall, with a lid that cuts straight across the top like theirs, about .26 of the head wide and .22 high.
- The front of her head goes straight down (`HR`), so her eyes and mouth sit on the front of it and not on the underside. It leans back a little and the brim lifts in front, so you see her face from the game's camera. When she's turned away from it she holds her head straight (`lean`), so from behind the hat still stands up.
- Keep the scarf a different color from her skin. In cream it runs into her face on a phone.
- Her joints are where they always were, so everything in `pose()` still fits.

## The people of the village

`page/wild/folk.js` has what they look like, `page/wild/town.js` what they do all day.

- They have the witch's head, eyes and paint, but they are round where she and the devils have points. Nobody wears a uniform and nobody matches, any of them could end up in the priest's crowd. Each one has a hint of what they are afraid of: the baker's mustache is half singed, the seamstress's pins look like a spider.
- `FOLK.make(kind, mob)` makes one. `mob` is `'torch'` or `'fork'` and only for when they come as a mob, they don't carry those around otherwise.
- `WHO` in `town.js` is the list of people: how they walk (`gait`), which devil they are afraid of (`fear`) and their `day`, the places they go to. A place is where they stand, where they look, what they do there (`ACT`), for how many seconds, and the street corner next to it. They mostly pick a place close by. Places where they face the camera are best, that way you see their faces.
- `NODES` and `LINKS` are the street corners and which ones you can walk between. Run `tests/ways.py` after a change there or in the village.
- They step aside in time when she comes through (`dodge`), so she never bumps into anybody. If she runs at them they get a fright. They look up when she stops by, wave once in a while and when you tap them. The priest only nods.
- The devil at her side scares them, the one made of their own fear from further off (`threat`). They get used to it while it's around (`used`), and slowly forget again when it's gone.
- Two who stand side by side talk to each other (`mate`).
- Their bodies are made the first time she goes outside, while the screen is dark (`arrive`). They have their own dice, so a fight never depends on what goes on in the village.

## Talking to people

`page/wild/talk.js` has how it works, `page/wild/lines.js` what they say, `page/ui/talk.css` and `talk.html` the speech box.

- A tap on somebody (`TALK.ask`): she walks to a spot next to them where you can see both faces (`place`), they turn to each other, the camera comes closer, and the box opens. If something is in between, like a fence, they talk across it. The thumb stops it before it has begun, the seal at any time, and so does a berserk devil.
- A talk is a list of lines: what they say, how they look while they say it (`happy`, `scared`), and, if she can answer, the answers with what each one leads to. Keep them short, they have to fit on a small phone. `tests/talk_test.py` checks that.
- `LINES.of` picks the talk: a small quest first, then the big one, then news (`NEWS`, each heard once), then small talk in turn (`SMALL`).
- `LINES.about` puts a bubble with a picture over somebody who has something on their mind. `LINES.waits` keeps them where you'll find them.
- The devil at her side stands further back while they talk (`chat` in `beside.js`). Somebody who is afraid of exactly that devil won't talk, and a message says why.

## The first quest: the mill

`page/wild/mill.js` has what happens there, `page/wild/web.js` the wheel, the webs, the sacks and the silk, `page/wild/scarf.js` the scarf in another color.

- `sv.mill` is where it stands: 0 the seamstress hasn't asked yet, 1 she has, 2 the Spider is itself again and cleans up, 3 the witch has the silk, 4 it's a scarf. A game that was saved at 2 goes on at 3.
- Below 2, the Spider that is berserk is always the one that lives near the mill, and it rages in front of the mill (`den`), whether she has been asked for help or not. When she gets there for the first time, she stops and the camera shows the mill for a moment.
- Once it's calm again, after a slash or after the hug, it cleans up (`tidy`): it pulls in its webs one by one, the sacks go next to the door, the wheel breaks loose, and it brings her the silk. Whatever interrupts it, she gets the silk in the end (`finish`).
- The wheel (`WHEEL` in `web.js`) strains against the webs a little (`held`). When the last web is off it breaks loose with a splash (`burst`), fast at first, and the camera stays on it until you've seen it turn.
- `LINES.brave`: from then on the seamstress doesn't run from the Spider any more.
- To play it again: add `?tune` to the address and pick "The mill quest, all over" from the list.

## The first five minutes

`page/wild/tutor.js` (`TUTOR`) has how it goes and what the old witch says, `page/wild/elder.js` what she looks like, `page/wild/props.js` her boat, her luggage and the fence, and `page/tutor.py` puts it all in.

- It's a list of twelve parts (`PARTS`), each a script that goes on until you've done what it is about: the boat, the dock and the map, walking and running, Fangs and rolling, four spells on pumpkins, what you're afraid of, the devil on the bridge, the front door, the coven, the square, the priest, the goodbye.
- `sv.tut` is the part you're in, 99 means it's over. It's saved with everything else, and after a reload it goes on at the start of that part. A game that already has something in it never sees any of this.
- It begins with the first picture (`boot`, called by `frame`), so nothing in here runs in the tests unless they start it themselves.
- While a new game loads there's only the word Loading on the screen. The little script at the top of `page/ui/tutor.html` sees to that (`fresh`).
- What isn't in `has` isn't on the screen and doesn't work yet (`no('stick')`, `no('s0')`, `no-map` and so on for the page). `give` brings it in.
- `hint(words, how)` shows what to do next and a hand that does it (`SHOW`). It's gone as soon as you've done it (`done`). A tap goes to what the hint is about first (`tap`), and a circle can start right next to the thumbstick (`draws`).
- At the fence you lock on first, and only then is there a spell to cast (`drill`, `bare`). The spells do the same to a pumpkin as to a devil: a Blast also hits what's close by, a Hex slows it down, and nothing is too big for a Bolt.
- She walks along `ROAD` a few steps ahead of you and waits when you fall behind (`led`). `along(metres, lines)` takes you to a spot on it and says things on the way, `shout` is said in passing, `chat` is a proper talk. If a road between the docks and the coven moves, `python3 page/road.py` prints it again.
- `guest` puts in a devil that is only there for this. The one on the bridge has less health, does half the damage and never goes wild (`soft`, `easy`), and if you go down she helps you up (`down`, `up`). The devils that live along the way stay out of it (`clear`).
- Tap her any time to tell her you know the rest (`skip`).
- To play it as a new player, add `?new` to the address. That game has a drawer of its own (`demons-new`), so your own one stays as it is. It starts over every time you open the address, and goes on after a reload. With `?tune&new` the "Go to" list has every part of it.

## The small quests: somebody had a fright

`page/wild/ask.js` (`WORRY`) has how they go, `FRIGHT` in `page/wild/lines.js` what people say, and `page/asks.py` puts them in.

- They start once the mill turns again, one at a time. Somebody was somewhere and something came after them: usually one of the berserk devils (`begin` picks it, the nearer ones more often), now and then something that wasn't a devil at all (`NOT`: a goose, the scarecrow, a cat, the washing).
- She never just knows about it. Outside they tell her in the village, with a bubble of smoke over their head. While she's at home they may come and wait outside the coven (`STEPS`, `TOWN.send` and `TOWN.back`).
- `sv.worry` is where it stands: 0 they want to tell her, 1 she'll have a look, 2 it's taken care of and they want to hear about it. It's saved with everything else, and as long as somebody waits for her, that devil stays in the same home (`den`).
- The smoke on the map is only there for what she knows about (`known`): somebody has told her, or she has seen it herself.
- Whatever wasn't a devil has a spot it's best seen from (`s`), the lights end there, and she says what it is once it's in full view (`sees`).
- Nobody tells her about the devil they're afraid of themselves, they wouldn't get close enough. Half of them let go of it once they hear it was only scared, the others stay unsure (`back`).
- For testing: add `?tune` to the address and pick "A small quest, the next one" from the list.

## What moves by itself

`page/lively.py` puts it in. All of it goes by the clock, so it is as fast on a slow phone, and it has its own dice, so a fight never depends on it.

- `page/wild/wind.js` has how far each thing moves. Every corner of a model has a number for it (`s`), in metres. Above 0 it's the wind: lily pads, boats, banners, awnings, shop signs. Below 0 it's a flame if it glows and foam if it doesn't, and `RUNS` is water that runs, like in the fountain and the waterfalls. Their strokes are painted in `page/lively.py`.
- The animals are in the list of things in the world, and `LIVES` in `beasts.js` keeps them from being built into the ground. Where `world/fill.js` puts one is its home. It stays around there, and walks back when it was chased away.
- `page/wild/beasts.js` has what they are made of: which corners hang on which joint, counted in the order they were modelled. After a change to an animal in `world/props*.js` these numbers have to be counted again, `tests/herd_test.py` says when they don't add up. All that are near her are drawn as one mesh.
- `page/wild/herd.js` has what they do. Like a devil's habit it's a short script (`DO`): graze, look up, a few steps, lie down. They make way for her (`away`), sheep and hens run when she runs, and geese hiss at her for a moment first. Nobody ever stops her.
- `page/wild/brew.js` has the pot in the coven: the brew that turns, the bubbles that swell and burst, the fire under it and the flames of the candles. In the room they are baked in, so `page/roomparts.py` finds them by where they are and they are drawn on their own. If the pot, a candle or the cat moves in `world/room.js`, look at the places in there too. The cat is in `herd.js` (`mog`).

## Berserk devils and hugs

- One devil of each kind is berserk at any time (`darken`). It keeps to its own spot in its home (`DENS`), runs about in a panic (`fury`), and goes for her when she comes within `GOES` metres. The calm ones can't be hurt, spells pass them by.
- Wisps are fear, and they are only there to be seen. They come off a devil when she saves it and pour into her. Nobody counts them, and nothing costs any.
- The more fear is on a berserk one, the more wisps go round it, six at most (`soot` in `PERK` is how many come off it). Worn out, it shows one sign: a circle if she has none like it yet, a slash if she has. Both take the smoke off. After a slash it stays where it is and is itself again (`freed`, `thanks`), and from then on it knows her (`h.friend`, `greet`). After a circle she hugs it, it takes a step back, the binding plays, and it goes along with her, or ahead to the coven if somebody is with her already (`page/circle.py`, `page/wild/circle.js`). As long as others are still after her, the circle isn't there. Either way it takes 60 to 110 seconds until the next one of that kind goes berserk, somewhere else (`eased`).
- There is only one Death. It lives in front of the old ruin, takes about twice as long to wear out, and goes berserk again after about seven minutes. While it lives with her, nobody else moves in there (`out` in `main.js`).
- When one attacks, the fear can jump over to its friends (`caught`). If she runs, they calm down again, and it goes back to its spot, still berserk.
- The smoke on the map is `chartFear` in `page/fear.py`, and only what she knows about is on it (see the small quests). The dark wisps that fly past her towards the nearest one are `flowStep`.
- A tap on a calm devil is a hug (`HUG.tap`): one in the wild comes to her, one at home hops down to her, and the one that goes along with her turns round to her. `WAY` has how long it lasts and how she holds it, the `hug` poses are in `poses.js`, and `MORE` has what else happens. The thumb ends it.

## What makes a fight hard

`page/fierce.py` has how much each devil can take and the trick it only does once it has gone wild (`wild`). `page/wild/fierce.js` has the rest.

- While a devil winds up, its mark follows her, and then it stays put (`LOCK`). From there on nothing about it changes any more, and there is always enough time to get out.
- Now and then it aims at where she'll be if she keeps walking like that (`ahead`, `whereTo`). So going round and round isn't enough, she has to stop or turn. Quick attacks never do that, nobody could react to it.
- Its slam comes closer while it winds up (`walk`).
- Worn down to half, a berserk one goes wild (`enrage`): it roars, more smoke comes off it, and its bar turns red. From then on it rests less, is a little quicker, sometimes attacks again right away, and uses its trick.
- A friend that only caught the fear can take half as much and doesn't go wild.
- All of it is on three sliders in the Tune panel: Devil health, How often they aim ahead of you, and Go wild when worn down to. With the last two at 0 they fight exactly like in `base.html`, which is what `fight.py` checks.
- `tests/duel.py` lets somebody play who circles, swipes, sees the marks a moment late and misses one now and then. It says how long each fight lasts and what it costs her. With a companion most take 15 to 25 seconds, Fangs about 10 and Death a bit more than a minute.

## The one that goes along with her

- It is as big as it is in the wild (`WIDE` is half as wide as it looks), so it must never be in the way. Outside it picks the best place around her a few times a second (`pick`): beside her and a little behind, not between her and the camera (`hides`), with room for it (`crowd`), and without walking through her (`round`). Where it's narrow it goes behind her in single file.
- How far off it stays: `APART` out in the country, `TIGHT` where there is no room for that, `HOME` in the coven, all measured from its side to the middle of her. Up and down the screen it's a bit more (`off`), because the camera looks down at a slant and makes that look shorter.
- When something is in between, it goes the way she walked (`way`).
- At home there is a small map of where it can walk (`explore`). It takes a free place near her (`choose`) and stays there until she is a few steps away, comes close or goes down the stairs. Then it walks after her, and it's only set down next to her if it can't keep up. Up a ladder she goes alone.
- None of them shows that its move is ready. When a hit is about to land, the Bear jumps round her and in between (`leap`). The hit is blocked at once, not when it lands.

## The same at every frame rate

- The game moves in steps of about 1/60 of a second. If a picture takes longer, `frame()` takes several steps for it (`stepsIn`), so a phone with 30 pictures a second plays like one with 60. Below 10 a second the game slows down instead of jumping.
- Whatever moves uses `dt`. Whatever closes a share of a gap uses `share(k,dt)`, where `k` is the share in 1/60 of a second. Whatever happens by chance happens so many times a second: `Math.random()<30*dt`, never `Math.random()<.5`.
- A timer that repeats adds its time (`t+=.5`) instead of starting over (`t=.5`), so nothing gets lost in between.
- Taps and flicks go by the time the finger did it (`when`), not by when the game got round to it.

## Checks

Run these from `tests/`, with the page as the first argument, for example `python3 fight.py ../../index.html`.

- `fight.py` every devil fights exactly as in `base.html` when the two sliders that make it harder are at 0, `duel.py` how long the fights last and what they cost her
- `reach.py`, `bridges.py`, `door.py`, `wander.py`, `run.py` walking around the world and the coven (`reach.py`, `bridges.py` and `run.py` need `rebuild-world.sh` to have run once)
- `wild_test.py` watches every home for a while and looks for anything wrong, `wild_fight.py` who joins in and who runs when she attacks one, `alive.py` how often a devil is in sight
- `fear_test.py` a berserk devil of every kind from the first smoke to the way home, `hug_test.py` hugs with a real finger, outside, at home and with the one that goes along with her, `circle_test.py` the circle, the hug and the binding with all ten kinds, and everything that can get in the way of it
- `face_test.py` checks that her face follows what happens to her
- `talk_test.py` talks to everybody with a real finger and tries to get in the way of it, `mill_test.py` plays the first quest from the first word to the scarf, and with `edge` at the end everything that can interrupt it
- `tutor_test.py` plays the first five minutes from the boat to the goodbye with each of the three fears. `small` and `wide` on other screens, `rates` at other frame rates, `edge` everything nobody is supposed to do: closing every talk, wandering off, going down, leaving in the middle, starting over in any part. `tutor_real.py` plays the beginning in real time, exactly as published, and `tutor_film.py` makes a sheet of pictures of all of it
- `ask_test.py` plays the small quests from the first word to the last, all thirteen kinds, with a real finger. `small` on the smallest phone, `edge` everything that can get in between, `around` whether you can see what it was, whichever way she comes from
- `herd_test.py` a few minutes with the animals at 20, 30, 60 and 120 pictures a second: do they stay where they belong, do they make way, does she get through as fast as without them
- `town_test.py` a few minutes in the village at 20, 60 and 120 pictures a second: does everybody get around, do they make way, do they run from the right devil and come back. `ways.py` checks the streets and the places they stand at
- `beside_test.py` walks her around with each devil at her side and measures whether it falls behind, stands inside her or hides her
- `stick.py` whether a thumb can sprint in every direction before it runs off the screen, on eight sizes of phone
- `smalls.py` small things don't stop her, big things do (needs `rebuild-world.sh` to have run once)
- `rates.py` the same actions at 120, 60, 30 and 20 pictures a second and with hiccups, `loop.py` the same from the finger on, `runes.py` the slash and the circle
- `uireal.py`, `uifight.py` the screen, with real touches and in a fight
- `pagesheet.py`, `uisizes.py`, `look.py`, `inlook.py`, `docpics.py` pictures
- `perf.py` start-up time and how much is drawn
