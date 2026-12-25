/* ================= hugs =================
   Tap a calm devil. Out in the country the two walk up to each other, at home it hops off its spot, and the one that comes along jumps into her arms.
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
    boss:{T:3.2,gap:.14,bend:.04,arm:-1.60,wrap:.40}};
  const s={k:0,bend:0,arm:-1.3,wrap:.4,lift:0,tight:0,hat:0,rock:0,held:0,side:1};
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
    brute(o,t,b){const u=ez((t-.45)/.35)*(1-ez((t-2.45)/.16)),big=o.g.scale.x>.6?1:.3;s.lift=.24*u*big;s.tight=u;if(at(t,b,1.05)&&big===1)say_('Too tight!','#fff1d9');if(at(t,b,2.6))for(let i=0;i<4;i++)puff(P.position.x,P.position.z,S(i*1.6)*1.2,C(i*1.6)*1.2);if(at(t,b,1.9))WILD.mark(o,'heart')},
    snake(o,t,b){s.rock=S(t*2.2)*.09*ez(t);if(at(t,b,1.4))WILD.mark(o,'heart')},
    spider(o,t,b){if(at(t,b,1.3))WILD.mark(o,'heart')},
    knife(o,t,b){if(at(t,b,1.9))WILD.mark(o,'heart')},
    /* the blanket goes up, and around her */
    dark(o,t,b){if(at(t,b,.05))o.mind.mood='wind';if(at(t,b,.85))o.mind.mood=null;s.rock=S(t*1.5)*.07*ez(t-1);if(at(t,b,1.6)||at(t,b,2.5))WILD.mark(o,'z',.9)},
    /* wool, and what is in it */
    storm(o,t,b){if(at(t,b,1)){const p=o.g.position;art.spark((p.x+P.position.x)/2,p.y+.95*o.g.scale.x,(p.z+P.position.z)/2,0xffe25a,11,3.4,.06);s.hat=1;say_('Bzzt!','#ffe88a')}s.hat*=Math.exp(-1.7*(t-b));if(at(t,b,2))WILD.mark(o,'heart')},
    boss(o,t,b){if(at(t,b,.05))o.mind.mood='wind';if(at(t,b,1))o.mind.mood=null;if(at(t,b,2))WILD.mark(o,'heart')}};
  const edge=(o,w)=>o.k.r*o.g.scale.x+w.gap;
  const fight=()=>demons.some(d=>d.mad&&!d.dead&&!d.stun),able=()=>!emb&&!me.down&&!trip&&!climb&&!dg&&me.cast<=0&&!fight();
  /* side: is it to the right of her on the screen, or to the left */
  function hold(){emb.ph='hug';emb.t=0;vel.set(0,0,0);const o=emb.o,p=P.position,q=o.g.position;s.side=emb.side=emb.who==='pet'?1:(q.x-p.x)*RT.x+(q.z-p.z)*RT.z<0?-1:1;o.mind.side=s.side;WILD.pose(o,WILD.POSE[o.kind][emb.who==='pet'?'held':'hug'],.28)}
  function ask(o,who){if(!able())return false;target=null;if(who!=='wild')WILD.wear(o);emb={o,who,w:WAY[o.kind],ph:'go',t:0,best:1e9,stuck:0,hold:true};tipEl.classList.add('gone');
    if(who==='wild')WILD.invite(o);else if(who==='pet'){emb.ph='up';const p=o.g.position;emb.from=[p.x,p.y,p.z];puff(p.x,p.z,0,0)}return true}
  /* one that has just been freed. Only if she stands there and lets it */
  function from(d){if(!able()||Math.hypot(vel.x,vel.z)>.6||gone_(d)>d.r+1.2)return false;target=null;emb={o:d,who:'wild',w:WAY[d.kind],ph:'go',t:0,best:1e9,stuck:0};hold();return true}
  const gone_=o=>dist2(o.g.position,P.position);
  function stop(){const e=emb;if(!e)return;emb=null;const o=e.o;if(o.mind){o.mind.mood=null;o.mind.side=0}s.hat=0;if(e.who==='pet'){WILD.pose(o,null,.2);o.mode='hold';o.t=.22}else if(e.who==='guest'){WILD.pose(o,null,.25);if(e.ph!=='go')o.hop={t:0,to:null}}}
  /* does the thumb end it now */
  const enough=v=>{const e=emb;if(!(v>0)){e.hold=false;return false}return!(e.hold&&(e.ph!=='hug'||e.t<.9))};
  /* which way she walks while they are still apart, the way a thumb would push */
  function steer(){const e=emb,p=P.position,q=e.o.g.position,x=q.x-p.x,z=q.z-p.z,l=Math.hypot(x,z)||1;if(e.ph!=='go'||l<e.o.k.r*e.o.g.scale.x+.5)return[0,0,0,'idle'];return[(x*RT.x+z*RT.z)/l,-(x*F.x+z*F.z)/l,Math.min(T.walk,.9+l*1.1),'walk']}
  function step(dt){const e=emb,on=e&&e.ph==='hug';s.k+=((on?1:0)-s.k)*(1-Math.exp(-(e?7.5:12)*dt));if(s.k<.002)s.k=0;
    if(!on){const f=Math.exp(-11*dt);s.lift*=f;s.tight*=f;s.rock*=f;s.hat*=f;s.held*=f}
    hero.hat.position.y=.345+.17*s.hat*Math.abs(S(now2*31));bob.scale.set(1-.11*s.tight,1+.08*s.tight,1-.11*s.tight);
    if(!e)return;const o=e.o,p=P.position,q=o.g.position,b=e.t;e.t+=dt;
    if(e.who==='wild'&&(!o.mind||o.mad||o.fear||o.dead||!o.g.visible)||fight()){stop();return}
    let x=q.x-p.x,z=q.z-p.z,l=Math.hypot(x,z)||1e-3;const face=1-Math.exp(-13*dt);
    if(e.who!=='pet'&&(e.ph!=='go'||l<2.4))yaw=turn(yaw,Math.atan2(x,z),face);
    if(e.ph==='go'){if(l<e.best-.02){e.best=l;e.stuck=0}else e.stuck+=dt;
      if(e.who==='wild'){if(l<o.k.r+.66)hold();else if(e.stuck>2.5||e.t>8)stop();return}
      /* at home: it comes down from wherever it is for the last bit */
      if(l<1.25||e.stuck>.3&&l<2.3){e.ph='near';e.t=0;o.hop={t:0,to:land(o,edge(o,e.w),Math.atan2(x,z))}}else if(e.stuck>.5){say('Go a little closer to hug it.');stop()}return}
    if(e.ph==='near'){if(!o.hop)hold();return}
    if(e.ph==='up'){const u=Math.min(1,e.t/.34),a=yaw,X=p.x+S(a)*.31,Z=p.z+C(a)*.31,Y=p.y+.36;q.set(e.from[0]+(X-e.from[0])*u,e.from[1]+(Y-e.from[1])*u+S(u*Math.PI)*.35,e.from[2]+(Z-e.from[2])*u);yaw=turn(yaw,front(yaw),1-Math.exp(-7*dt));o.yaw=turn(o.yaw,yaw+.22,1-Math.exp(-16*dt));if(u>=1)hold();return}
    const w=e.w;s.bend=w.bend;s.arm=w.arm;s.wrap=w.wrap;
    if(e.who==='pet'){/* carried like a teddy, so you see both their faces: she leans back a little and rocks it */s.held=1;s.bend=-.06;s.arm=-1.02;s.wrap=.16;yaw=turn(yaw,front(yaw),1-Math.exp(-7*dt));const a=yaw+S(e.t*1.9)*.07;q.set(p.x+S(a)*.31,p.y+.36+Math.abs(S(e.t*1.9))*.015,p.z+C(a)*.31);o.yaw=a+.22;s.rock=S(e.t*1.9)*.05}
    else swing(e,o,p,q,Math.atan2(x,z),l+(edge(o,w)-l)*(1-Math.exp(-9*dt)),dt);
    MORE[o.kind](o,e.t,b);
    if(e.t>w.T){if(e.who==='wild'){emb=null;o.mind.mood=null;o.mind.side=0}else stop()}}
  /* turned to the front, a bit to the side she was facing anyway */
  const front=a=>{const c=Math.atan2(-F.x,-F.z);return c+(turnBy(c,a)<0?-.42:.42)};
  /* the side of her where you can see them both, seen from her: the nearer one first */
  const aside=(k,b)=>Math.atan2(k*RT.x+F.x*b,k*RT.z+F.z*b),clear=(x,z,r)=>{const t={x,y:P.position.y,z};block(t,r);return Math.hypot(t.x-x,t.z-z)<.02};
  function land(o,l,a){const p=P.position,k=S(a)*RT.x+C(a)*RT.z<0?-1:1;for(const b of[aside(k,.14),aside(-k,.14),aside(k,.6),aside(-k,.6)]){const x=p.x+S(b)*l,z=p.z+C(b)*l;if(clear(x,z,o.k.r*o.g.scale.x*.8))return[x,p.y,z]}return[p.x+S(a)*l,p.y,p.z+C(a)*l]}
  /* close together, and round they go, slowly, until you can see them both from the side. The heavier one stays put */
  function swing(e,o,p,q,a,l,dt){const back=o.kind==='brute'||o.kind==='boss'?.34:.14,R=o.k.r*o.g.scale.x,m=R/(R+.32),cx=p.x+(q.x-p.x)*m,cz=p.z+(q.z-p.z)*m;
    const to=turnBy(a,aside(e.side,back)),b=e.shut?a:a+Math.sign(to)*Math.min(Math.abs(to)*(1-Math.exp(-4*dt)),1.7*ez(e.t/.5)*dt);
    const put=b=>{const A={x:cx-S(b)*l*m,z:cz-C(b)*l*m},B={x:cx+S(b)*l*(1-m),z:cz+C(b)*l*(1-m)};return[A,B]},ok=(o,r)=>clear(o.x,o.z,r);
    let[A,B]=put(b);if(b!==a&&!(ok(A,.3)&&ok(B,R*.8))){e.shut=true;[A,B]=put(a)}
    if(e.shut&&!ok(A,.3)){/* something in the way: she stays where she is */A={x:p.x,z:p.z};block(A,.3);B={x:q.x,z:q.z}}
    p.x=A.x;p.z=A.z;q.x=B.x;q.z=B.z;if(e.who==='wild')q.y=ground(q.x,q.z)}
  /* a guest that hops down to her, and back to its spot afterwards */
  function hopStep_(o,dt){const h=o.hop,p=o.g.position;if(!h)return;if(!h.a)h.a=[p.x,p.y,p.z];const b=h.to||o.spot;h.t+=dt;const u=Math.min(1,h.t/.34);p.set(h.a[0]+(b[0]-h.a[0])*u,h.a[1]+(b[1]-h.a[1])*u+S(u*Math.PI)*.30,h.a[2]+(b[2]-h.a[2])*u);if(u>=1)o.hop=null}
  /* whoever she tapped on, if it is calm: out there, at home, or the one that comes along */
  function tap(x,y){let b=null,w='',bd=1e9;const see=(o,who)=>{const q=tapOn(o,x,y);if(q<bd){bd=q;b=o;w=who}};
    if(room)for(const o of guests)see(o,'guest');else for(const d of demons)if(d.mind&&!d.mad&&!d.fear&&!d.dead&&!d.stun)see(d,'wild');if(pet&&pet.mode==='follow')see(pet,'pet');if(!b||fight())return;
    if(w==='wild'&&gone_(b)>11||w==='guest'&&(gone_(b)>5||Math.abs(b.g.position.y-P.position.y)>1.3)){say('Go a little closer to hug it.');return}ask(b,w)}
  return{s,ask,from,stop,enough,steer,step,tap,hop:hopStep_,with:o=>!!emb&&emb.o===o,on:()=>!!emb&&emb.ph==='hug'}})();
/* how far off a tap is from somebody, if it counts at all */
const tapOn=(o,x,y)=>{const p=o.g.position,h=o.k.h*o.g.scale.x,[a,b]=onScreen(p.x,p.y+h*.5,p.z),top=onScreen(p.x,p.y+h,p.z)[1],q=Math.hypot(x-a,y-b);return q<Math.max(44,(b-top)*1.5)?q:1e9};
