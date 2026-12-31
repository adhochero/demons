# How the page is built

The site shows one file, `../index.html`. It holds the whole game, with the world and the coven packed into it, so it isn't meant to be edited by hand. Change the files in here and build it again.

Her home is called The apothecary in the game. In the code, in the names of files and in these notes it's still the coven.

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
| How it begins: the boat, the farmer, the Fangs, slow motion, the hunter, and everything you learn the first time it comes up | `page/tutor.py`, `page/wild/tutor.js`, `hunter.js`, `burn.js`, `props.js`, `page/ui/tutor.css`, `tutor.html` | `./build.sh` |
| The story after the first day: her place, gathering and brewing, the people she helps, the church, the girl, the ruin and how it ends | `page/story.py`, `page/story_tutor.py`, `page/tale/` | `./build.sh` |
| What came up while playing the story: magic only in a fight, several at once, one circle is enough, close to going down | `page/tuned.py` | `./build.sh` |
| Her job: brewing, gathering, the recipe book, the people who need something | `page/job.py`, `page/tale/bag.js`, `jobs.js`, `story7.js` | `./build.sh` |
| Walls and roofs that open up around whoever is behind them | `page/walls.py`, `page/tale/walls.js` | `./build.sh` |
| When she goes down: the hunter's fire, and what she had picked | `page/camp.py`, `page/tale/camp.js`, `lose` in `page/tale/bag.js` | `./build.sh` |
| After the end: devils don't hide any more | `page/after.py`, `page/tale/story7.js` | `./build.sh` |
| What the game tells you: a caption, only buttons have a plate | `page/tips.py` | `./build.sh` |
| What the people and she call what's on the devils | `page/words.py` | `./build.sh` |
| How a devil goes after her, and when it gives up | `page/chase.py` | `./build.sh` |
| How she gets the grimoire, its first page, and which ones offer to come along | `brings` in `page/tale/story1.js`, `page/grim.py`, `offers` in `page/tale/story6.js` | `./build.sh` |
| Switching devils: what the grimoire shows after the second one | `page/swap.py`, `second` and `swapped` in `page/tale/story6.js`, `taken` in `page/wild/circle.js` | `./build.sh` |
| Both hands out when she binds or calls one, calling from the book, sweat, a hug from Fire, the X on conversations, the camera after a fight, new kinds berserk first | `page/little.py`, `page/wild/hands.js` | `./build.sh` |
| Spells: only a cooldown, no mana. And how much devils can take because of that | `page/cool.py` | `./build.sh` |
| How she looks: face, hair, every hat, coat and scarf, the dyes | `page/her/witch.js`, `page/her.py` | `./build.sh` |
| Dyes, potions, food, and what people give her | `page/goods.py`, `page/tale/goods.js` (what there is), `gifts.js` (who gives what), `sips.js` (eating and drinking) | `./build.sh` |
| What the beginning is like now: the farmer runs after you, all four spells in the first fight, dispelling and keeping one by the river | `page/start.py`, `page/tale/start/` | `./build.sh` |
| Her notes next to the map | `page/notes.py`, `page/tale/notes.js` | `./build.sh` |
| After the end: devils in town (`pals.js` who with whom, `town.js` what they do), and the small god devil (`small.js`, `habit.js`, `meet.js` how it moves and lives, `mercy.js` how it catches her) | `page/end.py`, `page/tale/end/` | `./build.sh` |
| The wardrobe, the home screen, and saved games | `page/ward.py`, `page/her/wear.js`, `home.js`, `view.js` (the camera), `wear.css`, `wear.html` | `./build.sh` |
| The small pictures of her clothes | `page/her/icons.py`, makes `icons.webp` out of a finished page | `python3 page/her/icons.py index.html`, then `./build.sh` |
| What places are called | `page/names.py`, `PLACES` in `page/game.py`, the map in `page/ui/map.js` | `./build.sh` |
| Hugs, and keeping one after a hug | `page/hugs.py`, `page/wild/hug.js`, `invited` in `page/wild/fear.js`, `offer` and `vow` in `page/wild/circle.js` | `./build.sh` |
| Starting over, and what's saved | `page/anew.py`, `okSave` in `base.html`, `page/story.py`, `page/camp.py` | `./build.sh` |
| Her familiar: hiding from people and coming out again | `page/tutor.py`, `page/wild/shade.js` | `./build.sh` |
| Which devils are berserk, and where they rage | `page/fear.py`, `page/wild/fear.js` (`DENS`), `page/stay.py` who stays that way and who is calm, `page/dens.py` finds the spots | `./build.sh` |
| The small quests: who had a fright, where, and what they say | `page/asks.py`, `page/wild/ask.js`, `page/wild/lines.js` | `./build.sh` |
| Frost, the spell that slows a devil down: the snowflake on the wheel and under the devil | `page/frost.py`, `page/wild/frost.js` | `./build.sh` |
| Getting out of the way of a fight: people, animals, and whoever is in a scene | `page/shun.py`, `page/wild/shun.js` | `./build.sh` |
| The people who walk to her place, wait at the door and walk back | `page/calls.py`, `page/tale/calls.js`, `lane.txt` (the way, made by `tests/lane.py`) | `./build.sh` |
| The edge of the world: cliffs, boulders and water where it ends | `page/edge.py`, runs in `pack.py` | `./rebuild-world.sh` |
| Plants that only grow in one part of the world, and what goes into the remedies | `page/herbs.py`, `page/herbs/plants.js` | `./build.sh` |
| How people ask, what they offer, and the two answers | `page/favor.py`, `page/tale/jobs.js`, `gifts.js` | `./build.sh` |
| The little girl's flower | `page/moon.py` | `./build.sh` |
| What everybody says, and when | `page/speak.py` | `./build.sh` |
| The story on top of her notes | `page/goal.py` | `./build.sh` |
| What happened back then: the cages, the three big quests, his two books, and what the priest shows | `page/past.py`, `page/tale/past/` | `./build.sh` |
| How scared everybody is, and that they only hint at what they need | `page/wary.py` | `./build.sh` |
| Everything you hear | `page/sound.py`, `page/snd/` | `./build.sh` |
| The shepherd's sheep: how they follow her, and the two storms by the last three | `page/flock.py` | `./build.sh` |
| Rolling: what counts as a flick (`flick.js`), and one that comes a moment too early (`dash.py`) | `page/dash.py`, `page/flick.js` | `./build.sh` |
| Out of breath: a roll only goes half as far, then she stumbles | `page/winded.py`, `page/wild/winded.js` | `./build.sh` |
| What moves by itself: animals, water, flames, signs, the pot in the coven | `page/lively.py`, `page/wild/wind.js`, `beasts.js`, `herd.js`, `brew.js` | `./build.sh` |
| Bars, grimoire and map | `page/screen.py`, `page/ui/` | `./build.sh` |
| How the world or the coven is drawn on screen | `page/build.py`, `page/rt_*.js` | `./build.sh` |
| The world outside | `world/core.js` (ground, roads, water), `world/fill.js` (what stands where), `world/town.js`, `world/kit.js`, `world/houses.js`, `world/props*.js` (models) | `./rebuild-world.sh` |
| The inside of the coven | `world/room.js`, `world/room2.js`, light strengths in `world/light/mix.json` | `./rebuild-coven.sh` |

`build.sh` takes a few seconds, `rebuild-world.sh` about a minute and `rebuild-coven.sh` about 5 minutes. All three write `../index.html`, or another file if you name one.

## How it fits together

- `base.html` is the game as it was before the big world. It still holds the characters, the devils, the fights and the controls. `page/build.py` takes it and swaps in the world, the coven, `page/game.py` and `page/screen.py`, then `page/steady.py`, which makes it play the same at any frame rate, then `page/fear.py` with the berserk devils and the hugs, `page/death.py`, which makes Death one of the devils out there, `page/beside.py`, which keeps the one that goes along with her as big as it is in the wild, `page/feel.py` with small things that were tuned after playing on a phone, `page/witch.py`, which gives the witch the look and the faces she has now, `page/folk.py` with the people of the village, `page/fierce.py`, which makes the fights last and hit back, `page/circle.py` with what comes after a fight: a circle, a hug and the binding, or a slash, `page/talk.py` with talking to people, `page/mill.py` with the first job, `page/lively.py` with everything that moves by itself, `page/asks.py` with the small quests, and at the end `page/tutor.py` with how it begins, the familiar in her shadow and the lights that keep to the roads.
- The world is worked out ahead of time. `world/wbuild.py` makes a draft page, `page/cook_make.py` and `page/cook2.py` write down everything it places, and `page/pack.py` packs that into `page/world.bin`.
- `page/edge.py` is the edge of the world. It runs right after everything has been written down, with dice of its own, so nothing else changes. It puts rows of cliffs down the left side, small circles along the foot of every cliff in the front row (`tests/edge_test.py` walks up to them from everywhere), boulders where a gap is too deep, and moves the line where the world really ends (`_END`) behind the rock and out into the water. Nobody should ever get as far as that line.
- The coven's light is worked out ahead of time by `world/light/bake.c`, and `page/pack_room.py` packs the room into `page/coven.bin`.
- The spot you mark on the map, the shortest way there and the lights that lead you are in `page/ui/guide.js`. It gets the ground from `survey()` in `page/rt_b.js`.
- Small things are only there to look at, she walks straight over them. Outside they are named in `SMALL` in `page/cook2.py`, inside the coven they are the ones made inside `soft()` in `world/room2.js`.
- Walls and roofs open up around the witch and around whoever she is dealing with, so nobody is lost behind a house (`gape` in the shader). Not next to a wall somebody stands in front of, though: there `BEHIND` in `page/tale/walls.js` only lets a house open when it really is in the way of one of seven lines from them to the camera. Trees, leaves and stones always open.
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

`page/her/witch.js` has her model, `page/her.py` puts it in (the one in `page/wild/witch.js` is the one before that, it's only built in to be replaced).

- Whoever plays her decides how she looks. `OUTFIT` has everything there is to choose: skin, eyes, hair, hair color, hats, coats, what's around her neck, and the dyes. `dress(look)` puts it on and can be called at any time. The joints stay the same, so everything in `pose()` still fits, whatever she wears.
- `DRESS`, `HATS` and `NECKS` have the colors everything comes in, `HAT`, `COATS`, `NECK`, `FRINGE` and `SIDE` the shapes. A dye goes into the cloth (`DYED`): gold, rope, leather, paper and straw stay the way they are.
- `sv.look` is what she wears, `sv.own` what people gave her (`hat:rope`, `dye:red` and so on). `wear({hat:'rope'})` changes something and saves it, `gets('hat:rope')` makes it hers.
- She has the same face as the people in town: eyes as big as the seamstress's, brows, the same shade under the hat. She has five of them on one sheet: calm, blink, set on something (locked on or casting), hurt (hit, knocked down or out of breath) and happy (hugging).
- The front of her head goes straight down (`HR`), so her eyes and mouth sit on the front of it and not on the underside. It leans back a little and the brim lifts in front, so you see her face from the game's camera. When she's turned away from it she holds her head straight (`lean`), so from behind the hat still stands up.
- The outfits come from pictures: the rope, the old notes around the hat, the hood with the skull. How wide the notes are compared to the hat is measured in the picture. A hood goes all the way around her face, and only her bangs show.
- An outfit has up to 1200 triangles, hers has 750. Ropes have three sides, that's enough from up there.
- `page/her/sheet.py` takes pictures of her in any look, next to people from town.
- A new game next to another one opens the page again before she's made (`MAKE`), not after it, because an iPhone is silent after that until somebody taps, and while you make her there are plenty of taps. For another saved game it waits for one: "Tap to go on" (`first` in `home.js`). `tests/snd_boat_test.py` plays that on a pretend iPhone.
- `tests/home_test.py` goes through the home screen: the first time, going on, a second game, picking one, deleting one. `tests/real_test.py` opens the page exactly as it is online, with its own clock. `tests/ward_look.py` takes pictures of the wardrobe, the home screen and making your witch.

## The people of the village

`page/wild/folk.js` has what they look like, `page/wild/town.js` what they do all day.

- They have the witch's head, eyes and paint, but they are round where she and the devils have points. Nobody wears a uniform and nobody matches, any of them could end up in the priest's crowd. Each one has a hint of what they are afraid of: the baker's mustache is half singed, the seamstress's pins look like a spider.
- `FOLK.make(kind, mob)` makes one. `mob` is `'torch'` or `'fork'` and only for when they come as a mob, they don't carry those around otherwise.
- `WHO` in `town.js` is the list of people: how they walk (`gait`), which devil they are afraid of (`fear`) and their `day`, the places they go to. A place is where they stand, where they look, what they do there (`ACT`), for how many seconds, and the street corner next to it. They mostly pick a place close by. Places where they face the camera are best, that way you see their faces.
- `NODES` and `LINKS` are the street corners and which ones you can walk between. Run `tests/ways.py` after a change there or in the village.
- They step aside in time when she comes through (`dodge`), so she never bumps into anybody. If she runs at them they get a fright. They look up when she stops by, wave once in a while and when you tap them. The priest only nods.
- The devil at her side scares them, the one made of their own fear from further off (`threat`). They get used to it while it's around (`used`), and slowly forget again when it's gone.
- Two who stand side by side talk to each other (`mate`).
- A fight isn't only about her: `SHUN` in `shun.js` knows where a hit is about to land and which way out is closest. People run out of it (`person`), animals and the sheep behind her keep well away from a raging one until it's over (`hides_` in `shun.py`). The same goes for whoever is only there for a scene, like the village at her door: afterwards they go back to where they stood (`post`).
- Their bodies are made the first time she goes outside, while the screen is dark (`arrive`). They have their own dice, so a fight never depends on what goes on in the village.

## Talking to people

`page/wild/talk.js` has how it works, `page/wild/lines.js` what they say, `page/ui/talk.css` and `talk.html` the speech box.

- A tap on somebody (`TALK.ask`): she walks to a spot next to them where you can see both faces (`place`), they turn to each other, the camera comes closer, and the box opens. If something is in between, like a fence, they talk across it. The thumb stops it before it has begun.
- A tap on the paper goes on, and so does one on whoever is talking. A tap anywhere else leaves (`leave`), and so does a berserk devil. Whoever leaves in the middle of it picks up at the same line the next time (`left`), unless the story has moved on since (`now_`). `heard(p)` is true once she has heard them out, `cut(p)` if she left before that. Nothing in the story may go on without her having heard it, so ask for `heard`.
- Answers come last: once everything has been said the paper grows (`fit`), the words move up with it, and then the answers pop in one after the other. They can't be tapped on before that.
- A talk is a list of lines: what they say, how they look while they say it (`happy`, `scared`), and, if she can answer, the answers with what each one leads to. Keep them short, they have to fit on a small phone. `tests/talk_test.py` checks that.
- `LINES.of` picks the talk: a small quest first, then the big one, then news (`NEWS`, each heard once), then small talk in turn (`SMALL`).
- `LINES.about` puts a bubble with a picture over somebody who has something on their mind. `LINES.waits` keeps them where you'll find them. A place in their `day` with a 1 at the end is only for that.
- The devil at her side stands further back while they talk (`chat` in `beside.js`). Somebody who is afraid of exactly that devil won't talk, and a message says why.

## How it begins

`page/wild/tutor.js` (`TUTOR`) has how it goes and what is said, and `page/tutor.py` puts it in. `hunter.js` is what the hunter looks like, `burn.js` how a devil burns up, `props.js` the boat, the luggage, the map and the stick.

- You're the new apothecary. It's a list of eight parts (`PARTS`), each a script that goes on until you've done what it is about: the boat, the dock and the farmer, following her until the Fangs shows up, running, rolling and attacking, the hunter who kills it, both of them walking you home, and your place, where they tell you about the last apothecary and she asks for something for her knees. What has changed in here since there is a story is in `page/story_tutor.py`, and after that in `page/start.py`.
- Whoever has something to say in there comes over to you and waits until you've heard it (`chat`). If you leave they stay where they are and a hint says to tap on them, and if you walk off they come after you.
- The hunter's spear is a thing of its own (`gear` in `folk.js`). It goes along with his arm, except when he uses it: then `wield` puts it where the story wants it, and his hands and his body go along (`LOW`, `HIGH`, `BACK`, `IN`, `HELD`). `stab` has how it goes. Once it's in it stays where it is (`pin`), whatever he does.
- `sv.tut` is the part you're in, 99 means it's over. After a reload it goes on at the start of that part, and on the long way home close to where you were (`sv.road`). `sv.know` has what you've been given and what you've learned (`KNOW` in `page/tutor.py` is all of it). A game from before there was a story starts over, and a copy of it stays in `demons-before`.
- What isn't in there isn't on the screen and doesn't work yet (`no('stick')`, `no('s0')`, `no-map` and so on for the page). `give` brings it in.
- Slow motion: `slow(f, o)` lets time go at the pace `f` says, everything but `o` gets dark, and `fast()` picks it up again. The clock is `TUTOR.clock`, called by `frame`. The hands on the screen keep their own time. The devil never gets there while you read (`q.u`), and nobody can lose this first fight (`soft`, `down`, `up`).
- You can't get past the farmer. If you walk off the dock without a word she runs after you (`after` in `page/tale/start/parts.js`). If you close the conversation twice she tells you the rest on the way. And if you just keep going, wherever that is, the Fangs comes for you there, she falls behind you, and it goes on as always. `tests/start_test.py` walks off in four directions, closes every conversation, and wanders off on the way home.
- The first fight teaches everything you need for one: run, roll, lock on, Bolt, Ward, Frost, Blast. The Fangs doesn't go down before that.
- The farmer walks along `ROAD` a few steps ahead of you (`led`, `follow`). If you wander off she stops and calls after you (`CALLS`), or comes and gets you. On the way home, once you've wandered off twice, both of them walk with you from wherever you are. If a road between the docks and the coven moves, `python3 page/road.py` prints it again.
- `hint(words, how)` shows what to do next and a hand that does it (`SHOW`). It's gone as soon as you've done it (`done`). A tap goes to what the hint is about first (`tap`), and a tap or a circle can start right next to the thumbstick (`draws`). Before a hint about a devil comes up the devil has to be well in the picture (`inView`), and a phone held sideways has other corners to keep free than an upright one.
- Everything else comes the first time it's needed (`later`, `L`): the smoke, the slash, the circle, that a familiar hides, the grimoire. By the river that's one after the other: it only comes once you have the last thing for the salve, you won't kill it, you dispel it, it brings you the grimoire, and then you can keep it or let it go (`page/tale/start/dispel.js`, `tests/river_test.py`). It works with whichever devil you meet first. The same place has what you overhear on the square (`square`) and the baker who wants a word with you.
- Tell the farmer you know your way around to skip it (`skip`).
- To play it as a new player, add `?new` to the address. That game has a drawer of its own (`demons-new`), so your own one stays as it is. It starts over every time you open the address, and goes on after a reload. With `?tune` the "Go to" list has every part of it, and "First day: the boat" wipes the game you're in and opens the page again (`anew`). The other parts of the first day start right there, so `begin` clears everything by itself (`page/anew.py`).
- What's saved is `sv`. It's read (`okSave`) before anything of the world is there, so nothing in there may ask the world for something: everything behind that line would be lost without a word. A save that can't be read says so in the console. `tests/save_test.py` checks that all of it is still there after closing the page, in every part of the story, and that nothing is left after starting over.

## The story

`page/tale/` has it, and `page/story.py` puts it in. `TALE` in `story1.js` to `story6.js` is what happens and what is said, `story7.js` and `jobs.js` the people who need something in between (see Her job), `bag.js` (`BAG`) the bag, the recipes, what grows where, picking and the pot, `scene.js` the evening light (`EVE`), the camera in a scene (`SCENE`) and the church from the inside (`NAVE`), `stage.js` (`STAGE`) the people and things that only the story needs, and `angel.js` the angel.

- It's twelve chapters (`CH`), each a script like in the beginning: 1 her place, 2 the river, 3 the pot, 4 to the farmer with the salve, 5 at her stall, where it comes out of her, 6 the people who need help, 7 the girl, 8 the priest can't sleep, 9 the ruin, 10 the grave and the evening, 11 the village at her door and the angel, 12 after that.
- `sv.ch` is the chapter she's in and `sv.did` what has happened in it (`did`, `note`). After a reload, or if a script runs into an error, the chapter starts again and leaves out what has already happened. Errors are in `TUTOR.oops`.
- In chapter 6 everything goes on at the same time (`together_`): the seamstress and the mill, the shepherd's sheep, the baker's hand and, once two of them are done, the sermon. The girl always comes last.
- Whoever is in the church stays in there (`nave`): the church and her place are drawn at the same spot, so without that the priest would hover next to her pot while she brews his tea.
- `goto_` marks a place on the map, and the lights lead there. `keepUp` brings them back if she has gone somewhere else in between. `until` waits for something and says what to do every now and then.
- `staged` is a scene: the controls are gone, the camera is the story's and nobody can hurt her. `cut` moves everything somewhere else while the screen is dark. `speaks` is a bubble, `tells` a voice in the paper, `thinks` what goes through her head, `talkTo` a talk with answers.
- `lead(kind)` borrows somebody from the village, `release` gives them back. `hire` is somebody of the story's own. `gone` is who isn't in the village right now.
- `devil(kind, r, f, o)` is one that belongs to the story, `tamed` whether she has dispelled it.
- The one at the river only comes once she has the last thing for the salve. She won't kill it, so it lies there until the salve is done (`fallen_` in `story2.js`, `sv.left` is the spot). When she comes by with the salve it's up again right there. If she gets past it, it comes after her: nobody gets to the village without finding out what that is.
- What's on the devils has no name in the game. The people say it looks evil, she doesn't call it anything, and taking it off is called dispelling. `page/words.py` has all of those lines. In the code it's still `smoke`.
- What people say about the last apothecary is small talk in `story.py`. Nobody says a word about what happened, she finds out at the ruin.
- Whoever is in `gone` walks off first if she can see them (`leaving_`): to church when the bell rings, or simply out of sight.

### What happened back then

The priest wanted to know what they are, so his oldest friend, the last apothecary, caught five of them together with the hunter. They were wild as long as everybody was scared of them, and calm after a few days. He let them out again, the two of them fell out, and when he took the priest up there to show him, the priest killed him. All of it is in `page/tale/past/`, and she finds out one piece at a time:

- `books.js`: his recipes and the grimoire have the same handwriting. The first piece, and it comes from things people have said along the way.
- `bear.js`, `clown.js`, `snake.js`: the three big quests. The woodcutter, the innkeeper and the hunter each have one kind they're afraid of, and nobody asks her to go: they let something slip and take it back, and she offers (`lets`). At the end they tell her what they know, with pictures (`memory`). From then on that kind stays calm for good (`quiet_`), and its dark spots are gone from the map.
- `truth.js`: what the priest shows her at the ruin. `mob.js`: the evening at her door, where everybody she has shown what they're really like walks over to her side.
- `memory.js` has the five cages at the ruin, which are there all the time, and `memory(pics, back)`: each picture puts people, cages and light somewhere (`set`) and has something to say (`say`). It has a warm frame, so it's clear that this was long ago. `things.js` has the models.
- In `sv.did`: `hand` his books, `woodAsk`, `bear`, `sled`, `wood` the woodcutter, `showAsk`, `heard`, `laughed`, `show` the innkeeper, `asked` the priest, `marshAsk`, `shed`, `marsh` the hunter. A game from before that is further along gets them all at once.
- `past_test.py` plays all of it, also picked up in the middle. In `dies_test.py` she goes down at some point in every quest, and in `closed_test.py` the page is closed and opened again.
- There are two storms by the last three sheep. One has gone berserk, the other one hides from it and won't come with her before that's over (`keeps_`). She can keep one of them, there's always one left for the sheep: the slots `cloud` and `other` in `flock.py` are filled again whenever one is missing, but never with one she has kept (`kept_`). A devil she has kept is still in `mine` for a while, so ask `alive`, never `h.d`.
- Whoever walks behind her follows her path (`follows`), and comes running from out of sight if it's too far behind or stuck (`comes`).
- While the sermon is due nothing else shows her the way (`church_`). The sheep come first if she has already said yes to the shepherd.
- At home `goalStep` in `bag.js` shows where she should go: a picture over it, a light on the floor, the little lights fly there (`TRAIL.inside`), and the camera has a look first if it's something new. `SPOTS` says where. In the first evening that's the recipes and then the map, but she can take the map first, too, then the recipes are still what's next. With `round` she can use it from any side, like the table with the map and the pot: the light is a ring around it then, and the little lights lead to the side with the shortest walk (`TRAIL.closest`, in `page/sides.py`). At the pot she stirs from the left or from the right (`STAND`), whichever is closer, and never from the front, or you couldn't see much.
- The map never opens by itself. She takes it from the table (`takeMap` in `story6.js`), it flies up into the corner, and there it shakes and flashes (`flash`) until she has opened it once (`chart` in `sv.did`).
- Brewing: everything goes in, one tap each (`toss`), then she stirs. The spoon was part of the room, `roomparts.py` takes it out, and it follows the finger (`ladle`). The brew goes round with it and takes on the color of the remedy (`uBrew`).
- The angel has 660 health. Three times somebody in the village stands up for her (`said` in `fight`), and each time her spells are ready 5 seconds sooner (`cheer`). It takes about 55 seconds.
- `PARTS` in `story6.js` is the list in the tuning window. Each part says what has happened before it.

## Her job

`page/tale/jobs.js` (`JOBS`) is who needs something, what helps, and what they say. `page/tale/story7.js` is how they come to her, `page/tale/bag.js` picking, the bag, the recipe book and the pot, and `page/job.py` puts it all in.

- Anything that looks like it can be picked can be picked: `PICKS` in `job.py` finds the mushrooms, cattails, lavender, mallow and berries in the world, and `take` sinks one into the ground without building anything again. They grow back after a few minutes, once she's somewhere else (`grow`). Knitbone, willow bark, fireweed and skullcap have places of their own (`BEDS`).
- One tap picks everything of a kind that stands together, but not more than she needs if she's looking for it (`next`, `wants`). She walks around fences and railings (`TRAIL.around`).
- `missing` is what still has to be found for everything she's working on (`active`). It has a picture over it and a light on the ground (`lights`), and the map shows where there's a lot of it (`places`, `best`, `pins`).
- `BOOK` is the recipe book: one page for each remedy, what it's for, what goes in. Where something grows is in `THINGS`. A new remedy needs a page there, a color (`DYE`) and a picture (`ICON` or `TUB`).
- `ALL` in `jobs.js` is a list: `w` who, `k` which remedy, `ask` what has happened, `q` what they'd like to have, `thx` what they say when it has worked. The last thing they say is `q` and what she gets for it (`GIFTS.offer`), with its picture (`GIFTS.tag`), and only then she says yes or no. `pays` settles what it is the moment they ask, and it's kept in `j.g`. A new one is one more line. Whoever is in the middle of something in the story doesn't come (`may`), and there are never two who need the same thing. `next` leaves out whatever she has been out for lately, so it's another part of the world every time, and at the beginning nothing that's far away (`FAR`).
- The first time somebody needs a remedy she has to look it up. The bag gets a dot, and nothing leads her anywhere before that (`unread`, `learn`). After that she knows it (`sv.read`).
- Whoever can get away from their work comes to her on foot: `COMING` in `calls.js` has everybody who is on the way, `st` says where they are (`comes`, `waits`, `in`, `talks`, `goes`). The baker, the seamstress and the innkeeper can't leave (`TIED`). They stay where they are, with a bubble over their head, and call her over. The priest would never come.
- The way is the streets (`TOWN.route`) and then `LANE`. As long as she can't see somebody only `s` counts up, the metres they've done. Close to her they really walk (`body_`), step around her, and stop and ask right there if they run into her (`meets`). If nobody has looked at somebody for a while they may have set off long ago, so she never has to wait for the whole walk (`eyed`).
- Whoever knocks really stands there. If she walks out at that moment they talk outside, and if she leaves while they're in her house they come after her. If she's away they wait `T.linger` seconds and walk back.
- At home they knock (`knocks`): her devils melt into puddles (`hideAll`, `denStep`), somebody comes up the stairs, and comes back later to pick it up. In the village they run after her (`stops`) and wait in their place closest to the fountain (`stop`), with a small bottle over their head once she has it. Somebody who has had a fright (`WORRY`) runs to her the same way, and waits a bit longer.
- The story can take whoever it needs, also from the road: `lead` asks `taken_` first.
- Somebody who runs after her goes straight for her, and only finds a way around things when they get stuck.
- `lead_` sends the lights to whatever is missing, then home, then to whoever waits, as long as the story doesn't want to go anywhere itself.
- They come in chapter 6, after the end, and in two breaks: before the girl goes missing and before the priest can't sleep. `work(n)` waits there until she has helped `n` times `T.jobs` people ("People to help before the story goes on" in the tuning window, 0 is no breaks). The sermon waits for the first of them (`due_`).
- `tests/jobs_test.py` goes through one of them step by step, `jobs_run.py` plays the middle of the story with a test player and prints every line, `jobs_look.py` takes the pictures.

## What she gets for it

Nobody pays her. People give her what they have: something to wear, a recipe, or something to eat.

- `GIFTS.OF` in `page/tale/gifts.js` has what each of them gives her, and what they say with it. `story` is for the big things and comes only once, `list` for the small ones, in that order, and after that it's always `food`. If somebody still owes her something because she ran off in the middle of it they say so when she comes by (`owes`, `asks`).
- `page/tale/goods.js` has the dyes, the potions and the food. A dye is a page in the recipe book like any other, and once it's brewed it's in her wardrobe for good. With `lock:1` she needs the recipe from somebody first (`teach`, `sv.pages`).
- The recipe book has three parts, with a list in front of each: remedies, dyes, for yourself. The numbers are what she has and what it takes. At the pot she picks from a list of what she can brew (`choose` in `bag.js`).
- `SIPS` is eating and drinking: the round buttons under her health while she's out. Food gives back some health, a healing potion all of it, Second wind keeps her from getting tired, and with Quick fingers her spells come back twice as fast.
- `tests/goods_test.py` goes through all of it, `tests/goods_look.py` takes the pictures.

## Her notes

`NOTES` in `page/tale/notes.js` is the list next to the map: only what she has been told. An order has a box, it's checked once she has made it, and it's gone once they have it. A tap leads to where it goes on: where the things for it grow, to the pot, or to whoever is waiting. `tests/notes_test.py` checks it in every part of the story.

## The plants and the areas

Every remedy has one thing in it that only grows in one part of the world, and the rest is on the way. `BEDS` in `bag.js` and `herbs.py` has the ones with places of their own: right and up from the village square, how big, which one. `herbs/plants.js` has the models. Witch hazel and moss come in two parts (`TWO`), so the bush and the stone stay when she has picked what's on them.

`best` finds the closest place with a lot of it. Where she has been for it lately comes last (`went`). The burnt spot by the road is only there until the baker's hand is fine, after that fireweed only grows in the Ember fields.

## What people say

`SMALL` in `lines.js`, as `speak.py` writes it, is what they talk about when there's nothing else. Each entry is a function, so it can look at what has happened: `jumpy` is after the sermon, `told` after the little girl has been back. Nobody mentions anything the story still wants to reveal, and nobody says where the word devils comes from.

Everybody is scared. They hardly ever come into the village, so people feel safer there, and nobody likes to go past the last house. She isn't scared, so they come to her, but nobody asks for much: they hint, they hesitate, and she offers. `wary.py` has those lines, the ones they shout to themselves (`HEARD`), how they look around every now and then, and what they say when she comes back in one piece.

The story always has an entry on top of her notes, see `main` in `goal.py`. A new part of the story needs a line there.

## What you hear

The game makes nearly every sound itself, on the side, in a worker (`born` in `page/snd/main.js`), so the page never waits for it, and only what's needed soon: the ground she walks on, whoever is close. Paper, cloth, leather, wood and what she picks are recordings, because made-up ones hiss and scratch. `page/sound.py` puts it all into the page and tells the game where to make a noise.

- **Making them.** `core.js` has the tools. Every other file is a list of `S(name, versions, loudness, how)`: `foley.js` steps and small things, `nature.js` wind, water, fire, the pot and the rooms, `magic.js` spells and hits, `beings.js` devils and animals (`voice.js` is their throat). Each is brought to its loudness (LUFS) by itself, so a new one fits in right away. More versions of the same thing are what keeps it from getting on your nerves: every version of a spell has a note of its own, and `play` never takes one of the last few again.
- **Recordings.** `rec/list.py` is the list: which recordings each sound is made of, how fast, how loud and how much is left at the top. `python3 page/snd/rec/bank.py` cuts them out of `rec/raw/` and writes `rec.json`, short MP3s that lie in the page as text. They come from Kenney's sound packs (kenney.nl), which are free for everything (CC0). Loud there means through the small speaker of a phone.
- **The fountain and the mill.** `rec/water.py` makes them out of real water and an old wooden boat ("Stream" by gluckose, "Boat" by Falcet, freesound.org, both CC0). The fountain is a thin trickle that you only hear close by. The mill has a loop for the water that pushes the wheel (`wheel`), and everything else happens when it really happens: `ears.js` looks at how far the wheel has turned and lets each of the twelve boards splash as it goes in (`wheel.dip`), the axle groan at the same spot of every round (`wheel.creak`) and the cogs knock inside (`wheel.tok`). A sound in `rec.json` with a 1 at the end goes round and round (`circle` in `main.js`).
- **Voices.** `vox/` makes them, outside the page. Everybody talks with only a few sounds: b, d and h, nearly always with uh or eh, now and then an oo, hardly ever an ee. They begin slowly, with one sound held long, and then it comes in little bunches: "duhhh … hehduh … buhduhhuhduh" (`words.py`). Every sentence is spoken in one go by an open speech model (Kokoro-82M by hexgrad, Apache License 2.0). `cast.py` says whose voice it is, how big the head and how high. `shape.py` does the rest without a vocoder, because that's what sounded tinny: head and melody (`tune`), the rhythm (`SLOW`, `QUICK`, `HELD`), and a dial between a real voice and a toy (`HUMAN`: 1 is real, 0 only its tone). `little.py` is hm, hoo, laughing and ow. `python3 page/snd/vox/pack.py` says it all and writes `vox.json`, again short MP3s as text, and `said.json`, what it is that they say. It needs the model, about 350 MB, see `vox.py`. In the page a voice is only unpacked when somebody with that voice is close. There's no echo on voices.
- **Nothing harsh.** A phone's speaker is all treble. So whatever hisses, sizzles or crackles gets softer above a certain pitch (`TAME` in `core.js`), and everything together does a little, too (`build` in `main.js`). `rec/table.py FOLDER OUT.json` ranks sounds by how sharp they are and how much of them is high up: everything she hears close by should stay under 1.3, and under 50 % above 1500 Hz. Out of breath she makes no sound of her own, only her steps at the pace she still has.
- **Playing them.** `main.js` is `SND`: `play(name, {x, z, v, r})` once, `loop(name, how loud)` as long as you keep calling it, `music(name)`. Every group (steps, spells, devils, people, the world) has its own loudness in `GROUP`, the music is `SOFT`, all of it together `LIFT`. Steps have a group of their own, dull and far behind everything else. The same sound again and again in a short time gets quieter. Music steps back while somebody talks.
- **Music.** There's none at the moment, on purpose. What plays it is ready: `band.js` are the players, `desk.js` mixes them and hands the page a few seconds at a time, `tunes.js` is where tunes would go. `_MUSIC` at the top of `page/sound.py` puts all of that into the page, and the slider for it. `TUNE` in `ears.js` says which tune belongs where, and `EARS.tune` which one belongs to a scene.
- **The ears.** `ears.js` is `EARS`. It looks at what's around her (the ground, water, trees, the time of day, devils, animals, people at work) and says what's heard and from where. When somebody says something, `speak` picks a sentence of theirs for every one that's written: about as long as it takes to read, ending the same way (`.s` said, `.q` asked, `.x` called out, `.w` worried), and not one of the last few. Whoever is tapped on finishes what they're saying, and fades out when the next line comes. A berserk one silences the birds.
- **Another app and back again.** On an iPhone the sound of a page that was put away is dead for good, even when it says it's running, and a new one only starts with a real tap. A finger on the thumbstick isn't one. So `main.js` always has a spare that was woken up by a tap once and sleeps since (`spare`). It takes over when the page is back (`back`), and with the next tap everything moves on to a brand new one. The same happens when a call or an alarm killed it, and when somebody taps the little bell. Everywhere else the old one just goes on.
- **Scenes** have their own: `scenes.py` puts in the boat, the spear, the church bell, the pages of the flashbacks, the night at her door, the angel. 
- **The slider** is in `knobs.js`: the little bell on the home screen and on her bag. How loud somebody wants it belongs to the phone, not to the saved game.
- Nothing in here can stop the game. Whatever goes wrong is written into `SND.oops` and `EARS.oops`, a name that doesn't exist into `SND.lost`, and it stays quiet.
- To listen without playing: `node page/snd/node.js out/ step. bird.` writes sounds as WAV files, and `tests/lab.py` plays a piece of the game and records what you'd hear, much faster than real time: `python3 lab.py ../../index.html walk.wav 20 "G.goOut(...Object.values(G.at(0,-8)),.8)" "G.keys.KeyD=t>2&&t<6"`. `lufs.py` says how loud that is, `labpic.py` draws it, `clicks.py` looks for clicks.

## After the end

- Devils hang out in town. `TOWNIES` in `page/tale/end/pals.js` says who with whom: everybody with the devil they used to be afraid of. Each of them is a home with one devil in it (`pal`), at the end of the list of homes, because saved games know homes by their number. Before the end they're empty.
- Four are there at a time. When she comes to the village after more than a minute and a half away, `TOWNED` picks the ones she hasn't seen for the longest. Only kinds she has met, and whoever is still waiting for theirs says so (`WAITS`). The two are in their place when she walks in, and everybody else keeps out of it.
- What they do together is in `PLAYS` in `page/tale/end/town.js`. `both` is one moment for the two of them: a pose for the devil, a pose for the person (`ACT` in `page/end.py`), and where they look. She can hug these devils like any other, and keep them. Then another one comes along after a minute, from somewhere she can't see.
- Death is at the grave of the last apothecary in the churchyard, and no longer at the old ruin.
- The small god devil is a kind of its own, `cherub`. It lives in front of her house, can be hugged and kept, and never fights. At her side it catches her when she would go down, with the big wings it used to have (`MERCY`), once every 90 seconds. As long as she has it, the map also shows the closest home of every kind she hasn't helped yet.
- `tests/end_test.py` goes through all of it.

## When she goes down

The hunter finds her, and she wakes up by his fire. `page/tale/camp.js` has it, and `page/camp.py` puts it in.

- `SITES` are the places his fire can be, all of them at the edge of some woods, off the road and more than 20 metres away from any devils. It's always the one closest to where she fell (`closest`), so it's never more than about a hundred metres back. `sv.fire` is where he is now, `pitch` moves him there with everything he has. In the night the girl is gone it's one of the first two, those are in the deep forest.
- Everything in the camp is measured from the fire, and the camera always looks the same way, so a new spot is one more line in `SITES`. It needs about five metres that are free and nothing tall in front of it. What's in the way there is `CAMP` in `camp.py`.
- `found` is called while the screen is dark. If it says no she wakes up at home like she used to: that's only before she has moved in. On her first day the farmer calls her instead, and against the angel the whole village does (`revive`), there she gets up where she is.
- The first time he tells her what happened (`talk_`), and he has something else to say about the old ruin, the marsh and the night the girl is gone. After that it's a word or two (`AGAIN`), and she can go on after four seconds.
- What she has picked since she left home (`haul` in `bag.js`) stays where she fell, as a bundle (`lose`, `sv.lost`). It's on the map, the lights lead there, and it waits for as long as it takes. What she has brewed stays in her bag. Two bundles close together are one, and there are never more than six.
- If it's a calm part of the day it gets to be evening while she's there (`EVE`), and light again when she leaves. The story makes its own evenings (`busy_eve`).
- `tests/camp_test.py` goes down everywhere, again and again, and counts whether anything got lost.

## The first quest: the mill

`page/wild/mill.js` has what happens there, `page/wild/web.js` the wheel, the webs, the sacks and the silk, `page/wild/scarf.js` the scarf in another color.

- Nobody gives her this job, there is a hunter for that kind of thing. She hears about it: from the farmer on the way home, from the baker and the priest on the square, from the seamstress, from the innkeeper. The hunter wants to burn it out in the morning, with a torch, in a mill full of flour, and going there before he does is her own idea (`GO` in `page/wild/lines.js`). The priest tells her to stay away from it. She can also just walk up there without having talked to anybody.
- The baker won't say a word about it as long as the priest stands next to him. Once she has met the priest, he goes over to the fountain, the baker goes around the corner, and as soon as the priest is far enough away he calls her over (`later` in `page/wild/tutor.js`, `waits` in `lines.js`, their extra places in `town.js`).
- `sv.mill` is where it stands: 0 it's none of her business, 1 she's on her way there, 2 the Spider is itself again and cleans up, 3 the witch has the silk, 4 it's a scarf. A game that was saved at 2 goes on at 3.
- Below 2 the Spider that lives near the mill rages in front of it (`den`), whether she has heard of it or not. When she gets there for the first time, she stops and the camera shows the mill for a moment.
- Once it's calm again it cleans up (`tidy`): it pulls in its webs one by one, the sacks go next to the door, the wheel breaks loose, and it brings her the silk. Whatever interrupts it, she gets the silk in the end (`finish`).
- The wheel (`WHEEL` in `web.js`) strains against the webs a little (`held`). When the last web is off it breaks loose with a splash (`burst`), fast at first, and the camera stays on it until you've seen it turn.
- Then the seamstress comes up the road to see for herself (`visit`), so her familiar has to hide for the first time. If the witch leaves before that, the seamstress waits in the village.
- At 4 the seamstress isn't afraid of spiders any more. The others still are, and all the other Spiders stay the way they are until she gets to them.
- To play it again: add `?tune` to the address and pick "The mill quest, all over" from the list.

## Nobody may see it

`page/wild/shade.js` (`SHADE`).

- As soon as somebody is closer than `NEAR`, her familiar sinks into her shadow (`hide`), and once nobody has been closer than `ALONE` for a moment it comes out again (`back`). All of that goes by itself. It only stays away if she has sent it away in the grimoire.
- It doesn't come out if somebody would be near again in the next three seconds, the way everybody is walking right now (`soon`). That way it stays where it is all through the village, instead of popping in and out. Never in the middle of a scene or a talk either.
- Going down it keeps up with her, and what's left of the puddle slips under her feet (`sink`). Coming out it's the other way round (`late`, after everything else has moved).
- At home it's simply there when the light comes on. While somebody is visiting it stays in her shadow, and so it does in the church.
- `SHADE.who` is the one in her shadow, `pet` the one that's out. Only one of them is ever set. In her shadow its picture under the bars gets darker (`hid`).
- Only the people of the village count (`eyes`), not the ones who are there for a scene. So in the fight at the end it comes out in front of everybody: by then they all know.
- After the end (`sv.ch` 12) nobody is scared any more, and nothing hides: it comes along into the church, and those at home stay where they are when somebody comes in. Visitors walk around them (`around_` in `story7.js`) and have something to say about them (`HELLO`). `page/after.py` has the rest, `tests/after_test.py` checks it.
- `tests/shade_test.py` walks her through the village and around it and counts how often it comes and goes, whether anybody ever sees it, and how long it takes to be back.

## The small quests: somebody had a fright

`page/wild/ask.js` (`WORRY`) has how they go, `FRIGHT` in `page/wild/lines.js` what people say, and `page/asks.py` puts them in.

- They start once the mill turns again, one at a time. Somebody was somewhere and something came after them: usually one of the berserk devils (`begin` picks it, the nearer ones more often), now and then something that wasn't a devil at all (`NOT`: a goose, the scarecrow, a cat, the washing).
- She never just knows about it. Outside they tell her in the village, with a bubble of smoke over their head. While she's at home they may run to her place and knock (`TALE.comes`, see Her job).
- `sv.worry` is where it stands: 0 they want to tell her, 1 she'll have a look, 2 it's taken care of and they want to hear about it. They come to an apothecary, so what they ask for is something for their nerves. Having a look is her idea. It's saved with everything else, and as long as somebody waits for her, that devil stays in the same home (`den`).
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

- The village has been afraid for so long that most of them are berserk when a game begins. `DENS` has the spots where they rage. In every home the first one is the worst, the others can take half as much and don't go wild (`easy`).
- They don't like the roads: on a road, or a step or two next to it, she can walk right past them (`onRoad`, `PASSES`), anywhere else they go for her when she comes within `GOES` metres. `python3 page/dens.py page.html` finds the spots: off the roads, but in sight of them, and not next to anybody's house. The calm ones can't be hurt, spells pass them by.
- Worn out, a devil still has the smoke on it. The slash takes it off, always (`freed`). If she has none like it, it stays for a while, looks at her and shows a circle (`offer`): draw that, and it's hers (`vow`, `taken`). Or let it go. Either way it stays calm for good (`eased`, saved in `sv.free`). Before she has the grimoire nobody asks. After that everybody does, except for the few that the story still needs (`offers`, `keeps_`).
- The grimoire: the first one she dispels goes and gets it for her (`brings`), on the way to the farmer with the salve. It digs, comes back with it (in its mouth, if it's a Fangs), and lays it down next to her. If she walks off without it, it brings it along, and if she goes to the village without it, the next one she dispels brings it, whoever that is (`fetches`). It lies there like something she can pick (`BAG.gift`). Then it goes up to its corner, shakes and flashes until she has opened it once (`NEWS`, the same as the map), and once she has had a look inside, whoever brought it asks to come along. As long as she has nobody the book shows how to make a friend (`pagesOf`). Once the circle is closed it's hers even if the page is closed during the hug (`sv.vow`).
- After the circle she hugs it, it takes a step back, the binding plays, and it goes along with her, or ahead to the coven if somebody is with her already (`page/circle.py`, `page/wild/circle.js`). As long as others are still after her, the circle isn't there.
- The first time she takes home a second one the grimoire flashes in its corner until she opens it (`two` in `NEWS`). It opens on whoever isn't with her, and a hand taps on Summon, on every page, until she has switched once (`second`, `swaps`, `swapped`). Whoever has two already never sees any of that.
- A calm one can be hugged any time, and if she has none like it, it asks to come along after that (`invited`), as soon as she has the grimoire. She can also hug one that is asking already, then it goes on asking. Once they've hugged (`d.hugged`) the circle is enough: a step back, the binding, and it's hers. Only what is on the screen can be tapped (`tapOn`): a berserk one next to the camera or behind it used to catch taps in the middle of the screen.
- Nobody is calm whose kind she has never calmed down (`met`, saved in `sv.met`). Homes of a new kind where they'd all be calm stay empty until she has met one (`out`), and those close by wait until she has been somewhere else, so nobody pops up next to her (`later`).
- A conversation stays until somebody closes it with the X (`tshut`). A tap next to the paper does nothing, and neither does one in the first .4 seconds.
- When a fight is over the camera stays on both of them for two seconds and then comes back slowly (`fcam`).
- Calling one from the grimoire closes it, she puts both hands out, the ring opens and there it is (`CALL`). The same hands when she binds one (`HANDS`). A hug from Fire costs a little health (`singe`), never the last bit.
- Nothing calms them down from afar, not a quest and not the end of the story (`page/stay.py`). Out there a devil is either berserk or one she has helped, and one that's neither isn't there (`out`). The ones that are only there for a quest get a home, too, the closest one of their kind (`eased`), and the one that's with her is missing at its own (`sv.from`, `with_`). Five homes by her place and by the lake road are empty until one of them moves in.
- How afraid people still are of a kind is `fears(kind)`: one for whoever it has hurt (`brave` in the story says whether they're over it), and three for the others, one less for every place of its kind where all of them are calm. At 0 nobody is afraid any more (`over`): then nobody comes and tells her about one, and the sermon doesn't turn them again (`relapse`). The ones that are berserk already stay that way.
- Wisps are fear, and they are only there to be seen. They come off a devil when she saves it and pour into her. Nobody counts them, and nothing costs any.
- At most three come at once, and nobody joins once a fight is on. If she runs, they calm down again and go back to their spot, still berserk.
- There is only one Death. It lives in front of the old ruin and takes a bit longer to wear out than the others: 455 health, and worn down to half, when it goes wild, all her spells are ready at once (`gift`), so the second half hits as hard as the first. Whoever goes down there wakes up by the hunter's fire like everywhere else. While it lives with her, nobody else moves in there (`out` in `main.js`). After the end it's in the churchyard instead.
- Until she has seen what's under the smoke, the calm ones stay out of sight (`out`). When she has, whoever lives within 52 m of her waits until she has been further away once (`later` in `stir`), so nobody is suddenly standing next to her.
- The smoke on the map is `chartFear` in `page/fear.py`, and only what she knows about is on it (see the small quests). The dark wisps that fly past her towards the nearest one are `flowStep`.
- The lights that lead her somewhere take the roads if that's not much longer, and go around the places where devils rage (`dodge`, `more` in `page/tutor.py`). So a saved mark is set only after it's known who rages.
- A tap on a calm devil is a hug (`HUG.tap`): one in the wild comes to her, one at home hops down to her, and the one that goes along with her turns round to her. `WAY` has how long it lasts and how she holds it, the `hug` poses are in `poses.js`, and `MORE` has what else happens. The thumb ends it.

## What makes a fight hard

`page/fierce.py` has how much each devil can take and the trick it only does once it has gone wild (`wild`). `page/wild/fierce.js` has the rest.

- While a devil winds up, its mark follows her, and then it stays put (`LOCK`). From there on nothing about it changes any more, and there is always enough time to get out.
- Now and then it aims at where she'll be if she keeps walking like that (`ahead`, `whereTo`). So going round and round isn't enough, she has to stop or turn. Quick attacks never do that, nobody could react to it.
- Its slam comes closer while it winds up (`walk`).
- Worn down to half, a berserk one goes wild (`enrage`): it roars, more smoke comes off it, and its bar turns red. From then on it rests less, is a little quicker, sometimes attacks again right away, and uses its trick.
- The lesser ones in a home can take half as much and don't go wild.
- Several at once are weaker, each of them (`thin` in `page/tuned.py`): two have about 60 percent of their health, three have 42 (`crowd`). Nobody goes wild as long as there are others. And each one that goes down while the others go on makes the next Blast ready right away (`giveBack`). One alone is as tough as ever. `tests/bunch.py` measures one against two and three.
- A hit costs half as much again as in `base.html` (`HARD`), but the last third of her health wears down half as fast (`wound`). Under 42 the heart starts to beat, the edges get dark, the colors go and she limps (`LOW`).
- The compass is only there, and swipes only cast, while something is after her or she has locked on to one (`DUEL`).
- All of it is on sliders in the Tune panel, among them: Devil health, How often they aim ahead of you, and Go wild when worn down to. With the last two at 0 they fight exactly like in `base.html`, which is what `fight.py` checks.
- A devil turns back when it gets more than 20 m away from its home, or 19 m away from her (`LEASH`). It stays as hurt as it was for as long as she's around, and only gets better once she has been more than 14 m away for 5 seconds. Is there a rock or a tree in between, it walks around it (`detour`): every .4 s it looks how far it has come, and if that's next to nothing it takes the way from `TRAIL.around`, or a few steps to the side if it's too wide for that way.
- `tests/duel.py` lets somebody play who circles, swipes, sees the marks a moment late and misses one now and then. It says how long each fight lasts and what it costs her. With a companion most take 15 to 25 seconds, Fangs about 10 and Death 30 to 40. `tests/homes.py` does the same in real homes, with everybody who lives there.

## The one that goes along with her

- It is as big as it is in the wild (`WIDE` is half as wide as it looks), so it must never be in the way. Outside it picks the best place around her a few times a second (`pick`): beside her and a little behind, not between her and the camera (`hides`), with room for it (`crowd`), and without walking through her (`round`). Where it's narrow it goes behind her in single file.
- How far off it stays: `APART` out in the country, `TIGHT` where there is no room for that, `HOME` in the coven, all measured from its side to the middle of her. Up and down the screen it's a bit more (`off`), because the camera looks down at a slant and makes that look shorter.
- When something is in between, it goes the way she walked (`way`).
- At home there is a small map of where it can walk (`explore`). It takes a free place near her (`choose`) and stays there until she is a few steps away, comes close or goes down the stairs. Then it walks after her, and it's only set down next to her if it can't keep up. Up a ladder she goes alone.
- None of them shows that its move is ready. When a hit is about to land, the Bear jumps round her and in between (`leap`). The hit is blocked at once, not when it lands.

## Rolling

- She only rolls when the thumb lets go (`flung`). As long as it's down, nothing it does is a flick.
- A flick is judged by its fastest moment (`flickIn`), not by the average, and that may be a moment ago. So one where the thumb rests briefly before it lets go counts as well.
- `flick` in the tuning window is how fast it has to be if it takes a tenth of a second. A shorter one may be up to a fifth slower, a longer one has to be faster. That's what keeps a quick push forward from being a flick.
- `far` is how far it has to go. While a thumb lifts, the spot it touches slips a few mm, fast but not far.
- It takes a bit more when nothing is after her, when she was walking that way anyway, and when it ends in the middle of the stick: sliding back there is how you stop.
- While she's rolling or stumbling, a flick waits for up to half a second (`soonRoll`) and comes as soon as she can.
- Change the numbers in `flick.js` only together with `tests/flick_sim.js`: it shows how often each kind of flick is recognized, and how often she'd roll by accident.

## The same at every frame rate

- The game moves in steps of about 1/60 of a second. If a picture takes longer, `frame()` takes several steps for it (`stepsIn`), so a phone with 30 pictures a second plays like one with 60. Below 10 a second the game slows down instead of jumping.
- Whatever moves uses `dt`. Whatever closes a share of a gap uses `share(k,dt)`, where `k` is the share in 1/60 of a second. Whatever happens by chance happens so many times a second: `Math.random()<30*dt`, never `Math.random()<.5`.
- A timer that repeats adds its time (`t+=.5`) instead of starting over (`t=.5`), so nothing gets lost in between.
- Taps and flicks go by the time the finger did it (`when`), not by when the game got round to it.

## Checks

Run these from `tests/`, with the page as the first argument, for example `python3 fight.py ../../index.html`.

- `fight.py` every devil fights exactly as in `base.html` when the two sliders that make it harder are at 0, `duel.py` how long the fights last and what they cost her
- `reach.py`, `bridges.py`, `door.py`, `wander.py`, `run.py` walking around the world and the coven (`reach.py`, `bridges.py` and `run.py` need `rebuild-world.sh` to have run once)
- `wild_test.py` watches every home for a while and looks for anything wrong, `wild_fight.py` how many come at once and whether anybody joins later, `homes.py` what that costs her, `roads.py` whether they really leave her alone on the roads, `alive.py` how often a devil is in sight
- `fear_test.py` a berserk devil of every kind from the first smoke to the way home, and every single home, `hug_test.py` hugs with a real finger, outside, at home and with the one that goes along with her, `circle_test.py` the slash, the circle, the hug and the binding with all ten kinds, and everything that can get in the way of it
- `face_test.py` checks that her face follows what happens to her
- `talk_test.py` talks to everybody with a real finger, leaves at every line and comes back, and tries to get in the way of it, `mill_test.py` everything that can get in the way of it at the mill
- `story_test.py` somebody who only does what the screen says plays from the boat until the mill turns again and writes down everything that's said. `begin_test.py` has that player, and the other tests of the beginning use it: `bot_test.py` at any frame rate and with whatever silly thing it should do in between (`bot_cases.txt` has a lot of them), `reload_test.py` closes the page in the middle of everything and opens old games, `psst_test.py` is about the square after the talk with the priest, `late_test.py` about when the farmer is back, `job_test.py` and `begin_look.py` take pictures
- `story_play.py` somebody plays the story from any part on, walks where the lights lead, fights, picks, brews and talks, and everything that's said is written down (`story_bot.js` is that player). `story_jumps.py` goes to every part once, `story_reload.py` closes the page in every part and opens it again, `story_film.py` takes a picture whenever something is said, `story_first_day.py` the first day with a real finger
- `story_touch.py`, `story_touch2.py` picking, cutting, stirring, the bag, the recipes, the leaves on the map and the church door with a real finger, `story_ui.py` the windows on phones of all sizes, `story_round.py` whether she gets around whatever is between her and somebody she wants to talk to, `story_old.py` a game from before there was a story, `story_real.py` the page exactly as published, every part from the list
- `story_mess.py` the same player, but all the time something gets in the way: she goes home, turns up somewhere else, gets knocked out, the page is closed and opened again. `story_stalls.py` which moments make the page wait
- `begin_real.py` plays the beginning in real time, exactly as published, with a real finger
- `ask_test.py` plays the small quests from the first word to the last, all thirteen kinds, with a real finger. `small` on the smallest phone, `edge` everything that can get in between, `around` whether you can see what it was, whichever way she comes from
- `herd_test.py` a few minutes with the animals at 20, 30, 60 and 120 pictures a second: do they stay where they belong, do they make way, does she get through as fast as without them
- `town_test.py` a few minutes in the village at 20, 60 and 120 pictures a second: does everybody get around, do they make way, do they run from a berserk one and come back, does her familiar hide from them. `ways.py` checks the streets and the places they stand at
- `beside_test.py` walks her around with each devil at her side and measures whether it falls behind, stands inside her or hides her
- `stick.py` whether a thumb can sprint in every direction before it runs off the screen, on eight sizes of phone
- `flick_sim.js` thousands of thumbs that let go, some of them with a flick, and how often she rolls. `dash_test.py` the same through the page itself (give it an older page as well to compare), and flicks that come too early. `roll_test.py` the lesson on the first day with a thumb like a real one
- `winded_test.py` how far a roll goes with and without breath, and how long she stumbles, at 20, 30, 60 and 120 pictures a second
- `smalls.py` small things don't stop her, big things do (needs `rebuild-world.sh` to have run once)
- `rates.py` the same actions at 120, 60, 30 and 20 pictures a second and with hiccups, `loop.py` the same from the finger on, `runes.py` the slash and the circle
- `calm_test.py` no magic outside a fight, and the tuning window scrolls. `twins_test.py` several of a kind that all ask to stay: one circle is enough. `story_seeds.py` a part of the story again and again in a different order, and what it looks like when nothing happens any more
- `uireal.py`, `uifight.py` the screen, with real touches and in a fight
- `pagesheet.py`, `uisizes.py`, `look.py`, `inlook.py`, `docpics.py` pictures
- `shade_test.py` whether her familiar comes and goes by itself without ever being seen, and without popping in and out
- `map_test.py` whether the map goes to the corner without opening, and flashes there until it's been opened once. And taking it before the recipes, with going out and in again in between
- `river_test.py` the one at the river: when it comes, where it lies, and that it's up again in the same spot
- `lesson_test.py` the three spells of the first fight: the order, that she can cast them right away, and that time goes on
- `tome_test.py` how she gets the grimoire, from the digging to her first familiar, what happens when she walks off without it, and all the other kinds bringing it. `film out.jpg` takes pictures
- `wildhug_test.py` hugging the calm ones out there with a real finger, every kind: it asks to come along after that, and the circle takes it home without a second hug. Also leaving without it and coming back, and hugging one that is asking. `film out.jpg` takes pictures. `hug_test.py` all the other hugs
- `swap_test.py` the second devil: the grimoire flashes, opens on the right page and points at Summon until she has switched. `film out.jpg` takes pictures
- `edge_test.py` walks up to the edge of the world everywhere, from three sides, and measures how far away from something you can see she stops. Needs what `EDGE_DUMP=file.json python3 pack.py` writes down
- `shun_test.py` fights next to people and animals: how often somebody still stands where a hit lands. Give it an older page to compare
- `calls_test.py` the ones who walk to her place: the whole way on foot, at the door, in the house, on the road, and when the story needs them. `lane.py` works out their way again, after a change in the world between the village and her place
- `flock_test.py` the shepherd's sheep to the end, whatever she does with the storms: keeps one before or after she has found the last sheep, lets both go, goes down, goes home, closes the page. Nobody may pop up in the picture
- `little_test.py` new kinds berserk first, calling one from the book, the hug from Fire, the X, and the camera after a fight. `film out.jpg` takes pictures. `cloud_test.py` the storm by the shepherd's sheep: with the circle, after a hug, left alone, and when she has one already
- `insist_test.py` she says she knows her way: the farmer insists, and nothing is skipped
- `heal_test.py` she keeps backing away while she fights: it never gets its health back in the middle of it. `blocked_test.py` something is in between a devil and her: does it get to her, and how fast
- `save_test.py` whether everything is still there after closing the page, and nothing is left after starting over
- `end_test.py` after the end: who is in town with whom, over many visits, whether anybody gets stuck or stands inside somebody else, and the small god devil: hugged, kept, at home, and catching her
- `camp_test.py` she goes down in a lot of places: does she wake up by the fire, does what she picked wait for her, and is everybody back where they belong afterwards. `after_test.py` devils that don't hide any more once the story is over, and still do before that
- `walls_test.py` puts her next to every house, on every side, and measures how much of the picture is opened and how much of her would be hidden without it
- `ward_test.py` that she stands still in the wardrobe when she puts something on, and stays the way a finger turned her
- `snd_test.py` whether everything makes the right sound: every ground, every devil, every spell, the pot, the windows, every voice, every place. `snd_real_test.py` opens the page like a phone does and looks whether the first touch wakes the sound up, and whether it stops when the page is put away. `snd_back_test.py` acts like an iPhone that loses its sound when you switch apps. `vox_test.py` lets everybody say something: does it fit what's written, and is nobody cut off. `snd_story.py` plays the whole story and writes down what was heard
- `perf.py` start-up time and how much is drawn
- `favor_test.py` lets everybody ask for everything with every present, and checks that she gets what they've promised. `herbs_test.py` walks up to every plant and picks it, and looks at where the requests lead. `moon_test.py` plays the little girl's story from her wish to the locked church
