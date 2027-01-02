
function start(data){
if(data&&data.v===2&&data.T)Object.assign(T,data.T);
if(data&&data.sv)okSave(data.sv);
if(!window.THREE){$('load').textContent='Couldn’t load the 3D library. Check your connection and reload.';return}
$('load').remove();
window.claude?.hot?.snapshot?.(()=>({v:2,T,sv}));

/* ---------- scene ---------- */
const renderer=new THREE.WebGLRenderer({antialias:true});
renderer.setPixelRatio(Math.min(devicePixelRatio,2));
$('game').appendChild(renderer.domElement);
const scene=new THREE.Scene();
scene.background=new THREE.Color(.945,.80,.60);
const cam=new THREE.PerspectiveCamera(32,1,2,200);
const YAW=Math.PI/4,PITCH=0.64;
const camDir=new THREE.Vector3(Math.sin(YAW)*Math.cos(PITCH),Math.sin(PITCH),Math.cos(YAW)*Math.cos(PITCH));
let DIST=22;
const F=new THREE.Vector3(-camDir.x,0,-camDir.z).normalize();
const RT=new THREE.Vector3(-F.z,0,F.x);

const art=makeArt(scene,renderer,cam,F,RT,YAW),solid=art.bump,coven=art.coven;

/* the witch: P is where she stands, rig turns and leans, bob lifts her through a roll, roll tumbles, hero holds the model */
const P=new THREE.Group(),rig=new THREE.Group(),bob=new THREE.Group(),roll=new THREE.Group();
rig.rotation.order='YXZ';P.add(rig);rig.add(bob);bob.add(roll);roll.position.y=.6;scene.add(P);
const hero=art.witch(),tip=hero.tip;/* what she wears now. n: only that, and it stays */const wear=n=>{if(n){Object.assign(sv.look,n);keep()}hero.dress(sv.look)},given=k=>sv.own.includes(k),gets=k=>{if(!given(k)){sv.own.push(k);sv.fresh.push(k);keep()}};wear();hero.root.position.y=-.6;roll.add(hero.root);P.add(art.spot(.56,.5));

/* smoke puffs */
const puffs=[];for(let i=0;i<30;i++)puffs.push({o:art.puffMesh(),life:0,vx:0,vz:0,s:.2});
let pi=0;
function puff(x,z,vx,vz){const p=puffs[pi++%puffs.length];p.o.position.set(x,ground(x,z)+.13,z);p.o.rotation.set(Math.random()*6,Math.random()*6,0);p.o.visible=true;p.o.scale.setScalar(.01);p.life=1;p.vx=vx;p.vz=vz;p.s=.15+Math.random()*.10;p.w=.85+Math.random()*.3}

/* ---------- pad ---------- */
const pc=$('pad'),ctx=pc.getContext('2d');let cw=0,ch=0,dpr=1;
const pad={id:null,x:0,y:0,mode:'walk',ten:0,ang:0,samples:[],/* how many ms a picture takes */f:17,rip:0};
let cx=0,cy=0;
const spr=()=>({p:0,v:0});
const kX=spr(),kY=spr(),rimS=spr(),sqS=spr();sqS.p=1;
function layout(){
  const s=getComputedStyle($('safe'));const sl=parseFloat(s.paddingLeft)||0,sb=parseFloat(s.paddingBottom)||0;
  cx=Math.max(sl+30+T.R*1.35,Math.min(sl+T.R+T.pop+14,innerWidth-(parseFloat(s.paddingRight)||0)-158-T.R));cy=innerHeight-sb-30-T.R*1.35;
}
function resize(){
  const w=innerWidth,h=innerHeight;renderer.setSize(w,h);const th=Math.max(.8,Math.min(1.6,h/896));art.EDGE.uRes.value.set(w*2/th,h*2/th);cam.aspect=w/h;
  DIST=w<h?27:22;cam.updateProjectionMatrix();
  dpr=Math.min(devicePixelRatio,2);pc.width=w*dpr;pc.height=h*dpr;pc.style.width=w+'px';pc.style.height=h+'px';cw=w;ch=h;layout();
}
addEventListener('resize',resize);resize();

const tipEl=$('tip');let tipHide=0;
function evalPad(){
  const R=T.R,d=Math.hypot(pad.x,pad.y);
  if(d>1)pad.ang=Math.atan2(pad.y,pad.x);
  if(pad.mode==='walk'){
    if(d>R){const over=d-R;pad.ten=Math.min(over/T.pop,1);if(over>=T.pop&&!TUTOR.no('run')){pad.mode='sprint';pad.ten=0;popFx()}}
    else pad.ten=0;
  }else if(d<R-6){pad.mode='walk';pad.ten=0}
}
function popFx(){
  pad.rip=1;try{navigator.vibrate&&navigator.vibrate(12)}catch(e){}
  for(let i=0;i<7;i++){const a=i/7*Math.PI*2;puff(P.position.x,P.position.z,Math.cos(a)*1.6,Math.sin(a)*1.6)}
  if(!tipHide){tipHide=1;tipEl.classList.add('gone')}
}
/* when the finger did it. While a picture takes long the news arrives late, and a good flick would look slow */
const when=e=>{const n=performance.now(),t=e.timeStamp;return t>n-400&&t<=n?t:n};
function feed(x,y,t){
  track(x,y,t);
  pad.x=x-cx;pad.y=y-cy;evalPad();
}
/* ================= a flick =================
   The thumb lets go while it's still going fast, or has only just stopped. Not how fast it was on average, only its fastest moment counts.
   T.flick: how fast that has to be if all of it takes a tenth of a second, in px per ms. A shorter, snappier one may be slower, a longer one has to be faster: that's how a quick push forward stays a push.
   T.far: how far it has to go, in px. A thumb never just leaves, the spot it touches slips a few mm while it lifts, and that is fast as well */
/* where the thumb has been: [when, x, y], oldest first. No news for longer than a picture takes: until just now it was where it was before. On a slow phone that is half of the flick */
function track(x,y,t){const s=pad.samples,l=s[s.length-1],g=Math.max(pad.f,17);if(l&&t<l[0])return;if(l&&t-l[0]>g*1.6)s.push([t-g,l[1],l[2]]);s.push([t,x,y]);while(t-s[0][0]>800)s.shift()}
/* some phones also tell where it was between two pictures */
function between(e){const c=e.getCoalescedEvents?e.getCoalescedEvents():[],n=c.length-1;if(n>0&&Math.hypot(c[n].clientX-e.clientX,c[n].clientY-e.clientY)<1)for(let i=0;i<n;i++)track(c[i].clientX,c[i].clientY,when(c[i]))}
/* the fastest move that ended in that time: which way it went, how fast at its fastest, how far, how long, and when and where it began */
function flickIn(since,till){
  const a=pad.samples;let v=0,I=0,J=0;
  for(let j=a.length-1;j>0&&a[j][0]>=since;j--)if(a[j][0]<=till)for(let i=j-1;i>=0;i--){const t=a[j][0]-a[i][0];if(t<20&&i)continue;const q=Math.hypot(a[j][1]-a[i][1],a[j][2]-a[i][2])/Math.max(t,16);if(q>v){v=q;I=i;J=j}if(t>50)break}
  if(!v)return null;
  /* all of it: as long as it goes the same way and isn't much slower */
  const x=a[J][1]-a[I][1],y=a[J][2]-a[I][2],l=Math.hypot(x,y),on=(p,q)=>((q[1]-p[1])*x+(q[2]-p[2])*y)/l>v*.25*Math.max(q[0]-p[0],1);
  while(I>0&&on(a[I-1],a[I]))I--;while(J<a.length-1&&on(a[J],a[J+1]))J++;
  const dx=a[J][1]-a[I][1],dy=a[J][2]-a[I][2],d=Math.hypot(dx,dy)||1;return{x:dx/d,y:dy/d,v,d,long:a[J][0]-a[I][0],from:a[I][0],at:a[I]}}
/* out and straight back again: it's the way out that was meant. Not if it goes well past where it came from, or if the way back is a lot faster: then she had only been walking there */
function meant(f){const o=flickIn(f.from-320,f.from);return o&&o.d>f.d*.7&&o.v>f.v*.75&&o.x*f.x+o.y*f.y<-.7&&f.d<o.d*1.3+12?o:f}
/* something is after her. The lesson counts, too */
const hunted=()=>DUEL.on||DUEL.left>0||TUTOR.slow;
/* the thumb has let go: was that one? It takes a bit more when nothing is after her, when she was walking that way anyway, and when it ends in the middle, because sliding back there is how you stop */
function flung(t){
  const f=flickIn(t-90,t);if(!f)return null;
  const o=meant(f),duel=hunted(),fine=(q,v,d)=>q.v>=v*T.flick*Math.min(1.8,Math.max(.8,q.long/100))&&q.d>=d*T.far;
  if(o!==f)return duel&&fine(f,1,1)&&fine(o,1,1)?o:null;
  const on=(f.at[1]-cx)*f.x+(f.at[2]-cy)*f.y>T.R*.4,stops=Math.hypot(pad.x,pad.y)<T.R*.35;
  return fine(f,(duel?1:1.25)*(on?1.1:1)*(stops?1.2:1),(duel?1:1.25)*(on?1.15:1))?f:null}
const gEl=$('game');
/* a thumb that came down a moment too early, while somebody was still talking: it counts as soon as they're done. Nobody has to lift it and put it down again */
let early=null;
const takes=(id,x,y,t,from=t)=>{pad.id=id;pad.mode='walk';pad.ten=0;pad.samples=[];pad.from=[from,x,y];try{gEl.setPointerCapture(id)}catch(err){}feed(x,y,t)},
  earlyStep=()=>{if(early&&pad.id===null&&!TALK.on()&&!TUTOR.no('stick')){const q=early;early=null;takes(q.id,q.x,q.y,q.t+performance.now()-q.at,-1e4)}};
gEl.addEventListener('pointerdown',e=>{if(pad.id!==null)return;const mine=Math.hypot(e.clientX-cx,e.clientY-cy)<=T.R*2.3&&!inWheel(e.clientX,e.clientY);
  if(TALK.talks()){if(mine&&!TUTOR.no('stick'))early={id:e.pointerId,x:e.clientX,y:e.clientY,t:when(e),at:performance.now()};return}
  if(!mine||TUTOR.no('stick')||TUTOR.draws(e.clientX,e.clientY))return;
  takes(e.pointerId,e.clientX,e.clientY,when(e));e.preventDefault();
});
gEl.addEventListener('pointermove',e=>{if(early&&e.pointerId===early.id){early.x=e.clientX;early.y=e.clientY}if(e.pointerId!==pad.id)return;const t=when(e);between(e);feed(e.clientX,e.clientY,t)});
function release(e){
  if(early&&e.pointerId===early.id)early=null;
  if(e.pointerId!==pad.id)return;
  const t=when(e);if(e.type==='pointerup')feed(e.clientX,e.clientY,t);
  const f=flung(t);if(f)startDodge(f.x,f.y);
  const[t0,x0,y0]=pad.from||[0,0,0],short=e.type==='pointerup'&&when(e)-t0<280&&Math.hypot(e.clientX-x0,e.clientY-y0)<10&&Math.hypot(x0-cx,y0-cy)>T.R*1.12;
  pad.id=null;pad.mode='walk';pad.ten=0;pad.x=pad.y=0;pad.samples=[];if(short)tapAt(x0,y0);
}
gEl.addEventListener('pointerup',release);gEl.addEventListener('pointercancel',release);

/* keyboard for desktop testing */
const keys={};
addEventListener('keydown',e=>{keys[e.code]=1;if(e.code==='Space'){e.preventDefault();const k=kbVec();if(k)startDodge(k[0],k[1]);else startDodge(Math.sin(yaw)*0,0,true)}});
addEventListener('keyup',e=>{keys[e.code]=0});
function kbVec(){let x=(keys.KeyD||keys.ArrowRight?1:0)-(keys.KeyA||keys.ArrowLeft?1:0),y=(keys.KeyS||keys.ArrowDown?1:0)-(keys.KeyW||keys.ArrowUp?1:0);const d=Math.hypot(x,y);return d?[x/d,y/d]:null}

/* ---------- places: the country outside, and inside the coven ---------- */
/* room: she is inside. up: on the gallery or the balcony. climb: on a ladder. trip: going through a door */
let room=false,up=0,climb=null,trip=null,latch=null;
const ground=(x,z)=>room?NAVE.in?NAVE.floor(x,z):coven.floor(x,z,up):art.lift(x,z),veil=$('veil');
/* nobody walks through things, inside or out. Inside is cosier, so everybody is a little slimmer */
const block=(p,r)=>{if(room&&NAVE.in)NAVE.bump(p,Math.min(r,.24));else if(room)coven.bump(p,Math.min(r,up?.15:.2),up);else solid(p,r)};
/* the front door: outside it looks down and to the right, inside you come out from under the main floor */
const PORCH={x:-2.9,z:125.52},HALL={x:-2.55,z:3.62};
/* where you put your foot, where you get off at the top, where you stand after, and which way you climb */
const LADDERS=[{foot:[-.32,-2.12],top:[-.32,-2.98],land:[-.32,-3.45],y:coven.TOP,dir:[0,-1]},{foot:[-2.02,1.47],top:[-2.82,1.47],land:[-3.26,1.47],y:coven.BAL,dir:[-1,0]}];
/* it goes dark, f() moves everything, it gets light again */
function travel(f){if(trip)return;trip={t:0,f}}
function tripStep(dt){trip.t+=dt;if(trip.f&&trip.t>.26){const f=trip.f;trip.f=null;f();rearm()}const o=trip.t<.26?trip.t/.26:trip.t<.36+(trip.hold||0)?1:1-(trip.t-.36-(trip.hold||0))/.32;veil.style.opacity=Math.max(0,o).toFixed(3);if(o<=0)trip=null}
/* everything that belongs to a fight stops */
function calm(){HUG.stop();MILL.finish();TALK.stop();for(const d of demons)if(d.vow)taken(d,true);target=null;me.cast=me.web=0;for(const d of demons)reset(d);for(const l of[teles,hits]){for(const q of l)art.give(q.o);l.length=0}for(const s of shots)art.give(s.o);shots.length=0;for(const w of wisps)art.wispIn(w.o);wisps.length=0}
function arrive(x,z,a){stag.clear();P.position.set(x,ground(x,z),z);vel.set(0,0,0);dg=climb=null;yaw=a;rig.rotation.set(0,a,0);roll.rotation.set(0,0,0);camT.copy(P.position);latch=[x,z];if(pet){pet.mode='follow';pet.yaw=a;BESIDE.put(pet)}}
function goHome(x=.95,z=1.75,u=0,a=.75){NAVE.off();if(trip){STAGE();TRAIL.early()}calm();empty();fearT=0;fearStep(0);room=true;up=u;art.goIn(true);DAY.inside();settle();arrive(x,z,a)}
function goOut(x=PORCH.x+1.35,z=PORCH.z,a=Math.PI/2){NAVE.off();calm();empty();room=false;up=0;fearT=0;fearStep(0);for(const o of guests)o.g.visible=false;guests.length=0;art.goIn(false);art.near(x,z,1e9);arrive(x,z,a);stir(0,true);TOWN.arrive();MILL.build();
  if(!(told&1)&&!TUTOR.no('why')&&!TUTOR.tale.acts){told|=1;say('The calm devils like a hug. Just tap one.',5)}}
/* a hint the first time only. 1: outside, 2: near a berserk one, 4: next to one at home, 8: near somebody with a bubble */
let told=0;
/* walking up to a door or a ladder and pushing on uses it. (wx, wz) is which way you push */
function wayOn(wx,wz){const p=P.position,push=(x,z)=>wx*x+wz*z;
  /* just through a door with your thumb still pushing: that doesn't take you straight back */
  if(latch&&Math.hypot(p.x-latch[0],p.z-latch[1])<1.3)return;latch=null;if((!room||NAVE.in)&&NAVE.door(wx,wz))return;
  if(!room){if(Math.hypot(p.x-PORCH.x,p.z-PORCH.z)<.8&&push(-1,0)>.45&&!TUTOR.locked()){SND.play('door');travel(()=>goHome(HALL.x,HALL.z+.75,0,0))}return}
  /* not while somebody else decides where she walks */if(!up&&p.y<0&&!TUTOR.tale.acts&&Math.hypot(p.x-HALL.x,p.z-HALL.z)<.62&&push(0,-1)>.5){SND.play('door');return travel(()=>goOut())}
  for(const L of LADDERS){const[a,b]=L.dir;if(up?Math.abs(p.y-L.y)<.2&&Math.hypot(p.x-L.top[0]-a*.22,p.z-L.top[1]-b*.22)<.40&&push(a,b)<-.6:p.y>1.3&&Math.hypot(p.x-L.foot[0],p.z-L.foot[1])<.36&&push(a,b)>.6){climb={L,on:!up,t:0,x:p.x,z:p.z,y:p.y};dg=null;roll.rotation.x=0;vel.set(0,0,0);return}}}
/* up or down: step to the ladder, climb, step off. She faces the ladder both ways */
function climbStep(dt){const{L,on}=climb,A=[L.foot[0],coven.MID,L.foot[1]],B=[L.top[0]-L.dir[0]*.12,L.y-.05,L.top[1]-L.dir[1]*.12],C=[L.land[0],L.y,L.land[1]],D=[L.foot[0]-L.dir[0]*.34,coven.MID,L.foot[1]-L.dir[1]*.34],way=on?[[climb.x,climb.y,climb.z],A,B,C]:[[climb.x,climb.y,climb.z],B,A,D],T3=[.16,1.15,.26];
  climb.t+=dt;let t=climb.t,k=0;while(k<2&&t>T3[k])t-=T3[k++];const u=Math.min(1,t/T3[k]),a=way[k],b=way[k+1],e=k===2?1-(1-u)*(1-u):u;P.position.set(a[0]+(b[0]-a[0])*e,a[1]+(b[1]-a[1])*e+(k===2&&on?Math.sin(u*Math.PI)*.06:0),a[2]+(b[2]-a[2])*e);
  let f=Math.atan2(L.dir[0],L.dir[1])-yaw;f=Math.atan2(Math.sin(f),Math.cos(f));yaw+=f*(1-Math.exp(-16*dt));
  if(climb.t>=T3[0]+T3[1]+T3[2]){up=on?1:0;climb=null}}
/* devils you have bound live here. Each has a favorite spot: place, height, which way it looks, size */
const NOOK={imp:[2.02,5.20,-3.80,.75,.95],fire:[.15,1.5,-1.00,.5,.9],snake:[.62,1.5,2.30,.75,.8],storm:[-1.75,1.5,2.35,.9,.9],hexer:[-3.35,4.35,2.35,.95,.95],dark:[6.45,-2.05,-.80,.8,.95],spider:[-2.35,4.7,-3.55,1.15,.8],knife:[1.25,1.5,-2.25,.6,.92],brute:[-3.42,-1.2,5.12,.75,.92],boss:[6.92,-2.05,-1.72,.7,.9],cherub:[3.13,1.95,-3.18,.66,.82]},guests=[];
function settle(){if(NAVE.in)return;for(const o of guests)if(!pet||o!==pet)o.g.visible=false;guests.length=0;for(const k of sv.bound){if(k===sv.active||!NOOK[k])continue;const[x,y,z,a,s]=NOOK[k],o=pets[k]||(pets[k]=Object.assign(body(k),{kind:k,k:KINDS[k]}));if(o.mind){WILD.undress(o);o.mind=o.limbs=null}o.hop=null;o.spot=[x,y,z];o.g.scale.setScalar(s);o.g.position.set(x,y,z);o.b.position.y=0;o.b.scale.set(1,1,1);o.b.rotation.set(0,0,0);o.at=a;o.yaw=a;o.g.rotation.y=a;o.g.visible=true;guests.push(o)}}
/* they look up when she comes near */
function guestStep(dt){const v=JOBS.s.guest;for(const o of guests){const p=o.g.position,x=P.position.x-p.x,z=P.position.z-p.z,q=Math.hypot(x,z),near=q<2.6&&Math.abs(p.y-P.position.y)<1.2;if(near&&!emb&&!(told&4)){told|=4;say('Tap it for a hug.',4)}if(o.mind)WILD.undress(o);HUG.hop(o,dt);const mine=HUG.with(o);const vx=v?v.x-p.x:0,vz=v?v.z-p.z:0,sees=v&&!near&&!mine&&vx*vx+vz*vz<12;o.yaw=turn(o.yaw,near||mine?Math.atan2(x,z):sees?Math.atan2(vx,vz):o.at,1-Math.exp(-(mine?13:4)*dt));o.g.rotation.y=o.yaw;art.act(o,dt,now2,{calm:!(o.mind&&o.mind.mood),wind:o.mind&&o.mind.mood==='wind'?1:0});const w=Math.sin(now2*3+p.z)*.02;o.b.scale.set(1-w*.5,1+w,1-w*.5);if(o.sad!==undefined){o.b.rotation.x=.34*o.sad;o.b.scale.y*=1-.10*o.sad}if(o.mind)WILD.dress(o,dt);if(mine||o.hop)continue;
  const R=o.k.r*o.g.scale.x*.9+.2;if(near&&!o.hid&&!climb&&q<R&&q>1e-3){P.position.x=p.x+x/q*R;P.position.z=p.z+z/q*R}}}
/* what this part of the country is called: middle and how far it reaches. The first that fits counts */
const PLACES=[['The hunter’s fire',-137.3,102.8,7],['Churchyard',-6,-67.5,9.5],['Church',-23,-66,12],['Church',-32,-75,12],['The village',2,-3,42],['The apothecary',-92,-89,15],['The mill',-44,81,17],['The gorge',62,46,15],['Waterfall',-72,300,22],['Berry woods',-119,-8,19],['Travelling show',98,-105,18],['Lakeside',55,-128,20],['Far farm',157,-26,30],['The old ruin',147,262,19],['Standing stones',-186,206,13],['The marsh',-155,-76,42],['The meadow',124,68,46],['Ember fields',-14,226,42],['Ember fields',42,230,42],['Ember fields',88,236,22],['Deep forest',-160,120,52],['Deep forest',-150,195,55],['Deep forest',-120,250,50],['Small homes',-41,-3,13],['Small homes',24,-46,14],['Small homes',47,-29,13],['Small homes',-17,39,13]];
const placeAt=()=>{if(room)return NAVE.in?NAVE.name:'The apothecary';const p=P.position,r=RT.x*p.x+RT.z*p.z,f=F.x*p.x+F.z*p.z;for(const[n,a,b,R]of PLACES)if(Math.hypot(r-a,f-b)<R)return n;return'The wilds'};
let placeT=0;function placeStep(dt){placeT-=dt;if(placeT>0)return;placeT=.4;const n=placeAt(),e=$('where');if(e.textContent!==n)e.textContent=n;mapStep()}

