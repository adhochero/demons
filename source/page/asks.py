# somebody in the village had a fright and tells her about it: wild/ask.js has how it goes, wild/lines.js what they say
r("const LINES=(()=>{\n",rdw('ask.js')+"\nconst LINES=(()=>{\n")
r("HERD.step(dt);","HERD.step(dt);WORRY.step(dt);")
r("if(room){guestStep(dt);HERD.indoors(dt);","if(room){guestStep(dt);HERD.indoors(dt);WORRY.step(dt);")
# ---- it stays where it is until she has been there
r("const den=MILL.den(g,kind);","const den=WORRY.den(g,kind);")
r("quiet[kind]=now2+(kind==='boss'?420:60)+dice()*50;chartFear()}","quiet[kind]=now2+(kind==='boss'?420:60)+dice()*50;chartFear();WORRY.calmed(kind)}")
# ---- the smoke is only on the map once somebody has told her about it, or she has seen it herself
r("function chartFear(){const l=Object.values(berserk).filter(Boolean),","function chartFear(){const l=Object.values(berserk).filter(WORRY.known),")
r("/* dark smoke over the places where one has gone berserk. It moves aside a little where a name would be under it */","/* dark smoke over the places where one has gone berserk, as far as she knows. It moves aside a little where a name would be under it */")
r("'Tap a place to go there, or follow the dark smoke.'","'Tap a place to go there'+(Object.values(berserk).some(WORRY.known)?', or follow the dark smoke.':'.')")
# the mill's quest from the start: nobody has anything else on their mind then
r("function again(){finish();note=0;","function again(){finish();WORRY.stop();note=0;")
# ---- it's remembered
r("mill:0,scarf:null};","mill:0,scarf:null,worry:null};")
r("sv.scarf=o.scarf==='silk'?'silk':null;","sv.scarf=o.scarf==='silk'?'silk':null;sv.worry=o.worry||null;")
# ---- words
r("say('She has something on her mind. Tap her to talk.',4.5)","say((/seamstress|farmer|girl|innkeeper/.test(p.kind)?'She has something on her mind. Tap her':'He has something on his mind. Tap him')+' to talk.',4.5)")
# ---- for testing
r("['The mill quest, all over',.4,-13.5,()=>MILL.again()],","['The mill quest, all over',.4,-13.5,()=>MILL.again()],['A small quest, the next one',.4,-7.5,()=>WORRY.again()],")
