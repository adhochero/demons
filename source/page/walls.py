# Walls only open up around somebody who really is behind them. Runs after job.py
r("uOpen:{value:0},","uOpen:{value:0},uHid:{value:new THREE.Vector2()},")
r("""uniform vec3 uHero,uFoe;uniform float uOpen;
/* walls and roofs between you and the witch (or your target) open up around them, like the leaves do */
float gape(vec3 who){vec3 h=""","""uniform vec3 uHero,uFoe;uniform float uOpen;
#if CUT>1
/* houses: only for somebody who's behind one. x: the witch, y: the other one, 1 when a house is in the way, see BEHIND */
uniform vec2 uHid;
#else
const vec2 uHid=vec2(1.);
#endif
/* walls and roofs between you and the witch (or your target) open up around them, like the leaves do */
float gape(vec3 who,float hid){if(hid<.004)return 9.;vec3 h=""")
r("return length(q*vec2(1.,.82))-(1.05+uOpen*.9)*smoothstep(.35,1.4,ahead);}","return length(q*vec2(1.,.82))-(1.05+uOpen*.9)*hid*smoothstep(.35,1.4,ahead)+(1.-hid)*.6;}")
r("float open=min(gape(uHero),gape(uFoe)),","float open=min(gape(uHero,uHid.x),gape(uFoe,uHid.y)),")
r("/* called every frame: keeps the sun's shadow map on what you see, and moves the air */",open(ROOT+'/page/tale/walls.js').read()+"/* called every frame: keeps the sun's shadow map on what you see, and moves the air */")
r("else U.uFoe.value.set(0,-99,0);\n  const t=U.uTime.value;","else U.uFoe.value.set(0,-99,0);\n  if(U.uIn.value<.5)BEHIND.step(dt,hero,foe,fight);\n  const t=U.uTime.value;")
