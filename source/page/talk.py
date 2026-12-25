# talking to people. wild/talk.js has how it works, wild/lines.js what they say, ui/talk.css and ui/talk.html the speech box
rdu=lambda n:open(ROOT+'/page/ui/'+n).read()
seal=re.search(r'<svg.*?</svg>',rdu('seal.svg'),re.S).group(0)
r('<style>\n#panel{position:fixed;','<style>\n'+rdu('talk.css')+'</style>\n'+rdu('talk.html').replace('<!--SEAL-->',seal)+'<style>\n#panel{position:fixed;')
r("/* right-hand gestures: tap a devil to lock on, swipe to cast */",rdw('lines.js')+rdw('talk.js')+"\n/* right-hand gestures: tap a devil to lock on, swipe to cast */")
# ---- she walks up to them, and stays there
r("  if(me.cast>0||me.down||trip||climb){spd=0;mode=climb?'climb':'idle'}","  if(TALK.on()){if(dg||me.down||trip||climb||me.cast>0||TALK.enough(spd))TALK.stop();else[ix,iy,spd,mode]=TALK.steer()}\n  if(me.cast>0||me.down||trip||climb){spd=0;mode=climb?'climb':'idle'}")
r("HUG.step(dt);if(room){","HUG.step(dt);TALK.step(dt);if(room){")
# ---- the camera comes closer, and a bit lower, so the box has room under them
r("  camT.lerp(new THREE.Vector3(P.position.x+vel.x*.22+tx2,P.position.y,P.position.z+vel.z*.22+tz2),1-Math.exp(-6*dt));\n  cam.position.copy(camT).addScaledVector(camDir,DIST*(1+.14*zoom));",
  "  const tk=TALK.s.k,tm=tk*(TALK.on()?1:0),FAR=DIST*(1+.14*zoom)*(1-.47*tk);\n  camT.lerp(new THREE.Vector3(lerp(P.position.x+vel.x*.22+tx2,TALK.s.x-F.x*.95,tm),P.position.y,lerp(P.position.z+vel.z*.22+tz2,TALK.s.z-F.z*.95,tm)),1-Math.exp(-6*dt));\n  cam.position.copy(camT).addScaledVector(camDir,FAR);")
r("target?target.g.position:pet&&!room?pet.g.position:null,DIST*(1+.14*zoom),zoom);","target?target.g.position:pet&&!room?pet.g.position:null,FAR,zoom);")
# ---- the other one stops and turns to her
r("    else if(p.path){const e=p.path[p.k]","    else if(p.talk){const a=toHer+lim(wrap(YAW-toHer),-.80,.80);turnTo(p,a,7,dt);p.look+=(lim(wrap(toHer-p.yaw),-.5,.5)*.6-p.look)*(1-Math.exp(-6*dt))}\n    else if(p.path){const e=p.path[p.k]")
r("const k=aside(p),sx=","const k=p.talk?null:aside(p),sx=")
r("    if(p.run){/* shaking all over */","    if(p.talk){const t=TALK.s,w=TALK.talks()?t.speaks:0;W.mood=TALK.talks()?t.mood:'calm';W.hx=(.02+.07*A(S(now2*4.6)))*w;W.hy=.10*S(now2*1.7)*w;W.rx=-.34*A(S(now2*1.9))*w;W.ux=t.mood==='scared'?-.05*w:.03*w}\n    else if(p.run){/* shaking all over */")
r("if(!p.path&&p.v<.25){ACT[p.act]","if(!p.path&&p.v<.25&&!p.talk){ACT[p.act]") if s.count("if(!p.path&&p.v<.25){ACT[p.act]")==1 else None
r("b.hi=rnd(24,36);b.wave=1.5;return true}","if(TALK.ask(b))return true;b.hi=rnd(24,36);b.wave=1.5;return true}")
r("  ctx.globalAlpha=1;WILD.draw(dt);","  ctx.globalAlpha=1;WILD.draw(dt);TALK.draw(dt);")
# ---- a tap anywhere goes on
r("gEl.addEventListener('pointerdown',e=>{if(e.pointerId===pad.id)return;","gEl.addEventListener('pointerdown',e=>{if(TALK.talks()){TALK.next();return}if(e.pointerId===pad.id)return;")
r("gEl.addEventListener('pointerdown',e=>{\n","gEl.addEventListener('pointerdown',e=>{if(TALK.talks())return;\n")
r("busy=()=>!panel.hidden||!book.hidden||!chart.hidden;","busy=()=>!panel.hidden||!book.hidden||!chart.hidden||TALK.talks();")
# ---- who has something on their mind is easy to find, and the seamstress doesn't run from the Spider any more once she has seen what it can do
r("  function next_(p){const l=p.day.map((s,i)=>i===p.n?0:","  function next_(p){const stay=LINES.waits(p);if(stay&&stay.length<2)return stay[0];const l=p.day.map((s,i)=>i===p.n||stay&&!stay.includes(i)?0:")

r("if(pet&&pet.g.visible&&pet.mode==='follow')see(pet,false);","if(pet&&pet.g.visible&&pet.mode==='follow'&&!p.talk&&!LINES.brave(p))see(pet,false);")
r("    if(pet&&!p.run&&p.used>.05&&p.used<1&&W.mood==='happy'","    if(LINES.brave(p)&&!p.talk&&!p.run){const l=Math.hypot(pet.g.position.x-p.x,pet.g.position.z-p.z);if(l<4.2){W.mood='scared';W.ux-=.07;W.y+=.008*A(S(now2*34));W.hy=0}}\n    if(pet&&!p.run&&p.used>.05&&p.used<1&&W.mood==='happy'")

# ---- the first time she comes near somebody who wants to tell her something
r("    step(dt){track(dt);for(const p of folk){const q=Math.hypot(p.x-P.position.x,p.z-P.position.z);if(q>90)continue;","    step(dt){track(dt);for(const p of folk){const q=Math.hypot(p.x-P.position.x,p.z-P.position.z);if(q>90)continue;if(!(told&8)&&q<6.5&&LINES.about(p)&&!TALK.on()){told|=8;say('She has something on her mind. Tap her to talk.',4.5)}")
r("/* a hint the first time only. 1: outside, 2: near a berserk one, 4: next to one at home */","/* a hint the first time only. 1: outside, 2: near a berserk one, 4: next to one at home, 8: near somebody with a bubble */")
r("      if(p.t<=0)setOff(p,next_(p))}","      if(p.t<=0){const n=next_(p);if(n===p.n)p.t=9;else setOff(p,n)}}")
r("    arrive(){for(const p of folk)if(!p.o)body(p)},","    arrive(){for(const p of folk){if(!p.o)body(p);const stay=LINES.waits(p);if(stay&&!stay.includes(p.n)&&!p.run){const n=stay[0],s=p.day[n];Object.assign(p,{n,x:s.x,z:s.z,yaw:s.at,path:null,act:s.act,t:rnd(s.t0,s.t1),since:0,stuck:0})}}},")
# ---- while they talk, the devil at her side stays out of the picture of the two of them: further up the screen, or on her other side
r("  function rate(o,h,a,l,back){const p=o.g.position,","  const chat=(o,h,x,z,p)=>{const u=h.x+x-p.x,w=h.z+z-p.z,v=hides(o,u,w),m=hides(o,x,z),up=x*F.x+z*F.z,q=o.g.position;return 5*Math.max(0,v)+4*Math.max(0,m)-.5*Math.min(0,v)-.5*Math.min(0,m)+Math.max(0,.4-up)*1.1+Math.max(0,WIDE[o.kind]+1.1-Math.hypot(u,w))*3+.12*Math.hypot(h.x+x-q.x,h.z+z-q.z)};\n  function rate(o,h,a,l,back){if(TALK.partner)return chat(o,h,S(a)*l,C(a)*l,TALK.partner);const p=o.g.position,")
r("    if(!b.rest&&(b.t-=dt)<=0){b.t=.12;pick(","    if(!b.chat!==!TALK.partner){b.chat=!!TALK.partner;b.rest=false;b.L=0}\n    if(!b.rest&&(b.t-=dt)<=0){b.t=.12;pick(")
# ---- somebody who is backing off from the devil at her side calms down when she talks to them. If it's the one they are most afraid of, they won't
r("if(!b||b.run)return false;","if(!b||b.run&&unrest())return false;if(b.run){if(pet&&pet.kind===b.w.fear&&!LINES.brave(b)){say(TALK.NAME[b.kind]+' is too scared of '+pet.k.n.replace(/^The /,'the ')+'. Send it home first.',4);return true}b.run=null;b.scare=0}")
r("function calm(){HUG.stop();","function calm(){HUG.stop();TALK.stop();")
# the price of a swap is gone, summoning is free
r("const SWAP=5,wisps=[]","const wisps=[]")
