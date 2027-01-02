/* ================= what makes a fight hard =================
   They don't only aim at the spot she stands on. Now and then they aim at where she'll be if she keeps walking like that, so going round and round is not enough.
   While it winds up, the mark follows her. Then it stays put, and from there on nothing about it changes any more: that is the moment to get out.
   Worn down to half, a berserk one goes wild. It shakes itself, smoke bursts out of it, and from then on it rests less, is a little quicker, likes to start
   another attack right away, and has one more trick (wild, in KINDS) */
const haste=d=>T.tele*(d.rage?.88:1);
/* how much it can take, with the slider in the Tune panel */
/* at night people lie awake and are afraid, so there is more of it on them */
/* at night they're tougher, and after every one of the priest's speeches a bit more */
const tough=d=>d.k.hp*T.ehp*(d.easy?.55:1)*(d.mind?(DAY.night?1.2:1)*(TUTOR.on||TUTOR.tale.over?1:[1,1,1.12,1.22,1.3][TUTOR.tale.vil]||1):1);
/* how long a mark stays put before the hit. One that lies on her: enough to walk on and be out of it. One ahead of her: enough to see it and stop, so the quick ones never do that */
const LOCK=(w,far)=>far?Math.min(.6,w*.8):Math.max(.38,Math.min(.5,w*.45)),SLOW=.6;
/* how she walks, read a little late. Rolls don't count */
const going={x:0,z:0};
function readHer(dt){if(dg)return;const k=1-Math.exp(-9*dt);going.x+=(vel.x-going.x)*k;going.z+=(vel.z-going.z)*k}
/* where she'll be t seconds from now. They don't reckon with her running */
function whereTo(t){const k=t*Math.min(1,3.2/(Math.hypot(going.x,going.z)||1));return{x:P.position.x+going.x*k,z:P.position.z+going.z*k}}
const ahead=w=>w>=SLOW&&T.aim>0&&dice()<T.aim;
/* where the next of a few lands */
const drop=t=>ahead(t)?whereTo(t):{x:P.position.x,z:P.position.z};
/* ms: its marks. off: how far each of them is turned away from where it looks. spot: a round mark it is going to land on. walk: it comes closer meanwhile */
function follow(d,ms,w,o={}){if(!(T.aim>0))return;const far=!o.walk&&ahead(w);d.aim=Object.assign({ms,t:w-(o.spot?Math.max(.72,LOCK(w,far)):LOCK(w,far)),hit:w,ahead:far},o)}
function aimStep(d,q){const m=d.aim,p=d.g.position;m.t-=q;m.hit-=q;
  const s=m.ahead?whereTo(Math.max(0,m.hit)):P.position,x=s.x-p.x,z=s.z-p.z,l=Math.hypot(x,z)||1,k=1-Math.exp(-14*q);
  if(m.walk){if(!stuck(d)){const v=Math.min(m.walk*q,Math.max(0,l-m.near));p.x+=x/l*v;p.z+=z/l*v;solid(p,d.r)}d.yaw=turn(d.yaw,Math.atan2(x,z),k);const o=m.ms[0].o.position;o.x=p.x;o.z=p.z}
  else if(m.spot){const o=m.ms[0].o.position,u=Math.min(1,7.5/l);o.x+=(p.x+x*u-o.x)*k;o.z+=(p.z+z*u-o.z)*k;d.yaw=turn(d.yaw,Math.atan2(o.x-p.x,o.z-p.z),k)}
  else{d.yaw=turn(d.yaw,Math.atan2(x,z),k);m.ms.forEach((t,i)=>t.o.rotation.y=d.yaw+(m.off?m.off[i]:0))}
  if(m.t<=0)d.aim=null}
/* it goes wild. Whatever it was up to stops, and there is a moment to get away */
function enrage(d){d.rage=1;SND.play('burst',{x:d.g.position.x,z:d.g.position.z,far:28,at:.3});SND.play(d.kind+'.mad',{x:d.g.position.x,z:d.g.position.z,far:30,v:1.15,r:.94,gap:0});if(d.kind==='boss')giveBack(d,T.gift);d.run=null;d.wind=0;d.dash=d.rush=null;unhop(d);d.later.length=0;clearOf(d);d.wait=0;d.more=0;d.trick=2;d.run=roar(d);
  float(d.g.position.x,d.g.position.z,d.k.h+.45,'!!','#ff7d9a')}
function* roar(d){const burst=(n,v)=>{const p=d.g.position;for(let i=0;i<n;i++){const b=i/n*6.283+dice()*.3,u=v*(.8+dice()*.4);art.smoke(p.x+Math.sin(b)*d.r*.7,p.y+d.k.h*(.15+dice()*.6),p.z+Math.cos(b)*d.r*.7,Math.sin(b)*u,.4+dice()*.8,Math.cos(b)*u,.44+d.r*.3+dice()*.25,.9+dice()*.5,.95)}};
  d.wind=1;yield .3;burst(12,3.4);d.sq=-.5;yield .28;burst(10,2.4);yield .32;d.wind=0;yield .1}
const lerp=(a,b,t)=>a+(b-a)*t;
const toMe=d=>Math.atan2(P.position.x-d.g.position.x,P.position.z-d.g.position.z);
/* webbed: anything that would carry it somewhere stops right there, mark and all. What it can do on the spot goes on */
const stuck=d=>d.held>0;
function snag(d){if(!d.run||!d.run.go)return;d.run.go=0;d.wind=0;d.dash=d.rush=null;unhop(d);clearOf(d);d.wait=0}
function* lunge(d,len,wind,dmg){
  if(stuck(d)){yield .3;return}
  const w=wind*haste(d),x=d.g.position.x,z=d.g.position.z,W=d.r*2+.3;d.yaw=toMe(d);follow(d,[tele(d,'r',x,z,d.yaw,W,len+d.r,w,.09)],w);d.wind=d.run.go=1;yield w;if(stuck(d)){yield .3;return}
  const a=d.yaw;d.wind=0;d.dash={a,spd:len/.09,t:.09};strike(d.kind,'r',x,z,a,W,len+d.r,.09,dmg);hits[hits.length-1].quick=1;yield .2;d.run.go=0}
/* the Bear's charge: a heavy run that bends after you but can only turn so fast. Roll through it, or break to the side late.
   Its mark on the ground rides along in front of it, so you always see where it's heading. The far end fades out, because it isn't going to stop there */
const RUN=10.5,BEND=.9;
function* rush(d,wind,dmg){
  if(stuck(d)){yield .3;return}
  const w=wind*haste(d),p=d.g.position;d.yaw=toMe(d);d.rush={t:w,v:0,ran:0,dmg,past:0,done:0,foot:.6,x:p.x,z:p.z,stuck:0};
  tele(d,'open',p.x,p.z,d.yaw,d.r*2+.3,6.8,w,9);teles[teles.length-1].ride=1;d.wind=d.run.go=1;
  while(d.rush)yield .02;
  d.run.go=0;yield stuck(d)?.3:.08}
function rushStep(d,q){const r=d.rush,p=d.g.position,a=toMe(d),f=Math.atan2(Math.sin(a-d.yaw),Math.cos(a-d.yaw));
  if(r.t>0){r.t-=q;d.yaw+=f*(1-Math.exp(-8*q));if(r.t<=0)d.wind=0;r.x=p.x;r.z=p.z;return}
  const went=Math.hypot(p.x-r.x,p.z-r.z);r.ran+=went;r.stuck=r.v>4&&went<r.v*q*.35?r.stuck+q:0;r.x=p.x;r.z=p.z;
  /* it has run past you, run out of breath, hit something or strayed too far: it skids to a stop */
  if(r.ran>1&&Math.abs(f)>1.25||r.ran>13||r.stuck>.08||Math.hypot(p.x-d.home.x,p.z-d.home.z)>LEASH+1)r.past=1;
  if(!r.past)d.yaw+=Math.max(-BEND*q,Math.min(BEND*q,f));
  r.v+=((r.past?0:RUN)-r.v)*(1-Math.exp(-(r.past?9:7)*q));const S=Math.sin(d.yaw),C=Math.cos(d.yaw);p.x+=S*r.v*q;p.z+=C*r.v*q;
  r.foot-=r.v*q;if(r.foot<=0){r.foot=1.3;show('paws','r',p.x-S*1.5,p.z-C*1.5,d.yaw,1.5,1.9,.07);for(const s of[-1,1])puff(p.x-S*.5+C*s*.6,p.z-C*.5-S*s*.6,-S*1.6+C*s*.9,-C*1.6-S*s*.9)}
  if(!dg&&!me.down&&dist2(p,P.position)<d.r+.5){r.done=1;show('brute','r',p.x,p.z,d.yaw,1.6,1.7,.05);hurt(r.dmg)}
  if(r.done||r.past&&r.v<1.4){d.rush=null;clearOf(d)}}
/* something to look at only: it can't hurt anybody */
function show(...a){strike(...a,0);hits[hits.length-1].own=1}
function* slam(d,r,wind,dmg){
  const w=wind*haste(d),m=tele(d,'c',d.g.position.x,d.g.position.z,0,r,0,w,.1);follow(d,[m],w,{walk:d.k.spd*1.1,near:r*.35});d.wind=1;yield w;d.wind=0;
  strike(d.kind,'c',d.g.position.x,d.g.position.z,0,r,r,.1,dmg);
  for(let i=0;i<9;i++){const a=i/9*6.283,x=d.g.position.x+Math.sin(a)*r*.6,z=d.g.position.z+Math.cos(a)*r*.6;if(d.kind==='boss')art.spark(x,.5,z,i%2?0xa56bff:0xe3c8ff,2,3,.085);else puff(x,z,Math.sin(a)*2,Math.cos(a)*2)}
  yield .15}
function* rays(d,as,wind,dmg,aim){
  const w=wind*haste(d),x=d.g.position.x,z=d.g.position.z,y=d.yaw,ms=as.map(a=>tele(d,'r',x,z,a,.5,RAY,w,.2));if(aim)follow(d,ms,w,{off:as.map(a=>a-y)});d.wind=1;yield w;d.wind=0;const k=d.yaw-y;
  for(const a of as)strike(d.kind,'r',x,z,a+k,.5,RAY,.2,dmg);yield .3}
function* fan(d,n,gap,wind,dmg){const a=d.yaw=toMe(d);yield* rays(d,[...Array(n)].map((_,i)=>a+(i-(n-1)/2)*gap),wind,dmg,1)}
function* burst(d,n,off,wind,dmg){yield* rays(d,[...Array(n)].map((_,i)=>d.yaw+(i+off)/n*6.283),wind,dmg)}
function* rain(d,n,r,wind,gap,dmg){
  for(let i=0;i<n;i++){const w=wind*haste(d),{x,z}=drop(w);tele(d,'c',x,z,0,r,0,w,.1);
    d.later.push({t:w,f:()=>{strike(d.kind,'c',x,z,0,r,r,.1,dmg);if(d.kind!=='imp')for(const c of d.kind==='boss'?[0xa56bff,0xe3c8ff]:[0x5df0cf,0xf6d17c])art.spark(x,.3,z,c,6,3.4,.075);else for(let k=0;k<5;k++)puff(x,z,Math.sin(k*1.26)*2,Math.cos(k*1.26)*2)}});
    d.wind=1;yield gap*haste(d)}
  yield Math.max(0,wind-gap)*haste(d);d.wind=0}

/* the Snake: it stays on its coil, and its neck does the rest. Out along a line and straight back */
function* bite(d,len,wind,dmg){
  const w=wind*haste(d),x=d.g.position.x,z=d.g.position.z;d.yaw=toMe(d);follow(d,[tele(d,'r',x,z,d.yaw,1.1,len,w,.1)],w);d.wind=1;yield w;
  const a=d.yaw;d.wind=0;d.w.ext=len-1.3;strike(d.kind,'r',x,z,a,1.1,len,.1,dmg);yield .22;d.w.ext=0;yield .26}
/* things that land where you stood and stay there for a while: venom that burns, webs that hold your feet */
function* sow(d,what,n,r,wind,gap,dmg){
  for(let i=0;i<n;i++){const w=wind*haste(d),{x,z}=drop(w);tele(d,'c',x,z,0,r,0,w,.1);
    d.later.push({t:w,f:()=>{strike(what,'c',x,z,0,r,r,.1,dmg);hits[hits.length-1].from=d}});
    d.wind=1;yield gap*haste(d)}
  yield Math.max(0,wind-gap)*haste(d);d.wind=0}
/* Lightning: a bolt where you stand, then the next */
function boom(d,x,z,r,dmg,i){strike(i%2?'zap':'storm','c',x,z,0,r,r,.06,dmg);art.spark(x,.3,z,0xffe25a,7,4.2,.07)}
function* bolts(d,n,r,wind,gap,dmg){
  for(let i=0;i<n;i++){const w=wind*haste(d),{x,z}=drop(w);tele(d,'c',x,z,0,r,0,w,.08);d.later.push({t:w,f:()=>boom(d,x,z,r,dmg,i)});d.wind=1;yield gap*haste(d)}
  yield Math.max(0,wind-gap)*haste(d);d.wind=0;yield .3}
/* a row of them that starts in front of it, walks through you and on */
function* march(d,n,step,r,wind,gap,dmg){
  const p=d.g.position,w=wind*haste(d),X=p.x,Z=p.z,s=drop(w+gap*n*.3),a=d.yaw=Math.atan2(s.x-X,s.z-Z);for(let i=0;i<n;i++){const q=1.9+i*step,x=X+Math.sin(a)*q,z=Z+Math.cos(a)*q,t=w+i*gap*haste(d);tele(d,'c',x,z,0,r,0,t,.05);d.later.push({t,f:()=>boom(d,x,z,r,dmg,i)})}
  d.wind=1;yield w;d.wind=0;yield n*gap*haste(d)+.1}
/* shocked: whatever it was doing stops, and it needs a moment */
function shock(d,t){if(d.stun||d.dead)return;SND.play('shock',{x:d.g.position.x,z:d.g.position.z});d.run=null;d.wind=0;d.dash=d.rush=null;d.later.length=0;clearOf(d);unhop(d);d.held=Math.max(d.held||0,t);d.zap=t;float(d.g.position.x,d.g.position.z,d.k.h+.35,'Stunned','#ffe88a')}
/* standing in it: venom stings twice a second, a web makes her slow. A roll gets out of both */
function lies(h,dt){const H=h.o.userData.H;if(h.from.stun||h.from.dead||!h.from.mad){h.t=Math.max(h.t,h.go+H.stay);return}
  if(h.t<h.go+.1||h.t>h.go+H.stay)return;
  if(H===art.HIT.venom&&Math.random()<dt*9){const a=Math.random()*6.283,q=Math.random()*h.l*.8;art.spark(h.x+Math.sin(a)*q,.1,h.z+Math.cos(a)*q,0xcdf56a,1,1.1,.05)}
  if(dg||me.down||dist2(P.position,h)>h.l-.1)return;
  if(H===art.HIT.web){if(me.web<=0)float(P.position.x,P.position.z,1.9,'Stuck','#fff1d9');me.web=.18}
  else if((me.sting-=dt)<=0){me.sting+=.5;if(me.ward<=0&&!busy()){wound(4*T.edmg);me.hit=Math.max(me.hit,.6);SND.play('sting');float(P.position.x,P.position.z,1.9,'-4','#d9f77a');fall()}}}
/* the Spider: up on her back legs, then through the air onto the marked spot. Nothing on the way is hurt */
function* pounce(d,r,wind,dmg){
  if(stuck(d)){yield .3;return}
  const w=wind*haste(d),p=d.g.position,a=d.yaw=toMe(d),l=Math.min(7.5,dist2(p,P.position)),m=tele(d,'c',p.x+Math.sin(a)*l,p.z+Math.cos(a)*l,0,r,0,w+.3,.1);follow(d,[m],w+.3,{spot:1});d.wind=d.run.go=1;yield w;if(stuck(d)){yield .3;return}
  const x=m.o.position.x,z=m.o.position.z,q=Math.hypot(x-p.x,z-p.z);d.aim=null;d.wind=0;d.hop={x0:p.x,z0:p.z,x,z,t:0,h:.7+q*.17};yield .3;if(stuck(d)){yield .3;return}
  strike(d.kind,'c',x,z,0,r,r,.1,dmg);for(let i=0;i<7;i++){const b=i/7*6.283;puff(x+Math.sin(b)*r*.6,z+Math.cos(b)*r*.6,Math.sin(b)*2,Math.cos(b)*2)}yield .22;d.run.go=0}
function hopStep(d,q){const h=d.hop,p=d.g.position,u=Math.min(1,(h.t+=q)/.3);p.x=h.x0+(h.x-h.x0)*u;p.z=h.z0+(h.z-h.z0)*u;d.b.position.y=Math.sin(u*Math.PI)*h.h;if(u>=1){d.hop=null;d.b.position.y=0}}
/* Knives: the whole path is on the ground before it moves, a star with you in the middle. Then five straight cuts, one after another */
function* star(d,wind,gap,dmg){
  if(stuck(d)){yield .3;return}
  const p=d.g.position,a=d.yaw=toMe(d),R=Math.max(3,Math.min(4.3,dist2(p,P.position))),X=p.x+Math.sin(a)*R,Z=p.z+Math.cos(a)*R,w=wind*haste(d),g=gap*haste(d),W=.95,
    L=[0,1,2,3,4].map(i=>{const[A,B]=[i,i+1].map(k=>{const q=a+Math.PI+k*Math.PI*.8;return[X+Math.sin(q)*R,Z+Math.cos(q)*R]});return{x:A[0],z:A[1],ex:B[0],ez:B[1],a:Math.atan2(B[0]-A[0],B[1]-A[1]),l:Math.hypot(B[0]-A[0],B[1]-A[1])}});
  L.forEach((s,i)=>tele(d,'r',s.x,s.z,s.a,W,s.l,w+g*i,.06));d.wind=d.run.go=1;yield w;if(stuck(d)){yield .3;return}d.wind=0;
  for(const s of L){const x=s.ex-p.x,z=s.ez-p.z;d.yaw=Math.atan2(x,z);d.dash={a:d.yaw,spd:Math.hypot(x,z)/.1,t:.1};strike(d.kind,'r',s.x,s.z,s.a,W,s.l,.1,dmg);yield g;if(stuck(d)){yield .3;return}}
  yield .15;d.run.go=0}

/* each devil: temperament (speed, how close it stands, rest between moves) and its own moves */
const KINDS={
  imp:{n:'Fangs',hp:145,r:.4,h:1.25,spd:2.7,cut:3.4,near:2.6,rest:.7,moves:[
    function*(d){yield* lunge(d,3.6,.65,10)},
    function*(d){yield* lunge(d,3.2,.65,10);yield* lunge(d,3.2,.45,10)}],
    /* round and round, snapping */
    wild:function*(d){for(const w of[.6,.42,.42,.42])yield* lunge(d,3.6,w,10)}},
  brute:{n:'The Bear',hp:340,r:.65,h:1.9,spd:1.4,cut:1.9,near:2.2,rest:1.7,moves:[
    function*(d){yield* slam(d,3.2,1.1,22)},
    function*(d){yield* rush(d,.8,16);yield* slam(d,2.9,.8,20)}],
    /* keep your distance and it comes running */
    reach:11.5,far:[function*(d){yield* rush(d,.8,16);yield* slam(d,2.9,.8,20)}],
    /* misses you, turns round and comes again */
    wild:function*(d){yield* rush(d,.8,16);yield* rush(d,.75,16);yield* slam(d,3,.8,20)}},
  hexer:{n:'The Clown',hp:235,r:.4,h:1.75,spd:1.9,cut:2.6,near:6,keep:1,rest:1.3,moves:[
    function*(d){yield* fan(d,1,0,.7,10)},
    function*(d){yield* fan(d,3,.38,.9,10)},
    function*(d){yield* rain(d,2,1.5,1.1,.6,14)}],
    /* lines, then more lines exactly in between */
    wild:function*(d){yield* fan(d,3,.40,.85,10);yield* fan(d,4,.40,.55,10);yield* fan(d,3,.40,.55,10)}},
  boss:{n:'Death',hp:455,r:.66,h:2.1,spd:1.7,cut:3,near:4,rest:1.2,moves:[
    function*(d){yield* lunge(d,5.5,.9,18);yield* burst(d,8,0,.7,12);if(d.hp<d.max/2)yield* burst(d,8,.5,.55,12)},
    function*(d){yield* rain(d,d.hp<d.max/2?5:3,1.6,1.1,.5,14)},
    function*(d){yield* slam(d,3.2,1.2,20);yield* burst(d,12,0,.8,12)},
    function*(d){yield* fan(d,5,.3,.8,12);yield* lunge(d,5,.7,18)}],
    wild:function*(d){yield* lunge(d,5.5,.8,18);yield* lunge(d,5.5,.5,18);yield* burst(d,12,.5,.7,12);yield* burst(d,12,0,.5,12)}},
  /* small and loud: rams you and leaves the ground burning behind it, spits lines of flame, or fences you in and rams */
  fire:{n:'Fire',hp:330,r:.5,h:1.6,spd:2.3,cut:2.8,near:3.6,rest:1.3,moves:[
    function*(d){const p=d.g.position,x=p.x,z=p.z;yield* lunge(d,5.2,.9,16);if(stuck(d)&&dist2(p,{x,z})<1)return;for(const k of[.2,.55,.9])later(d,'c',lerp(x,p.x,k),lerp(z,p.z,k),.95,0,.75,10);yield .9*haste(d)},
    function*(d){for(let i=0;i<3;i++)yield* fan(d,1,0,i?.45:.8,10)},
    function*(d){yield* fan(d,2,.62,.8,10);yield* lunge(d,4.6,.6,14)}],
    /* a ring of flames around you, open on its side, and in it comes */
    wild:function*(d){const{x,z}=P.position,a=toMe(d);for(let i=0;i<7;i++){if(i===3||i===4)continue;const b=a+(i+.5)*.8976;later(d,'c',x+Math.sin(b)*2.7,z+Math.cos(b)*2.7,1.05,0,1.0,10)}d.wind=1;yield .5*haste(d);d.wind=0;yield* lunge(d,6.4,.75,16);yield* lunge(d,5.2,.5,14)}},
  /* quiet: keeps away, opens its blanket and lets the dark roll out in rings. Right beside it is the safest place to be */
  dark:{n:'The Dark',hp:335,r:.5,h:1.7,spd:1.5,cut:2,near:4.8,keep:1,rest:1.6,moves:[
    function*(d){const p=d.g.position,x=p.x,z=p.z;later(d,'o',x,z,4.3,1.7,1.2,12);later(d,'o',x,z,7.2,4.3,2.1,12);d.wind=1;yield 2.1*haste(d);d.wind=0;yield .3},
    function*(d){const p=d.g.position,x=p.x,z=p.z;later(d,'c',x,z,2.1,0,1.05,10);later(d,'o',x,z,4.4,2.1,1.7,10);later(d,'o',x,z,6.8,4.4,2.35,10);d.wind=1;yield 2.35*haste(d);d.wind=0;yield .3},
    /* out go the lights, and it comes for you. Then again */
    function*(d){const reach=()=>Math.max(3.4,Math.min(7.2,dist2(d.g.position,P.position)+.9));yield* lunge(d,reach(),1.1,12);yield* lunge(d,reach(),.65,12)}],
    /* the other way round: from far out to right beside it, and the last bit is where you hid from the rest */
    wild:function*(d){const p=d.g.position,x=p.x,z=p.z;later(d,'o',x,z,7.2,4.4,1.3,12);later(d,'o',x,z,4.6,2.1,1.95,12);later(d,'c',x,z,2.3,0,2.65,14);d.wind=1;yield 2.65*haste(d);d.wind=0;yield .3}},
  /* patient: coils up and snaps out along a long line, sometimes twice. What it spits lies there and burns */
  snake:{n:'The Snake',hp:320,r:.55,h:1.75,spd:1.6,cut:2.2,near:4.4,rest:1.4,moves:[
    function*(d){yield* bite(d,8.4,.95,16)},
    function*(d){yield* bite(d,7.4,.85,12);yield* bite(d,7.4,.42,12)},
    function*(d){yield* sow(d,'venom',3,1.4,1,.45,8);yield* bite(d,7.4,.6,12)}],
    reach:8.4,far:[function*(d){yield* bite(d,8.4,.95,16)}],
    wild:function*(d){yield* sow(d,'venom',2,1.4,.8,.3,8);yield* bite(d,7.8,.6,12);yield* bite(d,7.8,.42,12);yield* bite(d,8.4,.55,14)}},
  /* never where you left her: leaps onto the spot you stand on. Her webs hold your feet, so roll out */
  spider:{n:'The Spider',hp:335,r:.6,h:1.9,spd:2.4,cut:2.8,near:3.6,rest:1.3,moves:[
    function*(d){yield* pounce(d,1.9,.8,16)},
    function*(d){yield* pounce(d,1.8,.8,12);yield* pounce(d,1.8,.45,12)},
    function*(d){yield* sow(d,'web',2,1.8,1,.5,6);yield* pounce(d,1.9,.6,14)}],
    wild:function*(d){yield* pounce(d,1.8,.7,12);yield* sow(d,'web',2,1.7,.8,.3,6);yield* pounce(d,1.9,.45,14);yield* pounce(d,1.9,.45,14)}},
  /* fast and tidy: straight cuts, a turn on the spot if you hug it, and a star drawn around you. The middle of the star is safe */
  knife:{n:'Knives',hp:270,r:.42,h:1.9,spd:2.5,cut:3.4,near:4.4,rest:1.2,moves:[
    function*(d){yield* lunge(d,5.6,.65,12);yield* lunge(d,5.2,.38,12);yield* lunge(d,5.2,.38,12)},
    function*(d){yield* star(d,1.15,.17,12)},
    function*(d){yield* slam(d,2.4,.6,12);yield* lunge(d,5.6,.45,12)}],
    wild:function*(d){yield* star(d,1.05,.14,12);yield* lunge(d,5.6,.5,12);yield* star(d,.85,.14,12)}},
  /* jumpy: keeps its distance and calls down bolts. Where you stand, or in a row that walks right through you. Hug it and its whole coat goes off */
  storm:{n:'Lightning',hp:320,r:.6,h:1.6,spd:2.1,cut:2.4,near:5,keep:1,rest:1.4,moves:[
    function*(d){yield* bolts(d,3,1.3,.85,.5,12)},
    function*(d){yield* march(d,7,1.35,1,.85,.11,12);yield* bolts(d,1,1.3,.6,.6,12)},
    function*(d){yield* slam(d,2.9,1,16);yield* bolts(d,2,1.3,.75,.4,12)}],
    wild:function*(d){yield* march(d,7,1.35,1,.8,.09,12);yield* march(d,7,1.35,1,.6,.09,12);yield* bolts(d,3,1.3,.7,.3,12)}}};
/* a hit that lands a little later while the devil goes on with something else. A ring has a hole: w is its outer edge, l its inner edge */
/* and what's left of it once nobody is afraid. It never fights */
KINDS.cherub={n:'The small white one',hp:200,r:.40,h:1.12,spd:2.4,cut:3,near:2.4,rest:1,moves:[function*(d){yield .5}]};
KINDS.fallen={n:'The god devil',hp:660,r:1.0,h:4.3,spd:1.5,cut:2.0,near:5.4,keep:1,rest:1.25,moves:[
    function*(d){yield* fan(d,5,.34,1.0,12);yield* fan(d,4,.34,.6,12)},
    function*(d){yield* rain(d,5,1.6,1.1,.42,14)},
    function*(d){const p=d.g.position,x=p.x,z=p.z;later(d,'o',x,z,4.7,2.2,1.3,12);later(d,'o',x,z,7.6,4.7,2.1,12);d.wind=1;yield 2.1*haste(d);d.wind=0;yield .4},
    function*(d){yield* slam(d,3.6,1.2,18);yield* burst(d,10,0,.75,12)}],
    reach:12,far:[function*(d){yield* rain(d,4,1.6,1.1,.42,14)},function*(d){yield* fan(d,5,.24,1.0,12)}],
    /* every eye at once */
    wild:function*(d){yield* burst(d,12,0,.9,12);yield* burst(d,12,.5,.55,12);yield* rain(d,5,1.6,1,.3,12)}};
function later(d,kind,x,z,w,l,wind,dmg){const t=wind*haste(d);tele(d,kind,x,z,0,w,l,t,.1);
  d.later.push({t,f:()=>{strike(d.kind,kind,x,z,0,w,w,l?.16:.1,dmg,l);if(d.kind==='fire')art.spark(x,.15,z,0xff8a2a,6,3.2,.085);for(let i=0;i<7;i++){const a=i/7*6.283,q=l?(w+l)/2:w*.4;art.spark(x+Math.sin(a)*q,.6,z+Math.cos(a)*q,d.kind==='dark'?0xffeec2:0xffc04a,1,1.6,.055)}}})}

function body(kind){const o=art.demon(kind);scene.add(o.g);return o}
function spawn(kind,pack,x,z){
  const k=KINDS[kind],o=body(kind);
  demons.push(Object.assign(o,{k,kind,pack,home:{x,z},r:k.r,max:k.hp*T.ehp,later:[]}));reset(demons[demons.length-1])}
/* on its way to her. Every .4 s it looks how far that has got it. Next to nothing, and something solid right in front of it: then it takes the short way around, corner by corner. Is it too wide for that it tries one side, then the other. null: straight at her */
function detour(d,p,q){const h=P.position,o=d.past||(d.past={t:.4,x:p.x,z:p.z,at:now2,way:null,side:1,left:0,hx:0,hz:0});
  /* an attack in between, and it's somewhere else now */if(now2-o.at>.3){o.t=.4;o.x=p.x;o.z=p.z;if(o.way){const l=TRAIL.around(p.x,p.z,h.x,h.z);o.way=l&&l.length?l:null;o.hx=h.x;o.hz=h.z}}o.at=now2;
  if(o.way&&((o.left-=q)<=0||Math.hypot(o.hx-h.x,o.hz-h.z)>3.5))o.way=null;
  if((o.t-=q)<=0){const l=Math.hypot(p.x-o.x,p.z-o.z);o.t=.4;o.x=p.x;o.z=p.z;
    if(l<d.k.spd*.1){const a=toMe(d),t={x:p.x+Math.sin(a)*.3,y:p.y,z:p.z+Math.cos(a)*.3},x=t.x,z=t.z;solid(t,d.r);
      if(o.way||Math.hypot(t.x-x,t.z-z)>.1){o.way=!o.way&&TRAIL.around(p.x,p.z,h.x,h.z)||[];o.left=o.way.length?6:.6;o.side*=-1;o.hx=h.x;o.hz=h.z}}}
  while(o.way&&o.way.length){const[x,z]=o.way[0];if(Math.hypot(x-p.x,z-p.z)>.5)return Math.atan2(x-p.x,z-p.z);o.way.shift();if(!o.way.length)o.way=null}
  if(o.way)return toMe(d)+1.25*o.side;
  return null}
function reset(d){d.past=null;d.fast=0;d.hp=d.max=tough(d);d.whole=d.many=0;d.rage=d.more=d.trick=0;d.aim=null;d.mad=false;d.dead=0;d.run=null;d.wait=0;d.wind=0;d.dash=d.rush=null;unhop(d);d.held=d.venom=d.zap=0;d.b.position.y=0;d.slow=0;d.sx=d.sz=0;d.stun=false;d.bye=0;d.g.scale.setScalar(1);d.b.rotation.z=0;d.flash=0;d.sq=0;d.last=-1;d.later.length=0;d.yaw=.8;d.fear=0;d.vow=d.offer=d.chore=0;d.odd=0;fogOff(d);d.g.visible=true;d.g.position.set(d.home.x,0,d.home.z);clearOf(d)}
/* for the story, where some of these names mean something else */
const FIGHT={follow,drop,rain,tele,strike,hurt,haste};
