# The small things from his list of December 28. Runs last
import re as _re
_seal=_re.search(r'<button class="seal" aria-label="Close">(<svg.*?</svg>)</button>',s,_re.S).group(1)
# ---- both hands out when she binds or calls one, calling one from the book, sweat, and Fire is hot: wild/hands.js
r("/* legs, arms, coat and hat. Only what is above her hips bobs, so her feet stay on the ground */",open(ROOT+'/page/wild/hands.js').read()+"/* legs, arms, coat and hat. Only what is above her hips bobs, so her feet stay on the ground */")
r("  stag.pose();\n","  stag.pose();HANDS.pose();\n")
r("  rig.rotation.y=yaw;\n  const sprinting=","  CALL.step(dt);HANDS.step(dt);SWEAT.step(dt,mode==='winded'&&v>.5);rig.rotation.y=yaw;\n  const sprinting=")
r("ctx.globalAlpha=1;WILD.draw(dt);TALK.draw(dt);","ctx.globalAlpha=1;WILD.draw(dt);TALK.draw(dt);SWEAT.draw();")
r("function bindStep(d,dt){const p=d.g.position;","function bindStep(d,dt){const p=d.g.position;HANDS.at(d,.30);")
r("if(b.dataset.k)TUTOR.tale.swapped();summon(b.dataset.k||null)});","if(b.dataset.k){/* the book closes, and then she calls it */TUTOR.tale.swapped();CALL.from(b.dataset.k);openWin(null)}else summon(null)});")
r("    MORE[o.kind](o,e.t,b);\n","    MORE[o.kind](o,e.t,b);if(o.kind==='fire'&&b<.6&&e.t>=.6)singe(o);\n")
# ---- a conversation stays until she closes it with the X. A tap next to the paper does nothing, and one that was on its way when it came up doesn't count either
r('<p id="twho"></p><div id="tpaper">','<p id="twho"></p><button id="tshut" class="seal" aria-label="Close">'+_seal+'</button><div id="tpaper">')
r("#tin{padding:30px 20px 20px}","#talk .seal{right:-8px;top:-21px}#tin{padding:30px 20px 20px}")
r("  box.addEventListener('click',next);\n","  const taps=()=>{if(e&&e.t>.4)next()};box.addEventListener('click',taps);$('tshut').addEventListener('click',v=>{v.stopPropagation();if(talks())stop(last())});\n")
r("if(on_(q.x,q.y))next();else leave()});","if(on_(q.x,q.y))taps()});")
r("  /* a finger next to the paper. Only a tap leaves, so nobody is gone because of a thumb that is still looking for its stick. A tap on whoever is talking, or just past the edge of the paper, goes on like one on the paper */","  /* a finger next to the paper does nothing, there's an X for that. A tap on whoever is talking, or just past the edge of the paper, goes on like one on the paper */")
r("A tap on the paper goes on to the next line, a tap anywhere else leaves.","A tap on the paper goes on to the next line, the X leaves.")
# ---- the camera stays on both of them for a moment when a fight is over, and then it comes back slowly
r("  const inF=target&&target.mad?1:0;zoom+=(inF-zoom)*(1-Math.exp(-3*dt));\n  const tx2=target?(target.g.position.x-P.position.x)*.35*zoom:0,tz2=target?(target.g.position.z-P.position.z)*.35*zoom:0;\n",
"""  const inF=target&&target.mad?1:0;
  /* o: the last one she fought. It stays in the picture for two seconds, unless she has run away from it or somebody else is next. x, z: how far the camera leans over */
  if(inF){fcam.o=target;fcam.t=2.1}else if(fcam.o){fcam.t-=dt;const q=fcam.o;if(fcam.t<=0||target||me.down||trip||room||q.mad&&!q.stun||dist2(q.g.position,P.position)>13)fcam.o=null}
  zoom+=((inF||fcam.o?1:0)-zoom)*(1-Math.exp(-(inF||fcam.o?3:1.5)*dt));
  {const q=target||fcam.o,to=q?q.g.position:P.position,gx=(to.x-P.position.x)*.35*zoom,gz=(to.z-P.position.z)*.35*zoom,e=1-Math.exp(-(target?60:fcam.o?14:1.7)*dt);if(trip){fcam.x=fcam.z=0}else{fcam.x+=(gx-fcam.x)*e;fcam.z+=(gz-fcam.z)*e}}
  const tx2=fcam.x,tz2=fcam.z;
""")
r("const camT=new THREE.Vector3();let zoom=0,","const camT=new THREE.Vector3(),fcam={o:null,t:0,x:0,z:0};let zoom=0,")
# ---- a kind she has never calmed down is always berserk, so she has to work for it. sv.met: the ones she has. Everybody of a kind who is calm shows up after that
r("seen:[],vow:null,","seen:[],/* the kinds she has calmed down at least once */met:[],vow:null,")
r("sv.free=nums(o.free);","sv.free=nums(o.free);sv.met=Array.isArray(o.met)?o.met.filter(k=>K.includes(k)):null;")
r("const over=g=>TUTOR.tale.over(g.kinds[0])||g.kinds[0]==='spider'&&MILL.state()>3&&(g.i!==1||owns('spider'));","const over=g=>met(g.kinds[0])&&(TUTOR.tale.over(g.kinds[0])||g.kinds[0]==='spider'&&MILL.state()>3&&(g.i!==1||owns('spider')));")
r("/* is it out for the moment. There is only one Death:","""/* has she ever calmed one of these down */
const met=k=>sv.met.includes(k)||owns(k);
/* a game from before that was written down: what she must have met by now */
const metBefore=()=>{const l=new Set(sv.bound),d=k=>sv.did.includes(k);for(const n of sv.free){const g=packs[n>>5];if(g)for(const k of g.kinds)l.add(k)}if(sv.know.includes('smoke'))l.add('imp');if(sv.mill>2)l.add('spider');if(d('cloud')||d('sheep'))l.add('storm');if(d('dark')||d('girl'))l.add('dark');if(d('calmed'))l.add('boss');return[...l]};if(!sv.met)sv.met=metBefore();
/* is it out for the moment. Nobody is calm whose kind she has never calmed down. There is only one Death:""")
r("||(!h.g.fear||h.free)&&TUTOR.no('smoke');","||(!h.g.fear||h.free)&&(TUTOR.no('smoke')||!met(h.kind));")
r("let stirT=0,shy=false;function stir","let stirT=0,shy=-9;function stir")
r("  /* the first one she has dispelled is calm, and from now on there are others like that. Whoever lives close by waits until she has been somewhere else */\n  if(shy!==TUTOR.no('smoke')){shy=!shy;if(!shy&&!now)for(const g of packs)if(!g.on&&Math.hypot(p.x-g.x,p.z-g.z)<52)g.later=true}\n",
  "  /* she has dispelled the first one of its kind, and from now on there are calm ones like that. Whoever lives close by waits until she has been somewhere else */\n  {const n=TUTOR.no('smoke')?-1:sv.met.length;if(n!==shy){if(n>shy&&shy>-9&&!now)for(const g of packs)if(!g.on&&Math.hypot(p.x-g.x,p.z-g.z)<52)g.later=true;shy=n}}\n")
r("  function freed_(d){const h=d.mind.h;h.friend=true;","  function freed_(d){const h=d.mind.h;if(!sv.met.includes(d.kind)){sv.met.push(d.kind);keep();fearT=0}h.friend=true;")
r("sv.cures=0;sv.seen=[];SEEN.clear();","sv.cures=0;sv.seen=[];sv.met=[];SEEN.clear();")
