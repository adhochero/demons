# the people of the village. wild/folk.js has how they look, wild/town.js what they do all day
rdw=lambda n:open(ROOT+'/page/wild/'+n).read()
r("/* FANGS. A round, eager little thing",rdw('folk.js')+"\n/* FANGS. A round, eager little thing")
r("frame,glows,witch,demon,act,","frame,glows,witch,folk:FOLK.make,demon,act,")
r("/* right-hand gestures: tap a devil to lock on, swipe to cast */",rdw('town.js')+"\n/* right-hand gestures: tap a devil to lock on, swipe to cast */")
r("HUG.step(dt);if(room){guestStep(dt);stock(dt)}else{fearStep(dt);stir(dt);WILD.step(dt);flowStep(dt)}","HUG.step(dt);if(room){guestStep(dt);stock(dt)}else{fearStep(dt);stir(dt);WILD.step(dt);TOWN.step(dt);flowStep(dt)}")
r("art.near(x,z,1e9);arrive(x,z,a);stir(0,true);","art.near(x,z,1e9);arrive(x,z,a);stir(0,true);TOWN.arrive();")
r("  else HUG.tap(e.clientX,e.clientY)});","  else if(room||!TOWN.tap(e.clientX,e.clientY))HUG.tap(e.clientX,e.clientY)});")
