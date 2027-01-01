# Devils

Spooky-cute witch and devil game prototype for mobile browsers.

**Play:** https://adhochero.github.io/demons/

**The new story, Parts 1 to 3:** https://adhochero.github.io/demons/new/

That's the next version: a new story, a new map, day and night, and a few new rules. It's built part by part and has its own saves. Its source is in [`new/source/`](new/source/). Everything below is about the first version, which stays online as it is until the new one is finished.

Look: a painted autumn countryside in late-afternoon sun. Everything is drawn in code, so there are no image or model files to load. The world's layout and the lighting inside the apothecary are worked out ahead of time and packed into `index.html`.

Current build: the whole story, rough but playable from start to finish. A new game begins on a boat. You're the new apothecary, and the farmer is waiting at the docks to walk you to your place. On the way a devil comes running, and that's how you learn to run, to roll and to attack: everything slows down until you've done it. After that you gather, brew and help people, find out why the devils go berserk, and what really happened to the last apothecary. It takes about half an hour. Next to the story there's a big world to explore (a village, farms, a river with bridges and waterfalls, forest, marsh, meadow and ruins) and your home, the apothecary, with stairs, two ladders and a front door that leads outside. Ten people go about their day in the village. Tap one of them to talk, tap next to them to leave, and they go on where you left off. Now and then somebody has had a fright out there: they tell you in the village, or wait at your door. More than a hundred devils of ten kinds live around the world, and most of them have gone berserk: they look evil and attack when you come close. They don't like the roads, so you can still go for a walk. Wear one out, then slash to dispel it, and it's itself again. After that you can draw a circle around it to give it a hug and make it your familiar, or let it go. Tap a calm one to hug it. If you don't have one like it yet, it asks to come along after that, too. Nobody in the village may see your familiar, so it hides in your shadow as long as people are near, and a tap on its picture calls it back. Thumbstick walk, sprint and dodge, but out of breath a dodge only goes half as far and she stumbles; tap to lock on; four swipe spells with mana and cooldowns; a familiar at your side with a move of its own, and devils that rest at home. The grimoire has an illustrated page for every devil you take home, and a parchment map shows where you are, and the dark spots somebody has told you about.

To see the beginning again without touching your own game, add `?new` to the address: https://adhochero.github.io/demons/?new. That's a second game with its own save. It starts over every time you open it, and goes on after a reload.

For testing, add `?tune` to the address: https://adhochero.github.io/demons/?tune. That brings back the Tune button, with sliders and a "Go to" list. The list has every part of the story.

`index.html` is put together from the files in [`source/`](source/), so change those and build it again. The how-to is in [`source/README.md`](source/README.md).
