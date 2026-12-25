# changes in the game code (runs inside build14.py)
# ---- the page: a dark veil for going in and out, the name of the place, somewhere to jump to while testing
r('<div id="vig"></div>','<div id="vig"></div>\n<div id="veil"></div>')
r("#pad{position:fixed;inset:0;pointer-events:none}","/* goes dark for a moment when you walk through a door */\n#veil{position:fixed;inset:0;pointer-events:none;background:#1d1838;opacity:0}\n#pad{position:fixed;inset:0;pointer-events:none}")
r('<b>Combat test</b>','<b id="where">The coven</b>')
r("#sl h3{margin:20px 0 0;","#go{display:grid;grid-template-columns:1fr 1fr;gap:7px;margin:0 0 20px}#go button{min-height:40px;border:0;border-radius:11px;background:#6a5792;font-weight:600;font-size:13.5px;padding:4px 8px}\n#sl h3{margin:20px 0 0;")
r('  <h2>Tuning</h2>','  <h2>Go to</h2>\n  <p>Jump straight to a place, for testing.</p>\n  <div id="go"></div>\n  <h2>Tuning</h2>')
r('<p id="tip" class="plate">Tap a devil to lock on, then swipe to cast.<br>Dodge out of the red.</p>','<p id="tip" class="plate">Welcome home. Take the curved stairs down, and the front door is on your left.</p>')
r('<meta name="claude:search" content="A mobile movement and combat prototype for a spooky-cute witch game. Walk, sprint and dodge-roll a little witch around an autumn graveyard with a thumbstick,','<meta name="claude:search" content="A mobile prototype for a spooky-cute witch game with an open world. Walk, sprint and dodge-roll a little witch through a big autumn countryside with a village, a river, farms, a marsh and a deep forest, go inside the coven and climb its stairs and ladders. Move with a thumbstick,')
# stamina: a sprint lasts a little longer and it comes back a little faster. It only pauses once it has run out and turned red
r("drain:16,rest:20,rwait:2,","drain:13,rest:23,rwait:2,")
r("if(!o.pop60)delete o.pop;Object.assign(T,o)}catch(e){}T.pop60=1;","if(!o.pop60)delete o.pop;if(!o.rest23){delete o.drain;delete o.rest}Object.assign(T,o)}catch(e){}T.pop60=T.rest23=1;")
r("function spend(n){st.v=Math.max(0,st.v-n);st.wait=T.rwait}","function spend(n){st.v=Math.max(0,st.v-n);st.wait=st.v>0?0:T.rwait}")
r("['rwait','Wait before refill',","['rwait','Wait once it has run out',")

# ---- the scene
r("cols=art.cols;","solid=art.bump,coven=art.coven;")
r("let pi=0;\nfunction puff(x,z,vx,vz){const p=puffs[pi++%puffs.length];p.o.position.set(x,.13,z);","let pi=0;\nfunction puff(x,z,vx,vz){const p=puffs[pi++%puffs.length];p.o.position.set(x,ground(x,z)+.13,z);")

# ---- places, doors, stairs and ladders
r("/* ---------- movement ---------- */\n","""/* ---------- places: the country outside, and inside the coven ---------- */
/* room: she is inside. up: on the gallery or the balcony. climb: on a ladder. trip: going through a door */
let room=false,up=0,climb=null,trip=null,latch=null;
const ground=(x,z)=>room?coven.floor(x,z,up):art.lift(x,z),veil=$('veil');
/* nobody walks through things, inside or out. Inside is cosier, so everybody is a little slimmer */
const block=(p,r)=>{if(room)coven.bump(p,Math.min(r,up?.15:.2),up);else solid(p,r)};
/* the front door: outside it looks down and to the right, inside you come out from under the main floor */
const PORCH={x:-2.9,z:125.52},HALL={x:-2.55,z:3.62};
/* where you put your foot, where you get off at the top, where you stand after, and which way you climb */
const LADDERS=[{foot:[-.32,-2.12],top:[-.32,-2.98],land:[-.32,-3.45],y:coven.TOP,dir:[0,-1]},{foot:[-2.02,1.47],top:[-2.82,1.47],land:[-3.26,1.47],y:coven.BAL,dir:[-1,0]}];
/* it goes dark, f() moves everything, it gets light again */
function travel(f){if(trip)return;trip={t:0,f}}
function tripStep(dt){trip.t+=dt;if(trip.f&&trip.t>.26){const f=trip.f;trip.f=null;f();rearm()}const o=trip.t<.26?trip.t/.26:trip.t<.36?1:1-(trip.t-.36)/.32;veil.style.opacity=Math.max(0,o).toFixed(3);if(o<=0)trip=null}
/* everything that belongs to a fight stops */
function calm(){target=null;me.cast=me.web=0;for(const d of demons)reset(d);for(const l of[teles,hits]){for(const q of l)art.give(q.o);l.length=0}for(const s of shots)art.give(s.o);shots.length=0;for(const w of wisps)art.wispIn(w.o),sv.soot+=w.s;wisps.length=0}
function arrive(x,z,a){P.position.set(x,ground(x,z),z);vel.set(0,0,0);dg=climb=null;yaw=a;rig.rotation.set(0,a,0);roll.rotation.set(0,0,0);camT.copy(P.position);latch=[x,z];if(pet){pet.mode='follow';pet.yaw=a;besideHer(pet)}}
/* the companion comes along: through doors, up ladders */
function besideHer(o){const p=o.g.position,s=Math.sin(yaw),c=Math.cos(yaw);p.set(P.position.x-s*.6+c*.6,0,P.position.z-c*.6-s*.6);block(p,.2);p.y=ground(p.x,p.z);if(Math.abs(p.y-P.position.y)>.5)p.copy(P.position)}
function goHome(x=.95,z=1.75,u=0,a=.75){calm();empty();room=true;up=u;art.goIn(true);settle();arrive(x,z,a)}
function goOut(x=PORCH.x+1.35,z=PORCH.z,a=Math.PI/2){calm();empty();room=false;up=0;for(const o of guests)o.g.visible=false;guests.length=0;art.goIn(false);art.near(x,z,1e9);arrive(x,z,a);stir(0,true);
  if(!told){told=1;say('Tap a devil to lock on, then swipe to cast. Dodge out of the red.',5)}}
let told=0;
/* walking up to a door or a ladder and pushing on uses it. (wx, wz) is which way you push */
function wayOn(wx,wz){const p=P.position,push=(x,z)=>wx*x+wz*z;
  /* just through a door with your thumb still pushing: that doesn't take you straight back */
  if(latch&&Math.hypot(p.x-latch[0],p.z-latch[1])<1.3)return;latch=null;
  if(!room){if(Math.hypot(p.x-PORCH.x,p.z-PORCH.z)<.8&&push(-1,0)>.45)travel(()=>goHome(HALL.x,HALL.z+.75,0,0));return}
  if(!up&&p.y<0&&Math.hypot(p.x-HALL.x,p.z-HALL.z)<.62&&push(0,-1)>.5)return travel(()=>goOut());
  for(const L of LADDERS){const[a,b]=L.dir;if(up?Math.abs(p.y-L.y)<.2&&Math.hypot(p.x-L.top[0]-a*.22,p.z-L.top[1]-b*.22)<.40&&push(a,b)<-.6:p.y>1.3&&Math.hypot(p.x-L.foot[0],p.z-L.foot[1])<.36&&push(a,b)>.6){climb={L,on:!up,t:0,x:p.x,z:p.z,y:p.y};dg=null;roll.rotation.x=0;vel.set(0,0,0);return}}}
/* up or down: step to the ladder, climb, step off. She faces the ladder both ways */
function climbStep(dt){const{L,on}=climb,A=[L.foot[0],coven.MID,L.foot[1]],B=[L.top[0]-L.dir[0]*.12,L.y-.05,L.top[1]-L.dir[1]*.12],C=[L.land[0],L.y,L.land[1]],D=[L.foot[0]-L.dir[0]*.34,coven.MID,L.foot[1]-L.dir[1]*.34],way=on?[[climb.x,climb.y,climb.z],A,B,C]:[[climb.x,climb.y,climb.z],B,A,D],T3=[.16,1.15,.26];
  climb.t+=dt;let t=climb.t,k=0;while(k<2&&t>T3[k])t-=T3[k++];const u=Math.min(1,t/T3[k]),a=way[k],b=way[k+1],e=k===2?1-(1-u)*(1-u):u;P.position.set(a[0]+(b[0]-a[0])*e,a[1]+(b[1]-a[1])*e+(k===2&&on?Math.sin(u*Math.PI)*.06:0),a[2]+(b[2]-a[2])*e);
  let f=Math.atan2(L.dir[0],L.dir[1])-yaw;f=Math.atan2(Math.sin(f),Math.cos(f));yaw+=f*(1-Math.exp(-16*dt));
  if(climb.t>=T3[0]+T3[1]+T3[2]){up=on?1:0;climb=null;if(pet){besideHer(pet);puff(pet.g.position.x,pet.g.position.z,0,0)}}}
/* devils you have bound live here. Each has a favorite spot: place, height, which way it looks, size */
const NOOK={imp:[2.02,5.20,-3.80,.75,.95],fire:[.15,1.5,-1.00,.5,.9],snake:[3.62,5.33,-4.42,.7,.8],storm:[-1.75,1.5,2.35,.9,.9],hexer:[-3.35,4.35,2.35,.95,.95],dark:[6.45,-2.05,-.80,.8,.95],spider:[-2.35,4.7,-3.55,1.15,.8],knife:[1.25,1.5,-2.25,.6,.92],brute:[-3.42,-1.2,5.12,.75,.92],boss:[6.92,-2.05,-1.72,.7,.5]},guests=[];
function settle(){for(const o of guests)if(!pet||o!==pet)o.g.visible=false;guests.length=0;for(const k of sv.bound){if(k===sv.active||!NOOK[k])continue;const[x,y,z,a,s]=NOOK[k],o=pets[k]||(pets[k]=Object.assign(body(k),{kind:k,k:KINDS[k]}));o.g.scale.setScalar(s);o.g.position.set(x,y,z);o.b.position.y=0;o.b.scale.set(1,1,1);o.b.rotation.set(0,0,0);o.at=a;o.yaw=a;o.g.rotation.y=a;o.g.visible=true;guests.push(o)}}
/* they look up when she comes near */
function guestStep(dt){for(const o of guests){const p=o.g.position,x=P.position.x-p.x,z=P.position.z-p.z,q=Math.hypot(x,z),near=q<2.6&&Math.abs(p.y-P.position.y)<1.2;o.yaw=turn(o.yaw,near?Math.atan2(x,z):o.at,1-Math.exp(-4*dt));o.g.rotation.y=o.yaw;art.act(o,dt,now2,{calm:true});const w=Math.sin(now2*3+p.z)*.02;o.b.scale.set(1-w*.5,1+w,1-w*.5);
  const R=o.k.r*o.g.scale.x*.9+.2;if(near&&!climb&&q<R&&q>1e-3){P.position.x=p.x+x/q*R;P.position.z=p.z+z/q*R}}}
/* what this part of the country is called: middle and how far it reaches. The first that fits counts */
const PLACES=[['Churchyard',48,27,11],['Church',33,17,13],['The village',2,-3,42],['The coven',-92,-89,15],['The mill',-44,81,17],['The gorge',62,46,15],['Waterfall',-72,300,22],['Berry woods',-119,-8,19],['Travelling show',98,-105,18],['Lakeside',55,-128,20],['Far farm',157,-26,30],['Forgotten house',147,262,19],['Standing stones',-186,206,13],['The marsh',-155,-76,42],['The meadow',124,68,46],['Ember fields',-14,226,42],['Ember fields',42,230,42],['Ember fields',88,236,22],['Deep forest',-160,120,52],['Deep forest',-150,195,55],['Deep forest',-120,250,50],['Small homes',-41,-3,13],['Small homes',24,-46,14],['Small homes',47,-29,13],['Small homes',-17,39,13]];
const placeAt=()=>{if(room)return'The coven';const p=P.position,r=RT.x*p.x+RT.z*p.z,f=F.x*p.x+F.z*p.z;for(const[n,a,b,R]of PLACES)if(Math.hypot(r-a,f-b)<R)return n;return'The wilds'};
let placeT=0;function placeStep(dt){placeT-=dt;if(placeT>0)return;placeT=.4;const n=placeAt(),e=$('where');if(e.textContent!==n)e.textContent=n}

/* ---------- movement ---------- */
""")
r("function startDodge(sx,sy,facing){\n  if(dg||cool>0||me.down)return;","function startDodge(sx,sy,facing){\n  if(dg||cool>0||me.down||climb||trip)return;")
r("art.gust(P.position.x+z*q,.3+i*.35,P.position.z-x*q,x,z,1.3);","art.gust(P.position.x+z*q,P.position.y+.3+i*.35,P.position.z-x*q,x,z,1.3);")
r("art.gust(P.position.x-vel.x/v*.9+vel.z/v*q,.35+Math.random()*1.1,","art.gust(P.position.x-vel.x/v*.9+vel.z/v*q,P.position.y+.35+Math.random()*1.1,")
# climbing: hands and feet take turns
r("const k=dg?0:Math.min(v/T.walk,1.5),s=Math.sin(phase),","const k=dg?0:Math.min(v/T.walk,1.5),s=Math.sin(phase),up2=climb&&climb.t>.1,")
r("up=i===0||both?aim:0,x=dg?-1.2:me.down?-.2:lerp(","up=i===0||both?aim:0,x=up2?-2.35+q*s*.42:dg?-1.2:me.down?-.2:lerp(")
r("  now2+=dt;\n  let ix=0,iy=0,spd=0,mode='idle';","  now2+=dt;if(trip)tripStep(dt);placeStep(dt);\n  let ix=0,iy=0,spd=0,mode='idle';")
r("if(me.cast>0||me.down){spd=0;mode='idle'}","if(me.cast>0||me.down||trip||climb){spd=0;mode=climb?'climb':'idle'}")
r("""  P.position.x+=vel.x*dt;P.position.z+=vel.z*dt;
  for(const c of cols){const dx=P.position.x-c.x,dz=P.position.z-c.z,dd=Math.hypot(dx,dz),r=c.r+.34;if(dd<r&&dd>1e-4){P.position.x=c.x+dx/dd*r;P.position.z=c.z+dz/dd*r}}
  P.position.x=Math.max(-40,Math.min(40,P.position.x));P.position.z=Math.max(-40,Math.min(40,P.position.z));
  const v=Math.hypot(vel.x,vel.z);""","""  if(climb)climbStep(dt);
  else{
    /* in small steps, so a roll never jumps over a fence or a railing */
    for(let n=Math.max(1,Math.ceil(vel.length()*dt/.16)),i=0;i<n;i++){P.position.x+=vel.x*dt/n;P.position.z+=vel.z*dt/n;block(P.position,.34)}
    P.position.y+=(ground(P.position.x,P.position.z)-P.position.y)*(1-Math.exp(-20*dt));if(spd<=0)latch=null;else if(!dg&&!me.down)wayOn(wx,wz)}
  if(room){guestStep(dt);stock(dt)}else{stir(dt);WILD.step(dt)}
  const v=climb?1.6:Math.hypot(vel.x,vel.z);""")
r("if(!dg&&(!target||running&&me.face<=0)&&v>.15){","if(!dg&&!climb&&(!target||running&&me.face<=0)&&v>.15){")
# out of breath: she still slumps a little, but hardly sways
r("/* winded run: slumped forward, swaying side to side, heavy uneven steps */","/* winded run: a little slumped, with a hint of a sway. Slower steps do the rest */")
r("const sl=st.slop*(.2+Math.sin(phase*2)*.04);rig.rotation.x+=sl*lf;rig.rotation.z=st.slop*Math.sin(phase)*.12-(lean+sl)*ls;","const sl=st.slop*(.10+Math.sin(phase*2)*.010);rig.rotation.x+=sl*lf;rig.rotation.z=st.slop*Math.sin(phase)*.022-(lean+sl)*ls;")
r("tip.rotation.z=Math.sin(phase)*(.1+.2*st.slop)*","tip.rotation.z=Math.sin(phase)*(.1+.02*st.slop)*")
r("Math.sin(now2*1.1)*.015-st.slop*.12;","Math.sin(now2*1.1)*.015-st.slop*.07;")
r("  phase+=v*dt*(sprinting?2.6:3.4-.9*st.slop);","  phase+=v*dt*(climb?5.2:sprinting?2.6:3.4-.9*st.slop);")
r("camT.lerp(new THREE.Vector3(P.position.x+vel.x*.22+tx2,0,P.position.z+vel.z*.22+tz2),1-Math.exp(-6*dt));","camT.lerp(new THREE.Vector3(P.position.x+vel.x*.22+tx2,P.position.y,P.position.z+vel.z*.22+tz2),1-Math.exp(-6*dt));")
r("  art.frame(dt,camT,P.position,target?target.g.position:null,DIST*(1+.14*zoom),zoom);","  art.frame(dt,camT,P.position,target?target.g.position:null,DIST*(1+.14*zoom),zoom);\n  /* while she is inside, the ground in front of the house gets ready */\n  if(room)art.near(PORCH.x,PORCH.z,2);")
r("function setState(s){if(s===state)return;","function setState(s){if(s===state)return;")

# ---- fights: devils live all over the country, and only those near you are awake
r("function solid(p,r){for(const c of cols){const dx=p.x-c.x,dz=p.z-c.z,q=Math.hypot(dx,dz),R=c.r+r;if(q<R&&q>1e-4){p.x=c.x+dx/q*R;p.z=c.z+dz/q*R}}}\n","")
r("function float(x,z,y,txt,c){floats.push({x,y,z,txt,c,t:0})}","function float(x,z,y,txt,c){floats.push({x,y:y+ground(x,z),z,txt,c,t:0})}")
r("let sayT=0;function say(t){tipEl.textContent=t;tipEl.classList.remove('gone');sayT=2.2}","let sayT=0;function say(t,s=2.2){tipEl.textContent=t;tipEl.classList.remove('gone');sayT=s}")
i=s.index("const at=(f,r)=>[F.x*f+RT.x*r");j=s.index("function wake(d)",i)
# the devils in the wild: their homes and bodies, then poses, habits, what they do together, and how they take to her
W=lambda f:open(ROOT+'/page/wild/'+f+'.js').read()
s=s[:i]+W('main').replace('//POSES\n',W('poses')).replace('//HABITS\n',W('habits')).replace('//PLAYS\n',W('together')).replace('//REACT\n',W('live'))+s[j:]
r("function fall(){if(me.hp<=0){me.hp=0;me.down=1.8;me.cast=0;target=null;say('You went down. Back to the start…')}}","function fall(){if(me.hp<=0){me.hp=0;me.down=1.8;me.cast=0;target=null;say('You went down. Back to the coven…')}}")
r("  if(me.down>0){me.down-=dt;if(me.down<=0){me.down=0;me.hp=me.mp=100;me.cd.fill(0);me.ward=0;st.v=100;P.position.set(0,0,0);vel.set(0,0,0);camT.set(0,0,0);demons.forEach(reset);}}","  if(me.down>0){me.down=Math.max(.01,me.down-dt);if(me.down<.3)travel(()=>{me.down=0;me.hp=me.mp=100;me.cd.fill(0);me.ward=0;st.v=100;goHome()})}")
r("charge.visible=me.cast>0;charge.scale.setScalar(.2+(1-me.cast/.7)*.62);if(me.cast>0&&Math.random()<.5)art.spark(P.position.x+Math.sin(yaw)*.62,1.02,","charge.visible=me.cast>0;charge.scale.setScalar(.2+(1-me.cast/.7)*.62);if(me.cast>0&&Math.random()<.5)art.spark(P.position.x+Math.sin(yaw)*.62,P.position.y+1.02,")
r("    d.g.rotation.y=d.yaw;d.sq+=","    p.y=ground(p.x,p.z);d.g.rotation.y=d.yaw;d.sq+=")
# ---- companion
r("P.position.z-Math.cos(yaw)*.9-Math.sin(yaw)*.9);\n    for(let i=0;i<6;i++)puff(pet.g.position.x,pet.g.position.z,Math.sin(i)*1.2,Math.cos(i)*1.2)}\n  keep();paintBook()}","P.position.z-Math.cos(yaw)*.9-Math.sin(yaw)*.9);if(room)besideHer(pet);\n    for(let i=0;i<6;i++)puff(pet.g.position.x,pet.g.position.z,Math.sin(i)*1.2,Math.cos(i)*1.2)}\n  if(room)settle();keep();paintBook()}")
r("    if(q>14)p.set(gx,0,gz);","    if(q>14||room&&(q>4||q>1.2&&Math.abs(p.y-P.position.y)>1.6)&&!climb)besideHer(pet);")
r("    solid(p,.2);\n","    block(p,.2);p.y=ground(p.x,p.z);\n")
r("art.spark(P.position.x+(Math.random()-.5)*.7,1.2+Math.random()*.6,","art.spark(P.position.x+(Math.random()-.5)*.7,P.position.y+1.2+Math.random()*.6,")
r("if(sv.active)summon(sv.active);paintBook();","if(sv.active)summon(sv.active);paintBook();\n/* one of every kind is painted while the game loads, so the first meeting never stutters */\nfor(const kind in NATURE)newBody({kind,pack:0,x:0,z:0})\n/* testing: jump straight to a place */\nconst JUMPS=[['The coven'],['Outside the coven',-88.8,-90.1],['The village',.4,-7.9],['Churchyard',42.1,22.8],['Lakeside',51.6,-122.1],['Travelling show',94.9,-111.1],['Far farm',153.1,-25.7],['The meadow',117.9,67.9],['The gorge',49.4,50.4],['The mill',-48,77],['Berry woods',-114.1,-15],['The marsh',-140.1,-74.1],['Standing stones',-182,200],['Ember fields',8,222],['Forgotten house',147,257.5],['Waterfall',-68.6,300.6]];\n$('go').innerHTML=JUMPS.map(([n],i)=>`<button data-i=\"${i}\">${n}</button>`).join('');\n$('go').addEventListener('click',e=>{const b=e.target.closest('button');if(!b||me.down)return;const[,r,f]=JUMPS[b.dataset.i];showPanel(false);travel(()=>{if(r===undefined)goHome();else goOut(RT.x*r+F.x*f,RT.z*r+F.z*f,Math.PI/4)})});")
r("let last=performance.now();\nfunction frame(now){","/* another place can be heavier to draw, so it is measured again */\nfunction rearm(){pace.n=-45;pace.sum=pace.was=0;pace.off=false}\nlet last=performance.now();\nfunction frame(now){")
r("camT.set(0,0,0);requestAnimationFrame(frame);\n}","goHome();requestAnimationFrame(frame);\n}")
# ---- the fight, for devils that have a home of their own
r("function wake(d){for(const o of demons)if(o.pack===d.pack&&!o.dead&&!o.mad){","/* hit one and it fights back. Its friends decide for themselves, see hit() above */\nfunction wake(d){const first=!d.mad&&d.mind;for(const o of demons)if((o===d||o.pack===d.pack&&!o.mind&&!d.mind)&&!o.dead&&!o.mad){")
r("float(o.g.position.x,o.g.position.z,o.k.h+.3,'!','#ff7d9a')}}","float(o.g.position.x,o.g.position.z,o.k.h+.3,'!','#ff7d9a')}if(first)WILD.hit(d)}")
r("  for(const d of demons){\n    if(d.dead>0){","  for(const d of demons){\n    if(d.mind)WILD.undress(d);\n    if(d.dead>0){")
r("d.later.length=0;clearOf(d);unhop(d)}\n","d.later.length=0;clearOf(d);unhop(d);WILD.calmed(d)}\n")
r("    }else if(!d.mad){const h=Math.hypot(d.home.x-p.x","    }else if(!d.mad&&d.mind){if(!stuck(d))WILD.live(d,q)}\n    else if(!d.mad){const h=Math.hypot(d.home.x-p.x")
r("    if(!d.dash&&!d.hop&&!dg&&!me.down){const s=dist2(p,P.position),R=d.r+.3;","    /* a calm one steps aside when she walks into it */\n    if(d.mind&&!d.mad&&!me.down){const s=dist2(p,P.position),R=d.r+.3;if(s<R&&s>1e-3){const k=(R-s)*.8/s;p.x+=(p.x-P.position.x)*k;p.z+=(p.z-P.position.z)*k;solid(p,d.r);WILD.nudge(d)}}\n    if(!d.dash&&!d.hop&&!dg&&!me.down){const s=dist2(p,P.position),R=d.r+.3;")
r("art.act(d,q,now2,{wind:d.wind,dash:!!(d.dash||d.hop)","art.act(d,q,now2,{wind:d.mind&&d.mind.mood==='wind'?1:d.wind,dash:!!(d.dash||d.hop)")
r("if(d.kind==='fire')d.w.rage=d.mad?1-d.hp/d.max:0;","if(d.mind)WILD.dress(d,q);else if(d.kind==='fire')d.w.rage=d.mad?1-d.hp/d.max:0;")
r("function gone(d){d.stun=false;d.bye=0;d.dead=7;d.g.visible=false}","function gone(d){d.stun=false;d.bye=0;d.dead=7;d.g.visible=false;if(d.mind)WILD.gone(d)}")
r("  else if(dist2(p,P.position)>LEASH)reset(d)}","  else if(dist2(p,P.position)>LEASH){if(d.mind){/* left alone, it gets up where it is */d.home={x:p.x,z:p.z};const a=d.yaw;reset(d);d.yaw=a;WILD.calmed(d)}else reset(d)}}")
r("  ctx.globalAlpha=1;\n  const[wx,wy]=wh;","  ctx.globalAlpha=1;if(!room)WILD.draw(dt);\n  const[wx,wy]=wh;")
r("shield,lockRing,bindRing,spark,bitStep}}","shield,lockRing,bindRing,spark,bitStep,face:swapFace}}")
# every body of a kind is built exactly alike. So the first one is kept as a pattern, and everybody else is a copy of it
r("function demon(kind){\n","function sculpt(kind){\n")
r("lift:big||1.2})};\n  const w=DEMON[kind](M,S),b=group(0,0,0,...w.all);skin.userData.e=0;\n  return{g:group(0,0,0,b,spot(...w.spot)),b,ms:[skin],tris,w,kind,heat:skin.uniforms.uHeat}}",
"""lift:big||1.2});dye=()=>{const s=paint({...SOFT,velvet:1,px:big?1.5:1.4,map,light,lining,lift:big||1.2});s.userData.e=0;return s}};
  let dye;const w=DEMON[kind](M,S),b=group(0,0,0,...w.all);return{g:group(0,0,0,b,spot(...w.spot)),b,skin,dye,tris,w}}
/* the first of a kind is sculpted once and kept as a pattern. Everybody you meet is a copy of it, with a paint of its own: ten times quicker, and they share their shapes */
const PATTERN={};
function demon(kind){const p=PATTERN[kind]||(PATTERN[kind]=sculpt(kind)),skin=p.dye(),g=p.g.clone(true),a=[],c=[],same=new Map();p.g.traverse(o=>a.push(o));g.traverse(o=>c.push(o));
  a.forEach((o,i)=>{same.set(o,c[i]);if(o.isMesh)c[i].material=o.material===p.skin?skin:o.material===p.skin.userData.edge?skin.userData.edge:o.material});
  const mine=v=>Array.isArray(v)?v.map(mine):v&&v.isObject3D?same.get(v)||v:v,w={};for(const k in p.w)w[k]=mine(p.w[k]);
  /* the Clown's face is in two halves */
  if(w.halves){w.halves.forEach((h,i)=>{h.f=mine(p.w.halves[i].f)});w.faces=[0,1,2,3].map(m=>({set visible(v){for(const h of w.halves)h.f[m].visible=v}}))}
  return{g,b:same.get(p.b),ms:[skin],tris:p.tris,w,kind,heat:skin.uniforms.uHeat}}""")
# several at once take turns: each one waits longer between its moves
r("  const fighting=demons.some(d=>d.mad&&!d.dead&&!d.stun);","  const foes=demons.reduce((n,d)=>n+(d.mad&&!d.dead&&!d.stun?1:0),0),fighting=foes>0;")
r("if(r.done){d.run=null;d.wait=d.k.rest*(.8+Math.random()*.4)}","if(r.done){d.run=null;d.wait=d.k.rest*(.8+Math.random()*.4)*(foes>1?.6+.4*foes:1)}")
