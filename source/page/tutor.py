# the first five minutes. wild/tutor.js has how it goes, wild/elder.js the old witch, wild/props.js the boat and what else she needs, ui/tutor.css and ui/tutor.html what is said in passing and the hand that shows how
# ---- who takes part, and with what
r("  const WHO={\n    /* THE BAKER.","  const WHO={\n"+rdw('elder.js')+"    /* THE BAKER.")
r("/* FANGS. A round, eager little thing",rdw('props.js')+"/* FANGS. A round, eager little thing")
r("folk:FOLK.make,","folk:FOLK.make,prop:PROP,")
r("/* right-hand gestures: tap a devil to lock on, swipe to cast */",rdw('tutor.js')+"\n/* right-hand gestures: tap a devil to lock on, swipe to cast */")
c,a,b=re.split('<!--ON TOP-->\n|<!--AFTER-->\n',rdu('tutor.html'))
r('<div id="dim"></div>\n','<style>\n'+rdu('tutor.css')+'</style>\n'+a+'<div id="dim"></div>\n')
r('<style>\n#panel{position:fixed;',b+'<style>\n#panel{position:fixed;')
# ---- it's remembered, and a second game can be started next to the first one: the address with ?new
r("mill:0,scarf:null,worry:null};","mill:0,scarf:null,worry:null,tut:0,first:null};")
r("sv.worry=o.worry||null;","sv.worry=o.worry||null;sv.first=['imp','fire','dark'].includes(o.first)?o.first:null;/* whoever has done something already doesn't need it any more */sv.tut=isFinite(o.tut)&&o.tut!==null?+o.tut:sv.bound.length||sv.mill?99:0;")
r("try{okSave(JSON.parse(localStorage.getItem('demons-save')||'null'))}catch(e){}","""/* ?new at the end of the address: a new game in a drawer of its own, the other one stays as it is. It starts over every time you open it, and goes on after a reload */
const NEW=/[?&#]new\\b/.test(location.search+location.hash),SAVE=NEW?'demons-new':'demons-save';if(NEW)try{const n=performance.getEntriesByType('navigation')[0];if(!n||n.type==='navigate')localStorage.removeItem(SAVE)}catch(e){}
try{okSave(JSON.parse(localStorage.getItem(SAVE)||'null'))}catch(e){}""")
r("localStorage.setItem('demons-save',JSON.stringify(sv))","localStorage.setItem(SAVE,JSON.stringify(sv))")
# ---- it starts with the first picture
r("let last=performance.now();\nfunction frame(now){keepPace(now-last);","let last=performance.now(),first=true;\nfunction frame(now){if(first){first=false;TUTOR.boot();document.body.classList.remove('fresh')}keepPace(now-last);")
# while a new game loads there's nothing on the screen yet that she hasn't been given
r('</head>\n<body>\n','</head>\n<body>\n'+c)
# ---- walking: not while the boat has her or she's being shown something, and nobody walks through the fence
r("  if(me.cast>0||me.down||trip||climb){spd=0;mode=climb?'climb':'idle'}","  if(TUTOR.holds||TUTOR.no('stick')){spd=0;mode='idle'}\n  if(me.cast>0||me.down||trip||climb){spd=0;mode=climb?'climb':'idle'}")
r("  if(climb)climbStep(dt);\n  else{","  if(climb)climbStep(dt);\n  else if(TUTOR.rides)TUTOR.ride(dt);\n  else{")
r("else solid(p,r)};\n/* the front door:","else{solid(p,r);if(TUTOR.on)TUTOR.wall(p,r)}};\n/* the front door:")
r("HUG.step(dt);TALK.step(dt);if(room){","HUG.step(dt);TALK.step(dt);TUTOR.step(dt);if(room){")
r("pose(dt,v,lf,ls);\n  tip.rotation.x=","pose(dt,v,lf,ls);if(TUTOR.on)TUTOR.wave(dt);\n  tip.rotation.x=")
r("lerp(P.position.x+vel.x*.22+tx2+MILL.s.x,","lerp(P.position.x+vel.x*.22+tx2+MILL.s.x+TUTOR.s.x,")
r("lerp(P.position.z+vel.z*.22+tz2+MILL.s.z,","lerp(P.position.z+vel.z*.22+tz2+MILL.s.z+TUTOR.s.z,")
r("if(!room){if(Math.hypot(p.x-PORCH.x,p.z-PORCH.z)<.8&&push(-1,0)>.45)travel(","if(!room){if(Math.hypot(p.x-PORCH.x,p.z-PORCH.z)<.8&&push(-1,0)>.45&&!TUTOR.locked())travel(")
r("  if(dg||cool>0||me.down||climb||trip)return;\n  me.cast=0;","  if(dg||cool>0||me.down||climb||trip||TUTOR.holds||TUTOR.no('stick'))return;\n  TUTOR.rolled();me.cast=0;")
r("gEl.addEventListener('pointerdown',e=>{if(TALK.talks())return;\n","gEl.addEventListener('pointerdown',e=>{if(TALK.talks()||TUTOR.no('stick')||TUTOR.draws(e.clientX,e.clientY))return;\n")
# ---- nobody has too much fear yet, except for the one on the bridge
r("function fearStep(dt){if((fearT-=dt)>0)return;","function fearStep(dt){if(TUTOR.on||(fearT-=dt)>0)return;")
r("gapTo(at(d),her())<MILL.wakes(d)&&","gapTo(at(d),her())<(TUTOR.wakes(d)<0?MILL.wakes(d):TUTOR.wakes(d))&&")
r("!d.rage&&d.hp<=d.max*T.rage)enrage(d)","!d.rage&&!d.easy&&d.hp<=d.max*T.rage)enrage(d)")
r("d.home={x,z};reset(d);d.yaw=yaw_;","d.home={x,z};d.easy=false;reset(d);d.yaw=yaw_;")
r("return{live,dress,undress,leave,","return{do:{go,face:face_,leap,hold,send,jump},peek,live,dress,undress,leave,")
# ---- nobody is hurt much, and nobody goes home beaten
r("  n*=T.edmg;me.hp-=n;","  n*=T.edmg*TUTOR.soft;me.hp-=n;")
r("target=null;say('You went down. Back to the coven…')}}","target=null;if(!TUTOR.down())say('You went down. Back to the coven…')}}")
r("if(me.down<.3)travel(","if(me.down<.3&&!TUTOR.up())travel(")
# ---- one spell at a time, and pumpkins to aim at
r("function cast(i){\n  if(me.down||me.cast>0||dg)return;","function cast(i){\n  if(me.down||me.cast>0||dg||TUTOR.no('s'+i)||TUTOR.holds)return;")
r("  if(!target)target=nearest(RANGE,1);\n","  if(!target&&TUTOR.bare(i))return;\n  if(!target)target=nearest(RANGE,1);\n")
r("ring.visible=!!target;if(target){const r=target.r*1.35+Math.sin(now2*5)*.03;ring.position.x=target.g.position.x;ring.position.z=target.g.position.z;","ring.visible=!!target;if(target){const r=target.r*(target.prop?1.9:1.35)+Math.sin(now2*5)*.03,q=target.prop?target.at:null;ring.position.y=q?q.y+.05:.045;ring.position.x=q?q.x:target.g.position.x;ring.position.z=q?q.z:target.g.position.z;")
r("s.kind==='blast'?12:6,3.2,.075);\n  if(s.kind==='bolt')","s.kind==='blast'?12:6,3.2,.075);if(d.prop){TUTOR.hit(d,s.kind);return}\n  if(s.kind==='bolt')")
# ---- nothing is on the screen before it's needed
r("  const on=pad.id!==null,fast=pad.mode==='sprint'&&on,","  if(TUTOR.no('stick'))return;\n  const on=pad.id!==null,fast=pad.mode==='sprint'&&on,")
r("ctx.fillStyle=glow;ctx.fillRect(wx-86,wy-86,172,172);","if(!TUTOR.no('s0')){ctx.fillStyle=glow;ctx.fillRect(wx-86,wy-86,172,172)}")
r("  for(let i=0;i<4;i++){const cd=me.cd[i],ok=","  for(let i=0;i<4;i++){if(TUTOR.no('s'+i))continue;const cd=me.cd[i],ok=")
r("  ctx.fillStyle='rgba(255,241,217,.7)';ctx.beginPath();ctx.arc(wx,wy,2.5,0,6.284);ctx.fill();\n","  if(!TUTOR.no('s0')){ctx.fillStyle='rgba(255,241,217,.7)';ctx.beginPath();ctx.arc(wx,wy,2.5,0,6.284);ctx.fill()}\n")
r("$('sp').parentNode.className=st.v<=0?'out':'';petHud(dt);","$('sp').parentNode.className=st.v<=0?'out':'';petHud(dt);TUTOR.draw(dt);")
# ---- the village: she is one of them for a while, and she goes where the script wants her
r("  function think(p,dt){const h=P.position,hx=h.x-p.x,","  function think(p,dt){if(p.led){p.led(p,dt);return}const h=P.position,hx=h.x-p.x,")
r("    const e=1-Math.exp(-11*dt),a=p.a;for(const n of['ux',","    if(p.wear)p.wear(W);const e=1-Math.exp(-11*dt),a=p.a;for(const n of['ux',")
r("g.position.set(p.x,art.lift(p.x,p.z),p.z);g.rotation.y=p.yaw}\n","g.position.set(p.x,p.floor?p.floor(p):art.lift(p.x,p.z),p.z);g.rotation.y=p.yaw}\n")
r("    chat(t,o){const u=t%4.6;","    /* the old witch, waiting for you. She doesn't mind */\n    stand(t,o){const u=t%9;o.hy=.12*S(t*.7);o.hx=.02+.03*S(t*1.3);o.y=.008*A(S(t*2.1));if(u>5&&u<7.6)o.mood='happy'},\n    chat(t,o){const u=t%4.6;")
r("    send(p,x,z,at){if(!p.far){p.far=p.day}p.day=[{x,z,at,act:'wait',t0:1e9,t1:1e9,node:null}];Object.assign(p,{n:0,x,z,yaw:at,path:null,run:null,scare:0,act:'wait',","    send(p,x,z,at,act='wait'){if(!p.far){p.far=p.day}p.day=[{x,z,at,act,t0:1e9,t1:1e9,node:null}];Object.assign(p,{n:0,x,z,yaw:at,path:null,run:null,scare:0,act,")
r("  return{folk,ACT,NODES,N,route,setOff,\n","  return{folk,ACT,NODES,N,route,setOff,tools:{move,turnTo},one(p,dt){think(p,dt);pose(p,dt)},\n")
r("if(pet&&pet.g.visible&&pet.mode==='follow'&&!p.talk&&!LINES.brave(p))see(pet,false);","if(pet&&pet.g.visible&&pet.mode==='follow'&&!p.talk&&!LINES.brave(p)&&!TUTOR.on)see(pet,false);")
# ---- talking to her, also inside, and what the others say as long as you're new
r("  const NAME={baker:'The baker',","  const NAME={elder:'The old witch',baker:'The baker',")
r("  const free=(x,z,r)=>{const t={x,y:0,z};solid(t,r);return Math.hypot(t.x-x,t.z-z)<.04};\n  /* a straight way there */","  const free=(x,z,r)=>{const t={x,y:P.position.y,z};block(t,r);return Math.hypot(t.x-x,t.z-z)<.04};\n  /* a straight way there */")
r("  function open(){const l=LINES.of(e.p);","  function open(){const l=LINES.of(e.p);TUTOR.talk(e.p);")
r("  function of(p){if(WORRY.mine(p))return fright(p);","  function of(p){const t0=TUTOR.say(p);if(t0)return t0;if(WORRY.mine(p))return fright(p);")
r("  const about=p=>WORRY.mine(p)?","  const about=p=>TUTOR.on?null:WORRY.mine(p)?")
# ---- the lights can follow a road
r("  const lights=[],leads=[],ways_=[];let free_=","  /* a road they stay on, instead of the shortest way */\n  let road=null;const onRoad=(x,z)=>{let k=0,b=FAR;road.forEach((q,i)=>{const d=(q.x-x)**2+(q.z-z)**2;if(d<b){b=d;k=i}});return[[x,z],...road.slice(k+2,k+26).map(q=>[q.x,q.z])]};\n  const lights=[],leads=[],ways_=[];let free_=")
r("more=30;q=pieces(land,steps,NR,NF,cellOf,spot,p.x,p.z,40,goal)}","more=30;q=road?onRoad(p.x,p.z):pieces(land,steps,NR,NF,cellOf,spot,p.x,p.z,40,goal)}")
r("      if(!room){const[i,j]=cellOf(p.x,p.z),c=near(land,NR,NF,i,j,4),","      if(road&&!room){if(due<=0&&!fight&&!trip&&!me.down){due=3.9-Math.min(1.1,Math.hypot(vel.x,vel.z)*.18);breathe()}}\n      else if(!room){const[i,j]=cellOf(p.x,p.z),c=near(land,NR,NF,i,j,4),")
r("  function clear(){mark=goal=steps=null;sv.mark=null;keep();cross()}","  function clear(){mark=goal=steps=road=null;sv.mark=null;keep();cross()}")
r("    set(r,f,n){look();const c=near(","    road(l,r,f,n){clear();road=l;goal=spot(cellOf(RT.x*r+F.x*f,RT.z*r+F.z*f).reduce((i,j)=>j*NR+i));mark={r,f,n};due=.4;cross()},\n    set(r,f,n){road=null;look();const c=near(")
# ---- for testing
r("const b=e.target.closest('button');if(!b||me.down)return;const[,r,f,first]=JUMPS[b.dataset.i];showPanel(false);travel(()=>{if(first)first();","const b=e.target.closest('button');if(!b||me.down)return;const[,r,f,first,go]=JUMPS[b.dataset.i];showPanel(false);if(go)return go();travel(()=>{TUTOR.stop();if(first)first();")
r("$('go').innerHTML=JUMPS.map(","const LESSONS=['The boat','The dock','The way home','Fangs','The pumpkins','The question','The bridge','The front door','The coven, first time','The square','The priest','The goodbye'];\nif(NEW)JUMPS.unshift(...LESSONS.map((n,i)=>['Tutorial: '+n.replace(/^The /,'the '),0,0,null,()=>{TUTOR.stop();if(i>6&&!sv.bound.length)sv.bound=['fire'];if(i<7){sv.bound=[];summon(null)}TUTOR.begin(i)}]));else JUMPS.push(['The tutorial, as a new player',0,0,null,()=>{location.href=location.pathname+'?tune&new'}]);\n$('go').innerHTML=JUMPS.map(")
# ---- a tap on what the hint is about
r("  else if(room||!TOWN.tap(e.clientX,e.clientY))HUG.tap(e.clientX,e.clientY)});","  else if(!TUTOR.tap(e.clientX,e.clientY)&&(room||!TOWN.tap(e.clientX,e.clientY)))HUG.tap(e.clientX,e.clientY)});")
# ---- nobody else has a fright meanwhile, and nobody is sent home from the square
r("  function step(dt){\n    /* once she has seen one with her own eyes she knows where it is */","  function step(dt){if(TUTOR.on)return;\n    /* once she has seen one with her own eyes she knows where it is */")
r("const enough=v=>{if(e.ph==='talk')return false;","const enough=v=>{if(e.ph==='talk'||TUTOR.keeps(e.p))return false;")
# ---- what this is, for whoever looks for it
r("Most devils out there are calm and like a hug.","A new game begins with a boat ride: an old witch meets you at the docks, walks you home and shows you everything on the way, then introduces you in the village. Most devils out there are calm and like a hug.")
