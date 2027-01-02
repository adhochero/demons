/* ================= out of breath =================
   While the stamina bar flashes red, a roll only goes part of the way, and then she stumbles for a moment: no rolling, no spells, and the thumb comes back bit by bit.
   T.wroll: how much of a roll is left, in percent. 0: she doesn't roll at all. T.wstag: how long she stumbles.
   A spell you swipe while she stumbles comes right after, so no swipe gets lost.
   t: what's left of it. k: how much of it shows. bar: the stamina bar jumps, so it's clear why */
const stag={t:0,len:1,x:0,z:0,k:0,w:0,bar:0,next:null,
  /* u: how far along it is, 0 to 1 */
  get u(){return 1-stag.t/stag.len},
  /* how much of the thumb counts right now, and how fast she still trips forward */
  get grip(){if(stag.t<=0)return 1;const q=Math.min(1,Math.max(0,(stag.u-.35)/.65));return q*q*(3-2*q)},
  get trip(){return stag.t>0?1.5*(1-stag.u)**2:0},
  no(){stag.bar=.36},
  start(x,z){stag.bar=.36;if(!(T.wstag>0))return;SND.play('stumble',{at:.05});stag.t=stag.len=T.wstag;stag.x=x;stag.z=z;stag.w=0;stag.next=null;const p=P.position;for(const q of[-1,0,1])puff(p.x+z*q*.22,p.z-x*q*.22,x*.9+z*q*.5,z*.9-x*q*.5);art.spark(p.x,p.y+1.3,p.z,0xc4ecff,3,1.7,.034)},
  step(dt){stag.bar=Math.max(0,stag.bar-dt);if(stag.t>0&&(me.down||climb||trip)){stag.t=0;stag.next=null}if(stag.t>0){stag.t=Math.max(0,stag.t-dt);if(stag.t<=0&&stag.next&&now2-stag.next[1]<.4){const i=stag.next[0];stag.next=null;cast(i)}}
    const to=stag.t>0?1-stag.u**3:0;stag.k+=(to-stag.k)*(1-Math.exp(-(to>stag.k?34:11)*dt));stag.w+=dt*17;if(stag.k<.002)stag.k=0},
  clear(){stag.t=stag.k=0;stag.next=null},
  /* bent over, arms out so she doesn't fall, her hat all over the place */
  pose(){const K=stag.k,w=stag.w;if(!K)return;hero.up.rotation.x+=.26*K;hero.up.rotation.z+=Math.sin(w)*.15*K;hero.head.rotation.x+=.02*K;hero.head.rotation.z-=Math.sin(w+.7)*.15*K;hero.hat.rotation.x-=.16*K;
    hero.arms.forEach((a,i)=>{const q=i?1:-1;a.rotation.z+=(q*(1.28+.32*Math.sin(w+q))-a.rotation.z)*K;a.rotation.x+=(.32*Math.sin(w*.8+q)-.3-a.rotation.x)*K})}};
/* a flick that came a moment too early, and until when it counts */
let soonRoll=null;
function startDodge(sx,sy,facing){
  if(me.down||climb||trip||TALK.talks()||TUTOR.holds||TUTOR.aims||TUTOR.no('roll'))return;
  const weak=st.v<=0,s=stag.t>0;if(s||weak&&!(T.wroll>0))stag.no();if(weak&&!(T.wroll>0))return;if(dg||cool>0||s){soonRoll=[sx,sy,facing,now2+(s?.6:.5)];return}soonRoll=null;
  TUTOR.rolled();me.cast=0;if(me.hum){me.hum.stop(.08);me.hum=null}spend(T.dcost);SND.play('roll',{v:weak?.7:1});if(!weak&&Math.random()<.5)SND.play('witch.hup',{v:.75});
  let x,z;if(facing){x=Math.sin(yaw);z=Math.cos(yaw)}else{x=RT.x*sx+F.x*(-sy);z=RT.z*sx+F.z*(-sy);const d=Math.hypot(x,z);x/=d;z/=d}
  dg={t:0,dur:.34,x,z,weak,far:weak?Math.max(.1,T.dodge*T.wroll/100-.33):T.dodge};cool=.55;yaw=Math.atan2(x,z);
  for(let i=0;i<3;i++){const q=(i-1)*.45;art.gust(P.position.x+z*q,P.position.y+.3+i*.35,P.position.z-x*q,x,z,1.3);puff(P.position.x-x*.2+z*q*.6,P.position.z-z*.2-x*q*.6,-x*1.2,-z*1.2)}
  if(!tipHide){tipHide=1;tipEl.classList.add('gone')}
}
/* ================= hugs =================
   Tap a calm devil. Out in the country the two walk up to each other, at home it hops off its spot, and the one that goes along with her turns round to her.
   Each kind does it in its own way. Moving the thumb ends it at once. If she was already walking when you tapped, it's a quick one in passing */
let emb=null;
const HUG=(()=>{
  const S=Math.sin,C=Math.cos,turnBy=(a,b)=>{const f=b-a;return Math.atan2(S(f),C(f))},ez=u=>{u=u<0?0:u>1?1:u;return u*u*(3-2*u)};
  /* T: how long. gap: from its edge to her middle. bend: how far she leans over. arm, wrap: her arms up, and out around it */
  const WAY={
    imp:{T:2.7,gap:.20,bend:.30,arm:-1.05,wrap:.40},
    fire:{T:2.8,gap:.24,bend:.14,arm:-1.25,wrap:.42},
    hexer:{T:2.9,gap:.19,bend:.10,arm:-1.30,wrap:.42},
    brute:{T:3.1,gap:.10,bend:.04,arm:-1.75,wrap:.45},
    snake:{T:3.0,gap:.12,bend:.12,arm:-1.25,wrap:.36},
    spider:{T:2.9,gap:.12,bend:.08,arm:-1.35,wrap:.42},
    knife:{T:2.8,gap:.18,bend:.08,arm:-1.30,wrap:.38},
    dark:{T:3.4,gap:.06,bend:.12,arm:-1.20,wrap:.42},
    storm:{T:2.9,gap:.16,bend:.26,arm:-1.15,wrap:.44},
    boss:{T:3.2,gap:.14,bend:.04,arm:-1.60,wrap:.40},
    cherub:{T:3.1,gap:.15,bend:.12,arm:-1.28,wrap:.42}};
  const s={k:0,bend:0,arm:-1.3,wrap:.4,lift:0,tight:0,hat:0,rock:0,side:1};
  const say_=(t,c)=>float(P.position.x,P.position.z,1.95,t,c);
  /* what else happens while they hug. t: since it began, b: what t was a moment ago */
  const at=(t,b,x)=>b<x&&t>=x;
  const MORE={
    imp(o,t,b){if(at(t,b,.5)||at(t,b,1.7))WILD.mark(o,'heart')},
    /* she gets a little warm */
    fire(o,t,b){o.mind.flame=.55*ez(t/.6);if(at(t,b,.6)||at(t,b,2))WILD.mark(o,'heart');if(Math.floor(t*7)!==Math.floor(b*7)){const p=o.g.position;art.spark(p.x+(dice()-.5)*.5,p.y+o.k.h*o.g.scale.x*.8,p.z+(dice()-.5)*.5,0xffc04a,1,1.5,.05)}},
    /* whatever she does, it does */
    hexer(o,t,b){if(at(t,b,.9))WILD.mark(o,'heart');if(at(t,b,2.1))WILD.mark(o,'note')},
    /* much too tight, and up she goes */
    brute(o,t,b){const u=ez((t-.45)/.35)*(1-ez((t-2.45)/.16));s.lift=.24*u;s.tight=u;if(at(t,b,1.05)){say_('Too tight!','#fff1d9');SND.play('witch.hup',{r:1.1,v:.9})}if(at(t,b,2.6))for(let i=0;i<4;i++)puff(P.position.x,P.position.z,S(i*1.6)*1.2,C(i*1.6)*1.2);if(at(t,b,1.9))WILD.mark(o,'heart')},
    snake(o,t,b){s.rock=S(t*2.2)*.09*ez(t);if(at(t,b,1.4))WILD.mark(o,'heart')},
    spider(o,t,b){if(at(t,b,1.3))WILD.mark(o,'heart')},
    knife(o,t,b){if(at(t,b,1.9))WILD.mark(o,'heart')},
    /* the blanket goes up, and around her */
    dark(o,t,b){if(at(t,b,.05))o.mind.mood='wind';if(at(t,b,.85))o.mind.mood=null;s.rock=S(t*1.5)*.07*ez(t-1);if(at(t,b,1.6)||at(t,b,2.5))WILD.mark(o,'z',.9)},
    /* wool, and what is in it */
    storm(o,t,b){if(at(t,b,1)){const p=o.g.position;art.spark((p.x+P.position.x)/2,p.y+.95*o.g.scale.x,(p.z+P.position.z)/2,0xffe25a,11,3.4,.06);s.hat=1;say_('Bzzt!','#ffe88a');SND.play('shock',{v:.4})}s.hat*=Math.exp(-1.7*(t-b));if(at(t,b,2))WILD.mark(o,'heart')},
    boss(o,t,b){if(at(t,b,.05))o.mind.mood='wind';if(at(t,b,1))o.mind.mood=null;if(at(t,b,2))WILD.mark(o,'heart')},
    cherub(o,t,b){s.rock=S(t*1.7)*.06*ez(t-.7);if(at(t,b,1.1)||at(t,b,2.2))WILD.mark(o,'heart');if(Math.floor(t*6)!==Math.floor(b*6)){const p=o.g.position;art.spark(p.x+(dice()-.5)*.9,p.y+.5+dice()*.9,p.z+(dice()-.5)*.9,dice()<.5?0xfff4de:0xffdf8a,1,.7,.05)}}};
  const edge=(o,w)=>o.k.r*o.g.scale.x+w.gap;
  const fight=()=>demons.some(d=>d.mad&&!d.dead&&!d.stun),able=()=>!emb&&!me.down&&!trip&&!climb&&!dg&&me.cast<=0&&!fight();
  /* side: is it to the right of her on the screen, or to the left */
  function hold(){emb.ph='hug';emb.t=0;vel.set(0,0,0);const o=emb.o,p=P.position,q=o.g.position;SND.play('cloth',{at:.1});SND.play('witch.aw',{at:.55,v:.8});SND.play(o.kind+'.hug',{x:q.x,z:q.z,at:.85,gap:0});s.side=emb.side=(q.x-p.x)*RT.x+(q.z-p.z)*RT.z<0?-1:1;o.mind.side=s.side;WILD.pose(o,WILD.POSE[o.kind].hug,.28)}
  function ask(o,who,vow){if(!able())return false;target=null;if(who!=='wild')WILD.wear(o);emb={o,who,w:WAY[o.kind],ph:'go',t:0,best:1e9,stuck:0,hold:true};tipEl.classList.add('gone');
    emb.vow=vow;if(who==='wild'&&!vow)WILD.invite(o);return true}
  /* one that has just been freed. Only if she stands there and lets it */
  function from(d){if(!able()||Math.hypot(vel.x,vel.z)>.6||gone_(d)>d.r+1.2)return false;target=null;emb={o:d,who:'wild',w:WAY[d.kind],ph:'go',t:0,best:1e9,stuck:0};hold();return true}
  const gone_=o=>dist2(o.g.position,P.position);
  function stop(){const e=emb;if(!e)return;emb=null;const o=e.o;if(o.mind){o.mind.mood=null;o.mind.side=0}s.hat=0;if(e.who==='pet'){WILD.pose(o,null,.25);o.hop=null;o.mode='hold';o.t=.2}else if(e.who==='guest'){WILD.pose(o,null,.25);if(e.ph!=='go')o.hop={t:0,to:null}}}
  /* does the thumb end it now */
  const enough=v=>{const e=emb;if(!(v>0)){e.hold=false;return false}return!(e.hold&&(e.ph!=='hug'||e.t<(e.vow?1.6:.9)))};
  /* which way she walks while they are still apart, the way a thumb would push */
  function steer(){const e=emb,p=P.position,q=e.o.g.position,x=q.x-p.x,z=q.z-p.z,l=Math.hypot(x,z)||1;if(e.ph!=='go'||l<e.o.k.r*e.o.g.scale.x+.5)return[0,0,0,'idle'];return[(x*RT.x+z*RT.z)/l,-(x*F.x+z*F.z)/l,Math.min(T.walk,.9+l*1.1),'walk']}
  function step(dt){const e=emb,on=e&&e.ph==='hug';s.k+=((on?1:0)-s.k)*(1-Math.exp(-(e?7.5:12)*dt));if(s.k<.002)s.k=0;
    if(!on){const f=Math.exp(-11*dt);s.lift*=f;s.tight*=f;s.rock*=f;s.hat*=f}
    hero.hat.position.y=.345+.17*s.hat*hero.loose*Math.abs(S(now2*31));bob.scale.set(1-.11*s.tight,1+.08*s.tight,1-.11*s.tight);
    if(!e)return;const o=e.o,p=P.position,q=o.g.position,b=e.t;e.t+=dt;
    if(e.who==='wild'&&(!o.mind||o.mad||o.fear||o.dead||!o.g.visible)||fight()){stop();return}
    let x=q.x-p.x,z=q.z-p.z,l=Math.hypot(x,z)||1e-3;const face=1-Math.exp(-13*dt);
    if(e.ph!=='go'||l<2.4)yaw=turn(yaw,Math.atan2(x,z),face);
    if(e.ph==='go'){if(l<e.best-.02){e.best=l;e.stuck=0}else e.stuck+=dt;
      if(e.who==='wild'){if(l<o.k.r+.66)hold();else if(e.stuck>2.5||e.t>8)stop();return}
      /* at home it comes down from wherever it is for the last bit. The one that goes along with her hops over */
      if(l<1.25||e.stuck>.3&&l<2.3){e.ph='near';e.t=0;o.hop={t:0,to:land(o,edge(o,e.w),Math.atan2(x,z))}}else if(e.stuck>.5){say('Go a little closer to hug it.');stop()}return}
    if(e.ph==='near'){if(!o.hop)hold();return}
    const w=e.w;s.bend=w.bend;s.arm=w.arm;s.wrap=w.wrap;
    swing(e,o,p,q,Math.atan2(x,z),l+(edge(o,w)-l)*(1-Math.exp(-9*dt)),dt);
    MORE[o.kind](o,e.t,b);
    if(e.t>w.T){if(e.who==='wild'){emb=null;o.mind.mood=null;o.mind.side=0}else stop()}}
  /* the side of her where you can see them both, seen from her: the nearer one first */
  const aside=(k,b)=>Math.atan2(k*RT.x+F.x*b,k*RT.z+F.z*b),clear=(x,z,r)=>{const t={x,y:P.position.y,z};block(t,r);return Math.hypot(t.x-x,t.z-z)<.02};
  function land(o,l,a){const p=P.position,k=S(a)*RT.x+C(a)*RT.z<0?-1:1;for(const b of[aside(k,.14),aside(-k,.14),aside(k,.6),aside(-k,.6)]){const x=p.x+S(b)*l,z=p.z+C(b)*l;if(clear(x,z,o.k.r*o.g.scale.x*.8))return[x,p.y,z]}return[p.x+S(a)*l,p.y,p.z+C(a)*l]}
  /* close together, and round they go, slowly, until you can see them both from the side. The heavier one stays put */
  function swing(e,o,p,q,a,l,dt){const back=o.kind==='brute'||o.kind==='boss'?.34:.14,R=o.k.r*o.g.scale.x,m=R/(R+.32),cx=p.x+(q.x-p.x)*m,cz=p.z+(q.z-p.z)*m;
    const to=turnBy(a,aside(e.side,back)),b=e.shut?a:a+Math.sign(to)*Math.min(Math.abs(to)*(1-Math.exp(-4*dt)),1.7*ez(e.t/.5)*dt);
    const put=b=>{const A={x:cx-S(b)*l*m,z:cz-C(b)*l*m},B={x:cx+S(b)*l*(1-m),z:cz+C(b)*l*(1-m)};return[A,B]},ok=(o,r)=>clear(o.x,o.z,r);
    let[A,B]=put(b);if(b!==a&&!(ok(A,.3)&&ok(B,R*.8))){e.shut=true;[A,B]=put(a)}
    if(e.shut&&!ok(A,.3)){/* something in the way: she stays where she is */A={x:p.x,z:p.z};block(A,.3);B={x:q.x,z:q.z}}
    p.x=A.x;p.z=A.z;q.x=B.x;q.z=B.z;if(e.who!=='guest')q.y=ground(q.x,q.z)}
  /* a guest that hops down to her, and back to its spot afterwards */
  function hopStep_(o,dt){const h=o.hop,p=o.g.position;if(!h)return;if(!h.a)h.a=[p.x,p.y,p.z];const b=h.to||o.spot;h.t+=dt;const u=Math.min(1,h.t/.34);p.set(h.a[0]+(b[0]-h.a[0])*u,h.a[1]+(b[1]-h.a[1])*u+S(u*Math.PI)*.30,h.a[2]+(b[2]-h.a[2])*u);if(u>=1)o.hop=null}
  /* whoever she tapped on, if it is calm: out there, at home, or the one that comes along */
  function tap(x,y){let b=null,w='',bd=1e9;const see=(o,who)=>{const q=tapOn(o,x,y);if(q<bd){bd=q;b=o;w=who}};
    if(room)for(const o of guests)o.hid||see(o,'guest');else for(const d of demons)if(d.mind&&!d.mad&&!d.fear&&!d.dead&&!d.stun&&!d.vow&&!d.chore)see(d,'wild');if(pet&&pet.mode==='follow')see(pet,'pet');if(!b||fight())return;
    if(w==='wild'&&gone_(b)>11||w!=='wild'&&(gone_(b)>5||Math.abs(b.g.position.y-P.position.y)>1.3)){say('Go a little closer to hug it.');return}ask(b,w,w==='wild'&&b.offer?1:0)}
  return{s,ask,from,stop,enough,steer,step,tap,hop:hopStep_,with:o=>!!emb&&emb.o===o,on:()=>!!emb&&emb.ph==='hug'}})();
/* how far off a tap is from somebody, if it counts at all */
const tapOn=(o,x,y)=>{const p=o.g.position,h=o.k.h*o.g.scale.x,[a,b]=onScreen(p.x,p.y+h*.5,p.z);/* not on the screen at all */if(V.z>1||a<-80||a>cw+80||b<-80||b>ch+80)return 1e9;const top=onScreen(p.x,p.y+h,p.z)[1],q=Math.hypot(x-a,y-b);return q<Math.max(44,(b-top)*1.5)?q:1e9};
/* ================= both hands out =================
   When she binds a devil or calls one she turns to it and holds both arms out, so you can see that it's her doing it.
   o: what she's turning to, t: for how much longer, k: how much of it shows */
const HANDS={o:null,t:0,k:0,
  at(o,t){HANDS.o=o;HANDS.t=Math.max(HANDS.t,t)},
  step(dt){const on=HANDS.t>0&&!!HANDS.o&&!dg&&!me.down&&!trip&&!climb&&!emb&&!TALK.talks()&&!(me.cast>0);HANDS.t=Math.max(0,HANDS.t-dt);
    HANDS.k+=((on?1:0)-HANDS.k)*(1-Math.exp(-(on?14:7)*dt));if(HANDS.k<.003)HANDS.k=0;if(!on)return;
    const p=P.position,q=HANDS.o.g.position,x=q.x-p.x,z=q.z-p.z,l=Math.hypot(x,z);
    /* in the middle of a fight, or when she's running, only her arms do it */
    if(l>.2&&!(target&&target.mad)&&Math.hypot(vel.x,vel.z)<1.2)yaw=turn(yaw,Math.atan2(x,z),1-Math.exp(-15*dt));
    /* and something goes over there from her hands */
    if(Math.random()<34*dt*HANDS.k){const u=.18+Math.random()*.8,w=(Math.random()-.5)*.34*(1-u*.4);art.spark(p.x+x*u-z/(l||1)*w,p.y+1.0-.55*u+(Math.random()-.5)*.2,p.z+z*u+x/(l||1)*w,Math.random()<.5?0xcdb4ff:0x9d7bf5,1,1.1,.05)}},
  /* straight out in front of her, and a little shaky, because it takes some doing */
  pose(){const K=HANDS.k;if(!K)return;const w=Math.sin(now2*31)*.028;hero.up.rotation.x-=.09*K;hero.head.rotation.x+=.05*K;hero.hat.rotation.x-=.07*K;
    hero.arms.forEach((a,i)=>{const q=i?1:-1;a.rotation.x+=(-1.52+w*q-a.rotation.x)*K;a.rotation.z+=(q*.20-a.rotation.z)*K})}};

/* ================= what she does in a scene =================
   Poses only the story needs, and what she's holding. DOES.set({sit:1}) goes there by itself, DOES.end() puts everything away again.
   sit: on a stone. eat: whatever is in her right hand. up: holds that up for everybody to see. sleeves: rolls them up. sigh: one deep breath. turn: her head, -1 to her right and 1 to her left. bow: she bends down. on: her bag is in her left hand, until she gets home */
const DOES=(()=>{const k={sit:0,eat:0,up:0,sleeves:0,sigh:0,turn:0,bow:0,knock:0,reach:0,laugh:0},to={...k};let it=null,bag=null;const S=Math.sin;
  const hand=(i,m,y,z)=>{hero.arms[i].add(m);m.position.set(0,y,z);m.rotation.set(0,0,0);m.scale.setScalar(1)};
  function set(o){Object.assign(to,o)}
  function hold(n){if(it&&it.parent)it.parent.remove(it);it=null;if(n){it=art.prop(n);hand(0,it,-.57,.045)}}
  function end(){for(const n in to)to[n]=0;hold(null)}
  function carries(on){if(!on){if(bag&&bag.parent)bag.parent.remove(bag);bag=null;return}if(!bag){bag=art.prop('bag');hand(1,bag,-.55,.02);bag.scale.setScalar(.86)}}
  function pose(dt){let any=!!bag;for(const n in k){k[n]+=(to[n]-k[n])*(1-Math.exp(-(n==='turn'?6:8)*dt));if(Math.abs(k[n])<.002)k[n]=0;else any=true}
    hero.legs.forEach(l=>{l.position.z=.23*k.sit});if(!any)return;const[a,b]=hero.arms,mix=(o,x,z,q)=>{o.rotation.x+=(x-o.rotation.x)*q;o.rotation.z+=(z-o.rotation.z)*q};
    if(k.sit){hero.legs.forEach((l,i)=>{l.rotation.x+=(-1.34+.10*S(now2*1.9+i*2)-l.rotation.x)*k.sit});if(!k.eat&&!k.up)mix(a,-.55,-.30,k.sit);mix(b,-.55,.30,k.sit);hero.up.rotation.x+=.05*k.sit}
    if(k.eat){const u=now2%3.1,w=u<1.3?Math.min(1,u*3.4)*Math.min(1,(1.3-u)*3.4):0;mix(a,-1.15-.95*w,-.18+.34*w,k.eat);hero.head.rotation.x+=(.05*w+.045*w*S(now2*17))*k.eat}
    if(k.up)mix(a,-2.05,-.42,k.up);
    /* so hard that she has to hold her belly */if(k.laugh){const q=Math.abs(S(now2*8.5));hero.up.rotation.x+=(-.10+.13*q)*k.laugh;hero.head.rotation.x+=(-.24+.10*q)*k.laugh;hero.up.position.y+=.022*q*k.laugh;mix(a,-.95,.42,k.laugh);mix(b,-.95,-.42,k.laugh)}
    /* one hand held out */if(k.reach){mix(b,-1.34,.06,k.reach);hero.up.rotation.x+=.20*k.reach;hero.head.rotation.x+=.10*k.reach}
    /* knocking, for as long as it's on */if(k.knock)mix(b,-1.62-.30*Math.abs(S(now2*10.5)),.10,k.knock);
    if(k.sleeves){const w=S(now2*9);mix(b,-1.18,-.12,k.sleeves);mix(a,-1.30+.16*w,.52+.14*w,k.sleeves);hero.head.rotation.x+=.22*k.sleeves}
    if(k.sigh){hero.up.position.y+=.030*k.sigh;hero.up.rotation.x-=.06*k.sigh;hero.head.rotation.x-=.10*k.sigh;mix(a,.05,-.72,k.sigh*.6);mix(b,.05,.72,k.sigh*.6)}
    if(k.turn){hero.up.rotation.y=.22*k.turn;hero.head.rotation.y+=.85*k.turn}else if(hero.up.rotation.y)hero.up.rotation.y=0;
    if(k.bow){hero.up.rotation.x+=.62*k.bow;hero.head.rotation.x+=.12*k.bow;mix(a,-1.0,-.16,k.bow)}
    /* it hangs straight down, however she swings her arm */
    if(bag){mix(b,b.rotation.x*.45,.30,1-k.sit);bag.quaternion.copy(b.quaternion).invert()}}
  return{set,hold,end,carries,pose,k,get bag(){return!!bag}}})();

/* ================= calling one from the grimoire =================
   The book closes first, so you can see it happen: a ring on the ground next to her, and there it comes.
   k: who, t: how long until then, o: who is just coming, u: how far along the ring is */
const CALL={k:null,t:0,o:null,u:0,ring:null,
  /* the book may still be open. It's closed when this starts */
  from(k){CALL.k=k;CALL.t=.30},
  step(dt){
    if(CALL.k&&book.hidden&&(trip||(CALL.t-=dt)<=0)){const k=CALL.k;CALL.k=null;if(owns(k)){summon(k);if(pet&&pet.kind===k&&!trip){pet.grow=-1.25;pet.g.visible=false;CALL.o=pet;CALL.u=0;HANDS.at(pet,1.05)}}}
    const o=CALL.o;if(!o){if(CALL.ring)CALL.ring.visible=false;return}
    if(o!==pet||trip||me.down){CALL.o=null;o.g.visible=o===pet;if(o===pet&&o.grow<1)o.grow=Math.max(o.grow,.01);return}
    const R=CALL.ring||(CALL.ring=art.bindRing(),scene.add(CALL.ring),CALL.ring),p=o.g.position,b=CALL.u;CALL.u+=dt/1.15;const u=CALL.u;o.g.visible=o.grow>-.02;
    if(b<.32&&u>=.32)for(let i=0;i<10;i++){const a=i*.628,q=o.k.r*.7;art.spark(p.x+Math.sin(a)*q,p.y+.25,p.z+Math.cos(a)*q,i%2?0xcdb4ff:0xffe2a0,2,2.4,.07)}
    if(Math.random()<26*dt&&u<.8){const a=Math.random()*6.283,q=o.k.r+.5;art.spark(p.x+Math.sin(a)*q,p.y+.1,p.z+Math.cos(a)*q,0x9d7bf5,1,1.5,.055)}
    /* it opens quickly, stays for a moment, and closes under it */
    const g=u<.26?1-(1-u/.26)**3:u<.62?1:Math.max(0,1-((u-.62)/.38)**2),r=(o.k.r*1.15+.62)*g;R.visible=u<1&&!!g;R.position.set(p.x,p.y+.05,p.z);R.scale.set(Math.max(.01,r),1,Math.max(.01,r));R.rotation.y=now2*2.6;
    if(u>=1){R.visible=false;CALL.o=null}}};

/* ================= sweat =================
   When she has been running for a while with no breath left, drops fly off her. t: how long she has been at it */
const SWEAT={t:0,n:0,s:1,l:[],
  step(dt,on){SWEAT.t=on?SWEAT.t+dt:Math.max(0,SWEAT.t-dt*3);
    if(on&&SWEAT.t>1.8){SWEAT.n-=dt;while(SWEAT.n<=0){SWEAT.n+=.13+Math.random()*.08;SWEAT.s*=-1;const p=P.position,s=SWEAT.s,b=.7+Math.random()*.6;SWEAT.l.push({x:p.x+RT.x*s*.25,y:p.y+1.12+Math.random()*.22,z:p.z+RT.z*s*.25,vx:RT.x*s*b-vel.x*.10,vy:1.7+Math.random()*.9,vz:RT.z*s*b-vel.z*.10,t:0,r:.8+Math.random()*.45})}}
    for(let i=SWEAT.l.length-1;i>=0;i--){const q=SWEAT.l[i];q.t+=dt;q.vy-=7.5*dt;q.x+=q.vx*dt;q.y+=q.vy*dt;q.z+=q.vz*dt;if(q.t>.62)SWEAT.l.splice(i,1)}},
  draw(){if(!SWEAT.l.length)return;ctx.save();ctx.lineJoin='round';for(const q of SWEAT.l){const[x,y]=onScreen(q.x,q.y,q.z),[a,b]=onScreen(q.x+q.vx*.06,q.y+q.vy*.06,q.z+q.vz*.06),[,y1]=onScreen(q.x,q.y+1,q.z),m=Math.abs(y1-y)/62*q.r*Math.min(1,q.t*14)*Math.min(1,(.62-q.t)*7);if(m<=.05)continue;
      ctx.save();ctx.translate(x,y);ctx.rotate(Math.atan2(b-y,a-x)+Math.PI/2);ctx.scale(m,m);ctx.beginPath();ctx.moveTo(0,8.2);ctx.quadraticCurveTo(3.9,2.2,3.7,-.7);ctx.arc(0,-.7,3.7,0,Math.PI,true);ctx.quadraticCurveTo(-3.9,2.2,0,8.2);ctx.closePath();ctx.lineWidth=2.6;ctx.strokeStyle='#2c4a78';ctx.stroke();ctx.fillStyle='#aee3ff';ctx.fill();ctx.beginPath();ctx.ellipse(-1.2,-1.6,.95,1.5,.5,0,6.3);ctx.fillStyle='#fff';ctx.fill();ctx.restore()}ctx.restore()}};

/* legs, arms, coat and hat. Only what is above her hips bobs, so her feet stay on the ground */
const AIM=new THREE.Vector3(),AIMQ=new THREE.Quaternion(),DOWN_=new THREE.Vector3(0,-1,0);let reached=false;
function pose(dt,v,lf,ls){
  const k=dg?0:Math.min(v/T.walk,1.5),s=Math.sin(phase),up2=climb&&climb.t>.1,c=Math.cos(phase),e=1-Math.exp(-18*dt),aim=me.cast>0?1:Math.min(1,me.face*6);
  hero.legs.forEach((l,i)=>{const q=i?1:-1,w=q*c*Math.min(.9,.62*k);l.rotation.x+=((dg?-1.1:me.down||TUTOR.tale.lies>.3?-.3*q:w*lf)-l.rotation.x)*e;l.rotation.z+=((dg?0:-w*ls)-l.rotation.z)*e;l.position.y=.30+Math.max(0,-q*s)*.075*Math.min(k,1.2)});
  hero.up.position.y=Math.abs(s)*.045*k+Math.sin(now2*2.3)*.005;hero.up.rotation.z=s*.045*k;hero.head.rotation.z=-s*.05*k;hero.head.rotation.x=dg?.35:Math.sin(now2*1.1)*.015-st.slop*.07;
  hero.arms.forEach((a,i)=>{const q=i?1:-1,both=me.cast>0,up=i===0||both?aim:0,x=up2?-2.35+q*s*.42:dg?-1.2:me.down||TUTOR.tale.lies>.3?-.2:lerp(q*c*.55*k*(.4+.6*Math.abs(lf)),-1.5,up),z=q*lerp(.56+.10*k+(me.down?.5:TUTOR.tale.lies>.3?-.44:0)+Math.sin(now2*2.3)*.02,both?.22:.10,up);a.rotation.x+=(x-a.rotation.x)*e;a.rotation.z+=(z-a.rotation.z)*e});
  /* both arms around somebody, her head to one side, eyes shut */
  const hk=HUG.s.k,hs=HUG.s;hero.up.rotation.x=hs.bend*hk;hero.head.rotation.y=-.42*hs.side*hk;hero.hat.rotation.x=hero.sit-.34*hk*hero.loose;if(hk>0){hero.arms.forEach((a,i)=>{const q=i?1:-1;a.rotation.x+=(hs.arm-a.rotation.x)*hk;a.rotation.z+=(q*hs.wrap-a.rotation.z)*hk});hero.head.rotation.z+=(-.20*hs.side+hs.rock)*hk;hero.head.rotation.x-=hs.bend*.5*hk;hero.up.rotation.z+=hs.rock*hk;
    if(hs.lift>.02)hero.legs.forEach((l,i)=>{l.rotation.x+=Math.sin(now2*11+i*2.6)*.55*Math.min(1,hs.lift*5)*e})}
  stag.pose();HANDS.pose();SIPS.pose();DOES.pose(dt);LAMP.pose();
  /* at the pot: both hands go where the spoon goes */
  {const q=BAG.reach;if(q.k>0){hero.arms.forEach((a,i)=>{AIM.copy(q.top);a.parent.worldToLocal(AIM).sub(a.position).normalize();AIMQ.setFromUnitVectors(DOWN_,AIM);a.quaternion.slerp(AIMQ,q.k)});hero.head.rotation.x-=.10*q.k;reached=true}else if(reached){reached=false;for(const a of hero.arms)a.rotation.y=0}}
  /* down to whatever she's picking */
  if(BAG.bend){const b=BAG.bend;hero.up.rotation.x+=.62*b;hero.head.rotation.x+=.10*b;hero.arms.forEach((a,i)=>{a.rotation.x+=((i?-.55:-1.05)-a.rotation.x)*b;a.rotation.z+=((i?.42:-.12)-a.rotation.z)*b})}
  {const g=TUTOR.tale.glee;if(g>0){const a=Math.abs(Math.sin(now2*11)),k=Math.min(1,g*4);hero.up.position.y+=.075*a*k;hero.up.rotation.x+=(-.14+.10*a)*k;hero.head.rotation.x+=(-.26+.16*a)*k;hero.arms.forEach((o,i)=>{o.rotation.x+=(-.95-o.rotation.x)*k;o.rotation.z+=((i?-1:1)*.22-o.rotation.z)*k})}}
  hero.mood=TUTOR.tale.face?TUTOR.tale.face:TUTOR.tale.glee>0?'happy':TUTOR.tale.lies>.55?'blink':hk>.65&&hs.hat<.3?'happy':me.down>0||me.hit>0||st.slop>.5||stag.k>.3||LOW.k>.35?'hurt':target||me.cast>0?'focus':'calm';hero.blink(dt);
  hero.lean(VIEW.k?lerp(Math.cos(rig.rotation.y-YAW),(VIEW.q.pitch||0)>.3?Math.cos(rig.rotation.y-VIEW.q.yaw):-1,VIEW.k):Math.cos(rig.rotation.y-YAW),hk)}
/* whole: how much time passed since the last picture. null means more steps follow, so the light and the scenery can wait */
/* ---- nothing may stop the game ----
   If something goes wrong in one of these, then only that one doesn't happen this time. Everything else goes on. slips: what it was, for me */
const slips=[],slip=e=>{const t=String(e&&e.stack||e).slice(0,500);if(slips.length<20&&!slips.includes(t)){slips.push(t);try{TUTOR.oops.push('SLIP '+t)}catch(_){}}};
function update(dt,whole=dt){
  now2+=dt;if(trip)tripStep(dt);placeStep(dt);
  let ix=0,iy=0,spd=0,mode='idle';
  earlyStep();if(pad.id!==null){const d=Math.hypot(pad.x,pad.y);
    if(d>2){ix=pad.x/d;iy=pad.y/d;
      if(pad.mode==='sprint'){spd=T.sprint;mode='sprint'}
      else{const k=Math.max(0,(Math.min(d/T.R,1)-.12)/.88);spd=T.walk*k;if(k>0)mode='walk'}}}
  else{const k=kbVec();if(k){ix=k[0];iy=k[1];const sh=(keys.ShiftLeft||keys.ShiftRight)&&!TUTOR.no('run');spd=sh?T.sprint:T.walk;mode=sh?'sprint':'walk'}}
  /* hugging somebody. The thumb ends it */
  if(emb){if(dg||me.down||trip||climb||me.cast>0||HUG.enough(spd))HUG.stop();else[ix,iy,spd,mode]=HUG.steer()}
  if(MILL.looks){if(dg||me.cast>0||MILL.enough(spd))MILL.skip();else{spd=0;mode='idle'}}
  if(TALK.on()){if(dg||me.down||trip||climb||me.cast>0||TALK.enough(spd))TALK.stop();else[ix,iy,spd,mode]=TALK.steer()}
  if(BAG.going){if(dg||me.down||trip||climb||me.cast>0||TUTOR.holds||BAG.enough(spd))BAG.stop();else[ix,iy,spd,mode]=BAG.steer()}
  if(TUTOR.holds||BAG.looks||WARD.on||TUTOR.no('stick')){spd=0;mode='idle'}
  /* she goes there by herself, in a scene */
  if(TUTOR.tale.path&&!TALK.on())[ix,iy,spd,mode]=TUTOR.tale.steer();
  if(me.cast>0||me.down||trip||climb){spd=0;mode=climb?'climb':'idle'}
  /* feet in a web. Rolling out still works */
  if(me.web>0){me.web-=dt;spd*=.4}
  if(mode==='sprint'&&!dg){spend(T.drain*dt);if(st.v<=0){spd=T.tired;mode='winded'}}
  stag.step(dt);spd*=stag.grip;
  if(!dg&&(mode==='idle'||mode==='walk')){st.wait-=dt;if(st.wait<=0){st.v=Math.min(100,st.v+T.rest*dt)}}
  const wx=RT.x*ix+F.x*(-iy),wz=RT.z*ix+F.z*(-iy);
  cool=Math.max(0,cool-dt);if(soonRoll&&!dg&&cool<=0&&stag.t<=0){const q=soonRoll;soonRoll=null;if(now2<q[3])startDodge(q[0],q[1],q[2])}
  let far=0;
  if(dg){const u0=dg.t/dg.dur;dg.t+=dt;const u=Math.min(dg.t/dg.dur,1),on=dg.weak?3.6:spd,sp=2*dg.far/dg.dur*(1-u)+on*u*.5;
    far=.952*dg.far*(u-u0)*(2-u-u0)+on*.5*((u*u-u0*u0)*dg.dur/2+Math.max(0,dg.t-dg.dur));
    rollX=dg.x;rollZ=dg.z;vel.set(dg.x*sp,0,dg.z*sp);roll.rotation.x=u*Math.PI*2;mode='dodge';
    if(u>=1){if(dg.weak)stag.start(dg.x,dg.z);dg=null;roll.rotation.x=0}}
  else{const rate=spd>vel.length()?9:15,a=1-Math.exp(-rate*dt);b=stag.trip;vel.x+=(wx*spd+stag.x*b-vel.x)*a;vel.z+=(wz*spd+stag.z*b-vel.z)*a}
  if(climb)climbStep(dt);
  else if(TUTOR.rides)TUTOR.ride(dt);
  else{
    /* in small steps, so a roll never jumps over a fence or a railing */
    const mx=far?rollX*far:vel.x*dt,mz=far?rollZ*far:vel.z*dt;if(!WARD.on)for(let n=Math.max(1,Math.ceil(Math.hypot(mx,mz)/.16)),i=0;i<n;i++){P.position.x+=mx/n;P.position.z+=mz/n;block(P.position,.34)}
    P.position.y+=(ground(P.position.x,P.position.z)-P.position.y)*(1-Math.exp(-20*dt));if(spd<=0)latch=null;else if(!dg&&!me.down)wayOn(wx,wz)}
  try{SHUN.step()}catch(e){slip(e)}try{HUG.step(dt)}catch(e){slip(e)}try{TALK.step(dt)}catch(e){slip(e)}try{TUTOR.step(dt)}catch(e){slip(e)}try{SHADE.step(dt)}catch(e){slip(e)}try{SEES.step(dt)}catch(e){slip(e)}try{pyreStep(dt)}catch(e){slip(e)}try{CANDLE.step(dt)}catch(e){slip(e)}try{RAIN.step(dt)}catch(e){slip(e)}try{MIST.step(dt)}catch(e){slip(e)}try{LAMP.step(dt)}catch(e){slip(e)}try{EVE.step(dt)}catch(e){slip(e)}try{DAY.step(dt)}catch(e){slip(e)}try{BAG.step(dt)}catch(e){slip(e)}try{BAG.indoors(dt)}catch(e){slip(e)}if(room&&NAVE.in);else if(room){try{guestStep(dt)}catch(e){slip(e)}try{HERD.indoors(dt)}catch(e){slip(e)}try{WORRY.step(dt)}catch(e){slip(e)}try{stock(dt)}catch(e){slip(e)}}else{try{fearStep(dt)}catch(e){slip(e)}try{stir(dt)}catch(e){slip(e)}try{WILD.step(dt)}catch(e){slip(e)}try{TOWN.step(dt)}catch(e){slip(e)}try{MILL.step(dt)}catch(e){slip(e)}try{HERD.step(dt)}catch(e){slip(e)}try{WORRY.step(dt)}catch(e){slip(e)}try{flowStep(dt)}catch(e){slip(e)}}
  const v=climb?1.6:Math.hypot(vel.x,vel.z);
  running=mode==='sprint'||mode==='winded';
  if(!dg&&!climb&&(!target||running&&me.face<=0)&&v>.15){const ty=Math.atan2(vel.x,vel.z);let df=ty-yaw;df=Math.atan2(Math.sin(df),Math.cos(df));yaw+=df*(1-Math.exp(-14*dt))}
  try{WARD.step(dt)}catch(e){slip(e)}try{SIPS.step(dt)}catch(e){slip(e)}try{GIFTS.step()}catch(e){slip(e)}try{CALL.step(dt)}catch(e){slip(e)}try{HANDS.step(dt)}catch(e){slip(e)}try{SWEAT.step(dt,mode==='winded'&&v>.5)}catch(e){slip(e)}rig.rotation.y=yaw;
  const sprinting=mode==='sprint'&&v>T.walk*.9;
  lean+=((sprinting?.24:Math.min(v/T.walk,1)*.07)-lean)*(1-Math.exp(-10*dt));
  /* lean toward where she is moving, which can be sideways or backward while locked on */
  const rel=target&&!dg&&v>.15?Math.atan2(vel.x,vel.z)-yaw:0,lf=Math.cos(rel),ls=Math.sin(rel);
  rig.rotation.x=lean*lf;
  /* winded run: a little slumped, with a hint of a sway. Slower steps do the rest */
  st.slop+=((mode==='winded'&&v>.5?1:0)-st.slop)*(1-Math.exp(-8*dt));
  const sl=st.slop*(.10+Math.sin(phase*2)*.010);rig.rotation.x+=sl*lf+stag.k*.10+LOW.k*.10*lf;const limp=LOW.k*Math.min(1,v/2)*Math.max(0,Math.sin(phase));rig.rotation.z=st.slop*Math.sin(phase)*.022-(lean+sl)*ls+limp*.15;
  phase+=v*dt*(climb?5.2:sprinting?2.6:3.4-.9*st.slop)*(1-.45*limp)+stag.k*dt*15;EARS.step(dt,mode,v);
  bob.position.y=dg?Math.sin(Math.min(dg.t/dg.dur,1)*Math.PI)*(dg.weak?.15:.25):HUG.s.lift;pose(dt,v,lf,ls);
  tip.rotation.x=-lean*1.6-Math.abs(Math.sin(phase))*.08*Math.min(v/T.walk,1.5);tip.rotation.z=Math.sin(phase)*(.1+.02*st.slop)*Math.min(v/T.walk,1);
  if(sprinting){dustT-=dt;if(dustT<=0){dustT+=.083;puff(P.position.x-vel.x/v*.35,P.position.z-vel.z/v*.35,-vel.x*.08,-vel.z*.08);if(Math.random()<.6){const q=(Math.random()-.5)*1.7;art.gust(P.position.x-vel.x/v*.9+vel.z/v*q,P.position.y+.35+Math.random()*1.1,P.position.z-vel.z/v*.9-vel.x/v*q,-vel.x/v,-vel.z/v,1.2+Math.random()*.9)}}}
  const drag=1-share(2/60,dt);for(const p of puffs){if(p.life<=0)continue;p.life-=dt*1.9;if(p.life<=0){p.o.visible=false;continue}
    p.o.position.x+=p.vx*dt;p.o.position.z+=p.vz*dt;p.o.position.y+=dt*.42;p.vx*=drag;p.vz*=drag;const u=1-p.life,k=p.s*(u<.5?.42+1.16*Math.sqrt(u):1.24*Math.sqrt(Math.max(0,1-(u-.5)/.5)));p.o.scale.set(k*p.w,k,k/p.w)}
  try{art.airStep(dt)}catch(e){slip(e)}try{art.bitStep(dt)}catch(e){slip(e)}try{TRAIL.step(dt)}catch(e){slip(e)}
  try{combat(dt)}catch(e){slip(e)}
  /* in a fight, lean the camera toward the target and pull back a little */
  const inF=target&&target.mad?1:0;
  /* o: the last one she fought. It stays in the picture for two seconds, unless she has run away from it or somebody else is next. x, z: how far the camera leans over */
  if(inF){fcam.o=target;fcam.t=2.1}else if(fcam.o){fcam.t-=dt;const q=fcam.o;if(fcam.t<=0||target||me.down||trip||room||q.mad&&!q.stun||dist2(q.g.position,P.position)>13)fcam.o=null}
  /* big: something so large that she should see it even while she isn't aiming at it */const big=fcam.big&&!fcam.big.dead&&!me.down&&!trip&&!room?fcam.big:null;
  zoom+=((inF||fcam.o||big?1:0)-zoom)*(1-Math.exp(-(inF||fcam.o||big?3:1.5)*dt));
  {const q=big||target||fcam.o,to=q?q.g.position:P.position,L_=big?.44*Math.min(1,9/Math.max(1,dist2(to,P.position))):.35,gx=(to.x-P.position.x)*L_*zoom,gz=(to.z-P.position.z)*L_*zoom,e=1-Math.exp(-(big?3.2:target?60:fcam.o?14:1.7)*dt);if(trip){fcam.x=fcam.z=0}else{fcam.x+=(gx-fcam.x)*e;fcam.z+=(gz-fcam.z)*e}}
  const tx2=fcam.x,tz2=fcam.z;
  const tk=TALK.s.k,tm=tk*(TALK.on()?1:0),FAR=DIST*(1+.14*zoom)*(1-TUTOR.aside.near*tk)*(1+.24*MILL.s.k)*(1-TUTOR.near)*(1+(cw<ch?.34:.24)*TUTOR.tale.far);
  camT.lerp(new THREE.Vector3(lerp(P.position.x+vel.x*.22+tx2+MILL.s.x+TUTOR.s.x,TALK.s.x-F.x*.95,tm),P.position.y,lerp(P.position.z+vel.z*.22+tz2+MILL.s.z+TUTOR.s.z,TALK.s.z-F.z*.95,tm)),1-Math.exp(-6*dt/Math.max(.2,TUTOR.pace)));
  const[at_,far_]=SCENE.look(dt/Math.max(.2,TUTOR.pace),camT,FAR);cam.position.copy(at_).addScaledVector(camDir,far_);cam.lookAt(at_.x,at_.y+.6,at_.z);VIEW.step(dt);VIEW.apply();
  if(whole===null)return;
  const who=TALK.on()&&!room?TALK.partner:null,see=TUTOR.view(whole)||who;
  art.frame(whole,at_,SCENE.on?SCENE.s.hero||at_:P.position,target?target.g.position:see||(pet&&!room?pet.g.position:null),far_,SCENE.on?SCENE.s.open:Math.max(zoom,TUTOR.wide,who?tk:0));HERD.draw();
  /* while she is inside, the ground in front of the house gets ready */
  if(room){const q=NAVE.in?NAVE.outside:PORCH;art.near(q.x,q.z,2)}
}

/* ---------- combat ---------- */
/* spells: 0 up, 1 right, 2 down, 3 left */
const SP=[{n:'Bolt',c:'#cdbcff'},{n:'Blast',c:'#ffb655'},{n:'Ward',c:'#8adcff'},{n:'Frost',c:'#ecfaff'}];
const RANGE=11,LEASH=16,RAY=10;
const me={hp:100,cd:[0,0,0,0],bad:[0,0,0,0],inv:0,ward:0,cast:0,face:0,down:0,hit:0,web:0,sting:0};
let target=null;
const teles=[],hits=[],shots=[],floats=[],demons=[];
const dist2=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z);
function float(x,z,y,txt,c){floats.push({x,y:y+ground(x,z),z,txt,c,t:0})}
let sayT=0;function say(t,s=2.2){tipEl.textContent=t;tipEl.classList.remove('gone');sayT=s}
/* ================= what she says, and what she only thinks =================
   Over her own head, like everybody else. A thought is a small cloud with two bubbles under it. The words at the bottom of the screen are only for tips: they tell the player something, not her.
   think, speak: the words, and for how many seconds. at: where on the screen it comes from, and how far to the right it may go, if she isn't to be seen (on the map it's her hat) */
const MIND=(()=>{const el=document.createElement('p'),NS='http://www.w3.org/2000/svg',svg=document.createElementNS(NS,'svg'),tx=document.createElement('span');el.id='mind';el.hidden=true;svg.setAttribute('aria-hidden','true');el.append(svg,tx);document.body.append(el);let t=0,w=0,h=0,cloud=false,from=null;
  /* small arcs all the way around, and two little ones on the way down to her head */
  const rim=(w,h)=>{const n=Math.max(4,Math.round(w/25)),m=Math.max(2,Math.round(h/23)),a=w/n,b=h/m,A_=a*.56,B_=b*.58;let d='M0 0';for(let i=0;i<n;i++)d+=`a${A_} ${A_} 0 0 1 ${a} 0`;for(let i=0;i<m;i++)d+=`a${B_} ${B_} 0 0 1 0 ${b}`;for(let i=0;i<n;i++)d+=`a${A_} ${A_} 0 0 1 ${-a} 0`;for(let i=0;i<m;i++)d+=`a${B_} ${B_} 0 0 1 0 ${-b}`;return d+'Z'};
  function put(s,T,c,at=null){cloud=c;from=at;tx.textContent=s;el.className=(c?'think':'say')+(at?' over':'');el.hidden=false;w=el.offsetWidth;h=el.offsetHeight;if(c){const o='fill="#fbf4ff" stroke="#251b38" stroke-width="2.6" stroke-linejoin="round"',x=9,y=9;svg.setAttribute('viewBox',`0 0 ${w} ${h+26}`);svg.style.width=w+'px';svg.style.height=h+26+'px';svg.innerHTML=`<path d="${rim(w-2*x,h-2*y)}" transform="translate(${x} ${y})" ${o}/><g class="dots"><circle cx="0" cy="${h+6}" r="5.600" ${o}/><circle cx="4" cy="${h+18}" r="3.300" ${o}/></g>`}t=T||1.6+s.length*.05;place()}
  function place(){const[X,Y,R=innerWidth-6]=from?from():onScreen(P.position.x,P.position.y+1.92,P.position.z),e=w/2+6,x=Math.max(e,Math.min(R-w/2,X)),low=cloud?25:12,top=from?4:Math.max(document.body.classList.contains('scene')?14:78,QUEST.under(x-w/2,x+w/2)),y=Math.min(Math.max(innerHeight-230,h+130),Math.max(h+low+top,Y));el.style.transform=`translate(${(x-w/2).toFixed(1)}px,${(y-h-low).toFixed(1)}px)`;const at=Math.min(w-20,Math.max(20,X-x+w/2));if(cloud){const g=svg.lastChild;if(g)g.setAttribute('transform',`translate(${at.toFixed(1)} 0)`)}else el.style.setProperty('--at',(at/w*100).toFixed(1)+'%')}
  const off=()=>{t=0;if(!el.hidden)el.hidden=true};
  return{think(s,T,at){put(s,T,true,at)},speak(s,T){put(s,T,false);EARS.shout({kind:'witch',x:P.position.x,z:P.position.z},s,t)},off,get on(){return t>0},get text(){return t>0?tx.textContent:''},step(dt){if(t<=0)return;t-=dt;if(t<=0||trip&&t<9e8||TALK.talks()){off();return}place()}}})();

/* telegraphs: the shape shows at once, the bright fill reaches the edge when the hit lands */
function tele(d,kind,x,z,a,w,l,dur,hold){const o=art.warn(kind,w,l);o.position.set(x,.035,z);o.rotation.y=a;const t={d,kind,o,w,l,t:0,dur,hold};teles.push(t);if(d&&dur>.2)SND.play('rise.'+d.kind,{x,z,far:26,v:.9,off:Math.max(0,1.3-dur),at:Math.max(0,dur-1.3),gap:.3});return t}
function dropTele(t){art.give(t.o)}
function clearOf(d){d.aim=null;for(let i=teles.length;i--;)if(teles[i].d===d){dropTele(teles[i]);teles.splice(i,1)}}
/* the hit: starts at the devil and whips outward in go seconds; it hurts as its front passes over you */
function strike(by,kind,x,z,a,w,l,go,dmg,hole=0){if(by!=='paws')SND.play('hit.'+({zap:'storm',cut:'knife',cherub:'fallen'}[by]||by),{x,z,far:28,v:dmg?1:.6,gap:.07});const o=art.blow(by,kind,w,l,hole,go);
  o.position.set(x,.05,z);o.rotation.y=a;hits.push({o,kind,x,z,a,w,l,go,dmg,hole,t:0,front:0})}
function sweep(h,front){const dx=P.position.x-h.x,dz=P.position.z-h.z;let f,q=0;
  if(h.kind!=='r'){f=Math.hypot(dx,dz);if(h.hole&&f<h.hole-.05)return}else{f=dx*Math.sin(h.a)+dz*Math.cos(h.a);q=Math.abs(dx*Math.cos(h.a)-dz*Math.sin(h.a));if(f<-.2||q>h.w/2+.13)return}
  if(f<=front+.15&&f>=h.front-.25)hurt(h.dmg,h.quick)}

/* attack pieces, combined into patterns below. A yield waits that many seconds */
