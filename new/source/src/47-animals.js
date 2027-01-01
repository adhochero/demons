/* ================= out of the way =================
   A fight isn't only about her. Whoever stands where a hit is about to land gets out of there, and nobody goes about their day right next to one that rages.
   That goes for the people of the village, whoever is in a scene, the animals, and the sheep that follow her */
const SHUN=(()=>{
  const S=Math.sin,C=Math.cos,A=Math.abs,rages=d=>d.mad&&!d.dead&&!d.stun;let on=false;
  /* how deep a spot lies in a mark on the ground, in metres. Below 0 it's that far outside of it */
  const deep=(t,x,z)=>{const p=t.o.position,dx=x-p.x,dz=z-p.z;if(t.kind==='c')return t.w-Math.hypot(dx,dz);if(t.kind==='o'){const q=Math.hypot(dx,dz);return Math.min(t.w-q,q-t.l)}
    const a=t.o.rotation.y,u=dx*S(a)+dz*C(a);return Math.min(t.w/2-A(dx*C(a)-dz*S(a)),(t.kind==='open'?t.l+3:t.l)-u,u+.4)};
  /* the same for everything there is right now: marks, whatever is left lying there, and the devils themselves. r: how much room somebody needs, w: how much around a devil */
  function risk(x,z,r,w=.9){let m=-9;for(const t of teles)if(t.ride||t.t<t.dur+.06)m=Math.max(m,deep(t,x,z)+r);
    for(const h of hits)if(h.from&&rages(h.from))m=Math.max(m,h.l-Math.hypot(x-h.x,z-h.z)+r);
    for(const d of demons)if(rages(d)){const p=d.g.position;m=Math.max(m,d.r+w-Math.hypot(x-p.x,z-p.z)+r)}return m}
  /* the closest one that rages, and how far away it is */
  function near(x,z){let b=null;for(const d of demons)if(rages(d)){const p=d.g.position,q=Math.hypot(x-p.x,z-p.z)-d.r;if(!b||q<b.q)b={d,q,x:p.x,z:p.z}}return b}
  /* the closest spot that is out of all of it. ok(x,z): can they get there. Rather away from it than past it */
  function out(x,z,r,ok,w){const n=near(x,z),a0=n?Math.atan2(x-n.x,z-n.z):0;let b=null,bs=1e9;
    for(let l=.5;l<6.5&&l<bs;l+=.45)for(let i=0;i<16;i++){const a=a0+i*.3927,X=x+S(a)*l,Z=z+C(a)*l,s=l*(1.18-.18*C(a-a0));if(s<bs&&risk(X,Z,r,w)<=0&&ok(X,Z)){bs=s;b={x:X,z:Z}}}return b}
  /* somebody on two legs: which way and how fast, or null when there's no reason to. It lasts a moment longer than the danger, or they'd run right back into it */
  function person(p,dt,w){const o=p.out||(p.out={t:0,to:null,calm:9});o.t-=dt;
    if(on&&risk(p.x,p.z,.75,w)>0){o.calm=0;if(o.t<=0||!o.to||risk(o.to.x,o.to.z,.6,w)>0){o.t=.3;o.to=out(p.x,p.z,1.05,(x,z)=>TOWN.tools.sight(p.x,p.z,x,z,.26),w);if(o.to&&now2>(p.eek||0)){/* only the first time, not over and over */p.eek=now2+40;float(p.x,p.z,(p.o.tall||1.6)+.35,'!','#ff7d9a')}}}
    else if((o.calm+=dt)>.6||!on){o.to=null;return null}
    const q=o.to,l=q?Math.hypot(q.x-p.x,q.z-p.z):0;return{a:l>.1?Math.atan2(q.x-p.x,q.z-p.z):null,v:Math.min(4.6,.5+l*9)}}
  return{step(){on=demons.some(rages)},risk,near,out,person,get on(){return on}}})();

/* ================= the animals =================
   Sheep, ducks, geese, hens and cats. Each has a home, the spot where it was put when the world was made, and stays around there.
   What one gets up to is a little script of its own, like the devils' habits: go there, wait, look up. They only do it while she is near, otherwise they wait where they are.
   They make way for her, the sheep and hens run when she does, and nobody ever bumps into them. They have their own dice, so a fight never depends on what goes on around it */
const HERD=(()=>{
  const S=Math.sin,C=Math.cos,A=art.beasts,{set}=A,LOW=-.42,lim=(v,a,b)=>v<a?a:v>b?b:v;
  let seed=4711;const dice=()=>(seed=seed*16807%2147483647)/2147483647,some=(a,b)=>a+(b-a)*dice(),glide=(a,b,k,dt)=>a+(b-a)*(1-Math.exp(-k*dt));
  const T={x:0,z:0},SIZE={sheep:.42,goose:.22,duck:.24,hen:.15,cat:.2},APART={sheep:1.05,goose:.62,duck:.70,hen:.44};
  const all=A.all.map((o,i)=>{const k=o.kind.startsWith('cat')?'cat':o.kind.replace('B',''),q=A.of(o.kind);
    return{...o,k,q,m:new Float64Array(12*(q.j.length+1)),home:{x:o.x,z:o.z},ph:some(0,9),wait:some(0,2),v:0,to:null,leg:0,amt:0,nod:0,nodT:0,look:0,lookT:0,flick:0,lie:0,lieT:0,flap:0,dip:0,dipT:0,wag:0,hiss:0,hissT:0,ring:9,fear:0,seen:0,gen:null}});
  /* ducks and geese that were put next to each other belong together. The first one leads */
  for(const b of all)if(b.k==='goose'||b.k==='duck'){const o=all.find(o=>o!==b&&o.k===b.k&&o.lead===undefined&&o.band&&Math.hypot(o.x-b.x,o.z-b.z)<5);if(o){b.band=o.band;b.lead=o.band[o.band.length-1];b.band.push(b)}else b.band=[b]}
  const wet=(x,z)=>art.waterAt(x,z);
  /* can it stand there */
  const fits=(b,x,z)=>{T.x=x;T.z=z;if(b.k==='duck'){if(wet(x,z)>-.75)return false;art.bump(T,.3,true)}else if(b.k==='goose')art.bump(T,.26,true);else art.bump(T,SIZE[b.k]+.05);return Math.hypot(T.x-x,T.z-z)<.03};
  const clear=(b,x,z)=>{const l=Math.hypot(x-b.x,z-b.z),n=Math.max(1,Math.ceil(l/.6));for(let i=n;i>0;i--)if(!fits(b,b.x+(x-b.x)*i/n,b.z+(z-b.z)*i/n))return false;return true};
  /* somewhere near its home that it can walk to */
  function spot(b,R,near=.8){for(let i=0;i<9;i++){const a=dice()*6.2832,d=Math.sqrt(dice())*R,x=b.home.x+S(a)*d,z=b.home.z+C(a)*d;if(Math.hypot(x-b.x,z-b.z)>near&&clear(b,x,z))return[x,z]}return null}
  /* chased a long way off: back home, bit by bit */
  function*back(b){const a=Math.atan2(b.home.x-b.x,b.home.z-b.z);for(const e of[0,.5,-.5,1,-1,1.6,-1.6]){const x=b.x+S(a+e)*3.2,z=b.z+C(a+e)*3.2;if(clear(b,x,z)){yield*walk(b,x,z,b.k==='sheep'?.95:.8);return}}}
  const lost=b=>Math.hypot(b.x-b.home.x,b.z-b.home.z)>(b.k==='sheep'?7:5.5);
  function*walk(b,x,z,v,near=.1,max=12){b.to={x,z,v,near};for(let t=0;b.to&&t<max;t+=b.dt)yield 0;b.to=null}
  const step1=(b,l,v,a=.8)=>{const w=b.yaw+some(-a,a),x=b.x+S(w)*l,z=b.z+C(w)*l;return Math.hypot(x-b.home.x,z-b.home.z)<5.5&&fits(b,x,z)?walk(b,x,z,v,.08,3):[]};
  const DO={
    /* eats its way across the meadow, looks up now and then, and lies down for a while when nobody is about */
    *sheep(b){for(;;){const k=dice();b.lieT=0;if(lost(b)){b.nodT=0;yield*back(b);yield .3;continue}
      if(k<.56){for(let n=2+dice()*3|0;n--;){b.nodT=1;yield some(1.2,2.8);if(dice()<.75){b.nodT=.82;yield*step1(b,.55,.42)}}b.nodT=0;yield some(.3,.8)}
      else if(k<.76){b.nodT=0;b.lookT=some(-.9,.9);yield some(.8,1.8);b.flick=1;b.lookT=some(-.6,.6);yield some(.8,2);b.lookT=0;yield .4}
      else if(k<.92||b.seen<7){const q=spot(b,4.6,1.4);b.nodT=0;if(q)yield*walk(b,q[0],q[1],.68);yield .4}
      else{b.nodT=.15;yield .4;b.lieT=1;for(let n=2+dice()*3|0;n--;){yield some(2,4.5);b.flick=1;b.lookT=some(-.5,.5)}b.lookT=0;b.lieT=0;yield .9}}},
    /* two or three quick pecks, a few steps, a look around */
    *hen(b){for(;;){const k=dice();if(lost(b)){yield*back(b);yield .2;continue}
      if(k<.55){for(let n=2+dice()*4|0;n--;){b.nodT=1;yield .13;b.nodT=.35;yield some(.08,.22)}b.nodT=0;yield some(.2,.7);if(dice()<.6)yield*step1(b,some(.25,.6),.55,1.4)}
      else if(k<.78){for(let n=2+dice()*2|0;n--;){b.lookT=some(-1,1);yield some(.3,.9)}b.lookT=0;yield .2}
      else if(k<.96){const q=spot(b,2.3,.5);if(q)yield*walk(b,q[0],q[1],dice()<.25?1.5:.62);yield some(.2,.6)}
      else{b.flap=1;yield some(.5,1)}}},
    /* paddles about, puts its head under, shakes its tail */
    *duck(b){for(;;){const k=dice();if(lost(b)){yield*back(b);yield .3;continue}
      if(k<.55){const q=spot(b,b.band.length>1?3.4:4.5,1);if(q)yield*walk(b,q[0],q[1],some(.34,.6),.25);yield some(.4,1.8)}
      else if(k<.80){for(let n=1+dice()*2|0;n--;){b.dipT=1;b.ring=0;yield some(1.1,2);b.dipT=0;b.ring=0;yield some(.5,1)}b.wag=1;yield .8}
      else{b.lookT=some(-1,1);yield some(.6,1.6);b.lookT=0;b.wag=dice()<.5?1:0;yield .5}}},
    /* the first one says where to, the others come along behind it, one after the other */
    *goose(b){for(;;){const k=dice(),L=b.lead;if(!L&&lost(b)){yield*back(b);yield .3;continue}
      if(L){const x=L.x-S(L.yaw)*.80,z=L.z-C(L.yaw)*.80,l=Math.hypot(x-b.x,z-b.z);if(l>(L.to?.18:.9)&&fits(b,x,z)){b.to={x,z,v:lim(l*1.5,.35,1.25),near:.12};yield .15;continue}b.to=null}
      if(k<.34){for(let n=2+dice()*3|0;n--;){b.nodT=1;yield .26;b.nodT=.45;yield some(.15,.4)}b.nodT=0;yield some(.3,.8)}
      else if(k<.58){b.lookT=some(-1,1);yield some(.5,1.4);b.lookT=0;yield .3}
      else if(k<.70){b.wag=b.flap=1;yield some(.5,.9)}
      else if(!L){const q=spot(b,4.4,1.5);if(q)yield*walk(b,q[0],q[1],.7,.15,16);yield some(.6,2)}
      else yield some(.4,1.2)}},
    /* a cat sits. That is all it does, and it is very good at it */
    *cat(b){for(;;){const k=dice();
      if(k<.45){b.lookT=some(-.8,.8);yield some(1.4,4)}
      else if(k<.62){b.flick=1;yield some(.6,2)}
      else if(k<.80){b.lookT=.62;b.nodT=.75;for(let n=3+dice()*4|0;n--;){b.nodT=.95;yield .24;b.nodT=.62;yield .26}b.lookT=b.nodT=0;yield .8}
      else{b.lookT=0;yield some(1.5,4)}}}};
  /* away from something: a few steps aside, or as far as it can run */
  function*away(b,x,z,far,v,d){if(d)yield d;b.nodT=b.lieT=b.dipT=0;let a=Math.atan2(b.x-x,b.z-z);
    /* from somebody who runs it breaks off to the side, so it's out of the way at once */
    const w=Math.hypot(vel.x,vel.z);if(v>2.5&&w>2){const h=Math.atan2(vel.x,vel.z),e=Math.atan2(S(a-h),C(a-h));if(Math.abs(e)<1.2)a=h+(e<0?-1.15:1.15)}
    let q=null;for(const e of[0,.5,-.5,1,-1,1.5,-1.5]){for(const l of[far,far*.55]){const X=b.x+S(a+e)*l,Z=b.z+C(a+e)*l;if(clear(b,X,Z)){q=[X,Z];break}}if(q)break}
    if(q)yield*walk(b,q[0],q[1],v,.15,4);b.lookT=lim(turn_(b,x,z),-1.1,1.1);yield some(.7,1.6);b.lookT=0;b.gen=DO[b.k](b)}
  /* how far it would have to turn its head to look there */
  const turn_=(b,x,z)=>{const d=Math.atan2(x-b.x,z-b.z)-b.yaw;return Math.atan2(S(d),C(d))};
  /* who bothers it, and how much: [where from, how far to run, how fast] */
  function bother(b,hs){const p=P.position,d=Math.hypot(b.x-p.x,b.z-p.z),fast=hs>4.2;
    if(b.k==='cat'||b.tame||b.lost)return null;
    if(d<12&&unrest()&&b.k!=='duck')return[p.x,p.z,5,b.k==='sheep'?4.2:3];
    if(b.k==='sheep'&&d<(fast?3.1:hs>.4?1.45:.9))return[p.x,p.z,fast?4.6:1.5,fast?4.4:1.25];
    if(b.k==='hen'&&d<(fast?2.4:hs>.4?1.05:.55))return[p.x,p.z,fast?2.8:1.0,fast?3.6:1.9];
    if(b.k==='duck'&&d<2.3)return[p.x,p.z,1.8,1.0];
    if(b.k==='goose'&&d<(fast?2:1.05))return[p.x,p.z,fast?2.4:1.3,fast?2.8:1.6];
    const o=pet&&pet.g.visible?pet.g.position:null;if(o&&Math.hypot(b.x-o.x,b.z-o.z)<SIZE[b.k]+.7)return[o.x,o.z,1.2,1.4];
    for(const e of demons){const o=e.g.position;if(e!==pet&&!e.dead&&Math.abs(b.x-o.x)<1.3&&Math.abs(b.z-o.z)<1.3&&Math.hypot(b.x-o.x,b.z-o.z)<e.r+SIZE[b.k]+.15)return[o.x,o.z,1.2,1.3]}
    if(b.k==='hen')for(const o of TOWN.folk)if(Math.abs(b.x-o.x)<.8&&Math.abs(b.z-o.z)<.8)return[o.x,o.z,.9,1.5];
    return null}
  const RUN={sheep:5,hen:4.2,goose:3.8,duck:2.4},FAR={sheep:8.5,goose:6.5,hen:6.5,duck:5};
  function hides_(b,dt){b.esc=Math.max(0,(b.esc||0)-dt);if(b.k==='cat'||!SHUN.on)return false;const s=SIZE[b.k],D=FAR[b.k],n=SHUN.near(b.x,b.z);if(!n||n.q>D+6)return false;
    const go=(x,z,t)=>{b.nodT=b.lieT=b.dipT=b.hissT=b.lookT=0;b.to={x,z,v:RUN[b.k]*some(.9,1.1),near:.15};b.esc=t;if(b.k!=='sheep')b.flap=Math.max(b.flap,.8)};
    if(SHUN.risk(b.x,b.z,s+.45)>0){if(!b.esc||!b.to||SHUN.risk(b.to.x,b.to.z,s+.5)>0){const q=SHUN.out(b.x,b.z,s+.8,(x,z)=>clear(b,x,z));if(q)go(q.x,q.z,.25)}return true}
    if(n.q<D){if(!b.esc){const a=Math.atan2(b.x-n.x,b.z-n.z);for(const e of[0,.4,-.4,.8,-.8,1.2,-1.2,1.6,-1.6]){const l=D-n.q+some(1,2.4),x=b.x+S(a+e)*l,z=b.z+C(a+e)*l;if(SHUN.risk(x,z,s+.5)<=0&&clear(b,x,z)){go(x,z,.8);break}}}return true}
    /* far enough. It doesn't go any closer, and keeps an eye on it */
    if(b.to&&Math.hypot(b.to.x-n.x,b.to.z-n.z)-n.d.r<Math.min(n.q,D)-.3)b.to=null;
    if(!b.to){const a=turn_(b,n.x,n.z);b.nodT=b.lieT=0;if(Math.abs(a)>.5)b.yaw+=a*(1-Math.exp(-2.5*dt));b.lookT=lim(a,-1,1)}return true}
  /* one of them, one step of time */
  function live(b,dt,hs){b.dt=dt;const p=P.position,dx=b.x-p.x,dz=b.z-p.z,d=Math.hypot(dx,dz)||1;b.seen=d;
    if(!b.gen)b.gen=DO[b.k](b);const off=hides_(b,dt);
    if(off)b.fear=Math.max(0,b.fear-dt);else if((b.fear-=dt)<=0){const w=bother(b,hs);if(w){const run=w[3]>2.5;b.fear=run?1.1:.8;b.gen=away(b,...w);b.wait=0;b.hissT=0;if(run||b.k==='hen'&&dice()<.4)b.flap=1;
        /* when one runs, those next to it run too */
        if(run&&b.k!=='goose')for(const o of all)if(o!==b&&o.k===b.k&&o.fear<=0&&Math.hypot(o.x-b.x,o.z-b.z)<3.2){o.fear=1.3;o.gen=away(o,w[0],w[1],w[2]*some(.7,1.1),w[3]*some(.85,1),some(.08,.35));o.wait=0}}
      /* geese don't make way at first. They stretch their necks at you, for a moment. Then you're boring until you've been gone for a while */
      else if(b.k==='goose'){if(d>5)b.bored=Math.max(0,(b.bored||0)-dt);else if(d<2.6)b.bored=(b.bored||0)+dt;b.hissT=d<2.6&&b.bored<2.6?1:0;if(b.bored>2.6)b.bored=9}}
    if(off);else if(b.hissT&&b.fear<=0){b.to=null;b.lookT=0;b.nodT=0;const a=turn_(b,p.x,p.z);b.yaw+=a*(1-Math.exp(-5*dt))}
    else if((b.wait-=dt)<=0){const q=b.gen.next();b.wait=(q.value||0)+Math.max(-.05,b.wait)}
    /* a cat looks after you */
    if(b.k==='cat'){const a=turn_(b,p.x,p.z);b.eye=glide(b.eye||0,d<4.4&&Math.abs(a)<1.9?1:0,3,dt);b.at=lim(a,-1.15,1.15)}
    /* walking */
    let v=0;if(b.to){const x=b.to.x-b.x,z=b.to.z-b.z,l=Math.hypot(x,z);if(l<b.to.near)b.to=null;else{const a=Math.atan2(x,z)-b.yaw,e=Math.atan2(S(a),C(a));b.yaw+=e*(1-Math.exp(-(b.k==='duck'?2.6:b.esc>0?20:b.to.v>2?11:6)*dt));v=b.to.v*Math.max(.05,C(lim(e*1.1,-1.57,1.57)))*lim(l/.35,.45,1)}}
    b.v=glide(b.v,v,b.k==='duck'?(b.esc>0?4:1.8):b.esc>0?15:9,dt);
    if(b.v>.01){b.x+=S(b.yaw)*b.v*dt;b.z+=C(b.yaw)*b.v*dt}
    /* not on top of each other, and never in her way */
    if(b.k!=='cat'){const r=APART[b.k];for(const o of all)if(o!==b&&o.k===b.k){const x=b.x-o.x,z=b.z-o.z;if(x*x+z*z<r*r){const l=Math.hypot(x,z)||.01,k=(r-l)/l*(1-Math.exp(-4*dt))*.5;b.x+=x*k;b.z+=z*k}}
      const w=SIZE[b.k]+.34;if(d<w){const k=(w-d)/d*(1-Math.exp(-14*dt));b.x+=dx*k;b.z+=dz*k}
      if(b.v>.01||d<w+.2||b.fear>0){T.x=b.x;T.z=b.z;if(b.k==='duck'){art.bump(T,.3,true);const e=wet(T.x,T.z);if(e>-.6){const gx=wet(T.x+.7,T.z)-wet(T.x-.7,T.z),gz=wet(T.x,T.z+.7)-wet(T.x,T.z-.7),g=Math.hypot(gx,gz)||1;T.x-=gx/g*(e+.6);T.z-=gz/g*(e+.6);if(b.to&&b.v>.2&&dice()<2*dt)b.to=null}}else art.bump(T,SIZE[b.k],b.k==='goose');
        const s=Math.hypot(T.x-b.x,T.z-b.z);b.x=T.x;b.z=T.z;if(s>.6*b.v*dt&&s>.004&&b.to&&(b.stuck=(b.stuck||0)+dt)>.35){b.to=null;b.stuck=0}}}
    /* everything about how it stands comes and goes softly */
    b.leg+=b.v*dt*({sheep:6.2,hen:13,goose:8.5,duck:0,cat:0})[b.k];b.amt=glide(b.amt,Math.min(1,b.v/(b.k==='sheep'?.55:.4)),9,dt);
    b.nod=glide(b.nod,b.nodT,b.k==='hen'?26:b.k==='sheep'?5:9,dt);b.look=glide(b.look,b.lookT,b.k==='hen'?22:4.5,dt);b.lie=glide(b.lie,b.lieT,3.2,dt);b.dip=glide(b.dip,b.dipT,5,dt);b.hiss=glide(b.hiss,b.hissT,6,dt);
    b.flick=Math.max(0,b.flick-dt*1.6);b.flap=Math.max(0,b.flap-dt*1.1);b.wag=Math.max(0,b.wag-dt*1.1);b.ring+=dt}
  /* and how that looks. u: seconds on the clock */
  const POSE_={
    sheep(b,m,u){const k=b.amt,w=S(b.leg),h=Math.abs(w)*k,r=b.v>1.6?1:0,n=b.nod*(1-b.lie*.8),y=b.look;
      set(b.q,m,0,n*.10-r*.05*w,0,w*.035*k,0,h*(.018+r*.05)-b.lie*.245,0,1,1+S(u*1.8+b.ph)*.010);
      set(b.q,m,1,n*1.06+S(u*8+b.ph)*.05*n-S(u*1.1+b.ph)*.02,y*(1-n*.6),0,0,-n*.27+S(u*4+b.ph)*.012*n,n*.10);
      const f=b.flick>0?S(b.flick*20)*.5*Math.min(1,b.flick*3):0;set(b.q,m,6,-n*1.1,0,f+n*.2);set(b.q,m,7,-n*1.1,0,f*.6-n*.2);
      for(let i=0;i<4;i++){const g=S(b.leg+(i===0||i===3?0:3.1416)+(r?i*.35:0))*(.42+r*.25)*k;set(b.q,m,2+i,g,0,0,0,0,0,1,1-b.lie*.72)}},
    hen(b,m,u){const k=b.amt,n=b.nod,f=b.flap>0?Math.abs(S(u*24))*Math.min(1,b.flap*4):0;
      set(b.q,m,0,n*.62-f*.12+b.v*.05,0,S(b.leg)*.07*k,0,Math.abs(S(b.leg))*.012*k+f*.05);set(b.q,m,1,n*.95-b.v*.04,b.look,0,0,0,S(b.leg*2)*.022*k);
      for(const s of[0,1])set(b.q,m,2+s,S(b.leg+s*3.1416)*.75*k,0,0,0,f*.03);const o=b.flap>0?1:0;set(b.q,m,4,0,0,-f*1.25-.1,0,0,0,o);set(b.q,m,5,0,0,f*1.25+.1,0,0,0,o)},
    duck(b,m,u){const e=b.dip,w=S(u*1.7+b.ph);set(b.q,m,0,e*.62+w*.02,0,S(u*1.2+b.ph*2)*.035,0,-.055+w*.012-e*.03);set(b.q,m,1,e*1.25+b.v*.10-S(u*1.1+b.ph)*.03,b.look*(1-e),0);
      set(b.q,m,2,0,b.wag>0||e>.5?S(u*21)*.4:0,0);const g=lim(b.v/.55,0,1.5);set(b.q,m,3,0,0,0,0,.02,0,.7+g*.3,1,g);const r=b.ring;set(b.q,m,4,0,0,0,0,.02,.2,r<1?.24+.44*Math.sqrt(r):0,1)},
    goose(b,m,u){const k=b.amt*(1-b.swim),n=b.nod,h=b.hiss,f=b.flap>0?Math.abs(S(u*17))*Math.min(1,b.flap*3):h*(.45+.12*S(u*9));
      set(b.q,m,0,h*.10+n*.10+b.v*.03,0,S(b.leg)*.085*k+S(u*1.2+b.ph)*.02*b.swim,0,Math.abs(S(b.leg))*.014*k);
      set(b.q,m,1,n*.72+h*.95+S(b.leg*2)*.05*k,b.look*.3,S(u*1.4+b.ph)*.03);set(b.q,m,2,n*.78-h*.08+S(u*6+b.ph)*.06*h,b.look*.35,0);set(b.q,m,3,-n*.15-h*.75,b.look*.5,0);
      set(b.q,m,4,0,b.wag>0?S(u*19)*.4:0,0);for(const s of[0,1])set(b.q,m,5+s,S(b.leg+s*3.1416)*.62*k,0,0);const o=lim(Math.max(b.flap*6,h*1.6)-.1,0,1);set(b.q,m,7,0,0,-f*1.15-.1,0,0,0,o);set(b.q,m,8,0,0,f*1.15+.1,0,0,0,o);
      const g=lim(b.v/.6,0,1.5)*b.swim;set(b.q,m,9,0,0,0,0,b.up,0,g>.02?.9+g*.3:0,1,g)},
    cat(b,m,u){const e=b.eye||0,y=lerp(b.look,b.at||0,e),n=lerp(b.nod*.8,-.16,e),t=u*(1.15+.25*S(b.ph))+b.ph,f=b.flick>0?S(b.flick*22)*.45*Math.min(1,b.flick*3):0;
      set(b.q,m,0,0,0,0,0,0,0,1,1+S(u*1.6+b.ph)*.012);set(b.q,m,1,n,y,S(u*.6+b.ph)*.03+e*.05*S(u*.8+b.ph));set(b.q,m,2,0,0,f);set(b.q,m,3,0,0,-f*.5);
      set(b.q,m,4,0,S(t)*.16,0);set(b.q,m,5,0,S(t-.7)*.30,0,0,.01+.01*S(t));set(b.q,m,6,-.25-.35*S(t*.9-1.3),S(t-1.4)*.42,0)}};
  let near=[],clock=0;
  function step(dt){clock+=dt;const p=P.position,hs=Math.hypot(vel.x,vel.z);near.length=0;for(const b of all){const x=b.x-p.x,z=b.z-p.z;if(Math.abs(x)<24&&Math.abs(z)<24){live(b,dt,hs);if(x*x+z*z<340)near.push(b)}
      /* nobody looks: it's back where it belongs */
      else if(!b.tame&&(Math.abs(x)>45||Math.abs(z)>45)&&lost(b)){b.x=b.home.x;b.z=b.home.z;b.to=b.gen=null;b.fear=b.v=0}}}
  /* puts them in the picture, once for each */
  function draw(){if(room){if(!NAVE.in)cat_();return}
    for(const b of near){let y=b.y;if(b.k==='duck')y=LOW;else if(b.k==='goose'){const t=lim((.28-wet(b.x,b.z))/.62,0,1);b.swim=t*t*(3-2*t);b.up=.17;y=b.swim*(LOW-.17*b.s)+(1-b.swim)*art.lift(b.x,b.z)}else if(b.k!=='cat')y=art.lift(b.x,b.z);
      A.root(b.m,b.x,y,b.z,b.yaw,b.s);POSE_[b.k](b,b.m,clock)}
    A.draw(near)}
  /* the cat in the coven */
  let puss=null;const mog={k:'cat',ph:2.2,look:0,lookT:0,nod:0,nodT:0,flick:0,wait:1,yaw:.95,x:-.45,z:2.62,s:1.25,eye:0,at:0};
  function indoors(dt){clock+=dt;if(!puss){/* the sun on the floor in front of it lights up its belly */
    puss=A.alone('catC',(x,y,z)=>{const t=lim((y-.18)/.22,0,1);return z<-.12&&y<.2&&Math.abs(x)>.02||z<-.19?1.3:lerp(1.95+x*2+z*1.2,1.25,t*t*(3-2*t))});puss.g.position.set(mog.x,coven.floor(mog.x,mog.z,0),mog.z);puss.g.rotation.y=mog.yaw;puss.g.scale.setScalar(mog.s);coven.home.add(puss.g);puss.g.updateMatrixWorld(true);mog.q=puss.q}
    const b=mog,p=P.position;b.dt=dt;if(!b.gen)b.gen=DO.cat(b);if((b.wait-=dt)<=0){const q=b.gen.next();b.wait=(q.value||0)+Math.max(-.05,b.wait)}
    const a=turn_(b,p.x,p.z),d=Math.hypot(p.x-b.x,p.z-b.z);b.eye=glide(b.eye,!up&&d<4.2&&Math.abs(a)<1.9?1:0,3,dt);b.at=lim(a,-1.1,1.1);b.look=glide(b.look,b.lookT,4.5,dt);b.nod=glide(b.nod,b.nodT,9,dt);b.flick=Math.max(0,b.flick-dt*1.6)}
  function cat_(){if(!puss)return;A.root(puss.m,0,0,0,0,1);POSE_.cat(mog,puss.m,clock);puss.show()}
  return{all,step,draw,indoors,get near(){return near}}})();

