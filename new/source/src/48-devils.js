const WILD=(()=>{
  const rnd=(a,b)=>a+dice()*(b-a),any=l=>l[Math.floor(dice()*l.length)],wrap=a=>Math.atan2(Math.sin(a),Math.cos(a)),ease=u=>{u=u<0?0:u>1?1:u;return u*u*(3-2*u)},lim=(v,a,b)=>v<a?a:v>b?b:v,SN=Math.sin,CS=Math.cos,AB=Math.abs;
  const gapTo=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z),way=(a,b)=>Math.atan2(b.x-a.x,b.z-a.z),at=d=>d.g.position,her=()=>P.position;

  /* ---- what stands around ---- */
  const T={x:0,z:0},free=(x,z,r)=>{T.x=x;T.z=z;solid(T,r);return Math.hypot(T.x-x,T.z-z)<.03};
  /* by day they stay off the roads and away from the paved streets: nobody rests there, walks along them or comes across, not even out of curiosity. At night they do as they like. Not the ones that live with people, and not those that are there for the story */
  const road_=(g,x,z)=>DAY.day&&!g.pal&&g.i>=0&&(art.pathAt(x,z)<.28||art.cobbleAt(x,z)<.28);
  const open_=(p,x,z,r)=>{const l=Math.hypot(x-p.x,z-p.z),n=Math.ceil(l/.7);for(let i=1;i<=n;i++)if(!free(p.x+(x-p.x)*i/n,p.z+(z-p.z)*i/n,r))return false;return true};
  const SORT=[['tree',/^(trunk|pine|bare)/],['grave',/^grave/],['rock',/^(rock|menhir)/],['low',/^(stump|log)/],['shroom',/^shroom/],['pump',/^(pumpkin|jack)/],['bush',/^bush/],['light',/^(lantern|lamp|candle)/]];
  function lookAround(g){const s=g.spots={tree:[],rock:[],grave:[],low:[],shroom:[],pump:[],bush:[],light:[],water:[]};g.cover=[];
    for(const[n,x,z,,size]of art.things(g.x,g.z,g.R+8)){if(n==='trunk'||n==='pine')g.cover.push({x,z,w:n==='pine'?1.15:1.9});if(Math.hypot(x-g.x,z-g.z)>g.R+1.5)continue;const k=SORT.find(q=>q[1].test(n));if(k)s[k[0]].push({x,z,soft:k[0]==='bush'?size*.85:k[0]==='shroom'?.28*size+.12:k[0]==='pump'?.34*size+.14:0})}
    /* the water's edge, if there is any */
    for(let i=0;i<28;i++){const a=i/28*6.283;for(let q=1.5;q<g.R+3;q+=.4){const x=g.x+SN(a)*q,z=g.z+CS(a)*q;if(art.waterAt(x,z)<1.15){if(q>2&&free(x,z,.6))s.water.push({x,z,a});break}}}}
  /* the crown of a tree hides what goes on behind it. Mostly they keep to where she can see them */
  const hidden=(g,x,z)=>x*F.x+z*F.z>g.top||g.fear&&g.who.some(h=>h.d&&h.d.fear&&Math.hypot(x-h.d.g.position.x,z-h.d.g.position.z)<4.5)||dice()<.9&&g.cover.some(t=>{const u=(x-t.x)*F.x+(z-t.z)*F.z;return u>1.5&&u<6&&AB((x-t.x)*RT.x+(z-t.z)*RT.z)<t.w});
  /* a screen shows little to the sides of her and a lot ahead. Out of places that are equally good they mostly take one she can see, or is about to */
  const shown=(x,z,T=2.2)=>{const[a,b]=onScreen(x-vel.x*T,.4,z-vel.z*T);return a>30&&a<cw-30&&b>76&&b<ch-150};
  const watched=d=>gapTo(at(d),her())<30&&dice()<.8;
  const oneOf=(d,l)=>{const v=watched(d)?l.filter(s=>shown(s.x,s.z)):[];return any(v.length?v:l)};
  /* right beside something, on one side of it. Out in the open that is the side the camera sees */
  function beside(d,s,a){if(s.soft){const k=s.soft+d.r*.75;return{x:s.x+SN(a)*k,z:s.z+CS(a)*k,s,a}}let k=3.3;for(;k>.3;k-=.12)if(!free(s.x+SN(a)*k,s.z+CS(a)*k,d.r))break;k+=.14;return{x:s.x+SN(a)*k,z:s.z+CS(a)*k,s,a}}
  function by(d,...kinds){const l=kinds.flatMap(k=>d.mind.g.spots[k]),p=at(d);if(!l.length)return null;for(let i=0;i<9;i++){const s=oneOf(d,l),q=beside(d,s,.785+rnd(-1.25,1.25));if(gapTo(q,s)<3&&gapTo(q,d.mind.g)<d.mind.g.R+1.5&&!hidden(d.mind.g,q.x,q.z)&&free(q.x,q.z,d.r)&&!road_(d.mind.g,q.x,q.z)&&open_(p,q.x,q.z,d.r*.8)&&!others(d).some(o=>gapTo(at(o),q)<o.r+d.r))return q}return null}
  /* somewhere free in its own country, in a straight line from here */
  function place(d,min=2,max=7){const g=d.mind.g,p=at(d),look=watched(d);let other=null;for(let i=0;i<(look?28:16);i++){const a=dice()*6.283,q=rnd(min,max),x=p.x+SN(a)*q,z=p.z+CS(a)*q,h=Math.hypot(x-g.x,z-g.z),s=!look||shown(x,z);if(!s&&other)continue;if(h>g.R&&h>gapTo(p,g)-1||hidden(g,x,z)||!free(x,z,d.r+.15)||road_(g,x,z)||!open_(p,x,z,d.r))continue;if(others(d).some(o=>gapTo(at(o),{x,z})<o.r+d.r+.3))continue;if(s)return{x,z};other={x,z}}return other||{x:g.x+rnd(-1,1),z:g.z+rnd(-1,1)}}
  /* a way out: as far as it can get from there without running into anything */
  function exit_(d,from,want){const p=at(d),a=way(from,p);let best=null,bl=0;for(const o of[0,.35,-.35,.75,-.75,1.2,-1.2,1.7,-1.7]){let l=0;while(l<want&&free(p.x+SN(a+o)*(l+.7),p.z+CS(a+o)*(l+.7),d.r))l+=.7;const v=l*(1-AB(o)*.16);if(v>bl){bl=v;best={x:p.x+SN(a+o)*l,z:p.z+CS(a+o)*l}}}return best||{x:p.x+SN(a),z:p.z+CS(a)}}
  const mates=g=>haunts.filter(h=>h.g===g&&h.on&&h.d&&!h.d.dead&&!h.d.stun).map(h=>h.d),others=d=>mates(d.mind.g).filter(o=>o!==d);

  /* ---- limbs and poses. A pose is a few extra turns on top of what the devil's body does anyway, so it still breathes, blinks and walks ---- */
  const LIMBS={
    imp:w=>({up:w.up,head:w.head,top:w.top,jaw:w.jaw,fore:w.fore,hind:w.hind,tail:w.tail}),
    brute:w=>({up:w.up,head:w.head,al:w.arms[0],ar:w.arms[1],ll:w.legs[0],lr:w.legs[1],tail:w.tail}),
    hexer:w=>({up:w.up,head:w.head,al:w.arms[0],ar:w.arms[1],ll:w.legs[0],lr:w.legs[1]}),
    fire:w=>({up:w.up,head:w.head,al:w.arms[0],ar:w.arms[1],ll:w.legs[0],lr:w.legs[1],tail:w.tail}),
    dark:w=>({up:w.up,head:w.head,ll:w.legs[0],lr:w.legs[1]}),
    snake:w=>({up:w.up,rise:w.rise,head:w.head,al:w.arms[0],ar:w.arms[1],coil:w.coil}),
    spider:w=>({up:w.up,head:w.head,al:w.arms[0],ar:w.arms[1],rump:w.rump,r0:w.ribs[0],r1:w.ribs[1],r2:w.ribs[2],r3:w.ribs[3],r4:w.ribs[4],r5:w.ribs[5]}),
    knife:w=>({up:w.up,head:w.head,al:w.arms[0],ar:w.arms[1],ll:w.legs[0],lr:w.legs[1],tl:w.tails[0],tr:w.tails[1],b0:w.blades[0],b1:w.blades[1]}),
    storm:w=>({up:w.body,head:w.head,fl:w.fore[0],fr:w.fore[1],hl:w.hind[0],hr:w.hind[1],tail:w.tail,el:w.ears[0],er:w.ears[1]}),
    boss:w=>({up:w.up,head:w.head,wl:w.wings[0],wr:w.wings[1],fl:w.feel[0],fr:w.feel[1]})};
  function limbsOf(d){if(d.limbs)return d.limbs;const L=LIMBS[d.kind](d.w),by_={},all=[];for(const k in L)if(L[k]){const j={o:L[k],a:[0,0,0,0],f:[0,0,0,0],n:[0,0,0,0]};by_[k]=j;all.push(j)}
    /* the whole body: turns, height, and how high up the point is it turns around */
    const b=by_.b={a:[0,0,0,0,0],f:[0,0,0,0,0],n:[0,0,0,0,0]};
    return d.limbs={all,b,head:by_.head,up:0,gx:0,gy:0,set(k,x=0,y=0,z=0,h=0,c=0){const j=by_[k];if(!j)return;j.n[0]=x;j.n[1]=y;j.n[2]=z;j.n[3]=h;if(k==='b')j.n[4]=c}}}
  function pose(d,f,dur=.3){const m=d.mind;if(m.pose===f)return;const L=d.limbs;for(const j of L.all)for(let i=0;i<4;i++)j.f[i]=j.a[i];for(let i=0;i<5;i++)L.b.f[i]=i<3?wrap(L.b.a[i]):L.b.a[i];m.pose=f;m.pt=0;m.pd=dur;m.idle=false}
  /* takes the pose off again before the body moves by itself */
  function undress(d){const L=d.limbs;if(!L||!L.worn)return;L.worn=false;for(const j of L.all){const a=j.a,o=j.o;o.rotation.x-=a[0];o.rotation.y-=a[1];o.rotation.z-=a[2];o.position.y-=a[3]}L.head.o.rotation.x-=L.gx;L.head.o.rotation.y-=L.gy;L.gx=L.gy=0;const b=d.b;b.position.x=b.position.z=0;b.position.y-=L.up;b.rotation.y=b.rotation.z=0;L.up=0}
  const V1=new THREE.Vector3();
  function dress(d,dt){const m=d.mind,L=d.limbs;if(!m)return;m.pt+=dt;if(m.idle&&d.mad)return;m.idle=false;const w=ease(m.pt/m.pd);
    for(const j of L.all)j.n[0]=j.n[1]=j.n[2]=j.n[3]=0;const B=L.b;B.n.fill(0);let face;if(m.pose)face=m.pose(L.set,m.pt,m,d);
    /* the head follows what it looks at */
    let look=0,tip=0;if(m.eye&&!d.mad&&m.deaf<1){const e=m.eye,p=at(d),a=wrap(Math.atan2(e.x-p.x,e.z-p.z)-d.yaw);if(AB(a)<2.3)look=lim(a,-.95,.95);tip=e.tip||0}
    const q=1-Math.exp(-7*dt);m.ey+=(look-m.ey)*q;m.ex+=(tip-m.ex)*q;
    let any_=m.air>0||AB(m.ey)>.002;const H=L.head;
    for(const j of L.all){const a=j.a,o=j.o;for(let i=0;i<4;i++){a[i]=j.f[i]*(1-w)+j.n[i]*w;if(a[i]!==0)any_=true}o.rotation.x+=a[0];o.rotation.y+=a[1];o.rotation.z+=a[2];o.position.y+=a[3]}
    H.o.rotation.x+=L.gx=m.ex;H.o.rotation.y+=L.gy=m.ey;
    const a=B.a,b=d.b;for(let i=0;i<5;i++){a[i]=B.f[i]*(1-w)+B.n[i]*w;if(a[i]!==0)any_=true}b.rotation.x+=a[0];b.rotation.y=a[1];b.rotation.z=a[2];V1.set(0,a[4],0).applyEuler(b.rotation);b.position.x=-V1.x;b.position.z=-V1.z;L.up=a[4]-V1.y+a[3]+m.air;b.position.y+=L.up;
    L.worn=true;if(d.kind==='fire')d.w.rage=d.mad?1-d.hp/d.max:m.flame;if(!d.mad&&face!==undefined)art.face(d.w,face);
    /* nothing left to hold: leave the body alone until the next pose */
    if(!any_&&w>=1&&d.mad)m.idle=true}

  /* ---- a mind ---- */
  function think(d,h){limbsOf(d);d.mind={h,g:h.g,N:NATURE[d.kind],run:null,wait:0,dt:0,go:null,aim:null,spin:0,v:0,slip:null,leap:null,air:0,weave:0,pose:null,pt:9,pd:.3,idle:false,eye:null,eyeT:rnd(.5,3),ey:0,ex:0,deaf:0,flame:0,busy:0,seen:0,meet:rnd(1,5),cur:rnd(0,1),askT:0,was:false,last:-1,last2:-1,props:[],play:null,feet:0,side:dice()<.5?1:-1,bump:0,id:dice()*50}}
  /* whatever it was doing, it stops */
  function quit(d){const m=d.mind;d.offer=0;m.run=null;m.wait=0;m.go=null;m.aim=null;m.spin=0;m.slip=null;m.weave=0;m.busy=0;m.deaf=0;m.flame=0;m.mood=null;for(const o of m.props)art.give(o);m.props.length=0;pose(d,null)}
  function start(d,gen,busy=0){quit(d);d.mind.run=gen;d.mind.busy=busy}
  function leave(d){const m=d.mind;if(!m)return;undress(d);quit(d);if(m.play)stop(m.g);d.limbs.all.forEach(j=>{j.a.fill(0);j.f.fill(0)});d.limbs.b.a.fill(0);d.limbs.b.f.fill(0);d.mind=null}

  /* ---- moving: it turns as it goes, slows down for corners and bends around things in its way ---- */
  const T2={x:0,z:0};
  function move(d,dt){const m=d.mind,p=at(d),N=m.N;let want=0,a=null;
    const was_=road_(m.g,p.x,p.z);if(m.leap&&!m.leap.t&&!was_&&road_(m.g,p.x+m.leap.vx*m.leap.T,p.z+m.leap.vz*m.leap.T))m.leap.vx=m.leap.vz=0;
    if(m.leap){const l=m.leap,h=Math.min(dt,l.T-l.t);p.x+=l.vx*h;p.z+=l.vz*h;l.t+=dt;const u=Math.min(1,l.t/l.T);m.air=l.h*4*u*(1-u);if(u>=1){m.leap=null;m.air=0;if(l.dust)for(let i=0;i<3;i++)puff(p.x,p.z,rnd(-1,1),rnd(-1,1))}if(l.face!==undefined)d.yaw+=wrap(l.face-d.yaw)*(1-Math.exp(-12*dt));return}
    if(m.go){const g=m.go,dx=g.x-p.x,dz=g.z-p.z,q=Math.hypot(dx,dz);if(q<g.near)m.go=null;
      else{let ux=dx/q,uz=dz/q;const l=Math.min(q,.75+m.v*.3);T2.x=p.x+SN(d.yaw)*l;T2.z=p.z+CS(d.yaw)*l;const x0=T2.x,z0=T2.z;solid(T2,d.r+.06);const ox=T2.x-x0,oz=T2.z-z0;
        if(AB(ox)+AB(oz)>.01){const k=2.2/Math.max(.4,l);ux+=ox*k;uz+=oz*k;/* straight at it: pick a side */const s=ox*SN(d.yaw)+oz*CS(d.yaw),t=ox*CS(d.yaw)-oz*SN(d.yaw);if(AB(t)<.1&&s<0){ux+=CS(d.yaw)*.7*m.side;uz-=SN(d.yaw)*.7*m.side}}else if(dice()<1.2*dt)m.side=dice()<.5?1:-1;
        a=Math.atan2(ux,uz);if(m.weave)a+=SN(now2*3+m.id)*m.weave;const off=AB(wrap(a-d.yaw));want=g.v*(q<.8&&!g.run?.4+.6*q/.8:1)*(off>1.9?.10:off>1?.45:1)}}
    else if(m.aim!==null)a=m.aim;
    if(m.spin)d.yaw+=m.spin*dt;else if(a!==null){const off=wrap(a-d.yaw);d.yaw+=lim(off*(1-Math.exp(-8*dt)),-N.turn*dt,N.turn*dt)}
    m.v+=(want-m.v)*(1-Math.exp(-(want>m.v?5:9)*dt));if(m.v<.01&&!want)m.v=0;
    const x0_=p.x,z0_=p.z;p.x+=SN(d.yaw)*m.v*dt;p.z+=CS(d.yaw)*m.v*dt;if(m.slip){p.x+=m.slip[0]*dt;p.z+=m.slip[1]*dt}if(!was_&&road_(m.g,p.x,p.z)){p.x=x0_;p.z=z0_;m.v=0;m.go=m.slip=null}
    /* running kicks up a little dust */
    if(m.v>2.4&&(m.feet-=dt)<0){m.feet=Math.max(0,m.feet+.166);puff(p.x-SN(d.yaw)*.25,p.z-CS(d.yaw)*.25,-SN(d.yaw)*.4,-CS(d.yaw)*.4)}}

  /* ---- the words habits are written in ---- */
  /* walks there. Gives up when it gets no closer */
  function*go(d,x,z,v,near=.28,max=14){const m=d.mind,p=at(d);m.go={x,z,v:v||m.N.walk,near,run:v>2};let t=0,best=1e9,since=0;while(m.go){yield 0;const q=Math.hypot(x-p.x,z-p.z);t+=m.dt;if(q<best-.05){best=q;since=0}else if((since+=m.dt)>1.2)break;if(t>max)break}const ok=!m.go;m.go=null;return ok}
  function*face_(d,a,max=1.4){const m=d.mind;m.aim=a;let t=0;while(AB(wrap(a-d.yaw))>.12&&t<max){yield 0;t+=m.dt}}
  function*leap(d,x,z,h=.5,T=.42,o={}){const m=d.mind,p=at(d);m.go=null;m.v=0;m.leap={vx:(x-p.x)/T,vz:(z-p.z)/T,t:0,T,h,dust:1,...o};while(m.leap)yield 0}
  function*hold(d,f,s,dur){pose(d,f,dur);yield s}
  function*stroll(d,v,min,max){const q=place(d,min,max);return yield*go(d,q.x,q.z,v)}
  const peek=(d,e,s=1.5)=>{d.mind.eye=e;d.mind.eyeT=s};
  const mark=(d,k,s=1)=>{/* it can be a stone, too, with somebody asleep under it */const p=d.g&&d.kind?d.g.position:null;if(!p);else if(k==='heart')SND.play(d.kind+'.hug',{x:p.x,z:p.z,far:13,v:.6,gap:2.5});else if(k==='!'||k==='?'||k==='note')SND.play(d.kind+'.calm',{x:p.x,z:p.z,far:14,v:.8,r:k==='!'?1.12:1,gap:1});else if(k==='z')SND.play('sigh',{x:p.x,z:p.z,far:9,v:.6,gap:1.5});if(marks.length<24)marks.push({d,k,t:0,s,x:rnd(-.12,.12)})},marks=[];
  /* snores while it sleeps. She can come quite close before it wakes */
  function*sleep(d,f,s,dur=.6){const m=d.mind;pose(d,f,dur);m.deaf=1;yield 1.2;for(let t=0;t<s;t+=1.5){mark(d,'z',.8);yield .5;mark(d,'z',1.1);yield 1}m.deaf=0}

  /* set(limb, tilt, turn, lean, height). For the whole body ('b') there is one more: how high up the point is it turns around. t: seconds since the pose began.
     A pose may return a face: 0 calm, 1 eyes shut, 2 fierce, 3 dizzy */
  /* goes from -1 to 1 and back every T seconds, and rests at both ends */
  const turns=(t,T,soft=.12)=>{const u=(t/T)%1;return u<.5?1-2*ease(u/soft):2*ease((u-.5)/soft)-1};
  const POSE={
    /* FANGS: all dog */
    imp:{
      nose(s,t){s('up',.13);s('head',.40+SN(t*13)*.05,SN(t*2.1)*.28);s('tail',.2,SN(t*7)*.35)},
      sit(s,t){s('up',-.44,0,0,-.03);s('hind',-1.15,0,0,-.04);s('fore',.16);s('head',.30);s('tail',.55,SN(t*6)*.45)},
      beg(s,t){s('up',-.46,0,SN(t*9)*.03,-.03);s('hind',-1.15,0,0,-.04);s('fore',.16);s('head',.10+SN(t*4.5)*.05,0,SN(t*2)*.14);s('top',-.12);s('tail',.55,SN(t*17)*.6)},
      lie(s,t){s('up',.02,0,0,-.17);s('fore',-1.3);s('hind',1.25);s('head',.16);s('tail',.5,SN(t*3)*.3)},
      nap(s,t){s('up',.02,.10,.05,-.175+SN(t*1.7)*.012);s('fore',-1.3);s('hind',1.25);s('head',.42,.38,.10);s('tail',.6,.7);return 1},
      bow(s,t){s('up',.40);s('fore',-1.0);s('head',-.52,0,SN(t*3)*.12);s('tail',-.5,SN(t*18)*.65);s('top',-.16)},
      dig(s,t){s('up',.28,SN(t*11)*.05);s('head',.34);s('fore',-.55+SN(t*24)*.75);s('tail',-.35,SN(t*12)*.4)},
      shake(s,t){const k=Math.max(0,1-t/.9);s('up',0,0,SN(t*46)*.17*k);s('head',0,SN(t*46+1)*.2*k,-SN(t*46+.7)*.30*k);s('tail',0,SN(t*46)*.5*k);return 1},
      roll(s,t){s('b',0,0,Math.PI*ease(t/.35)+SN(t*6)*.28,0,.34);s('fore',SN(t*10)*.5);s('hind',SN(t*10+1.7)*.5);s('head',-.25,SN(t*5)*.3);s('top',-.42);s('tail',0,SN(t*9)*.6);return 1},
      chase(s){s('up',0,.12,.14);s('head',.1,.85);s('tail',.1,-1.0)},
      dizzy(s,t){s('up',-.40,0,SN(t*3.4)*.12,-.03);s('hind',-1.15,0,0,-.04);s('fore',.16);s('head',.22,CS(t*4.2)*.22,SN(t*4.2)*.34);return 3},
      crouch(s,t){s('up',.20,SN(t*15)*.13,0,-.06);s('head',-.24);s('tail',-.25,SN(t*15)*.5)},
      snap(s,t){const k=SN(Math.min(1,t/.22)*Math.PI);s('up',.18*k);s('head',.22*k);s('top',-.9*k);s('jaw',.3*k);return 2},
      gnaw(s,t){s('up',.20);s('head',.30+SN(t*9)*.10,0,SN(t*4.5)*.25);s('top',-.35-.25*SN(t*9));s('tail',-.2,SN(t*10)*.45)},
      lick(s,t){s('up',.16);s('head',.28-.20*AB(SN(t*4)));s('top',-.2);s('tail',-.2,SN(t*8)*.4)},
      howl(s,t){const k=ease(t/.5);s('up',-.44,0,0,-.03);s('hind',-1.15,0,0,-.04);s('fore',.16);s('head',-.62*k,SN(t*1.4)*.08);s('top',-.48*k+SN(t*22)*.03);s('tail',.5);return 1},
      yawn(s,t){const k=SN(Math.min(1,t/1.5)*Math.PI);s('up',.22*k);s('fore',-.65*k);s('head',-.35*k);s('top',-1.0*k);s('jaw',.3*k);s('tail',-.4*k);return 1},
      wag(s,t){s('up',0,SN(t*14)*.05);s('head',-.05,0,SN(t*2.4)*.16);s('top',-.08);s('tail',-.1,SN(t*14)*.6)},
      scoot(s,t){s('up',.08,0,0,-.03);s('head',-.10);s('tail',.75)}},
    /* THE BEAR: heavy, sleepy, set in its ways */
    brute:{
      four(s){s('up',.40,0,0,-.15);s('head',-.38);s('al',-.62,0,-.08);s('ar',-.62,0,.08)},
      sniff(s,t){s('up',.46,0,0,-.17);s('head',-.18+SN(t*9)*.05,SN(t*1.5)*.25);s('al',-.70,0,-.1);s('ar',-.70,0,.1)},
      sit(s,t){s('up',-.07,0,SN(t*1.1)*.02,-.17);s('ll',-1.25,0,-.22);s('lr',-1.25,0,.22);s('al',-.30,0,.10);s('ar',-.30,0,-.10)},
      belly(s,t){s('up',-.10,0,0,-.17);s('ll',-1.25,0,-.22);s('lr',-1.25,0,.22);s('al',-.25,0,.10);s('ar',-.95+SN(t*8)*.16,0,-.42);s('head',.08,0,.08);return 1},
      eat(s,t){const c=t%1.7,k=ease(c/.35)*(1-ease((c-1.1)/.4));s('up',-.04,0,0,-.17);s('ll',-1.25,0,-.22);s('lr',-1.25,0,.22);s('al',-.70,0,.22);s('ar',-.55-1.10*k,0,-.46*k);s('head',.12*k+(k>.5?SN(t*15)*.05:0))},
      nap(s,t){s('up',.16,0,.05,-.18+SN(t*1.1)*.012);s('ll',-1.25,0,-.22);s('lr',-1.25,0,.22);s('al',-.35,0,.12);s('ar',-.35,0,-.12);s('head',.40+SN(t*1.1)*.03,0,.16);return 1},
      rub(s,t){s('up',-.10,0,SN(t*3.1)*.07,SN(t*6.2)*.07-.04);s('head',-.24,0,SN(t*3.1)*.10);s('al',-.30,0,.1);s('ar',-.30,0,-.1);return 1},
      claw(s,t){const f=u=>{u%=1;return u<.3?ease(u/.3):1-(u-.3)/.7},a=f(t*1.1),b=f(t*1.1+.5);s('up',.05,0,(a-b)*.05);s('head',-.18);s('al',-1.2-1.5*a,0,.10);s('ar',-1.2-1.5*b,0,-.10)},
      yawn(s,t){const k=SN(Math.min(1,t/2)*Math.PI);s('up',-.20*k);s('head',-.40*k);s('al',-2.3*k,0,-.45*k);s('ar',-2.3*k,0,.45*k);return 1},
      warn(s,t){const k=ease(t/.25);s('up',-.18*k,0,0,.02*k);s('head',-.04);s('al',-2.35*k+SN(t*19)*.05,0,-.30*k);s('ar',-2.35*k-SN(t*19)*.05,0,.30*k);return 2},
      swat(s,t){const k=t<.22?ease(t/.22):1-ease((t-.22)/.16);s('up',-.05+.12*(1-k),0,-.06);s('ar',-2.0*k,0,.25*k);s('head',-.14);return t>.2&&t<.6?2:0},
      watch(s,t){s('up',.24);s('head',.02);s('al',-.75);s('ar',-.95)},
      splash(s,t){const k=t<.16?ease(t/.16):1-ease((t-.16)/.35);s('up',.24+.24*k);s('head',-.05);s('al',-.75);s('ar',-.95-.9*k+.8*(t<.1?1:0));return 2},
      paw(s,t){s('up',.12);s('head',.20,.22);s('ar',-1.35+SN(t*3)*.06,0,-.25)},
      huff(s,t){s('up',.06*SN(t*7),0,0,-.02);s('head',.10+SN(t*7)*.05)}},
    /* THE CLOWN: always on stage */
    hexer:{
      bow(s,t){const k=SN(Math.min(1,t/1.5)*Math.PI);s('up',.64*k);s('head',.20*k);s('al',.9*k,0,-.5*k);s('ar',-1.0*k,0,-.7*k);s('ll',-.25*k)},
      juggle(s,t){const a=t*7;s('up',-.05,0,SN(a*.5)*.05);s('head',-.34,SN(a*.5)*.18);s('al',-1.15+SN(a)*.28,0,-.12);s('ar',-1.15-SN(a)*.28,0,.12)},
      jig(s,t){const a=t*6.5,k=AB(SN(a));s('b',0,0,0,k*.10);s('up',0,SN(a)*.12,SN(a)*.15);s('head',-.05,0,-SN(a)*.20);s('ll',-.95*Math.max(0,SN(a)),0,-.1);s('lr',-.95*Math.max(0,-SN(a)),0,.1);s('al',-.4,0,-1.0-SN(a)*.35);s('ar',-.4,0,1.0-SN(a)*.35)},
      wall(s,t){const u=t*1.3,i=Math.floor(u),k=ease((u-i)/.35),x=(i%2?1-k:k)*2-1;s('up',.08,x*.10,0);s('head',.02,x*.22);s('al',-1.50-.22*Math.max(0,x),0,.10+x*.22);s('ar',-1.50-.22*Math.max(0,-x),0,-.10+x*.22)},
      off(s,t){const k=ease(t/.3);s('up',.62*k,0,SN(t*1.6)*.05*k,-.03*k);s('head',.58*k,0,SN(t*1.6+.6)*.10*k);s('al',-.62*k+SN(t*2)*.10*Math.exp(-t*.8),0,.05);s('ar',-.62*k-SN(t*2)*.10*Math.exp(-t*.8),0,-.05);return 1},
      snapUp(s,t){const k=Math.exp(-t*5)*SN(t*26),a=ease(t/.14)*Math.exp(-t*3.6)*1.3;s('up',-.10*k);s('head',-.16*k,0,.16*k);s('al',0,0,-a);s('ar',0,0,a)},
      wave(s,t){s('up',0,0,-.06);s('head',-.05,0,.12);s('ar',-2.55,0,.30+SN(t*11)*.38);s('al',.1,0,-.35)},
      sneak(s,t){s('up',.30,0,SN(t*4)*.05);s('head',-.20,SN(t*1.8)*.5);s('al',-1.05+SN(t*4)*.2,0,.15);s('ar',-1.05-SN(t*4)*.2,0,-.15)},
      sit(s,t){s('up',.02,0,SN(t*1.3)*.04,-.25);s('ll',-1.4,0,.25,-.12);s('lr',-1.4,0,-.25,-.12);s('al',-.45,0,.05);s('ar',-.45,0,-.05);s('head',.05,0,SN(t*.9)*.12)},
      clap(s,t){const k=AB(SN(t*8));s('up',0,0,SN(t*4)*.05);s('head',-.10);s('al',-1.35,0,.42-.50*k);s('ar',-1.35,0,-.42+.50*k)},
      wheel(s,t,m){const k=m.leap?ease(m.leap.t/m.leap.T):1;s('b',0,0,-6.283*k*(m.turnWay||1),0,.78);s('al',-.2,0,-1.9);s('ar',-.2,0,1.9);s('ll',0,0,-.5);s('lr',0,0,.5)},
      ta(s,t){const k=ease(t/.16);s('up',-.12*k);s('head',-.12*k);s('al',-1.1*k,0,-1.25*k);s('ar',-1.1*k,0,1.25*k);s('ll',0,0,-.12*k);s('lr',0,0,.22*k)},
      bonk(s,t){const k=t<.18?ease(t/.18):1-ease((t-.18)/.1);s('up',.16*(1-k));s('ar',-2.4*k-.6*(1-k),0,.1);return 2},
      laugh(s,t){s('up',-.18,0,0,SN(t*22)*.02);s('head',-.30+SN(t*22)*.05,0,.08);s('al',-.75,0,.35);s('ar',-.75,0,-.35);return 1}},
    /* FIRE: a toddler made of flames */
    fire:{
      stomp(s,t){const a=t*11,l=Math.max(0,SN(a)),r=Math.max(0,-SN(a));s('b',0,0,SN(a)*.06,.03*AB(SN(a)));s('ll',-.95*l);s('lr',-.95*r);s('al',-.3,0,-.75);s('ar',-.3,0,.75);s('head',.30)},
      open(s,t){s('up',.05,0,SN(t*9)*.05);s('head',-.12);s('al',-.95,0,-1.05);s('ar',-.95,0,1.05)},
      cuddle(s,t){s('up',.10,0,SN(t*1.8)*.05);s('head',.06,.10,.16);s('al',-1.50,0,.14);s('ar',-1.50,0,-.14);return 1},
      sneeze(s,t,m){if(t<.85){const k=ease(t/.8);s('up',-.16*k);s('head',-.42*k,0,SN(t*30)*.03*k);s('al',-.5*k,0,-.3*k);s('ar',-.5*k,0,.3*k);m.flame=-.6*k;return 1}const q=ease((t-.85)/.09),k=q*Math.exp(-(t-.94)*3)-(1-q)*.45;s('up',.50*k);s('head',.35*k);s('al',.7*k,0,-.5*k);s('ar',.7*k,0,.5*k);m.flame=1.7*Math.max(0,k);return t<1.15?1:0},
      sit(s,t){s('up',-.12,0,0,-.10);s('ll',-1.35+SN(t*5)*.20,0,-.12);s('lr',-1.35-SN(t*5)*.20,0,.12);s('al',.55,0,-.10);s('ar',.55,0,.10);s('head',-.05,0,SN(t*1.2)*.10)},
      nap(s,t,m){m.flame=-1.5;s('up',.06,0,.10,-.11+SN(t*1.8)*.01);s('ll',-1.35,0,-.1);s('lr',-1.35,0,.1);s('al',-.5,0,.12);s('ar',-.5,0,-.12);s('head',.36,0,.20);return 1},
      twirl(s,t){s('up',0,0,.08);s('head',-.14);s('al',-.5,0,-1.25);s('ar',-.5,0,1.25)},
      cheer(s,t){const k=AB(SN(t*8));s('b',0,0,0,k*.14);s('al',-.35,0,-1.75-SN(t*8)*.2);s('ar',-.35,0,1.75+SN(t*8)*.2);s('head',-.16);return 1},
      pat(s,t){s('up',.22);s('head',.28);s('al',-.95+SN(t*16)*.25,0,.2);s('ar',-.95-SN(t*16)*.25,0,-.2)},
      sad(s,t){const k=ease(t/.6);s('up',.20*k);s('head',.50*k,0,SN(t*1.5)*.05);s('al',.05,0,.05);s('ar',.05,0,-.05)},
      puff(s,t){const k=SN(Math.min(1,t/.35)*Math.PI);s('up',.22*k);s('head',-.2*k);s('al',.4*k,0,-.4*k);s('ar',.4*k,0,.4*k);return 2},
      wave(s,t){s('up',0,0,SN(t*9)*.05);s('ar',-.35,0,1.65+SN(t*11)*.42);s('head',-.10,0,-.10)}},
    /* THE DARK: shy. It looks after things that ought to be asleep */
    dark:{
      lump(s,t){s('up',.10,0,0,-.13);s('head',.34,0,0,-.03);s('ll',-.9);s('lr',-.9);return t%4>3.2?0:1},
      nap(s,t){s('up',.08,0,.06,-.12+SN(t*1.3)*.01);s('head',.42,0,.18);s('ll',-.9);s('lr',-.9);return 1},
      peekL(s,t){const k=ease(t/.5);s('b',0,0,.34*k);s('head',-.05,0,.10*k)},
      peekR(s,t){const k=ease(t/.5);s('b',0,0,-.34*k);s('head',-.05,0,-.10*k)},
      hide(s,t){s('up',.05,0,SN(t*44)*.012,-.05);s('head',.22);return 1},
      stars(s,t){s('up',-.14,0,0,-.10);s('ll',-1.0);s('lr',-1.0);s('head',-.46,SN(t*.5)*.25,SN(t*.7)*.06)},
      tuck(s,t){s('up',.52+SN(t*3.2)*.05);s('head',.06,0,SN(t*1.6)*.08);return t%2.6<.5?1:0},
      sway(s,t){s('up',0,0,SN(t*1.9)*.13);s('head',0,0,SN(t*1.9-.5)*.14);return 1},
      creep(s,t){s('up',.14,0,SN(t*3)*.03);s('head',-.10)},
      lean(s,t,m){s('up',.02,0,.17*(m.turnWay||1),-.12);s('ll',-.9);s('lr',-.9);s('head',.16,0,.22*(m.turnWay||1));return t%5>4.4?0:1},
      boo(s,t){s('up',-.06)}},
    /* THE SNAKE: slow, warm and a bit vain */
    snake:{
      bask(s,t){s('rise',1.02+SN(t*1.2)*.02,0,SN(t*.6)*.04);s('head',-.62,.15,.06);return 1},
      nap(s,t){s('rise',1.10+SN(t*1.1)*.02,0,.18);s('head',-.55,.5,.12);return 1},
      sway(s,t){s('rise',-.06,0,SN(t*1.9)*.30);s('head',.02,0,-SN(t*1.9-.35)*.34);s('coil',0,SN(t*1.9)*.12);s('al',-.3,0,-.3);s('ar',-.3,0,.3);return t%5<2.4?1:0},
      tall(s,t){s('rise',-.16,0,0,.05);s('head',.10)},
      hiss(s,t){s('rise',.16+SN(t*30)*.012);s('head',-.10);s('al',-.5,0,-.7);s('ar',-.5,0,.7);return 2},
      snap(s,t){const k=SN(Math.min(1,t/.24)*Math.PI);s('rise',.62*k);s('head',-.40*k);return 2},
      yawn(s,t){const k=SN(Math.min(1,t/1.8)*Math.PI);s('rise',-.30*k);s('head',-.45*k);s('al',-1.2*k,0,-.8*k);s('ar',-1.2*k,0,.8*k);return 1},
      low(s,t){s('rise',.55);s('head',-.45+SN(t*2)*.03)}},
    /* THE SPIDER: busy with her hands */
    spider:{
      knit(s,t){s('up',0,0,0,-.10);for(let i=0;i<6;i++)s('r'+i,.05,0,0,-.10);s('head',.30,SN(t*.9)*.06);s('al',-1.15+SN(t*13)*.20,0,.30);s('ar',-1.15-SN(t*13)*.20,0,-.30);s('rump',SN(t*13)*.02)},
      show(s,t){s('up',-.06,0,0,-.10);for(let i=0;i<6;i++)s('r'+i,.05,0,0,-.10);s('head',-.04,0,turns(t,2.2)*.20);s('al',-1.95,0,.16);s('ar',-1.95,0,-.16)},
      rest(s,t){s('up',.05,0,0,-.24+SN(t*1.2)*.012);for(let i=0;i<6;i++)s('r'+i,-.24,0,0,-.18);s('head',.26,0,.10);s('al',-.35,0,.2);s('ar',-.35,0,-.2);return 1},
      wait(s,t){s('up',.05,0,0,-.22);for(let i=0;i<6;i++)s('r'+i,-.22,0,0,-.17);s('head',-.06);s('al',-.5,0,.2);s('ar',-.5,0,-.2)},
      preen(s,t){const u=turns(t+.36,3),a=Math.max(0,-u),b=Math.max(0,u);s('head',.10,0,-u*.26);s('ar',-.3-(1.9-SN(t*9)*.28)*a,0,.20*a);s('al',-.3-(1.9-SN(t*9)*.28)*b,0,-.20*b);return 1},
      spin(s,t){s('up',-.10,0,0,-.04);s('rump',.62+SN(t*9)*.06,SN(t*4.5)*.22);s('head',-.05,.5);s('al',-.4,0,-.3);s('ar',-.4,0,.3)},
      mend(s,t){s('up',-.10);s('head',-.24);s('al',-2.1+SN(t*8)*.22,0,.10);s('ar',-2.1-SN(t*8)*.22,0,-.10)},
      crouch(s,t){s('up',.14,0,0,-.16);for(let i=0;i<6;i++)s('r'+i,-.16,0,0,-.13);s('rump',.30+SN(t*17)*.03,SN(t*17)*.12);s('head',-.18)},
      fold(s){for(let i=0;i<6;i++)s('r'+i,.42);s('up',.20);s('al',.4);s('ar',.4)},
      tiptoe(s,t,m){const k=Math.min(1,m.v/.6);s('up',.10,0,0,.03);for(let i=0;i<6;i++)s('r'+i,-.42*k*Math.max(0,SN(now2*7+i*2.1)));s('head',-.08,SN(t*1.3)*.4);s('al',-.8,0,.25);s('ar',-.8,0,-.25)},
      threat(s,t){s('up',-.18);s('r1',-.85+SN(t*17)*.04,.30);s('r4',-.85-SN(t*17)*.04,-.30);s('al',-1.0,0,-.7);s('ar',-1.0,0,.7);return 2},
      dance(s,t){s('up',0,SN(t*5)*.14,SN(t*5)*.06);s('rump',SN(t*10)*.10,SN(t*5)*.35);s('al',-1.9,0,-.3+SN(t*5)*.3);s('ar',-1.9,0,.3+SN(t*5)*.3);for(let i=0;i<6;i++)s('r'+i,-.18*Math.max(0,SN(t*10+i*3.14)));return 1}},
    /* KNIVES: spotless manners, spotless hedges */
    knife:{
      bow(s,t){const k=SN(Math.min(1,t/1.7)*Math.PI),h=Math.min(1,k*1.5);s('up',.50*h);s('head',.12*h);s('ar',-.95*h,0,-.62*h);s('al',.75*h,0,-.1*h)},
      stand(s){s('up',-.03);s('head',.10);s('al',.06,0,.20);s('ar',.06,0,-.20)},
      dust(s,t){const u=turns(t,2.4),a=(1-u)/2,b=1-a,k=SN(t*10)*.18;s('head',.18,-u*.5);s('al',-1.0*a+(-1.15+k)*b,0,.05*a+.55*b);s('ar',-1.0*b+(-1.15+k)*a,0,-.05*b-.55*a)},
      snip(s,t){const k=AB(SN(t*8));s('up',.16);s('head',.10);s('al',-1.52,0,.30-.34*k);s('ar',-1.52,0,-.30+.34*k);s('b0',0,0,0,-.30);s('b1',0,0,0,-.30)},
      judge(s,t){s('up',-.10);s('head',-.04,0,turns(t,1.8)*.24);s('ar',-1.9,0,-.55);s('al',.2)},
      whet(s,t){const k=SN(t*7.5);s('up',.10);s('head',.24);s('al',-1.15,0,.30);s('ar',-1.15+k*.28,0,-.42-k*.10);s('b0',0,0,0,-.30);s('b1',0,0,0,-.30)},
      crane(s,t){s('up',0,0,SN(t*1.7)*.04);s('ll',-1.45,0,0,.04);s('al',-.2,0,-1.25);s('ar',-.2,0,1.25);s('head',-.05);return t%4<1.6?1:0},
      guard(s,t){s('up',.04,-.45,0,-.04);s('head',0,.42);s('ar',-1.50,0,.05);s('al',-.5,0,-1.35);s('ll',-.32);s('lr',.32);s('b1',0,0,0,-.30)},
      cut(s,t){const k=t<.14?ease(t/.14):1;s('up',.22*k,-.5+1.0*k,0,-.05);s('head',-.05,.4-.7*k);s('ar',-2.5+2.1*k,0,.35-.7*k);s('al',.5*k,0,-.5);s('lr',.45*k);s('ll',-.45*k);s('b0',0,0,0,-.30);s('b1',0,0,0,-.30);return 2},
      thrust(s,t){const k=SN(Math.min(1,t/.34)*Math.PI);s('up',.28*k,-.45,0,-.06*k);s('head',-.1*k,.42);s('ar',-1.55,0,.02);s('al',-.5,0,-1.35);s('ll',-.7*k-.2);s('lr',.7*k+.2);s('b1',0,0,0,-.30);return 2},
      block(s,t){const k=Math.exp(-t*6);s('up',-.10*k,-.45);s('head',0,.42);s('ar',-1.9,0,-.45);s('al',-.5,0,-1.35);s('lr',.3);s('ll',-.3);s('b1',0,0,0,-.30)},
      sweep(s,t){const k=SN(t*3.4);s('up',.34,k*.35);s('head',.05,-k*.2);s('al',-1.0,0,.35);s('ar',-1.0,0,-.35)},
      nod(s,t){const k=SN(Math.min(1,t/.9)*Math.PI);s('head',.34*k);s('up',.10*k)},
      nap(s,t){const c=t%3.4,k=c<2.7?ease(c/2.7):1-ease((c-2.7)/.22);s('up',.16*k);s('head',.42*k,0,.10*k);s('al',.05,0,.2);s('ar',.05,0,-.2);return 1},
      usher(s,t){const k=ease(t/.35);s('up',.20*k,.12*k);s('head',.05*k,-.1*k);s('ar',-.95*k,0,.95*k);s('al',-.8*k,0,.55*k)}},
    /* LIGHTNING: sheep, with static */
    storm:{
      graze(s,t){const k=ease(t/.6);s('up',.12*k);s('head',.92*k+SN(t*8)*.05,SN(t*.9)*.28);s('el',0,0,-Math.max(0,SN(t*2.3)-.8)*2);s('er',0,0,Math.max(0,SN(t*1.9+2)-.8)*2)},
      chew(s,t){s('head',.04+SN(t*7)*.035,0,SN(t*7)*.05);s('el',0,0,-Math.max(0,SN(t*2.1)-.7)*1.6)},
      loaf(s,t){s('up',.03,0,0,-.235);s('fl',-1.35);s('fr',-1.35);s('hl',1.25,0,0,-.20);s('hr',1.25,0,0,-.20);s('head',.02+SN(t*5)*.03,0,SN(t*5)*.03);return t%6>4?1:0},
      nap(s,t){s('up',.05,0,.03,-.24+SN(t*1.4)*.01);s('fl',-1.35);s('fr',-1.35);s('hl',1.25,0,0,-.20);s('hr',1.25,0,0,-.20);s('head',.62,.30,.10);return 1},
      shake(s,t){const k=Math.max(0,1-t/1.1);s('up',0,0,SN(t*44)*.13*k);s('head',0,SN(t*44+1)*.2*k,-SN(t*44+.6)*.22*k);s('tail',0,0,SN(t*44)*.6*k);return 1},
      rub(s,t){s('b',0,0,.10+SN(t*5)*.05);s('up',0,SN(t*5)*.07,0);s('head',-.10,-.3);return 1},
      butt(s,t){s('up',.10);s('head',.52)},
      stare(s){s('up',-.05);s('head',-.10);s('el',0,0,-.35);s('er',0,0,.35)},
      spring(s,t,m){s('fl',-.45);s('fr',-.45);s('hl',.45);s('hr',.45);s('head',-.2);s('tail',0,0,.5)},
      paw(s,t){s('up',.05);s('head',.42);s('fr',-.5+Math.max(0,SN(t*9))*.9)},
      nibble(s,t){s('up',.02);s('head',.30+SN(t*9)*.06,SN(t*3)*.12)}}};
  /* ---- too much fear, a hug, and saying thank you */
  const shiver=(t,k=1)=>SN(t*47)*.035*k,EXTRA={
    imp:{panic(s,t){s('up',.12,0,shiver(t),-.06);s('head',.36,SN(t*39)*.09,shiver(t,1.4));s('top',-.05);s('tail',.95);s('fore',.18);return 2},
      hug(s,t,m){const k=ease(t/.3);s('up',-.42*k,0,SN(t*8)*.035,-.02);s('hind',-.35*k);s('fore',-.95*k);s('head',.16*k,.55*k*m.side,(.24*k+SN(t*5)*.05)*m.side);s('tail',-.1,SN(t*19)*.7);return 1},thanks(s,t){POSE.imp.wag(s,t)}},
    brute:{panic(s,t){s('up',.20,0,shiver(t),-.08);s('head',.34,SN(t*37)*.06,shiver(t));s('al',-2.45,0,-.52);s('ar',-2.45,0,.52);return 2},
      hug(s,t,m){const k=ease(t/.45),q=ease((t-.45)/.3)*(1-ease((t-2.45)/.2));s('up',.14*k+SN(t*30)*.008*q,0,SN(t*3.1)*.05*q);s('al',-1.35*k,0,.30*k+.20*q);s('ar',-1.35*k,0,-.30*k-.20*q);s('head',.10*k,.45*k*m.side,.20*k*m.side);return 1},thanks(s,t){POSE.brute.huff(s,t)}},
    hexer:{panic(s,t){s('up',.22,0,shiver(t),-.05);s('head',.30,SN(t*41)*.08,shiver(t,1.5));s('al',-2.15,0,.34);s('ar',-2.15,0,-.34);return 2},
      hug(s,t,m){const o=1-ease((t-.45)/.25),k=ease(t/.25);s('up',.10*k,0,SN(t*2)*.03);s('head',.02,.5*k*m.side,.20*k*m.side);s('al',-1.40*k,0,(-.24-.8*o)*k);s('ar',-1.40*k,0,(.24+.8*o)*k);return t>.6?1:0},thanks(s,t){POSE.hexer.bow(s,t)}},
    fire:{panic(s,t,m){m.flame=.9+SN(t*23)*.35;s('up',.16,0,shiver(t),-.04);s('head',.30,SN(t*41)*.08);s('al',-2.5,0,.30);s('ar',-2.5,0,-.30);return 2},
      hug(s,t,m){const c=m.side,k=ease(t/.3);if(!c)return POSE.fire.cuddle(s,t);s('up',.10*k,0,SN(t*1.8)*.05);s('head',.06*k,.5*k*c,.20*k*c);s('al',-1.50*k,0,-.22*k);s('ar',-1.50*k,0,.22*k);return 1},thanks(s,t){return POSE.fire.cheer(s,t)}},
    dark:{panic(s,t){s('up',.16,0,shiver(t,1.3),-.12);s('head',.36,SN(t*43)*.07,0,-.03);s('ll',-.9);s('lr',-.9);return 2},
      hug(s,t,m){const k=ease((t-.7)/.4);s('up',.16*k,0,SN(t*1.5)*.06*k);s('head',.10*k,.5*k*m.side,.22*k*m.side);return t>.9?1:0},thanks(s,t){return POSE.dark.tuck(s,t)}},
    snake:{panic(s,t){s('rise',.62+shiver(t),0,shiver(t,1.4));s('head',-.10,SN(t*41)*.10);s('al',-1.5,0,.4);s('ar',-1.5,0,-.4);return 2},
      hug(s,t,m){const k=ease(t/.5);s('rise',.26*k,0,SN(t*2.2)*.08*k);s('head',.02,.5*k*m.side,.34*k*m.side);s('al',-1.35*k,0,-.24*k);s('ar',-1.35*k,0,.24*k);s('coil',0,SN(t*2.2)*.10);return 1},thanks(s,t){return POSE.snake.sway(s,t+2.6)}},
    spider:{panic(s,t){s('up',.16,0,shiver(t),-.18);for(let i=0;i<6;i++)s('r'+i,-.18+SN(t*39+i)*.03,0,0,-.14);s('head',.24,SN(t*41)*.07);s('al',-2.1,0,.4);s('ar',-2.1,0,-.4);return 2},
      hug(s,t,m){const k=ease(t/.55);s('up',.06*k,0,SN(t*2)*.03);s('head',.08*k,.5*k*m.side,.20*k*m.side);s('al',-1.45*k,0,-.26*k);s('ar',-1.45*k,0,.26*k);s('r1',-.95*k,-.45*k);s('r4',-.95*k,.45*k);return 1},thanks(s,t){POSE.spider.show(s,t)}},
    knife:{panic(s,t){s('up',.20,0,shiver(t),-.05);s('head',.34,SN(t*41)*.06);s('al',-2.2,0,.52);s('ar',-2.2,0,-.52);s('b0',0,0,0,-.24);s('b1',0,0,0,-.24);return 2},
      /* it keeps its blades up its sleeves, and pats her very carefully */
      hug(s,t,m){const k=ease(t/.4),p=t>1&&t<2.2?AB(SN((t-1)*7.8))*.30:0;s('up',.10*k);s('head',-.02,.5*k*m.side,.18*k*m.side);s('al',-1.50*k,0,-.10*k);s('ar',-1.50*k,0,(.12-p)*k);return t>.6?1:0},thanks(s,t){POSE.knife.bow(s,t)}},
    storm:{panic(s,t){s('up',.05,0,shiver(t,1.3));s('head',.40,SN(t*43)*.08);s('el',0,0,-.5);s('er',0,0,.5);s('tail',.4);return 2},
      hug(s,t,m){const k=ease(t/.4),z=t>1&&t<1.5?SN(t*60)*.06:0;s('up',0,0,z);s('head',.06*k,.4*k*m.side,.26*k*m.side+z);s('el',0,0,-.25*k);s('er',0,0,.25*k);s('tail',0,SN(t*9)*.4);return z?0:1},thanks(s,t){POSE.storm.chew(s,t)}}};
  for(const k in EXTRA)Object.assign(POSE[k],EXTRA[k]);
  /* DEATH: a moth in a long coat, and in no hurry at all */
  POSE.boss={
    stand(s,t){s('up',.02,0,SN(t*.9)*.02);s('head',.12)},
    /* is it lit again? */
    lamp(s,t){const k=ease(t/.9);s('up',-.10*k,0,SN(t*.8)*.02);s('head',-.40*k,SN(t*.7)*.12*k);s('fl',.18*k+SN(t*5)*.05);s('fr',.18*k+SN(t*5+1)*.05)},
    sad(s,t){const k=ease(t/.9);s('up',.10*k,0,0,-.03*k);s('head',.42*k,0,SN(t*1.1)*.05);s('fl',-.30*k);s('fr',-.30*k);return 1},
    tilt(s,t){const w=turns(t,3.4,.16);s('up',.06,0,w*.05);s('head',.04,w*.10,w*.36);s('fl',SN(t*6)*.05);s('fr',SN(t*6+2)*.05)},
    bow(s,t){const k=ease(t/.9)*(1-ease((t-2.1)/.9));s('up',.44*k,0,0,-.04*k);s('head',.30*k);s('fl',-.2*k);s('fr',-.2*k);return k>.5?1:0},
    nod(s,t){s('up',.10);s('head',.10+Math.max(0,SN(t*5.2))*.26)},
    /* over there */
    point(s,t){const k=ease(t/.7);s('up',.04*k,0,-.06*k);s('head',-.02,0,-.08*k);s('wr',0,-1.15*k,.20*k+.04*SN(t*2)*k);s('wl',0,.18*k)},
    tend(s,t){const k=ease(t/.8);s('up',.38*k,0,SN(t*1.3)*.03,-.04*k);s('head',.24*k,0,SN(t*1.3)*.10)},
    /* wings out in the sun, a little more shut, a little more open */
    warm(s,t){const w=SN(t*1.6)*.28;s('head',-.14,0,SN(t*1.1)*.04);s('wl',0,w);s('wr',0,-w);return 1},
    hum(s,t){s('up',.02,0,SN(t*1.9)*.06);s('head',-.04,0,-SN(t*1.9)*.12);return 1},
    nap(s,t){s('up',.10,0,SN(t*.9)*.04,-.05+SN(t*1.2)*.012);s('head',.48,0,SN(t*.9)*.06);s('fl',-.35);s('fr',-.35);return 1},
    panic(s,t){s('up',.16,0,shiver(t),-.06);s('head',.36,SN(t*39)*.08,shiver(t,1.4));s('fl',.2+SN(t*45)*.08);s('fr',.2+SN(t*45+1)*.08);return 2},
    thanks(s,t){return POSE.boss.bow(s,t)},
    /* both wings, all the way round her */
    hug(s,t,m){const k=ease((t-.8)/.5);s('up',.10*k,0,SN(t*1.4)*.03);s('head',.14*k,.4*k*m.side,.14*k*m.side);s('wl',0,-.75*k);s('wr',0,.75*k);return 1}};
/* ---- THE ANGEL, now that nobody is afraid any more: small, and curious about everything it has only ever seen from above ---- */
  LIMBS.fallen=w=>({up:w.up,head:w.head});POSE.fallen={stand(){},thanks(){},panic(){}};
  LIMBS.cherub=w=>({up:w.up,head:w.head,vl:w.veil[0],vr:w.veil[1],bl:w.back[0],br:w.back[1],ll:w.legs[0],lr:w.legs[1]});
  POSE.cherub={
    /* down on the ground, legs out in front */
    sit(s,t){const k=ease(t/.5);s('b',0,0,0,-.16*k);s('ll',-1.35*k,-.25*k);s('lr',-1.35*k,.25*k);s('head',.05,SN(t*.8)*.24,SN(t*1.1)*.09);s('bl',0,0,.22*k);s('br',0,0,-.22*k)},
    nap(s,t,m,d){d.w.shy=1;s('b',0,0,0,-.18);s('ll',-1.35,-.25);s('lr',-1.35,.25);s('up',.10+SN(t*1.3)*.02);s('head',.34+SN(t*1.3)*.03,0,.12);s('bl',0,-.55,.10);s('br',0,.55,-.10);return 1},
    /* what's that? */
    look(s,t){const u=turns(t,1.9);s('up',.10);s('head',.10,-u*.12,u*.30)},
    /* for so long everybody hid from it. Now it plays at hiding */
    peek(s,t,m,d){d.w.shy=1;s('up',.08,0,SN(t*31)*.010);s('head',.16)},
    boo(s,t,m,d){d.w.shy=-1;const k=SN(Math.min(1,t/.30)*Math.PI);s('b',0,0,0,.12*k);s('up',-.10);s('head',-.10,0,SN(t*7)*.06);s('bl',0,-.20,-.34);s('br',0,.20,.34)},
    cheer(s,t,m,d){d.w.shy=-1;s('b',0,0,SN(t*8.6)*.05,AB(SN(t*8.6))*.13);s('head',-.10,0,-SN(t*8.6)*.07);s('bl',0,0,-.30-.24*AB(SN(t*8.6)));s('br',0,0,.30+.24*AB(SN(t*8.6)));return 1},
    /* that's where it used to be */
    stars(s,t){s('up',-.12);s('head',-.40,SN(t*.5)*.28,SN(t*.8)*.05)},
    sway(s,t){s('up',0,0,SN(t*2.1)*.09);s('head',.02,0,-SN(t*2.1-.4)*.13);return t%4<1.4?1:0},
    ask(s,t,m,d){d.w.shy=-1;s('up',.05,0,SN(t*3)*.04);s('head',-.10+SN(t*3)*.03,0,turns(t,2.4)*.18);s('bl',0,0,-.22-SN(t*7)*.10);s('br',0,0,.22+SN(t*7)*.10)},
    bow(s,t){const k=SN(Math.min(1,t/1.5)*Math.PI);s('up',.42*k);s('head',.22*k);s('bl',0,-.3*k,-.20*k);s('br',0,.3*k,.20*k);return k>.4?1:0},
    shake(s,t){const k=Math.max(0,1-t/.8);s('up',0,0,SN(t*40)*.10*k);s('head',0,SN(t*40+1)*.24*k,-SN(t*40)*.12*k);s('bl',0,SN(t*46)*.3*k);s('br',0,-SN(t*46)*.3*k);return 1},
    panic(s,t,m,d){d.w.shy=1;s('up',.16,0,shiver(t));s('head',.26,SN(t*41)*.07);return 2},
    thanks(s,t,m,d){if(t<1.5)return POSE.cherub.bow(s,t);return POSE.cherub.cheer(s,t-1.5,m,d)},
    /* all four wings go around her */
    hug(s,t,m,d){d.w.shy=-1;const k=ease((t-.35)/.5);s('b',0,0,0,.05*k);s('up',.14*k,0,SN(t*1.7)*.05*k);s('head',.02,.46*k*m.side,.20*k*m.side);s('vl',0,.95*k);s('vr',0,-.95*k);s('bl',0,1.25*k,.12*k);s('br',0,-1.25*k,-.12*k);return t>.7?1:0}};
  /* ---- small tools ---- */
  function*keep_(secs,every,f){for(let t=0;t<secs;t+=every){f(t);yield every}}
  const back=(d,k)=>{const p=at(d);return[p.x-SN(d.yaw)*k,p.z-CS(d.yaw)*k]},ahead=(d,k)=>back(d,-k);
  const LEAF=[0xe8953a,0xf2b84a,0xc65a34,0xb9b04a],GRASS=[0x9db04c,0xc9b34a,0x7f9a48];
  const drop=(x,y,z,n,c,v=1.2,s=.07)=>{for(let i=0;i<n;i++)art.spark(x+rnd(-.4,.4),y,z+rnd(-.4,.4),any(c),1,v,s)};
  /* a point in the air it can follow with its eyes */
  const fly=(d,a,q=3)=>{const p=at(d);return{x:p.x+SN(d.yaw+a)*q,z:p.z+CS(d.yaw+a)*q,tip:rnd(-.35,.1)}};
  /* lets go of something it was holding */
  const give=(m,o)=>{const i=m.props.indexOf(o);if(i>=0)m.props.splice(i,1);art.give(o)};

  /* ---- habits: how often, and what it does. Each is over after a few seconds, then another one comes along ---- */
  const HABIT={
    imp:[
      /* follows its nose */
      [3.2,function*(d,m){for(let i=0,n=1+(dice()*2.6|0);i<n;i++){const q=place(d,1.6,5);pose(d,POSE.imp.nose);yield*go(d,q.x,q.z,1.05);yield rnd(.5,1.5)}pose(d,null);yield rnd(.3,1.1)}],
      /* digs. Now and then there is something down there */
      [1.7,function*(d,m){const q=place(d,1,4);yield*go(d,q.x,q.z,1.6);pose(d,POSE.imp.nose);yield .8;pose(d,POSE.imp.dig);yield*keep_(rnd(1.6,2.8),.1,()=>{const[x,z]=back(d,.3);puff(x,z,-SN(d.yaw)*rnd(1,2),-CS(d.yaw)*rnd(1,2))});pose(d,POSE.imp.nose);yield .9;if(dice()<.4){mark(d,'!');const[x,z]=ahead(d,.6);art.spark(x,.2,z,0xffd35a,7,1.8,.05);yield*hold(d,POSE.imp.wag,1.6)}else yield*hold(d,POSE.imp.shake,1)}],
      [2,function*(d,m){yield*hold(d,POSE.imp.sit,rnd(2.5,6))}],
      [1.3,function*(d,m){yield*stroll(d,.9,1,4);yield*hold(d,POSE.imp.yawn,1.6);yield*hold(d,POSE.imp.lie,rnd(1,2.5));yield*sleep(d,POSE.imp.nap,rnd(6,13));yield*hold(d,POSE.imp.yawn,1.5);yield*hold(d,POSE.imp.shake,1)}],
      [1,function*(d,m){pose(d,POSE.imp.roll,.2);yield*keep_(rnd(2.4,4),.35,()=>puff(at(d).x+rnd(-.3,.3),at(d).z+rnd(-.3,.3),rnd(-.6,.6),rnd(-.6,.6)));pose(d,null);yield .35;yield*hold(d,POSE.imp.shake,1.1)}],
      /* after its own tail, round and round. Then the world keeps turning */
      [.9,function*(d,m){pose(d,POSE.imp.chase);const w=dice()<.5?1:-1;for(let t=0;t<1.7;t+=.12){m.spin=w*Math.min(11,4+t*9);if(dice()<.4)puff(at(d).x,at(d).z,rnd(-1,1),rnd(-1,1));yield .12}m.spin=0;mark(d,'star');yield*hold(d,POSE.imp.dizzy,2.2);yield*hold(d,POSE.imp.shake,.9)}],
      /* stalks a leaf */
      [1.6,function*(d,m){const q=place(d,2.2,3.4);yield*face_(d,way(at(d),q));pose(d,POSE.imp.scoot);yield*go(d,at(d).x+(q.x-at(d).x)*.3,at(d).z+(q.z-at(d).z)*.3,.5);yield*hold(d,POSE.imp.crouch,rnd(.8,1.5));pose(d,null,.12);yield*leap(d,q.x,q.z,.55,.42);pose(d,POSE.imp.gnaw,.15);drop(q.x,.2,q.z,4,LEAF);yield rnd(1,1.8);if(dice()<.5)yield*hold(d,POSE.imp.shake,.9)}],
      /* is it food? */
      [1.6,function*(d,m){const q=by(d,'pump','shroom','shroom','bush');if(!q)return;pose(d,POSE.imp.nose);yield*go(d,q.x,q.z,1.2);yield*face_(d,way(q,q.s));yield 1;pose(d,dice()<.5?POSE.imp.lick:POSE.imp.gnaw);yield rnd(1.4,2.6);if(dice()<.5){mark(d,'!');yield*hold(d,POSE.imp.shake,1.1);const b=back(d,1.2);yield*leap(d,b[0],b[1],.3,.3,{face:way(at(d),q.s)})}else yield*hold(d,POSE.imp.wag,1.2)}],
      /* zoomies */
      [.9,function*(d,m){pose(d,POSE.imp.scoot);for(let i=0;i<4;i++){const q=place(d,3,6);yield*go(d,q.x,q.z,3.8,.7,2.6)}pose(d,POSE.imp.bow);yield 1.2;yield*hold(d,POSE.imp.beg,1.6)}],
      [.8,function*(d,m){yield*hold(d,POSE.imp.yawn,1.6);yield*hold(d,POSE.imp.shake,1)}]],

    brute:[
      /* looks for something to eat, and sits down with it */
      [3,function*(d,m){const q=by(d,'bush','pump','shroom')||place(d,2,6);pose(d,POSE.brute.four,.5);yield*go(d,q.x,q.z,.95);if(q.s)yield*face_(d,way(q,q.s));pose(d,POSE.brute.sniff);yield rnd(1.4,2.4);if(q.s){pose(d,POSE.brute.paw);yield 1.2;if(q.s.soft)drop(q.s.x,.7,q.s.z,3,LEAF);pose(d,POSE.brute.eat,.6);yield rnd(5,9)}}],
      /* that spot on its back */
      [2.6,function*(d,m){const q=by(d,'tree');if(!q)return;yield*go(d,q.x,q.z,.9);yield*face_(d,q.a,2.4);pose(d,POSE.brute.rub,.5);yield*keep_(rnd(4,6.5),.55,()=>drop(q.s.x+rnd(-1,1),rnd(2.2,2.9),q.s.z+rnd(-1,1),1,LEAF,.4,.085));yield*hold(d,POSE.brute.huff,1.2)}],
      /* whose tree this is */
      [1.6,function*(d,m){const q=by(d,'tree');if(!q)return;yield*go(d,q.x,q.z,.9);yield*face_(d,way(q,q.s),2.2);pose(d,POSE.brute.sniff);yield 1.1;pose(d,POSE.brute.claw,.4);yield*keep_(rnd(2.4,4),.45,()=>{const[x,z]=ahead(d,.75);art.spark(x,1.25,z,0xc08a5a,3,1.3,.05)});yield*hold(d,POSE.brute.huff,1)}],
      [1.8,function*(d,m){yield*hold(d,POSE.brute.sit,rnd(2,4),.5);yield*hold(d,POSE.brute.belly,rnd(1.6,2.8));yield*hold(d,POSE.brute.sit,rnd(1.5,3))}],
      [1.9,function*(d,m){yield*hold(d,POSE.brute.yawn,2);yield*sleep(d,POSE.brute.nap,rnd(9,17),.8);yield*hold(d,POSE.brute.yawn,2)}],
      [1.6,function*(d,m){yield*stroll(d,.85,3,7);yield rnd(.6,1.6)}],
      /* fishing */
      [4,function*(d,m){const l=m.g.spots.water;if(!l.length)return;const s=oneOf(d,l);if(!open_(at(d),s.x,s.z,d.r*.8))return;pose(d,POSE.brute.four,.5);yield*go(d,s.x,s.z,.95,.35);yield*face_(d,s.a,2);for(let i=0;i<4;i++){pose(d,POSE.brute.watch,.4);yield rnd(1.4,3.2);pose(d,POSE.brute.splash,.08);yield .1;const[x,z]=ahead(d,1.15);for(const c of[0x9fdcff,0xd8f3ff,0x6fb8e8])art.spark(x,.1,z,c,5,2.6,.065);yield .55;if(dice()<.42){mark(d,'fish');yield*hold(d,POSE.brute.eat,rnd(4,6),.5);return}if(i===3||dice()<.3){yield*hold(d,POSE.brute.huff,1.2);return}}}],
      [.8,function*(d,m){yield*hold(d,POSE.brute.yawn,2)}],
      /* a fly */
      [1.3,function*(d,m){pose(d,POSE.brute.sit,.5);for(let i=0;i<3;i++){peek(d,fly(d,rnd(-1,1)),2);yield rnd(.5,1);}for(let i=0;i<2;i++){peek(d,fly(d,.3),1);yield*hold(d,POSE.brute.swat,.7,.06);pose(d,POSE.brute.sit,.2);yield rnd(.3,.9)}yield*hold(d,POSE.brute.paw,1.5)}]],

    hexer:[
      /* juggles will-o'-wisps */
      [2.6,function*(d,m){const N_=3,o=[];for(let i=0;i<N_;i++){const q=art.orb([0x2fd0b4,0xffc46b,0x9d7bf5][i],.30,.42);q.visible=true;m.props.push(q);o.push(q)}pose(d,POSE.hexer.juggle);const T0=rnd(5,9);for(let t=0;t<T0;t+=m.dt||.016){const p=at(d),s=SN(d.yaw),c=CS(d.yaw);o.forEach((q,i)=>{const u=(t*.95+i/N_)%1,k=u<.5?u*2:(u-.5)*2,w=u<.5?1:-1,x=w*(.30-.60*k),y=.86+4*k*(1-k)*.92;q.position.set(p.x+c*x+s*.34,p.y+y,p.z-s*x+c*.34)});yield 0}while(m.props.length)give(m,m.props[0]);yield*hold(d,POSE.hexer.ta,1);yield*hold(d,POSE.hexer.bow,1.5)}],
      [2,function*(d,m){pose(d,POSE.hexer.jig);yield*keep_(rnd(3,5),.8,()=>{if(dice()<.5)mark(d,'note')});yield*hold(d,POSE.hexer.ta,.9)}],
      /* there is a wall there. Can't you see it? */
      [1.8,function*(d,m){pose(d,POSE.hexer.wall);yield rnd(2.4,3.6);m.slip=[CS(d.yaw)*.35,-SN(d.yaw)*.35];yield rnd(1.5,2.5);m.slip=null;if(dice()<.4){mark(d,'!');const b=back(d,1);yield*leap(d,b[0],b[1],.25,.3,{face:d.yaw});yield*hold(d,POSE.hexer.off,1)}yield*hold(d,POSE.hexer.bow,1.5)}],
      [1.7,function*(d,m){m.turnWay=dice()<.5?1:-1;for(let i=0,n=1+(dice()*2.4|0);i<n;i++){const p=at(d),x=p.x+CS(d.yaw)*1.9*m.turnWay,z=p.z-SN(d.yaw)*1.9*m.turnWay;if(!open_(p,x,z,d.r))break;pose(d,POSE.hexer.wheel,.16);yield*leap(d,x,z,.12,.62);pose(d,POSE.hexer.ta,.05);yield .5}yield .5}],
      /* somebody lets go of the strings */
      [1.5,function*(d,m){yield*hold(d,POSE.hexer.off,rnd(2,4.5),.1);yield*hold(d,POSE.hexer.snapUp,1.2,.12)}],
      [2.2,function*(d,m){pose(d,POSE.hexer.sneak);yield*stroll(d,.7,3,6);yield*hold(d,null,rnd(.4,1.2))}],
      /* a mushroom is an audience too */
      [1.6,function*(d,m){const q=by(d,'shroom','pump');if(!q)return;yield*go(d,q.x,q.z,1.2);yield*face_(d,way(q,q.s));yield*hold(d,POSE.hexer.bow,1.5);yield*hold(d,POSE.hexer.jig,rnd(2,3));yield*hold(d,POSE.hexer.ta,.9);yield 1;yield*hold(d,POSE.hexer.laugh,1.4)}],
      [1.2,function*(d,m){yield*hold(d,POSE.hexer.sit,rnd(3,6),.4)}],
      [.8,function*(d,m){const o=others(d);if(o.length){const e=at(any(o));peek(d,e,2);yield*face_(d,way(at(d),e))}yield*hold(d,POSE.hexer.wave,1.6)}]],

    fire:[
      [2.6,function*(d,m){for(let i=0,n=1+(dice()*2.5|0);i<n;i++){yield*stroll(d,1.25,1.5,5);yield rnd(.3,1)}}],
      /* oh no, the grass */
      [2.4,function*(d,m){yield*stroll(d,1.25,1.5,4);const[x,z]=ahead(d,.45),o=art.orb(0xff8a2a,.5,.4);o.visible=true;o.position.set(x,.16,z);m.props.push(o);mark(d,'!');peek(d,{x,z,tip:.3},2);const b=back(d,.35);yield*leap(d,b[0],b[1],.18,.26,{face:d.yaw});yield .3;yield*go(d,x,z,1.6,.2,1);pose(d,POSE.fire.stomp,.1);const T0=rnd(1.6,2.4);for(let t=0;t<T0;t+=m.dt||.016){o.scale.setScalar(Math.max(.01,.5*(1-t/T0)*(1+SN(t*22)*.2)));if(dice()<5.4*(m.dt||.016))art.spark(x,.12,z,0xffa53a,2,1.5,.05);yield 0}give(m,o);puff(x,z,.2,.2);puff(x,z,-.2,.1);if(dice()<.6)yield*hold(d,POSE.fire.cheer,1.2);else yield*hold(d,null,.8)}],
      [1.6,function*(d,m){pose(d,POSE.fire.sneeze,.05);yield .85;const[x,z]=ahead(d,.5);for(let i=0;i<9;i++)art.spark(x,.65,z,any([0xffc04a,0xff8a2a,0xfff0b0]),1,3,.07);puff(x,z,SN(d.yaw)*1.4,CS(d.yaw)*1.4);const b=back(d,.4);yield*leap(d,b[0],b[1],.1,.2,{face:d.yaw});yield .7;m.flame=0;pose(d,null);if(dice()<.4){mark(d,'?');yield .8}}],
      /* it only ever wants a hug */
      [2.2,function*(d,m){const q=by(d,'tree','rock','pump','bush','shroom','low');if(!q)return;pose(d,POSE.fire.open);yield*go(d,q.x,q.z,1.7);yield*face_(d,way(q,q.s));pose(d,POSE.fire.hug);yield 1;mark(d,'heart');yield rnd(1.2,2.4);if(dice()<.65){mark(d,'!');for(let i=0;i<3;i++)puff(q.s.x+(q.x-q.s.x)*.6,q.s.z+(q.z-q.s.z)*.6,rnd(-.4,.4),rnd(-.4,.4));const b=back(d,.5);yield*leap(d,b[0],b[1],.15,.24,{face:way(at(d),q.s)});yield*go(d,q.x,q.z,1.4,.3,1);yield*face_(d,way(at(d),q.s));yield*hold(d,POSE.fire.pat,1.6);yield*hold(d,POSE.fire.sad,1.3)}else yield*hold(d,POSE.fire.cheer,1.1)}],
      [1.6,function*(d,m){yield*hold(d,POSE.fire.sit,rnd(3,6),.4)}],
      [1.2,function*(d,m){yield*sleep(d,POSE.fire.nap,rnd(6,12));m.flame=0;yield*hold(d,POSE.fire.sneeze,1.6)}],
      [1,function*(d,m){pose(d,POSE.fire.twirl);for(let t=0;t<1.6;t+=.1){m.spin=9;if(dice()<.6)art.spark(at(d).x,.75,at(d).z,0xffb04a,1,2.4,.055);yield .1}m.spin=0;mark(d,'star');yield*hold(d,POSE.fire.sad,.9)}],
      [.8,function*(d,m){yield*hold(d,POSE.fire.cheer,1.3)}]],

    dark:[
      /* behind a tree, and round the side of it */
      [3,function*(d,m){const l=m.g.spots.tree.filter(s=>gapTo(s,at(d))<8);if(!l.length)return;const s=oneOf(d,l),H=her(),e=gapTo(H,at(d))<24?H:{x:s.x+9,z:s.z+9},q=beside(d,s,way(e,s));if(!open_(at(d),q.x,q.z,d.r*.7))return;yield*go(d,q.x,q.z,1.1);yield*face_(d,way(at(d),e));peek(d,e,8);pose(d,POSE.dark.hide);yield 1;for(let i=0;i<3;i++){pose(d,dice()<.5?POSE.dark.peekL:POSE.dark.peekR);yield rnd(1,2);pose(d,POSE.dark.hide);yield rnd(.4,1)}}],
      [2.2,function*(d,m){yield*stroll(d,.7,3,6);yield rnd(.8,2)}],
      [1.8,function*(d,m){yield*hold(d,POSE.dark.lump,rnd(4,8),.5)}],
      [1.6,function*(d,m){yield*hold(d,POSE.dark.stars,rnd(4,7),.7)}],
      /* everything ought to be asleep by now. It tucks in the mushrooms, and whoever lies under the stones */
      [2.8,function*(d,m){const q=by(d,'grave','grave','shroom','pump');if(!q)return;yield*go(d,q.x,q.z,.9);yield*face_(d,way(q,q.s));pose(d,POSE.dark.tuck,.6);yield 1.6;mark(q.s,'z',.7);yield .8;mark(q.s,'z',.9);yield 1;pose(d,null,.6);yield .8}],
      [1.5,function*(d,m){yield*sleep(d,POSE.dark.nap,rnd(7,14))}],
      [1,function*(d,m){pose(d,POSE.dark.sway);yield rnd(3,5)}]],

    snake:[
      [3,function*(d,m){const q=by(d,'rock','grave','low')||place(d,1,3);yield*go(d,q.x,q.z,.8);yield*face_(d,.785+rnd(-.8,.8));yield*hold(d,POSE.snake.yawn,1.8);pose(d,POSE.snake.bask,.9);m.deaf=.5;yield rnd(7,13);m.deaf=0}],
      [2,function*(d,m){pose(d,POSE.snake.sway,.5);yield*keep_(rnd(4,7),1.3,()=>{if(dice()<.4)mark(d,'note')})}],
      [2.6,function*(d,m){m.weave=.55;for(let i=0,n=1+(dice()*2|0);i<n;i++)yield*stroll(d,.9,2.5,6);m.weave=0;yield rnd(.5,1.2)}],
      /* up like a periscope */
      [1.6,function*(d,m){pose(d,POSE.snake.tall,.4);for(let i=0;i<4;i++){peek(d,fly(d,rnd(-1.3,1.3),5),3);yield rnd(.6,1.3)}}],
      [1.6,function*(d,m){pose(d,POSE.snake.tall,.4);for(let i=0,n=1+(dice()*3|0);i<n;i++){const e=fly(d,rnd(-.8,.8));peek(d,e,2);yield rnd(.6,1.2);yield*face_(d,way(at(d),e),.5);yield*hold(d,POSE.snake.snap,.32,.03);pose(d,POSE.snake.tall,.2);yield .5}}],
      /* once around it, then down */
      [1.4,function*(d,m){const q=by(d,'low','rock','shroom');if(!q)return;yield*go(d,q.x,q.z,.9);const k=gapTo(q,q.s)+.25;m.weave=.3;for(let i=1;i<=6;i++){const a=q.a+i*1.047,x=q.s.x+SN(a)*k,z=q.s.z+CS(a)*k;if(!free(x,z,d.r))break;yield*go(d,x,z,.95,.4,2)}m.weave=0;pose(d,POSE.snake.low);yield rnd(2,4)}],
      [1.2,function*(d,m){yield*sleep(d,POSE.snake.nap,rnd(7,13),.8)}]],

    spider:[
      /* knits, holds it up, has another look */
      [3,function*(d,m){for(let i=0;i<2;i++){pose(d,POSE.spider.knit,.4);yield rnd(3,5.5);pose(d,POSE.spider.show,.3);yield 2}if(dice()<.4)yield*hold(d,POSE.spider.dance,1.8)}],
      /* spins a web on the grass and sits in the middle, waiting */
      [2,function*(d,m){const q=place(d,1.5,4);yield*go(d,q.x,q.z);const c={x:at(d).x,z:at(d).z};pose(d,POSE.spider.spin,.4);for(let i=0;i<=6;i++){const a=d.yaw+i*1.047,x=c.x+SN(a)*.85,z=c.z+CS(a)*.85;if(!free(x,z,d.r))break;yield*go(d,x,z,1.3,.3,1.4)}yield*go(d,c.x,c.z,1.2,.2,1);show('web','c',c.x,c.z,0,1.5,1.5,.12);pose(d,POSE.spider.wait,.4);yield 1.2;yield*hold(d,POSE.spider.wait,rnd(2.5,4))}],
      [2.4,function*(d,m){pose(d,POSE.spider.tiptoe,.4);yield*stroll(d,.75,2.5,6);pose(d,null);yield rnd(.5,1.4)}],
      [1.6,function*(d,m){const q=place(d,2,3.2);yield*face_(d,way(at(d),q));yield*hold(d,POSE.spider.crouch,rnd(.7,1.3));pose(d,POSE.spider.fold,.1);yield*leap(d,q.x,q.z,.85,.5);pose(d,POSE.spider.show,.2);yield 1.6}],
      [1.6,function*(d,m){yield*hold(d,POSE.spider.preen,rnd(2.5,4.5))}],
      [1.3,function*(d,m){yield*sleep(d,POSE.spider.rest,rnd(7,13),.7)}],
      [1.6,function*(d,m){const q=by(d,'tree','bush');if(!q)return;yield*go(d,q.x,q.z,.95);yield*face_(d,way(q,q.s));pose(d,POSE.spider.mend);yield*keep_(rnd(3,5),.6,()=>{const[x,z]=ahead(d,.7);art.spark(x,1.3,z,0xf3e2c8,1,.7,.05)});yield*hold(d,POSE.spider.show,1.1)}],
      [1,function*(d,m){yield*hold(d,POSE.spider.dance,rnd(2,3.5))}]],

    knife:[
      /* somebody has to keep the bushes tidy */
      [3.6,function*(d,m){const q=by(d,'bush');if(!q)return;yield*go(d,q.x,q.z);yield*face_(d,way(q,q.s));for(let i=0;i<2;i++){pose(d,POSE.knife.snip,.2);yield*keep_(rnd(1.6,2.8),.2,()=>{const[x,z]=ahead(d,.7);art.spark(x+rnd(-.3,.3),rnd(.5,.95),z+rnd(-.3,.3),any(GRASS),2,1.4,.06)});pose(d,null,.2);const b=back(d,.5);yield*leap(d,b[0],b[1],.05,.3,{face:way(at(d),q.s),dust:0});yield*hold(d,POSE.knife.judge,1.8);if(!i)yield*go(d,q.x,q.z,1,.25,1)}yield*hold(d,POSE.knife.nod,1)}],
      [2,function*(d,m){const q=by(d,'rock','low');if(q){yield*go(d,q.x,q.z);yield*face_(d,way(q,q.s))}pose(d,POSE.knife.whet,.3);yield*keep_(rnd(2.5,4.5),.42,()=>{const[x,z]=ahead(d,.42);art.spark(x,.95,z,0xfff0c0,3,2,.04)});yield*hold(d,POSE.knife.judge,1.5)}],
      /* the same six moves, every day */
      [2.2,function*(d,m){const a=d.yaw;yield*hold(d,POSE.knife.guard,.9);for(let i=0;i<4;i++){pose(d,null,.1);const f=ahead(d,.55);pose(d,i%2?POSE.knife.thrust:POSE.knife.cut,.05);if(free(f[0],f[1],d.r))yield*leap(d,f[0],f[1],.03,.16,{dust:0});yield .4;pose(d,POSE.knife.guard,.15);yield*face_(d,a+(i+1)*1.571,.5);yield .3}yield*hold(d,POSE.knife.bow,1.7)}],
      [1.8,function*(d,m){yield*hold(d,POSE.knife.stand,rnd(1.5,3));yield*hold(d,POSE.knife.dust,2.4);yield*hold(d,POSE.knife.stand,1)}],
      [1.2,function*(d,m){yield*hold(d,POSE.knife.crane,rnd(3.5,6),.5)}],
      /* only ever straight lines, and square corners */
      [2,function*(d,m){pose(d,POSE.knife.stand);for(let i=0,n=2+(dice()*2|0);i<n;i++){const p=at(d),a=Math.round(d.yaw/1.571)*1.571+any([-1.571,0,1.571]),l=rnd(1.6,3.6),x=p.x+SN(a)*l,z=p.z+CS(a)*l;if(Math.hypot(x-m.g.x,z-m.g.z)>m.g.R||!open_(p,x,z,d.r)){d.yaw+=0;continue}yield*face_(d,a,.8);yield .15;yield*go(d,x,z,1.25);yield .25}}],
      [1.6,function*(d,m){pose(d,POSE.knife.sweep,.3);const q=place(d,2,4);m.go={x:q.x,z:q.z,v:.6,near:.3};for(let t=0;t<5&&m.go;t+=.23){const[x,z]=ahead(d,.6);if(dice()<.7)art.spark(x,.12,z,any(LEAF),2,1.6,.07);yield .23}m.go=null;yield*hold(d,POSE.knife.nod,1)}],
      [1,function*(d,m){m.deaf=.6;yield*sleep(d,POSE.knife.nap,rnd(6,11));yield*hold(d,POSE.knife.stand,1.2)}]],

    storm:[
      [4.6,function*(d,m){for(let i=0,n=2+(dice()*3|0);i<n;i++){pose(d,POSE.storm.graze);yield rnd(1.8,3.6);const a=d.yaw+rnd(-.8,.8),p=at(d),l=rnd(.5,1.2),x=p.x+SN(a)*l,z=p.z+CS(a)*l;if(free(x,z,d.r)&&Math.hypot(x-m.g.x,z-m.g.z)<m.g.R)yield*go(d,x,z,.45,.15,3)}pose(d,POSE.storm.chew);yield rnd(1,2.5)}],
      [2,function*(d,m){pose(d,POSE.storm.loaf,.7);yield rnd(6,12);pose(d,null,.5);yield .5;yield*zap(d)}],
      [1.4,function*(d,m){yield*zap(d);yield .5}],
      /* for no reason at all */
      [1,function*(d,m){for(let i=0,n=2+(dice()*3|0);i<n;i++){const p=at(d),a=d.yaw+rnd(-.7,.7),x=p.x+SN(a)*.9,z=p.z+CS(a)*.9;if(!free(x,z,d.r))break;pose(d,POSE.storm.spring,.06);yield*leap(d,x,z,.42,.36,{face:a});yield .1}pose(d,null);yield .6}],
      [1.4,function*(d,m){const q=by(d,'tree','rock');if(!q)return;yield*go(d,q.x,q.z,1);yield*face_(d,q.a+1.571);pose(d,POSE.storm.rub,.3);yield*keep_(rnd(2.5,4.5),.3,()=>{if(dice()<.5)art.spark(at(d).x+rnd(-.4,.4),rnd(.6,1),at(d).z+rnd(-.4,.4),0xffe25a,1,1.8,.05)});yield*zap(d)}],
      [1.6,function*(d,m){yield*stroll(d,1.5,3,8);yield rnd(.4,1.2)}],
      [1.3,function*(d,m){const q=by(d,'bush','shroom');if(!q)return;yield*go(d,q.x,q.z,.9);yield*face_(d,way(q,q.s));pose(d,POSE.storm.nibble);yield rnd(2,4);pose(d,POSE.storm.chew);yield 1.5}],
      [1.2,function*(d,m){yield*sleep(d,POSE.storm.nap,rnd(7,14),.7)}]],

    boss:[
      /* the lamps at the old gate went out long ago. It keeps going back to see whether one is lit again */
      [3.4,function*(d,m){const q=by(d,'light');if(!q)return;yield*go(d,q.x,q.z,.75,.35,20);yield*face_(d,way(at(d),q.s),2);peek(d,{x:q.s.x,z:q.s.z,tip:-.1},4);yield*hold(d,POSE.boss.lamp,rnd(3,5),.8);if(dice()<.5)mark(d,'?');yield rnd(.8,1.4);yield*hold(d,POSE.boss.sad,rnd(1.8,2.6),.8)}],
      [2,function*(d,m){yield*stroll(d,.7,3,7);yield*hold(d,POSE.boss.stand,rnd(1.5,3.5),.6)}],
      /* counts what grows there. All still here? Good */
      [2.4,function*(d,m){for(let i=0,n=2+(dice()*2|0);i<n;i++){const q=by(d,'shroom','bush','low','grave','pump');if(!q)return;yield*go(d,q.x,q.z,.75);yield*face_(d,way(at(d),q.s));yield*hold(d,POSE.boss.tend,rnd(1.4,2.2),.7);yield*hold(d,POSE.boss.nod,1.2,.3)}}],
      /* a little sun on its wings */
      [1.8,function*(d,m){yield*face_(d,.785+rnd(-.5,.5));m.mood='wind';pose(d,POSE.boss.warm,.6);yield*keep_(rnd(4,7),.35,()=>{const p=at(d);art.spark(p.x+rnd(-.9,.9),rnd(.7,1.4),p.z+rnd(-.9,.9),any([0xa56bff,0xe3c8ff]),1,.5,.04)});m.mood=null;yield*hold(d,null,.8,.5)}],
      [1.6,function*(d,m){yield*sleep(d,POSE.boss.nap,rnd(8,15),.9)}],
      [1.2,function*(d,m){pose(d,POSE.boss.hum,.6);yield*keep_(rnd(4,7),1.5,()=>mark(d,'note'))}],
      [1,function*(d,m){yield*hold(d,POSE.boss.tilt,rnd(2.5,4.5),.5)}]]};
  /* THE ANGEL. For so long it only ever saw everything from far up */
  HABIT.fallen=[[1,function*(){yield 1}]];
  HABIT.cherub=[
    /* so that's what a mushroom looks like */
    [3,function*(d,m){const q=by(d,'shroom','pump','bush','low','rock');if(q){yield*go(d,q.x,q.z,1.0);yield*face_(d,way(q,q.s));peek(d,{x:q.s.x,z:q.s.z,tip:.2},4)}else yield*stroll(d,.9,1,2.6);yield*hold(d,POSE.cherub.look,rnd(1.9,3.6));if(dice()<.5){mark(d,'heart');yield*hold(d,POSE.cherub.cheer,1.1)}}],
    [2,function*(d,m){yield*hold(d,POSE.cherub.sit,rnd(4,8),.6)}],
    [2.2,function*(d,m){for(let i=0,n=2+(dice()*2|0);i<n;i++){yield*hold(d,POSE.cherub.peek,rnd(.9,1.7),.3);yield*hold(d,POSE.cherub.boo,rnd(.8,1.3),.12)}}],
    [1.3,function*(d,m){yield*sleep(d,POSE.cherub.nap,rnd(7,13),.8);yield*hold(d,POSE.cherub.shake,.8)}],
    /* round and round, just because it can */
    [1.3,function*(d,m){pose(d,POSE.cherub.cheer);for(let t=0;t<1.7;t+=.1){m.spin=7;if(dice()<.6){const p=at(d);art.spark(p.x,p.y+.9,p.z,any([0xffe6a0,0xfff8e0]),1,1.8,.05)}yield .1}m.spin=0;mark(d,'star');yield*hold(d,POSE.cherub.look,1.3)}],
    [1.2,function*(d,m){yield*hold(d,POSE.cherub.stars,rnd(3,5.5),.7)}],
    [1.6,function*(d,m){yield*stroll(d,1.1,1.4,3);yield rnd(.4,1.4)}]];
  /* shakes itself, and its wool lets off steam */
  function*zap(d){pose(d,POSE.storm.shake,.05);for(let i=0;i<7;i++){const p=at(d);art.spark(p.x+rnd(-.5,.5),rnd(.5,1.1),p.z+rnd(-.5,.5),0xffe25a,2,2.6,.055);yield .13}pose(d,null)}
  /* ================= together ================= */
  const send=(d,x,z,v,near=.35)=>{d.mind.go={x,z,v:v||d.mind.N.walk,near,run:v>2}};
  function*until(g,f,max){let t=0;while(t<max&&!f()){yield 0;t+=g.dt}}
  const there=(...who)=>()=>who.every(d=>!d.mind.go&&!d.mind.leap),turnTo=(d,e)=>{d.mind.aim=way(at(d),e)};
  const jump=(d,x,z,h=.3,T=.32,o={})=>{const m=d.mind,p=at(d);m.go=null;m.v=0;m.leap={vx:(x-p.x)/T,vz:(z-p.z)/T,t:0,T,h,dust:1,...o}};
  /* somewhere the whole group fits */
  function room_(g,who,R=1.2){const look=watched(who[0]);let other=null;for(let i=0;i<(look?30:20);i++){const a=dice()*6.283,q=dice()*g.R*.75,x=g.x+SN(a)*q,z=g.z+CS(a)*q,s=!look||shown(x,z);if(!s&&other)continue;if(hidden(g,x,z)||!free(x,z,R)||road_(g,x,z)||who.some(d=>!open_(at(d),x,z,d.r*.7)))continue;if(s)return{x,z};other={x,z}}return other}
  /* how each of them tells another one off, and how that one takes it */
  const SNAP={imp:'snap',brute:'swat',hexer:'bonk',fire:'puff',snake:'snap',spider:'threat',knife:'cut',storm:'butt',dark:'boo',boss:'tilt'},SULK={imp:'shake',brute:'huff',hexer:'off',fire:'sad',snake:'low',spider:'preen',knife:'dust',storm:'shake',dark:'lump',boss:'sad',cherub:'peek'};
  const own=(d,k)=>POSE[d.kind][k];

  /* moving on to another spot. One goes, the others notice and come after it: in a bunch, one behind the other, or side by side */
  function*roam(g,who,style){const[lead,...rest]=who,q=place(lead,4.5,9);if(gapTo(at(lead),q)<2.5)return;for(const d of rest)peek(d,at(lead),2);pose(lead,null);peek(lead,q,1);turnTo(lead,q);yield .7;
    const v=lead.mind.N.walk*(style==='file'?1.1:1.2),trail=[{...at(lead)}];send(lead,q.x,q.z,v);if(style==='pair')for(const d of who)pose(d,own(d,d.kind==='knife'?'stand':'creep'));if(lead.kind==='hexer')for(const d of who)pose(d,POSE.hexer.sneak);
    let t=0;const off=rest.map((d,i)=>[rnd(-1.1,1.1),1+i*.55+rnd(0,.5)]);
    while(lead.mind.go&&t<16){const p=at(lead),l=trail[trail.length-1];if(Math.hypot(p.x-l.x,p.z-l.z)>.18)trail.push({x:p.x,z:p.z});
      rest.forEach((d,i)=>{if(t<.3+i*.4)return;let e;if(style==='file'){const k=trail.length-1-Math.round((i+1)*(d.r*2+.25)/.18);if(k<0)return;e=trail[k]}else{const s=SN(lead.yaw),c=CS(lead.yaw),[a,b]=style==='pair'?[(i%2?1:-1)*(d.r*2+.2),.05]:off[i];e={x:p.x+c*a-s*b,z:p.z-s*a-c*b}}
        const q=gapTo(at(d),e);if(q>.3)send(d,e.x,e.z,Math.min(d.mind.N.run*.7,v*(q>1.6?1.7:q>.6?1.15:.85)),.22);else d.mind.go=null});yield 0;t+=g.dt}
    yield rnd(.2,.8)}
  /* tag. The one that gets nipped is it */
  function*tag(g,who){let[a,b]=who;const N=a.mind.N;pose(a,own(a,a.kind==='imp'?'crouch':'open'));turnTo(a,at(b));peek(a,at(b),2);yield .9;mark(b,'!');jump(b,...exitOf(b,a,.7),.3,.26);pose(a,null,.1);pose(b,null,.1);yield .25;
    for(let r=0;r<2+(dice()*2|0);r++){let t=0,near=0;while(t<4.5){if(!b.mind.go||gapTo(at(b),b.mind.go)<.8){const q=place(b,3,6);send(b,q.x,q.z,N.run,.5)}if(!b.mind.leap)b.mind.go.v=N.run*(gapTo(at(a),at(b))<1.6?1.02:.8);send(a,at(b).x,at(b).z,N.run*1.04,.1);if(a.kind==='fire'&&dice()<9*g.dt)art.spark(at(a).x,.8,at(a).z,0xffb04a,1,1.6,.05);if(t>1.1&&gapTo(at(a),at(b))<a.r+b.r+.22){near=1;break}yield 0;t+=g.dt}
      a.mind.go=b.mind.go=null;if(!near)break;pose(a,own(a,SNAP[a.kind]),.04);mark(b,'!');jump(b,...exitOf(b,a,.9),.42,.3);yield .35;pose(a,null,.1);[a,b]=[b,a];turnTo(a,at(b));yield .3}
    turnTo(a,at(b));turnTo(b,at(a));yield .3;pose(a,own(a,a.kind==='imp'?'bow':'cheer'));pose(b,own(b,a.kind==='imp'?'beg':'cheer'));yield 1.6}
  const exitOf=(d,from,l)=>{const p=at(d),a=way(at(from),p)+rnd(-.5,.5),x=p.x+SN(a)*l,z=p.z+CS(a)*l;return free(x,z,d.r)?[x,z]:[p.x,p.z]};
  /* one minds its own business, another one comes too close, and gets told off */
  const BUSY={imp:'gnaw',storm:'graze',hexer:'jig',fire:'sit',knife:'whet',snake:'bask',dark:'lump'},NOSY={imp:'nose',storm:'graze',hexer:'sneak',fire:'open',knife:'judge',snake:'low',dark:'creep'};
  function*spat(g,who){const[a,b]=who,A=a.mind,B=b.mind;pose(a,own(a,BUSY[a.kind]));yield rnd(1,2);const s=.785+rnd(-1,1),p=at(a),k=a.r+b.r+.12;pose(b,own(b,NOSY[b.kind]));send(b,p.x+SN(s)*k,p.z+CS(s)*k,B.N.walk,.3);yield*until(g,()=>!B.go||gapTo(at(b),p)<k+.25,7);B.go=null;turnTo(b,p);yield rnd(.7,1.4);
    peek(a,at(b),2);turnTo(a,at(b));yield .45;pose(a,own(a,SNAP[a.kind]),.05);if(a.kind==='storm'||a.kind==='fire')art.spark((p.x+at(b).x)/2,.7,(p.z+at(b).z)/2,a.kind==='fire'?0xffa53a:0xffe25a,7,2.6,.06);mark(b,'!');jump(b,...exitOf(b,a,.8),.36,.3);yield .32;
    /* off it goes, chased for a few steps */
    pose(b,null,.1);const q=exit_(b,p,rnd(3,4.5));send(b,q.x,q.z,B.N.run);pose(a,null,.1);if(dice()<.7){const x=p.x+(q.x-p.x)*.45,z=p.z+(q.z-p.z)*.45,h={x:p.x,z:p.z};send(a,x,z,A.N.run*.8,.4);yield*until(g,()=>!A.go,1.6);A.go=null;turnTo(a,at(b));yield .7;send(a,h.x,h.z,A.N.walk)}
    yield*until(g,there(b),4);B.go=null;turnTo(b,at(a));yield .3;if(dice()<.5)B.aim=b.yaw+3;pose(b,own(b,SULK[b.kind]));yield*until(g,there(a),4);pose(a,own(a,BUSY[a.kind]));yield rnd(1.5,2.6)}
  /* everybody in one pile */
  function*heap(g,who){const c=room_(g,who,.9);if(!c)return;const n=who.length,k=who[0].kind,r=who[0].r,R=n<2?0:Math.max(r*1.02/SN(Math.PI/Math.max(2,n)),r*1.02),P0=dice()*6.283,lie=k==='imp'?'nap':k==='storm'?'loaf':k==='brute'?'nap':'nap';
    who.forEach((d,i)=>{const a=P0+i/n*6.283;const K=R*(k==='storm'?rnd(1,1.35):1),b=a+(k==='storm'?rnd(-.25,.25):0);d.mind.spot={x:c.x+SN(b)*K,z:c.z+CS(b)*K}});for(const d of who){send(d,d.mind.spot.x,d.mind.spot.z,d.mind.N.walk*1.1,.2);yield rnd(.1,.6)}yield*until(g,there(...who),9);
    for(const d of who){d.mind.go=null;if(k==='storm')d.mind.aim=P0+rnd(-1.3,1.3);else turnTo(d,c);if(k==='imp'&&dice()<.6)pose(d,POSE.imp.yawn);if(k==='storm')pose(d,null);yield rnd(.2,.7)}yield .8;for(const d of who){pose(d,own(d,lie),.6);d.mind.deaf=1;yield rnd(.2,.8)}
    for(let t=0;t<rnd(8,15);t+=.7){mark(any(who),'z',rnd(.8,1.1));yield .7}
    for(const d of who){d.mind.deaf=0;pose(d,own(d,k==='storm'?'shake':k==='imp'?'yawn':SULK[k]));yield rnd(.3,.8)}yield 1}
  /* one starts, and nobody can keep quiet */
  function*howl(g,who){const[a,...rest]=who;pose(a,POSE.imp.sit);yield .8;pose(a,POSE.imp.howl);mark(a,'note');for(const d of rest){yield rnd(.5,1.1);turnTo(d,at(a));pose(d,POSE.imp.howl);mark(d,'note')}for(let i=0;i<4;i++){yield .6;mark(any(who),'note')}yield .5;for(const d of who)pose(d,dice()<.5?POSE.imp.beg:POSE.imp.wag);yield 1.6}
  /* a scuffle, for fun */
  function*tussle(g,who){const[a,b]=who,p=at(a),q=at(b);if(!open_(p,q.x,q.z,a.r*.8))return;const mx=(p.x+q.x)/2,mz=(p.z+q.z)/2,s=way(p,q);send(a,mx-SN(s)*.75,mz-CS(s)*.75,2);send(b,mx+SN(s)*.75,mz+CS(s)*.75,2);yield*until(g,there(a,b),4);a.mind.go=b.mind.go=null;turnTo(a,q);turnTo(b,p);pose(a,POSE.imp.bow);yield .7;pose(b,POSE.imp.bow);yield .8;
    for(let i=0;i<3;i++){const[x,y]=i%2?[b,a]:[a,b],P0=at(x),Q=at(y),w=way(P0,Q);pose(x,POSE.imp.snap,.05);const f=[Q.x+SN(w)*.72,Q.z+CS(w)*.72];if(free(...f,x.r))jump(x,...f,.6,.42,{face:w+3.14});pose(y,POSE.imp.roll,.15);for(let k=0;k<3;k++)puff(Q.x,Q.z,rnd(-1,1),rnd(-1,1));yield .9;turnTo(x,Q);pose(x,dice()<.5?POSE.imp.bow:POSE.imp.wag,.15);pose(y,null,.2);yield .45;turnTo(y,P0);yield .35}
    pose(a,POSE.imp.shake);pose(b,POSE.imp.shake);yield 1;pose(a,POSE.imp.beg);pose(b,POSE.imp.wag);yield 1.2}
  /* hand in hand, round and round */
  function*ring_(g,who){const c=room_(g,who,1.5);if(!c)return;const n=who.length,R=n<3?.62:.85,k=who[0].kind;let a=dice()*6.283;who.forEach((d,i)=>{const b=a+i/n*6.283;send(d,c.x+SN(b)*R,c.z+CS(b)*R,d.mind.N.walk*1.3,.2)});yield*until(g,there(...who),8);for(const d of who){d.mind.go=null;turnTo(d,c);pose(d,own(d,k==='fire'?'cheer':'jig'))}yield .6;
    const T0=rnd(4,6.5),dir=dice()<.5?1:-1;let sp=0;for(let t=0;t<T0;){sp+=(1.5*dir-sp)*(1-Math.exp(-2*g.dt));a+=sp*g.dt;who.forEach((d,i)=>{const b=a+i/n*6.283,p=at(d),x=c.x+SN(b)*R,z=c.z+CS(b)*R;const l=Math.hypot(x-p.x,z-p.z),q=Math.min(1-Math.exp(-9*g.dt),3.2*g.dt/Math.max(l,.01));p.x+=(x-p.x)*q;p.z+=(z-p.z)*q;d.mind.aim=way(p,c)});if(dice()<1.2*g.dt)mark(any(who),'note');if(k==='fire'&&dice()<7.2*g.dt){const d=any(who);art.spark(at(d).x,.9,at(d).z,0xffb04a,1,1.8,.05)}yield 0;t+=g.dt}
    /* and all fall down */
    for(const d of who){const b=way(c,at(d)),p=at(d),x=p.x+SN(b)*.5,z=p.z+CS(b)*.5;pose(d,own(d,k==='fire'?'sit':'off'),.15);if(free(x,z,d.r))jump(d,x,z,.2,.26,{face:d.yaw});mark(d,'star')}yield 2}
  /* one performs, the others are very polite about it */
  function*show_(g,who){const c=room_(g,who,1.6);if(!c)return;const[a,...rest]=who,s=.785+rnd(-.4,.4);send(a,c.x,c.z,1.3,.2);rest.forEach((d,i)=>{const b=s+(i-(rest.length-1)/2)*.75;send(d,c.x+SN(b)*2.1,c.z+CS(b)*2.1,1.3,.25)});yield*until(g,there(...who),9);for(const d of who)d.mind.go=null;a.mind.aim=s;for(const d of rest){turnTo(d,c);peek(d,at(a),20);pose(d,POSE.hexer.sit,.4)}yield .7;
    pose(a,POSE.hexer.bow);yield 1.6;for(let i=0;i<2;i++){pose(a,any([POSE.hexer.jig,POSE.hexer.wall,POSE.hexer.wave]));yield rnd(2,3)}a.mind.turnWay=1;pose(a,POSE.hexer.wheel,.16);jump(a,at(a).x+CS(a.yaw)*1.2,at(a).z-SN(a.yaw)*1.2,.12,.62);yield .65;pose(a,POSE.hexer.ta,.05);yield .4;for(const d of rest){pose(d,POSE.hexer.clap,.2);if(dice()<.6)mark(d,'heart')}yield 1.8;pose(a,POSE.hexer.bow);yield 1.5;for(const d of rest)pose(d,POSE.hexer.laugh);yield .8}
  /* fencing. Very polite fencing */
  function*duel(g,who){const c=room_(g,who,1.4);if(!c)return;const[a,b]=who,s=rnd(-.3,.3)+2.356;send(a,c.x-SN(s)*.95,c.z-CS(s)*.95,1.3,.18);send(b,c.x+SN(s)*.95,c.z+CS(s)*.95,1.3,.18);yield*until(g,there(a,b),9);a.mind.go=b.mind.go=null;turnTo(a,at(b));turnTo(b,at(a));yield .7;pose(a,POSE.knife.bow);pose(b,POSE.knife.bow);yield 1.8;pose(a,POSE.knife.guard);pose(b,POSE.knife.guard);yield .8;
    for(let i=0,n=4+(dice()*4|0);i<n;i++){const[x,y]=dice()<.5?[a,b]:[b,a],P0=at(x),Q=at(y),w=way(P0,Q);pose(x,null,.01);pose(x,dice()<.6?POSE.knife.thrust:POSE.knife.cut,.06);jump(x,P0.x+SN(w)*.3,P0.z+CS(w)*.3,0,.12,{dust:0,face:w});yield .12;pose(y,null,.01);pose(y,POSE.knife.block,.04);art.spark((P0.x+Q.x)/2,1.05,(P0.z+Q.z)/2,0xfff0c0,6,2.6,.05);yield .3;jump(x,P0.x-SN(w)*.3,P0.z-CS(w)*.3,.03,.2,{dust:0,face:w});pose(x,POSE.knife.guard,.12);yield .22;pose(y,POSE.knife.guard,.12);/* they circle */const z=rnd(-.5,.5);for(const d of who)d.mind.slip=[CS(d.yaw)*z,-SN(d.yaw)*z];const T1=rnd(.45,.65);for(let t=0;t<T1;t+=g.dt){turnTo(a,at(b));turnTo(b,at(a));yield 0}for(const d of who)d.mind.slip=null}
    pose(a,POSE.knife.stand);pose(b,POSE.knife.stand);yield .5;pose(a,POSE.knife.bow);pose(b,POSE.knife.bow);yield 1.8}
  /* the same moves at the same time */
  function*drill(g,who){const c=room_(g,who,1.4);if(!c)return;const[a,b]=who,s=.785+rnd(-.4,.4);send(a,c.x+CS(s)*.6,c.z-SN(s)*.6,1.3,.18);send(b,c.x-CS(s)*.6,c.z+SN(s)*.6,1.3,.18);yield*until(g,there(a,b),9);for(const d of who){d.mind.go=null;d.mind.aim=s}yield .8;for(const k of['guard','cut','guard','thrust','crane','cut','guard'])for(const d of who){pose(d,POSE.knife[k],.08);yield d===a?.07:k==='crane'?1.8:.62}for(const d of who)pose(d,POSE.knife.bow);yield 1.8}
  /* heads down, and run */
  function*butt(g,who){const c=room_(g,who,1.6);if(!c)return;const[a,b]=who,s=rnd(-.3,.3)+2.356,K=1.75;send(a,c.x-SN(s)*K,c.z-CS(s)*K,1.5,.2);send(b,c.x+SN(s)*K,c.z+CS(s)*K,1.5,.2);yield*until(g,there(a,b),9);a.mind.go=b.mind.go=null;
    for(let i=0,n=1+(dice()*3|0);i<n;i++){turnTo(a,at(b));turnTo(b,at(a));pose(a,POSE.storm.paw);yield .4;pose(b,POSE.storm.paw);yield .9;const mx=(at(a).x+at(b).x)/2,mz=(at(a).z+at(b).z)/2;for(const d of who){pose(d,POSE.storm.butt,.12);send(d,mx,mz,3.6,.1)}yield*until(g,()=>gapTo(at(a),at(b))<1.62,1.6);
      art.spark(mx,.75,mz,0xffe25a,12,3.4,.075);puff(mx,mz,.8,0);puff(mx,mz,-.8,0);for(const d of who){const w=way({x:mx,z:mz},at(d));mark(d,'star');jump(d,at(d).x+SN(w)*.8,at(d).z+CS(w)*.8,.16,.24,{face:d.yaw})}pose(a,null,.1);pose(b,null,.1);yield .4;pose(a,POSE.storm.shake,.05);pose(b,POSE.storm.shake,.05);yield 1;if(i<n-1){for(const d of who){const w=way({x:mx,z:mz},at(d));if(free(mx+SN(w)*K,mz+CS(w)*K,d.r)){d.mind.slip=[SN(w)*.9,CS(w)*.9]}}pose(a,null);pose(b,null);yield .8;for(const d of who)d.mind.slip=null}}
    pose(a,POSE.storm.chew);pose(b,POSE.storm.graze);yield 1.4}
  /* one jumps, so they all have to */
  function*springs(g,who){for(let r=0;r<2;r++)for(const d of who){if(d.mind.leap)continue;const p=at(d),a=d.yaw+rnd(-.8,.8),x=p.x+SN(a)*.85,z=p.z+CS(a)*.85;pose(d,POSE.storm.spring,.06);jump(d,...(free(x,z,d.r)?[x,z]:[p.x,p.z]),.44,.38,{face:a});yield rnd(.12,.4)}yield .5;for(const d of who)pose(d,POSE.storm.chew);yield 1}
  /* side by side: snakes sway, the dark leans on the dark */
  function*duet(g,who){const[a,b]=who,k=a.kind,c=room_(g,who,1);if(!c)return;const s=.785+rnd(-.5,.5),K=(a.r+b.r)*(k==='dark'?.46:.56);send(a,c.x+CS(s)*K,c.z-SN(s)*K,a.mind.N.walk*1.2,.15);send(b,c.x-CS(s)*K,c.z+SN(s)*K,b.mind.N.walk*1.2,.15);yield*until(g,there(a,b),12);for(const d of who){d.mind.go=null;d.mind.aim=s}yield .9;
    if(k==='dark'){a.mind.turnWay=1;b.mind.turnWay=-1;pose(a,POSE.dark.stars,.6);pose(b,POSE.dark.stars,.6);yield rnd(2,4);pose(a,POSE.dark.lean,.8);yield .6;pose(b,POSE.dark.lean,.8);yield .7;mark(b,'heart');for(let t=0;t<rnd(5,9);t+=1.2){mark(any(who),'z',.8);yield 1.2}}
    else{for(const d of who)pose(d,POSE.snake.sway,.5);yield rnd(4,7);mark(a,'note');yield .4;for(const d of who)d.mind.aim=way(at(d),at(d===a?b:a));yield .6;pose(a,POSE.snake.tall);pose(b,POSE.snake.tall);yield .7;if(dice()<.4){pose(b,POSE.snake.snap,.04);mark(a,'!');yield .5;const q=exit_(a,at(b),2.6);send(a,q.x,q.z,1.6);yield*until(g,there(a),4)}else{mark(b,'heart');yield 1}}}
  /* hide and seek. It counts with its eyes shut, honestly */
  function*seek(g,who){const[a,b]=who,l=g.spots.tree.filter(s=>gapTo(s,at(b))<9&&gapTo(s,at(a))>2);if(!l.length)return;const s=oneOf(b,l),q=beside(b,s,way(at(a),s));if(!open_(at(b),q.x,q.z,b.r*.7))return;turnTo(a,{x:at(a).x*2-s.x,z:at(a).z*2-s.z});pose(a,POSE.dark.lump);yield .8;send(b,q.x,q.z,2.2);yield*until(g,there(b),7);b.mind.go=null;turnTo(b,s);pose(b,POSE.dark.hide);yield .8;pose(a,null);mark(a,'?');for(let i=0;i<3;i++){peek(a,fly(a,rnd(-1.4,1.4),5),2);yield .7}
    pose(b,POSE.dark.peekL);yield .8;pose(b,POSE.dark.hide);pose(a,POSE.dark.creep);const p=at(b),w=way(p,at(a));send(a,p.x+SN(w)*1.5,p.z+CS(w)*1.5,1,.3);yield*until(g,()=>!a.mind.go||gapTo(at(a),p)<1.9,8);a.mind.go=null;turnTo(a,p);turnTo(b,at(a));yield .4;b.mind.mood='wind';pose(b,POSE.dark.boo,.1);mark(a,'!');jump(a,...exitOf(a,b,.7),.3,.28,{face:way(at(a),p)});yield .9;b.mind.mood=null;pose(b,POSE.dark.sway);pose(a,POSE.dark.sway);mark(b,'heart');yield 2.4}
  /* the bear and the little one that won't leave it alone */
  function*pester(g,who){const a=who.find(d=>d.kind==='brute'),b=who.find(d=>d.kind==='imp');if(!a||!b)return;const p=at(a);pose(a,POSE.brute.sit,.5);send(b,...ringAt(a,b,.785,2),2.4);yield*until(g,there(b),5);turnTo(b,p);peek(b,p,4);pose(b,POSE.imp.bow);yield 1.1;mark(b,'heart');
    for(let i=0;i<2;i++){const s=way(p,at(b))+rnd(-1.4,1.4);pose(b,POSE.imp.scoot);send(b,...ringAt(a,b,s,a.r+b.r+.1),2.6,.2);yield*until(g,there(b),3);turnTo(b,p);yield .3;pose(b,POSE.imp.snap,.05);yield .3;peek(a,at(b),2);turnTo(a,at(b));if(!i){pose(a,POSE.brute.swat,.08);mark(b,'!');jump(b,...exitOf(b,a,1.3),.5,.38);yield .7;pose(a,POSE.brute.sit,.4);pose(b,POSE.imp.wag);yield 1.2}}
    mark(a,'!');pose(a,POSE.brute.warn,.15);yield .5;const q=exit_(b,p,5);pose(b,POSE.imp.scoot);send(b,q.x,q.z,3.9);yield .35;const h={x:p.x,z:p.z};pose(a,null,.2);send(a,p.x+(q.x-p.x)*.45,p.z+(q.z-p.z)*.45,2.4,.5);yield*until(g,()=>!a.mind.go,1.7);a.mind.go=null;pose(a,POSE.brute.huff);yield 1.3;pose(a,null);send(a,h.x,h.z,.9);turnTo(b,at(a));pose(b,POSE.imp.sit);yield*until(g,there(a),5);pose(a,POSE.brute.sit,.5);yield 1}
  const ringAt=(a,b,s,k)=>[at(a).x+SN(s)*k,at(a).z+CS(s)*k];
  /* it warms its back on the bear, and the bear lets it */
  function*warm(g,who){const a=who.find(d=>d.kind==='brute'),b=who.find(d=>d.kind==='imp');if(!a||!b)return;pose(a,POSE.brute.sit,.5);yield .8;a.mind.deaf=1;pose(a,POSE.brute.nap,.8);const s=a.yaw+1.35,q=ringAt(a,b,s,a.r+b.r-.02);pose(b,POSE.imp.nose);send(b,...q,1.2,.15);yield*until(g,there(b),7);b.mind.go=null;b.mind.aim=s+2.6;yield .8;pose(b,POSE.imp.yawn);yield 1.5;b.mind.deaf=1;pose(b,POSE.imp.nap,.6);mark(b,'heart');for(let t=0;t<rnd(9,15);t+=.9){mark(dice()<.6?a:b,'z',dice()<.5?1.1:.8);yield .9}b.mind.deaf=a.mind.deaf=0;pose(b,POSE.imp.shake);yield .8;pose(a,POSE.brute.yawn);yield 2}

  /* how often, how many take part (0: everybody), and what */
  const PLAY={
    imp:[[2.4,0,(g,w)=>roam(g,w,'herd')],[2.6,2,tag],[1.5,0,heap],[1.1,0,howl],[2.2,2,spat],[1.7,2,tussle]],
    storm:[[2.6,0,(g,w)=>roam(g,w,'herd')],[2.4,2,butt],[1.2,0,heap],[1.4,0,springs],[1.8,2,spat]],
    hexer:[[1.8,0,(g,w)=>roam(g,w,'file')],[2.6,0,show_],[2,0,ring_],[1.6,2,spat]],
    fire:[[1.8,0,(g,w)=>roam(g,w,'file')],[2.2,0,ring_],[2.2,2,tag],[1.6,2,spat],[1,0,heap]],
    knife:[[1.6,2,(g,w)=>roam(g,w,'pair')],[2.8,2,duel],[1.8,2,drill],[1.2,2,spat]],
    snake:[[2.6,2,duet],[1.2,2,spat]],
    dark:[[1.6,2,(g,w)=>roam(g,w,'pair')],[2.4,2,duet],[2.4,2,seek],[.9,2,spat]],
    'brute+imp':[[3,2,pester],[2,2,warm]]};
  const pickOf=(l,no,no2)=>{let s=0;for(let i=0;i<l.length;i++)if(i!==no&&i!==no2)s+=l[i][0];let r=dice()*s;for(let i=0;i<l.length;i++){if(i===no||i===no2)continue;if((r-=l[i][0])<=0)return i}return l.length-1};
  /* ends whatever they were doing together */
  function stop(g){const y=g.play;if(!y)return;g.play=null;for(const d of y.who)if(d.mind&&d.mind.play===y){d.mind.play=null;if(!d.mad)quit(d)}}
  function begin(g,f,who){stop(g);const y={who,wait:0,gen:null};g.play=y;for(const d of who){quit(d);d.mind.play=y}g.dt=.016;y.gen=f(g,who)}
  /* a mistake in a habit ends that habit, not the game */
  const oops=[],next=q=>{try{return q.next()}catch(e){if(oops.length<20)oops.push(String(e.stack||e).slice(0,400));return{done:true}}};
  const trouble=(p,R=14)=>demons.some(d=>d.mad&&!d.dead&&!d.stun&&gapTo(at(d),p)<R);
  function step(dt){for(const g of packs){if(!g.on)continue;g.dt=dt;g.meet-=dt;const y=g.play;
    if(y){if(y.who.some(d=>!d.mind||d.mad||d.dead||d.stun||d.mind.play!==y)){stop(g);continue}y.wait-=dt;for(let i=0;i<5&&y.wait<=0&&g.play===y;i++){const r=next(y.gen);if(r.done){stop(g);g.t=rnd(6,16);break}if(!r.value){y.wait=0;break}y.wait+=r.value}}
    else if((g.t-=dt)<0){g.t=rnd(2.5,6);const kinds=[...new Set(g.kinds)].join('+'),l=PLAY[kinds],who=mates(g).filter(d=>!d.mad&&!d.fear&&!d.mind.busy&&d.mind.deaf<1&&d.mind.air===0&&!d.mind.leap);if(!l||who.length<2||trouble(g,20))continue;
      const i=pickOf(l,g.last),[,n,f]=l[i];g.last=i;for(let k=who.length;k-->1;){const j=dice()*(k+1)|0;[who[k],who[j]]=[who[j],who[k]]}begin(g,f,n?who.slice(0,n):who)}}}
  /* ================= when she comes near ================= */
  /* they look up, each in its own way, and after a while they go back to what they were doing. m: its mind, q: how far away she is, v: how fast she goes */
  const MEET={
    /* a new friend! Runs along if she runs */
    *imp(d,m){const H=her(),side=dice()<.5?1:-1,T0=rnd(3,6);peek(d,H,12);if(dice()<.4)mark(d,'!');m.aim=way(at(d),H);pose(d,POSE.imp.wag);yield rnd(.2,.7);let ran=0;
      for(let t=0;t<T0;t+=m.dt){const v=Math.hypot(vel.x,vel.z),q=gapTo(at(d),H);if(gapTo(at(d),m.g)>m.g.R+5)break;if(v>3.2){const a=Math.atan2(vel.x,vel.z);ran=1;pose(d,null);m.go={x:H.x+SN(a)*1.5+CS(a)*1.4*side,z:H.z+CS(a)*1.5-SN(a)*1.4*side,v:Math.min(5.4,v+(q>2.4?1:0)),near:.3,run:1};if(!m.leap&&dice()<.72*m.dt){const p=at(d);jump(d,p.x+SN(d.yaw)*1.5,p.z+CS(d.yaw)*1.5,.4,.3)}}
        else if(q>2){const a=way(H,at(d));pose(d,null);m.go={x:H.x+SN(a)*1.5,z:H.z+CS(a)*1.5,v:q>4?2.8:1.6,near:.3,run:q>4}}else{m.go=null;m.aim=way(at(d),H);pose(d,ran?POSE.imp.wag:(t%3<1.6?POSE.imp.nose:POSE.imp.wag))}yield 0}
      m.go=null;m.aim=way(at(d),H);yield*hold(d,POSE.imp.bow,1.1);if(dice()<.6){const q=exit_(d,H,1.3);yield*leap(d,q.x,q.z,.35,.3,{face:way(at(d),H)});yield*hold(d,POSE.imp.bow,.8)}yield*hold(d,POSE.imp.beg,rnd(1.2,2.4))},
    /* looks. Decides it can't be bothered. Come too close and it makes itself big */
    *brute(d,m){const H=her();peek(d,H,8);m.aim=way(at(d),H);pose(d,POSE.brute.watch,.5);yield rnd(1,1.8);if(gapTo(at(d),H)<3.6){mark(d,'!');m.aim=way(at(d),H);pose(d,POSE.brute.warn,.15);yield 1.3}yield*hold(d,POSE.brute.huff,1.2);const q=exit_(d,H,rnd(3.5,5.5));pose(d,POSE.brute.four,.5);yield*go(d,q.x,q.z,1.25,.4,6)},
    /* does everything she does */
    *hexer(d,m){const H=her();peek(d,H,14);m.aim=way(at(d),H);yield .4;pose(d,POSE.hexer.bow);yield 1.6;const T0=rnd(5,8.5);let still=0,was=null;for(let t=0;t<T0;t+=m.dt){const p=at(d),q=gapTo(p,H),v=Math.hypot(vel.x,vel.z);m.aim=way(p,H);if(q>9||q<1.5)break;
        if(dg&&was!==dg&&!m.leap){was=dg;const w=dg.x*CS(d.yaw)-dg.z*SN(d.yaw)>0?1:-1,x=p.x+dg.x*1.9,z=p.z+dg.z*1.9;m.turnWay=w;pose(d,POSE.hexer.wheel,.16);if(free(x,z,d.r))jump(d,x,z,.12,.5)}
        else if(!m.leap){const x=p.x+vel.x*.35,z=p.z+vel.z*.35,ok=v>.4&&free(x,z,d.r)&&Math.hypot(x-m.g.x,z-m.g.z)<m.g.R+2,k=Math.min(1,3.2/Math.max(.1,v));m.slip=ok?[vel.x*k,vel.z*k]:null;if(ok){still=0;pose(d,null)}else if((still+=m.dt)>.7)pose(d,still%3<1.5?POSE.hexer.wave:POSE.hexer.ta)}yield 0}
      m.slip=null;yield*hold(d,POSE.hexer.bow,1.6);if(dice()<.5)yield*hold(d,POSE.hexer.laugh,1.3)},
    /* a hug! */
    *fire(d,m){const H=her(),T0=rnd(4,7);peek(d,H,12);m.aim=way(at(d),H);pose(d,POSE.fire.wave);yield rnd(.5,1);mark(d,'heart');for(let t=0,held=0;t<T0;t+=m.dt){const q=gapTo(at(d),H);if(gapTo(at(d),m.g)>m.g.R+3)break;if(q<d.r+.62){m.go=null;m.aim=way(at(d),H);pose(d,POSE.fire.hug,.15);if((held+=m.dt)>1.5){mark(d,'heart');yield*hold(d,POSE.fire.cheer,1.3);return}}else{pose(d,POSE.fire.open,.2);send(d,H.x,H.z,q>3?2.9:2,.3)}yield 0}m.go=null;yield*hold(d,POSE.fire.sad,2)},
    /* hides, and peeks. When she looks away it comes a little closer. When she looks back, it was never there */
    *dark(d,m){const H=her();peek(d,H,20);mark(d,'!');const l=m.g.spots.tree.filter(s=>gapTo(s,at(d))<9&&gapTo(s,H)>1.5).sort((a,b)=>gapTo(a,at(d))-gapTo(b,at(d)));let hid=false;for(const s of l.slice(0,3)){const q=beside(d,s,way(H,s));if(gapTo(q,H)<gapTo(at(d),H)*.6||!open_(at(d),q.x,q.z,d.r*.7))continue;yield*go(d,q.x,q.z,2.3,.35,5);m.aim=way(at(d),H);hid=true;break}
      if(hid){pose(d,POSE.dark.hide);yield rnd(.6,1.2);for(let i=0;i<4&&gapTo(at(d),H)>2;i++){m.aim=way(at(d),H);pose(d,dice()<.5?POSE.dark.peekL:POSE.dark.peekR);yield rnd(.8,1.6);pose(d,POSE.dark.hide);yield rnd(.4,.9)}}
      const T0=rnd(4,7);for(let t=0;t<T0;t+=m.dt){const p=at(d),q=gapTo(p,H),seen=AB(wrap(way(H,p)-yaw))<1.15;m.aim=way(p,H);if(q>10||gapTo(p,m.g)>m.g.R+3)break;if(q<1.7&&seen){const e=exit_(d,H,4);mark(d,'!');yield*go(d,e.x,e.z,2.5,.4,3);break}if(seen){m.go=null;pose(d,POSE.dark.hide,.1)}else if(q>1.9){pose(d,POSE.dark.creep);send(d,H.x,H.z,1.5,1.7)}else{m.go=null;pose(d,POSE.dark.sway)}yield 0}m.go=null;yield*hold(d,POSE.dark.lump,1.4)},
    *snake(d,m){const H=her();peek(d,H,12);m.aim=way(at(d),H);pose(d,POSE.snake.tall,.3);const T0=rnd(3,5.5);for(let t=0;t<T0;t+=m.dt){const q=gapTo(at(d),H);m.aim=way(at(d),H);if(q>8)break;if(q<2.6){pose(d,POSE.snake.hiss,.12);const a=way(H,at(d)),x=at(d).x+SN(a)*.7,z=at(d).z+CS(a)*.7;m.slip=free(x,z,d.r)?[SN(a)*.8,CS(a)*.8]:null}else{m.slip=null;pose(d,t>1.2?POSE.snake.sway:POSE.snake.tall,.4)}yield 0}m.slip=null;yield*hold(d,POSE.snake.low,1)},
    /* keeps a few steps between them, and never turns her back */
    *spider(d,m){const H=her();peek(d,H,14);m.aim=way(at(d),H);yield .3;const T0=rnd(4,7);for(let t=0;t<T0;t+=m.dt){const p=at(d),q=gapTo(p,H);m.aim=way(p,H);if(q>9.5)break;const a=way(H,p);if(q<2.4){pose(d,POSE.spider.threat,.12);m.slip=free(p.x+SN(a)*.8,p.z+CS(a)*.8,d.r)?[SN(a)*1.6,CS(a)*1.6]:null}else if(q<4.2){pose(d,POSE.spider.tiptoe,.25);m.slip=free(p.x+SN(a)*.8,p.z+CS(a)*.8,d.r)&&Math.hypot(p.x+SN(a)-m.g.x,p.z+CS(a)-m.g.z)<m.g.R+2?[SN(a)*.8,CS(a)*.8]:null}else{m.slip=null;pose(d,POSE.spider.preen)}yield 0}m.slip=null;pose(d,null);yield .5},
    /* after you, ma'am */
    *knife(d,m){const H=her();peek(d,H,10);yield*face_(d,way(at(d),H));yield*hold(d,POSE.knife.bow,1.75);pose(d,POSE.knife.usher);const T0=rnd(2.4,2.9);for(let t=0;t<T0;t+=m.dt){m.aim=way(at(d),H);yield 0}yield*hold(d,POSE.knife.nod,1);yield*hold(d,POSE.knife.stand,1)},
    /* sheep stare. Then the first one goes, and they all go */
    *storm(d,m){const H=her();peek(d,H,10);m.aim=way(at(d),H);pose(d,POSE.storm.stare,.2);yield rnd(.9,2);const v=Math.hypot(vel.x,vel.z);if(gapTo(at(d),H)<4.4||v>4){mark(d,'!');yield rnd(.05,.3);const q=exit_(d,H,rnd(4.5,7));pose(d,null);yield*go(d,q.x,q.z,3.4,.6,3.5);yield*face_(d,way(at(d),H));yield*hold(d,POSE.storm.stare,1.4);if(dice()<.5)yield*zap(d)}else{yield*hold(d,POSE.storm.chew,1.5)}}};
  /* it is in no hurry. It looks at her for a good while, one way and the other. Then it bows, and shows her both its wings */
  MEET.boss=function*(d,m){const H=her();peek(d,H,12);m.aim=way(at(d),H);yield*hold(d,POSE.boss.stand,rnd(.8,1.4),.5);const T0=rnd(2.6,4);pose(d,POSE.boss.tilt,.5);for(let t=0;t<T0;t+=m.dt){m.aim=way(at(d),H);yield 0}yield*hold(d,POSE.boss.bow,3,.1);if(gapTo(at(d),H)<4.5){m.aim=way(at(d),H);m.mood='wind';yield*hold(d,POSE.boss.warm,2.4,.5);m.mood=null;yield .6}};
  /* somebody who doesn't run away! It comes as close as it can, and has a good look */
  MEET.cherub=function*(d,m){const H=her(),p=at(d),T0=rnd(3.4,5.4);peek(d,H,12);m.aim=way(p,H);pose(d,POSE.cherub.boo,.2);yield rnd(.4,.8);mark(d,'heart');for(let t=0;t<T0;t+=m.dt){const q=gapTo(p,H);m.aim=way(p,H);if(gapTo(p,m.g)>m.g.R+2.5)break;if(q>1.75){pose(d,null);send(d,H.x,H.z,q>4?2.8:1.6,1.5)}else{m.go=null;pose(d,t%3<1.6?POSE.cherub.look:POSE.cherub.sway)}yield 0}m.go=null;m.aim=way(p,H);yield*hold(d,POSE.cherub.cheer,1.4)};
  /* ---- from further off ---- the curious ones come to have a look. Not all the way: a few steps from her they stop, and watch */
  const CURIOUS={imp:.85,fire:.75,hexer:.7,knife:.45,storm:.35,dark:.5,spider:.25,snake:.15,brute:.15,boss:.3,cherub:.9},TROT={imp:3.2,fire:2.5,hexer:1.9,knife:1.9,storm:1.7,dark:1.5,spider:1.6,snake:1.3,brute:1.2,boss:1.1,cherub:2.2},
    COMES={imp:'nose',hexer:'sneak',dark:'creep',spider:'tiptoe',brute:'four'},STAYS={imp:['sit','wag','beg'],fire:['wave','open'],hexer:['wave','ta','bow'],knife:['stand','judge'],storm:['stare','chew'],dark:['sway','hide'],spider:['preen','crouch'],snake:['tall'],brute:['sniff','huff'],boss:['stand','tilt','bow'],cherub:['look','sway']};
  const dry=(p,x,z)=>{const l=Math.hypot(x-p.x,z-p.z);for(let k=1;k<l;k++){const u=p.x+(x-p.x)*k/l,v=p.z+(z-p.z)*k/l;if(art.waterAt(u,v)<.5&&art.lift(u,v)<=.01)return false}return true};
  /* it heads her off: a spot a few steps beside the way she's going, that it can reach before she gets there */
  function ahead_(d,late=0){const m=d.mind,H=her(),p=at(d),v=TROT[d.kind],still=Math.hypot(vel.x,vel.z)<.5;for(const T of still?[0,0,0]:[1.5,2.5,3.5,5,6.5])for(let i=0;i<7;i++){const X=H.x+vel.x*T,Z=H.z+vel.z*T,a=dice()*6.283,l=rnd(3.4,8),x=X+SN(a)*l,z=Z+CS(a)*l,q=Math.hypot(x-p.x,z-p.z);
      if((!still&&q>v*(T+.8-late))||q>17||Math.hypot(x-m.g.x,z-m.g.z)>m.g.R+8||!shown(x,z,T)||hidden(m.g,x,z)||!free(x,z,d.r+.1)||road_(m.g,x,z)||!dry(p,x,z))continue;return{x,z}}return null}
  function*comeLook(d,q){const m=d.mind,H=her(),p=at(d);peek(d,H,5);m.aim=way(p,H);yield rnd(.15,.5);const c=COMES[d.kind];pose(d,c&&!(d.kind==='imp'&&gapTo(p,q)>4)?own(d,c):null);yield*go(d,q.x,q.z,TROT[d.kind],.6,8);
    for(let i=0;i<2;i++){m.aim=way(p,H);peek(d,H,3);yield*hold(d,own(d,any(STAYS[d.kind])),rnd(1.2,2.4))}}
  /* the others don't come to her. They just happen to wander across, on business of their own, and don't look twice */
  function*passBy(d,q){const m=d.mind,c=COMES[d.kind];pose(d,c&&dice()<.7?own(d,c):null,.4);if(d.kind==='snake')m.weave=.5;yield*go(d,q.x,q.z,TROT[d.kind]*.9,.6,12);m.weave=0;yield rnd(.2,.9)}
  /* friends don't want to miss it either */
  function wonder(d){const m=d.mind,g=m.g,y=g.play;m.cur=rnd(.8,1.8);if(g.fear||shown(at(d).x,at(d).z,.8)||m.askT>now2||trouble(at(d),20)||m.play&&dice()<.6)return;const q=ahead_(d);if(!q)return;m.askT=now2+rnd(14,28);if(y)stop(g);if(dice()>CURIOUS[d.kind]){start(d,passBy(d,q));return}start(d,comeLook(d,q));
    for(const o of others(d))if(o.kind===d.kind&&!o.mind.busy&&o.mind.deaf<.5&&!o.mind.leap&&gapTo(at(o),her())<26&&dice()<.8){const e=ahead_(o,.4);if(e){o.mind.askT=now2+rnd(14,28);start(o,comeLook(o,e));o.mind.wait=rnd(.1,.7)}}}
  /* the whole herd notices at once */
  const HERD={storm:1};

  /* what it does when she walks right into it */
  const GRUMP={imp:'shake',brute:'warn',hexer:'ta',fire:'wave',dark:'lump',snake:'hiss',spider:'threat',knife:'bow',storm:'shake',boss:'tilt',cherub:'shake'};
  function*makeWay(d){const m=d.mind,H=her(),big=d.kind==='brute'||d.kind==='boss';const q=exit_(d,H,big?1.1:1.5);yield*leap(d,q.x,q.z,big?.05:.24,big?.42:.28,{face:way(at(d),H)});m.aim=way(at(d),H);peek(d,H,3);yield*hold(d,own(d,GRUMP[d.kind]),1.3,.15)}
  function nudge(d){const m=d.mind;if(!m||m.busy>1||m.leap||m.bump>now2)return;m.bump=now2+2.4;if(m.play){if(d.kind==='fire')return;stop(m.g)}if(m.busy&&(d.kind==='fire'||d.kind==='imp'))return;if(m.deaf>=1)mark(d,'!');start(d,makeWay(d),1)}

  function react(d){const m=d.mind,g=m.g,N=m.N,H=her();if(me.down||trip||room||m.busy>1)return;const q=gapTo(at(d),H),v=Math.hypot(vel.x,vel.z);
    if(g.pal&&!g.pal.own){/* a hello when she comes by, and then back to what they were doing */if(q<4.2&&m.meet<=0&&!m.busy&&!m.leap&&m.deaf<1&&!m.props.length&&!TALK.on()){m.meet=rnd(18,34);start(d,hello(d),1)}return}
    if((m.h.friend||g.pal)&&q<13&&m.meet<=0&&!m.busy&&!m.leap&&m.deaf<1&&!m.play&&!trouble(at(d),20)){m.meet=rnd(35,60);start(d,greet(d),1);return}
    if(q>3.5&&q<26&&!m.busy&&!m.leap&&m.deaf<.5&&m.cur<0)wonder(d);if(q>N.see*1.7){m.seen=0;return}
    if(q>N.see*(m.deaf>=1?(v>4?.5:.24):m.deaf?.6:v>4?1.2:1))return;
    if(!m.seen){m.seen=1;if(!m.busy&&m.deaf<1)peek(d,H,rnd(1,2.6))}
    if(m.busy||m.meet>0||m.leap)return;
    if(m.play){if(q>2.7)return;stop(g)}
    if(g.meet>0||trouble(at(d),16)){m.meet=1;return}
    if(m.deaf>=1)mark(d,'!');
    if(HERD[d.kind]){for(const o of mates(g))if(o!==d&&o.mind.deaf<1&&!o.mind.busy&&!o.mad&&gapTo(at(o),H)<N.see*1.7){if(o.mind.play)stop(g);o.mind.meet=rnd(12,24);start(o,MEET[o.kind](o,o.mind),1);o.mind.wait=rnd(.05,.5)}}
    m.meet=rnd(14,30);g.meet=HERD[d.kind]?rnd(5,9):rnd(1.5,5);start(d,MEET[d.kind](d,m),1)}

  /* ================= when she attacks one ================= */
  /* its friends make up their minds right then: help or run. Nobody changes it later, and strangers only watch from a safe distance */
  function hit(d){const m=d.mind,g=m.g,p=at(d);if(g.play)stop(g);quit(d);m.was=true;d.home={x:p.x,z:p.z};let n=demons.filter(o=>o.mad&&!o.dead&&!o.stun).length;const help=m.N.help.slice();
    for(const o of others(d).filter(o=>!o.mad&&o.mind.busy<2).sort((a,b)=>gapTo(at(a),p)-gapTo(at(b),p))){const near=gapTo(at(o),p)<13;
      /* the ones that are berserk as well, never more than a few at a time */
      if(o.fear){if(near&&n<GANG&&help.length&&dice()<help.shift()){n++;rouse(o)}}else if(near)start(o,bolt(o,p,rnd(8,12)),2)}
    for(const o of demons)if(o.mind&&!o.mad&&!o.fear&&o.mind.g!==g&&o.mind.busy<2&&gapTo(at(o),p)<11){if(o.mind.play)stop(o.mind.g);start(o,bolt(o,p,rnd(4,6)),2)}}
  function rouse(d){d.mad=true;SND.play(d.kind+'.mad',{x:at(d).x,z:at(d).z,far:28,gap:.3});d.wait=.4+dice()*.7;float(at(d).x,at(d).z,d.k.h+.3,'!','#ff7d9a');quit(d);d.mind.was=true;d.home={x:at(d).x,z:at(d).z}}
  const COWER={imp:'lie',brute:'huff',hexer:'peek',fire:'sad',dark:'hide',snake:'low',spider:'wait',knife:'stand',storm:'stare',boss:'stand',cherub:'peek'};
  function*bolt(d,from,l){const m=d.mind,N=m.N,f={x:from.x,z:from.z};mark(d,'!');peek(d,her(),2);yield rnd(.02,.22);yield*leap(d,at(d).x,at(d).z,.3,.24,{face:way(at(d),f)});const e=exit_(d,f,l);pose(d,d.kind==='imp'?POSE.imp.scoot:null);yield*go(d,e.x,e.z,N.run*1.15,.6,5);m.aim=way(at(d),f);
    for(let t=0;t<45;t+=.5){m.aim=way(at(d),her());peek(d,her(),2);const c=COWER[d.kind];pose(d,d.kind==='hexer'?POSE.hexer.off:own(d,c));if(gapTo(at(d),her())<3.4&&!m.leap){const q=exit_(d,her(),5);pose(d,null);yield*go(d,q.x,q.z,N.run,.6,3)}if(!trouble(at(d),30)&&t>1.5)break;yield .5}
    yield rnd(.5,2);
    /* and comes back to see what happened */
    pose(d,d.kind==='imp'?POSE.imp.nose:null);const q=gapTo(f,m.g)<m.g.R+4?f:m.g;yield*go(d,q.x+rnd(-1,1),q.z+rnd(-1,1),N.walk*1.1,.8,16);if(haunts.some(h=>h.g===m.g&&h.back>now2)){pose(d,null);for(let i=0;i<3;i++){peek(d,fly(d,rnd(-1.4,1.4),5),1.5);yield .7}mark(d,'?');yield 1.2;const s=own(d,SULK[d.kind]);yield*hold(d,s,1.6)}}
  /* she got away, or let it be: it looks after her, and trots home */
  function calmed(d){if(d.mind)d.mind.was=true}
  function*comeDown(d){const m=d.mind;if(d.fear){m.rest=2.5;yield .3;const q=m.den||m.g.fear||m.g;yield*go(d,q.x,q.z,m.N.run*.8,1,14);return}m.aim=way(at(d),her());peek(d,her(),3);yield .5;yield*hold(d,own(d,SULK[d.kind]),1.4);const q=gapTo(at(d),m.g);if(q>m.g.R)yield*go(d,m.g.x+rnd(-2,2),m.g.z+rnd(-2,2),m.N.walk*1.5,1,24)}

  /* ================= every step ================= */
  function glance(d){const m=d.mind,r=dice(),l=others(d);m.eyeT=rnd(.9,3.2);m.eye=r<.34?null:r<.6&&l.length?at(any(l)):r<.74&&gapTo(at(d),her())<11?her():fly(d,rnd(-1.1,1.1),5)}
  function live(d,dt){const m=d.mind;m.dt=dt;if(m.was){m.was=false;start(d,comeDown(d),1)}
    if(d.fear){m.rest=(m.rest||0)-dt;m.eye=null;if(m.rest<=0&&!lull()&&!me.down&&!trip&&!room&&gapTo(at(d),her())<(TUTOR.wakes(d)<0?MILL.wakes(d):TUTOR.wakes(d))-(d.easy?1:0)&&!demons.some(o=>o.mad&&!o.dead&&!o.stun)){wake(d);return}
      /* one of its herd is at her already: then it comes, too. Three at a time are enough. By day only Lightning sticks together like that */
      if(m.rest<=0&&!me.down&&!trip&&!room&&(d.kind==='storm'||DAY.night)&&m.g&&m.g.i>=0){const l=demons.filter(o=>o.mad&&!o.dead&&!o.stun);if(l.length&&l.length<3&&l.some(o=>o.mind&&o.mind.g===m.g&&gapTo(at(o),at(d))<15)&&gapTo(at(d),her())<19){m.rest=.6+dice()*1.2;if(m.calls){m.calls=0;wake(d);return}m.calls=1;mark(d,'!')}}}
    m.meet-=dt;m.cur-=dt;if((m.eyeT-=dt)<0&&!d.fear)glance(d);if(target===d&&!m.busy&&m.deaf<1){m.eye=her();m.eyeT=.5}
    if(!d.fear)react(d);
    if(!m.play){m.wait-=dt;if(!m.run&&d.fear){m.run=fury(d,m,m.g);m.wait=0}else if(!m.run&&m.g.fear&&dice()<.45&&others(d).some(o=>o.fear)){pose(d,null);m.go=m.aim=null;m.busy=0;m.wait=0;m.run=worry(d,m,m.g)}
      else if(!m.run&&m.g.pal&&!m.g.pal.own){pose(d,null);m.go=m.aim=null;m.busy=0;m.wait=0;m.run=inTown(d,m,m.g)}
      else if(!m.run){const l=HABIT[d.kind],i=pickOf(l,m.last,m.last2);m.last2=m.last;m.last=i;pose(d,null);m.go=m.aim=null;m.busy=0;m.wait=0;m.run=l[i][1](d,m,m.g)}
      for(let i=0;i<5&&m.run&&m.wait<=0;i++){const r=next(m.run);if(d.mad)return;if(r.done){quit(d);break}if(!r.value){m.wait=0;break}m.wait+=r.value}}
    move(d,dt)}

  /* ================= coming and going ================= */
  const takeBody=h=>{const l=spare[h.kind]||(spare[h.kind]=[]);if(!l.length)newBody(h);return l.pop()};
  function place_(h,x,z,yaw_){const d=takeBody(h);h.d=d;h.on=true;d.pack=h.pack;d.home={x,z};d.easy=false;reset(d);d.yaw=yaw_;d.g.rotation.y=yaw_;d.burn=0;if(d.w)d.w.rage=0;at(d).y=ground(x,z);think(d,h);demons.push(d);if(h.g.fear&&!h.free){/* the worst of them is as tough as they come. The others are half as tough, and never go wild */d.fear=d.dark.value=1;d.easy=h.g.fear.h!==h;d.hp=d.max=tough(d);if(!h.g.fear.guest)d.mind.den=denOf(h)}return d}
  /* she comes into the neighborhood: they are already there, in the middle of something */
  function settle(g,who){g.on=true;g.t=rnd(1.5,8);g.meet=0;g.play=null;if(!g.spots)lookAround(g);const taken=[];for(const h of who){let x=g.x,z=g.z;const e=g.fear&&!h.free?g.fear.guest?g.fear:denOf(h):null;if(e){x=e.x;z=e.z}else if(g.pal&&!g.pal.own);else for(let i=0;i<30;i++){const a=dice()*6.283,q=Math.sqrt(dice())*g.R*.8;x=g.x+SN(a)*q;z=g.z+CS(a)*q;if(!hidden(g,x,z)&&free(x,z,.7)&&!road_(g,x,z)&&!taken.some(t=>Math.hypot(t[0]-x,t[1]-z)<1.4))break}taken.push([x,z]);place_(h,x,z,g.pal?g.pal.yaw:dice()*6.283)}if(g.pal)TOWNED.call(g);
    /* sometimes she finds them fast asleep in a heap */
    if(who.length>2&&!g.fear&&dice()<.2){const l=PLAY[g.kinds[0]],f=l&&l.find(q=>q[2]===heap);if(f)begin(g,heap,mates(g))}}
  function away(g,who){stop(g);g.on=false;for(const h of who)if(h.on)hush(h)}
  /* she took one, so it's missing out there. In town another one comes along a while later */
  function gone_(d){const h=d.mind.h;eased(h);const o=h.g.i<0?h.as:h.g.pal?null:h;if(o)sv.from[d.kind]=num(o);else delete sv.from[d.kind];if(o!==h)h.friend=false;d.dead=1e9;h.back=now2+rnd(45,85);stop(h.g)}
  const unseen=(x,z)=>{const[a,b]=onScreen(x,.8,z);return a<-50||b<-60||a>cw+50||b>ch+90};
  function moveIn(h){const g=h.g;for(let i=0;i<14;i++){const a=dice()*6.283,q=(g.pal?13:g.R)*rnd(.7,1.7),x=g.x+SN(a)*q,z=g.z+CS(a)*q;if(!free(x,z,.7)||road_(g,x,z)||!unseen(x,z)||g.pal&&!TRAIL.way(x,z,g.x*RT.x+g.z*RT.z,g.x*F.x+g.z*F.z)||gapTo({x,z},her())<9)continue;const d=place_(h,x,z,way({x,z},g));start(d,(function*(){if(g.pal&&!g.pal.own){yield*thereBy(d,g);return}yield*go(d,g.x+rnd(-2,2),g.z+rnd(-2,2),d.mind.N.walk*1.2,1,26);const o=others(d);if(o.length){peek(d,at(o[0]),2);yield .8;mark(d,'heart')}})(),1);return}h.back=now2+4}

  /* ================= in town =================
     After the end they hang out with people (TOWNIES). Each has its spot, and most of the time the two of them are up to something. As soon as the other one leaves it goes on by itself.
     both: s seconds in which the devil takes one pose and the other one does something (ACT in town.js). It's false when they've gone */
  const with__=(p,g)=>!!p&&!!p.o&&p.o.g.visible&&!p.path&&!p.led&&!p.run&&!p.talk&&Math.hypot(p.x-g.x,p.z-g.z)<(g.pal.far||3.2);
  const plays=(p,act,e)=>{const q=p.pal||(p.pal={});if(q.act!==act||!(q.t>now2)){q.act=act;q.at=now2}q.t=now2+.3;q.eyes=e||null};
  function*both(d,p,g,f,act,s,o={}){const m=d.mind;pose(d,f,o.dur||.3);if(o.aim!==undefined)m.aim=o.aim;for(let t=0;t<s;t+=m.dt||.016){if(!with__(p,g))return false;plays(p,act,o.eyes===undefined?at(d):o.eyes);peek(d,o.sees||p,1);if(o.each)o.each(t);yield 0}return true}
  const thing=(m,k)=>{const o=art.take('t_'+k,()=>art.prop(k));o.rotation.set(0,0,0);o.scale.setScalar(1);m.props.push(o);return o};
  /* where something sits when they have it in their mouth */
  const MOUTH={imp:[0,-.02,.46],snake:[0,.02,.40]};
  /* somebody throws it something, and it jumps for it */
  const HELD=/shepherd|hunter/,hand=(p,act)=>act+(HELD.test(p.kind)?'L':'');
  function*catches(d,p,g,k){const m=d.mind,D=at(d),T_=hand(p,'throws');if(!(yield*both(d,p,g,POSE[d.kind][d.kind==='imp'?'beg':'tall'],T_,.50)))return false;const o=thing(m,k),l=gapTo(p,D)||1;o.scale.setScalar(1.3);const x0=p.x+(D.x-p.x)/l*.30,z0=p.z+(D.z-p.z)/l*.30,y0=p.o.g.position.y+1.18,y1=D.y+d.k.h*.62,T=.56;let up_=false;
    for(let t=0;t<T;t+=m.dt||.016){const u=t/T;o.position.set(x0+(D.x-x0)*u,y0+(y1-y0)*u+SN(u*Math.PI)*.62,z0+(D.z-z0)*u);o.rotation.z+=m.dt*11;if(u>.42&&!up_){up_=true;pose(d,d.kind==='snake'?POSE.snake.snap:POSE.imp.crouch,.08);jump(d,D.x,D.z,d.kind==='snake'?.06:.34,.34,{dust:0})}if(!with__(p,g)){give(m,o);return false}plays(p,T_,D);yield 0}
    d.w.head.add(o);o.position.set(...MOUTH[d.kind]);o.rotation.set(0,d.kind==='imp'?-1.571:0,0);return o}
  const crumbs=(d,c)=>{let n=0;return()=>{if((n-=d.mind.dt)<0){n=.24;const[x,z]=ahead(d,.45);art.spark(x,at(d).y+d.k.h*.45,z,c,1,1.1,.045)}}};
  const PLAYS={
    /* a carrot. And then another one, tomorrow */
    *imp(d,m,p,g){if(!(yield*both(d,p,g,POSE.imp.beg,'looks',rnd(1.2,2.4))))return;const o=yield*catches(d,p,g,'carrot');if(!o)return;const ok=yield*both(d,p,g,POSE.imp.gnaw,'looks',rnd(2,2.8),{each:crumbs(d,0xf08a34)});give(m,o);if(!ok)return;mark(d,'heart');yield*both(d,p,g,POSE.imp.wag,dice()<.6?'pets':'looks',1.9)},
    /* both of them have their hands full. Then she holds it up: what do you think? */
    *spider(d,m,p,g){if(!(yield*both(d,p,g,POSE.spider.knit,'sew',rnd(4,6.5),{eyes:null})))return;const o=thing(m,'knit');d.w.up.add(o);o.position.set(0,1.16,.56);let ok=yield*both(d,p,g,POSE.spider.show,'looks',1.5);if(ok){mark(p,'heart');ok=yield*both(d,p,g,POSE.spider.show,'claps',1.5)}give(m,o);if(ok)yield*both(d,p,g,POSE.spider.dance,'looks',1.9)},
    /* the oven needs a little help */
    *fire(d,m,p,g){const[x,z]=[RT.x*g.pal.see[0]+F.x*g.pal.see[1],RT.z*g.pal.see[0]+F.z*g.pal.see[1]],O={x,z},D=at(d);if(!(yield*both(d,p,g,POSE.fire.sit,'oven',rnd(2.8,3.8),{eyes:O})))return;let n=0;
      if(!(yield*both(d,p,g,POSE.fire.open,'looks',.6,{aim:way(D,O)})))return;for(let i=0;i<2;i++)if(!(yield*both(d,p,g,POSE.fire.puff,'looks',.62,{dur:.06,each(t){if(t>.10&&t<.5&&(n-=m.dt)<0){n=.035;const u=dice();art.spark(D.x+(x-D.x)*u,D.y+.72+.12*SN(u*3),D.z+(z-D.z)*u,any([0xffc04a,0xff8a2a,0xfff0b0]),1,.9,.06)}}})))return;
      m.aim=g.pal.yaw;if(!(yield*both(d,p,g,POSE.fire.cheer,'claps',1.5)))return;mark(d,'heart');yield*both(d,p,g,POSE.fire.sit,'oven',rnd(2.4,4),{eyes:O})},
    /* the wool is very soft. And then there's what is in it */
    *storm(d,m,p,g){if(!(yield*both(d,p,g,POSE.storm.graze,'sky2',rnd(2.5,4.5),{eyes:null})))return;if(!(yield*both(d,p,g,POSE.storm.chew,hand(p,'pets'),rnd(1.8,2.8))))return;pose(d,POSE.storm.shake,.05);float(p.x,p.z,1.9,'Bzzt!','#ffe88a');let n=0;if(!(yield*both(d,p,g,POSE.storm.shake,'zapped',1.6,{dur:.05,each(t){if(t<.8&&(n-=m.dt)<0){n=.09;const D=at(d);art.spark((D.x+p.x)/2+rnd(-.3,.3),rnd(.6,1.2)+D.y,(D.z+p.z)/2+rnd(-.3,.3),0xffe25a,2,2.6,.055)}}})))return;mark(d,'heart');yield*both(d,p,g,POSE.storm.chew,'looks',1.4)},
    /* where's the dark? There it is! */
    *dark(d,m,p,g){for(let i=0;i<2;i++){if(!(yield*both(d,p,g,POSE.dark.hide,'looks',rnd(1.1,2))))return;m.mood='wind';const ok=yield*both(d,p,g,POSE.dark.boo,'jumps',1.35,{dur:.1});m.mood=null;if(!ok)return;mark(d,'heart')}
      /* her turn */if(!(yield*both(d,p,g,POSE.dark.sway,'hides',1.9)))return;mark(d,'!');const D=at(d);jump(d,D.x,D.z,.16,.26);if(!(yield*both(d,p,g,POSE.dark.lump,'jumps',1.4)))return;yield*both(d,p,g,POSE.dark.sway,'looks',2)},
    /* they look after his grave. There isn't much to say */
    *boss(d,m,p,g){const[a,b]=g.pal.see,O={x:RT.x*a+F.x*b,z:RT.z*a+F.z*b};if(!(yield*both(d,p,g,POSE.boss.tend,'flower',rnd(4,6.5),{eyes:O,sees:O,aim:way(at(d),O)})))return;if(!(yield*both(d,p,g,POSE.boss.nod,'looks',1.5)))return;if(!(yield*both(d,p,g,POSE.boss.stand,'flower',rnd(2,3.5),{eyes:O,sees:O})))return;m.aim=g.pal.yaw;mark(d,'note');yield*both(d,p,g,POSE.boss.hum,'looks',2.6)},
    /* a good scratch, and then a nap. He stacks very quietly */
    *brute(d,m,p,g){if(!(yield*both(d,p,g,POSE.brute.sit,'pets',rnd(2.4,3.6),{dur:.5})))return;mark(d,'heart');if(!(yield*both(d,p,g,POSE.brute.belly,'looks',1.7)))return;if(!(yield*both(d,p,g,POSE.brute.yawn,'looks',2)))return;let n=.6;m.deaf=1;yield*both(d,p,g,POSE.brute.nap,'stack2',rnd(7,11),{dur:.8,eyes:null,each(){if((n-=m.dt)<0){n=1.5;mark(d,'z',1.1)}}});m.deaf=0},
    /* with her good plates */
    *hexer(d,m,p,g){const N_=3,o=Array.from({length:N_},()=>thing(m,'plate')),T0=rnd(5,7.5),drop_=dice()<.38?T0-.35:99;let fell=-1;const put=t=>{const D=at(d),s=SN(d.yaw),c=CS(d.yaw);o.forEach((q,i)=>{if(!q)return;const u=(t*.95+i/N_)%1,k=u<.5?u*2:(u-.5)*2,w=u<.5?1:-1,x=w*(.32-.64*k),y=.88+4*k*(1-k)*.95;q.position.set(D.x+c*x+s*.36,D.y+y,D.z-s*x+c*.36);q.rotation.set(.35,t*5+i,.2);if(t>drop_&&fell<0&&k>.45&&k<.55&&w>0)fell=i})};
      let ok=yield*both(d,p,g,POSE.hexer.juggle,'looks',T0,{each:put});
      if(ok&&drop_<99){/* oops */const q=o[fell<0?0:fell],D=at(d),x=q.position.x,z=q.position.z;let y=q.position.y,v=.6;for(;y>D.y+.03;y+=v*m.dt){v-=11*m.dt;q.position.y=y;q.rotation.x+=7*m.dt;o.forEach(e=>{if(e!==q)e.position.y=Math.max(D.y+.9,e.position.y-m.dt*.8)});plays(p,'looks',D);yield 0}
        for(let i=0;i<9;i++)art.spark(x,D.y+.08,z,i%3?0xfff8ec:0x7fa8d8,1,2.6,.06);float(x,z,.7,'Crash!','#fff1d9');mark(d,'!')}
      while(m.props.length)give(m,m.props[0]);if(!ok)return;
      if(drop_<99){if(!(yield*both(d,p,g,POSE.hexer.off,'oops',1.5,{dur:.1})))return;yield*both(d,p,g,POSE.hexer.laugh,'laughs',2)}
      else{if(!(yield*both(d,p,g,POSE.hexer.ta,'claps',1.1)))return;mark(p,'heart');yield*both(d,p,g,POSE.hexer.bow,'claps',1.5)}},
    /* he has something to say. And something to eat, in case that isn't enough */
    *snake(d,m,p,g){if(!(yield*both(d,p,g,POSE.snake.tall,'sorry',2.9,{dur:.4})))return;if(!(yield*both(d,p,g,POSE.snake.sway,'looks',1.5)))return;const o=yield*catches(d,p,g,'sausage');if(!o)return;const ok=yield*both(d,p,g,POSE.snake.tall,'looks',1.5);give(m,o);if(!ok)return;mark(d,'heart');yield*both(d,p,g,POSE.snake.sway,'looks',2.6)}};
  /* by itself. The last number: it's asleep */
  const ALONE={imp:[['sit',3,6],['lie',3,5],['nap',6,10,1],['beg',1.5,2.5]],spider:[['knit',4,7],['preen',3,5],['rest',6,10,1],['wait',3,5]],fire:[['sit',4,7],['cheer',1.2,1.6],['sit',3,6]],storm:[['graze',4,8],['loaf',6,10],['chew',2,4],['nap',7,11,1]],dark:[['stars',4,7],['lump',4,7],['sway',3,5],['nap',7,11,1]],boss:[['warm',4,7],['hum',3,6],['tilt',2.5,4],['stand',3,5]],brute:[['sit',4,7],['belly',2,3],['nap',8,14,1],['yawn',2,2]],hexer:[['sit',4,7],['wave',1.5,2],['jig',2.5,4],['off',2,4]],snake:[['bask',7,12],['sway',4,6],['nap',7,12,1],['tall',2,3]],knife:[['snip',0,0]]};
  function*alone(d,m,g){
    /* spotless manners, spotless hedges */
    if(d.kind==='knife'){pose(d,POSE.knife.snip);yield*keep_(rnd(2.6,4.4),.2,()=>{const[x,z]=ahead(d,rnd(.6,1));art.spark(x,rnd(.5,1.2),z,any(GRASS),1,1.5,.06)});yield*hold(d,POSE.knife.judge,rnd(1.8,2.8));if(dice()<.5)yield*hold(d,POSE.knife.dust,2.4);yield*hold(d,POSE.knife.nod,1);yield rnd(.3,1);return}
    const[k,a,b,z]=any(ALONE[d.kind]);if(z)yield*sleep(d,own(d,k),rnd(a,b),.7);else yield*hold(d,own(d,k),rnd(a,b),.5);pose(d,null);yield rnd(.3,.9)}
  /* over to its spot, around whatever is in between */
  function*thereBy(d,g){const m=d.mind,D=at(d),v=gapTo(D,g)>4?m.N.walk*1.7:m.N.walk,l=gapTo(D,g)>2.5&&TRAIL.way(D.x,D.z,g.x*RT.x+g.z*RT.z,g.x*F.x+g.z*F.z);if(l)for(const q of l.slice(0,-1))if(gapTo(D,q)>.7)yield*go(d,q.x,q.z,v,.5,12);yield*go(d,g.x,g.z,v,.16,12)}
  /* its day: back to its spot, and then whatever comes to mind */
  function*inTown(d,m,g){const S=g.pal,D=at(d),p=S.w&&TOWN.folk.find(o=>o.kind===S.w);if(gapTo(D,g)>.28)yield*thereBy(d,g);yield*face_(d,S.yaw,1.6);
    if(p&&PLAYS[d.kind]&&with__(p,g)&&dice()<.82)yield*PLAYS[d.kind](d,m,p,g);else yield*alone(d,m,g);m.aim=S.yaw;pose(d,null,.3);yield rnd(.3,1)}
  const HELLO={imp:'wag',spider:'preen',fire:'wave',storm:'stare',dark:'sway',boss:'bow',brute:'huff',hexer:'bow',snake:'sway',knife:'bow'};
  /* she's back! */
  function*hello(d){const m=d.mind,H=her();pose(d,null,.2);peek(d,H,5);m.aim=way(at(d),H);if(dice()<.5)mark(d,'heart');yield .2;yield*hold(d,own(d,HELLO[d.kind]),rnd(1.5,2.2))}
  /* ================= what floats over their heads ================= */
  const INKED='#251b38';
  function draw(dt){for(let i=marks.length;i--;){const q=marks[i],T0=q.k==='z'?1.9:1.25;q.t+=dt;const d=q.d,p=d.g?d.g.position:d;if(q.t>T0||d.g&&(!d.mind||d.mad&&q.k!=='!')){marks.splice(i,1);continue}
      const u=q.t/T0,h=d.g?(d.k.h*d.g.scale.x*(d.mind.deaf>=1?.72:1.02)):d.o?1.66:.75,[X,Y]=onScreen(p.x,(room&&p.y!==undefined?p.y:ground(p.x,p.z))+h,p.z);if(X<-30||Y<-30||X>cw+30||Y>ch+30)continue;const s=q.s*(q.k==='z'?.7+.5*u:Math.min(1,.4+q.t*6)),x=X+q.x*60+(q.k==='z'||q.k==='note'?SN(q.t*3+q.x*20)*5+u*9:0),y=Y-6-u*(q.k==='z'?32:q.k==='!'||q.k==='?'?9:20);
      ctx.save();ctx.globalAlpha=Math.min(1,q.t*8)*Math.min(1,(1-u)*3);ctx.translate(x,y);ctx.scale(s,s);ctx.lineJoin=ctx.lineCap='round';
      if(q.k==='z'||q.k==='!'||q.k==='?')words(q.k,0,0,'700 21px '+TITLE,q.k==='z'?'#dcd2ff':'#fff1d9');
      else{const go_=(c)=>{ctx.lineWidth=5;ctx.strokeStyle=INKED;ctx.stroke();ctx.fillStyle=c;ctx.fill()};ctx.beginPath();
        if(q.k==='heart'){ctx.moveTo(0,7);ctx.bezierCurveTo(-12,-1,-7,-10,0,-4);ctx.bezierCurveTo(7,-10,12,-1,0,7);go_('#ff7f9d')}
        else if(q.k==='note'){ctx.ellipse(-3,6,4.2,3.2,-.4,0,6.283);ctx.moveTo(.8,5);ctx.lineTo(.8,-8);ctx.quadraticCurveTo(6,-6,7,-1);ctx.quadraticCurveTo(4,-4,2.6,-4);ctx.lineTo(2.6,5);ctx.closePath();go_('#ffe0a0')}
        else if(q.k==='star'){for(let k=0;k<10;k++){const a=k*.6283+q.t*3,r=k%2?3.6:8.4;ctx.lineTo(SN(a)*r,-CS(a)*r)}ctx.closePath();go_('#ffe08a')}
        else if(q.k==='fish'){ctx.moveTo(-9,0);ctx.quadraticCurveTo(-2,-7.5,5,0);ctx.lineTo(10,-4.5);ctx.lineTo(10,4.5);ctx.lineTo(5,0);ctx.quadraticCurveTo(-2,7.5,-9,0);ctx.closePath();go_('#8fd0f0');ctx.beginPath();ctx.arc(-4.5,-1,1.1,0,6.283);ctx.fillStyle=INKED;ctx.fill()}}
      ctx.restore()}}
  /* ================= too much fear ================= */
  /* it runs about, lashes out at nothing, and in between it just stands there and shakes. It isn't angry. It is scared out of its mind */
  function*fury(d,m,g){const S=m.den||g.fear||g,wide=d.easy?1.8:2.6;for(;;){for(let i=0,n=1+(dice()*2.2|0);i<n;i++){let q=null;for(let j=0;j<8&&!q;j++){const a=dice()*6.283,l=rnd(wide*.35,wide),x=S.x+SN(a)*l,z=S.z+CS(a)*l;if(free(x,z,d.r+.1)&&gapTo(at(d),{x,z})>1.2)q={x,z}}if(q)yield*go(d,q.x,q.z,m.N.run*.85,.4,2)}
      for(let i=0,n=1+(dice()*2|0);i<n;i++){m.aim=d.yaw+rnd(-1.8,1.8);m.mood='wind';yield rnd(.45,.8);m.mood=null;const p=at(d),[x,z]=ahead(d,.5);if(d.kind!=='dark')show(d.kind==='imp'||d.kind==='snake'||d.kind==='knife'?'cut':d.kind,'c',x,z,0,d.r+.55,d.r+.55,.1);for(let k=0;k<3;k++)puff(x,z,rnd(-1.4,1.4),rnd(-1.4,1.4));drop(x,.3,z,3,GRASS,1.8);knock(d,8);yield rnd(.25,.5)}
      yield*hold(d,POSE[d.kind].panic,rnd(1.3,2.6),.18)}}
  /* its friends don't know what to do. They keep away from it, and look over */
  function*worry(d,m,g){const e=others(d).find(o=>o.fear);if(!e)return;const q=gapTo(at(d),at(e));if(q<5.5){const o=exit_(d,at(e),rnd(3,5));yield*go(d,o.x,o.z,m.N.run*.8,.5,4)}m.aim=way(at(d),at(e));peek(d,at(e),4);pose(d,d.kind==='hexer'?POSE.hexer.sneak:own(d,COWER[d.kind]));yield rnd(1.6,3.4);if(dice()<.5)mark(d,'?');yield rnd(.4,1)}
  /* the smoke is off. Where was it? What happened? Oh. It's you */
  function*thanks(d){const m=d.mind,H=her(),K=POSE[d.kind];m.aim=way(at(d),H);peek(d,H,9);yield*hold(d,K.shake||shudder,.75,.1);yield*hold(d,null,.35);mark(d,'?');yield .75;m.aim=way(at(d),H);mark(d,'heart');yield .3;if(MILL.mine(d))yield*tidy(d);
    let near=false;for(let t=0;t<(owns(d.kind)?3.4:0)&&!me.down&&!trip&&!trouble(at(d),14);t+=m.dt){const q=gapTo(at(d),H);if(q>9)break;if(q<d.r+.95){near=true;break}send(d,H.x,H.z,m.N.walk*1.9,d.r+.7);yield 0}m.go=null;m.aim=way(at(d),H);
    /* the ones that are like that hug her right away. The others say it in their own way */
    if(TUTOR.tale.fetches(d,true))yield*TUTOR.tale.brings(d);
    if(!owns(d.kind)&&TUTOR.tale.offers(d)){yield*offer(d);yield*hold(d,K.thanks,1.6)}else if(near&&HUGGERS[d.kind]&&HUG.from(d)){while(HUG.with(d))yield 0}else yield*hold(d,K.thanks,1.9);
    yield .3;yield*goBack(d)}
  const HUGGERS={fire:1,imp:1,hexer:1,brute:1};
  /* home, to its friends. They have been worried */
  function*goBack(d){const m=d.mind,g=m.g;if(g.pal&&!g.pal.own)return;pose(d,null);m.aim=null;if(gapTo(at(d),g)>g.R*.6)yield*go(d,g.x+rnd(-2,2),g.z+rnd(-2,2),m.N.walk*1.5,1,24);const o=others(d).filter(e=>!e.mind.busy&&!e.fear).sort((a,b)=>gapTo(at(a),at(d))-gapTo(at(b),at(d)))[0];if(!o)return;if(gapTo(at(o),at(d))>2.4)yield*go(d,at(o).x,at(o).z,m.N.walk*1.5,o.r+d.r+.5,8);m.aim=way(at(d),at(o));peek(d,at(o),2);peek(o,at(d),2);mark(o,'heart');yield .7;mark(d,'heart');yield .8}
  /* it's calm again, and there's none like it with her yet. It would come along. How long it stays there: a while, but not if she walks off */
  function*offer(d,hugged){const m=d.mind,H=her(),p=at(d),K=POSE[d.kind],look={imp:K.wag,fire:K.open,hexer:K.wave,brute:K.sit,snake:K.sway,spider:K.wait,knife:K.stand,dark:K.sway,storm:K.stare,boss:K.tilt,cherub:K.ask}[d.kind];
    d.offer=1;d.hugged=hugged?1:0;pose(d,look,.35);let left=TUTOR.no('circle')?40:16,far=0;while(left>0&&far<1.2&&!owns(d.kind)&&sv.vow!==d.kind){
      /* she hugs it first, and it goes on asking after that */
      if(HUG.with(d)){let on=0;pose(d,null,.25);m.go=null;peek(d,H,9);while(HUG.with(d)){const q=gapTo(p,H);on=on||HUG.on();if(HUG.on())m.go=null;else{m.aim=way(p,H);if(q>d.r+.62)send(d,H.x,H.z,q>4?m.N.run*.7:m.N.walk*1.7,d.r+.5);else m.go=null}yield 0}if(on)d.hugged=1;far=0;left=Math.max(left,16);yield .2;pose(d,look,.35);continue}
      /* that wasn't quite a circle. It gives her time */if(d.tried){d.tried=0;left=Math.max(left,16)}const q=gapTo(p,H);m.aim=way(p,H);peek(d,H,3);/* nobody asks while there's still somebody after her */if(!unrest()&&!me.down&&!SEES.who)left-=m.dt;far=q>10||me.down?far+m.dt:0;
      /* a little closer, so you see that it means her */if(q>d.r+2.3&&q<8&&!unrest()){pose(d,null,.2);send(d,H.x,H.z,m.N.walk*1.5,d.r+1.7)}else{m.go=null;pose(d,look,.3)}yield 0}
    m.go=null;d.offer=0;pose(d,null,.3)}
  /* the mill's Spider sees what it has done. In it all comes, web by web, until it's a ball of silk. The sacks go next to the door and the wheel turns again. Then it looks at her sleeve. There's a hole in it. It clicks its tongue, and sews it up */
  function*tidy(d){const m=d.mind,p=at(d),H=her(),K=POSE.spider,hub=MILL.hub,Q=MILL.CORNER;
    peek(d,{x:hub.x,z:hub.z,tip:-.2},20);pose(d,null,.2);yield*face_(d,way(p,hub),.7);mark(d,'!');yield .55;MILL.show(1);
    const off=()=>!MILL.mine(d);if(off())return;
    if(gapTo(p,Q)>.5)yield*go(d,Q.x,Q.z,gapTo(p,Q)>4?m.N.run*1.2:2.9,.4,8);
    yield*face_(d,way(p,hub),.6);if(off())return;MILL.start();
    for(const i of[1,2,0]){m.aim=way(p,i===2?{x:p.x+RT.x*2+F.x*1.5,z:p.z+RT.z*2+F.z*1.5}:hub);pose(d,K.mend,.16);yield .2;if(off())return;MILL.reel(i);while(MILL.busy()&&!off())yield 0;yield .1}
    /* and there it goes */
    m.aim=way(p,hub);pose(d,K.show,.3);TUTOR.tale.sewn(.5);yield 2.4;MILL.show(2);peek(d,H,20);
    /* to her, and around whatever is in between */for(let t=0,via=null,w_=0;t<9&&!off();t+=m.dt){const q=gapTo(p,H);m.aim=way(p,H);if(q<d.r+1.15||q>18||me.down||trip||room)break;if((w_-=m.dt)<=0){w_=.5;const l=TRAIL.around(p.x,p.z,H.x,H.z);via=l&&l.length?l[0]:null}if(via&&Math.hypot(via[0]-p.x,via[1]-p.z)>.5)send(d,via[0],via[1],m.N.run*1.15,.3);else send(d,H.x,H.z,q>3?m.N.run*1.15:m.N.walk*2.2,d.r+.95);yield 0}
    m.go=null;m.aim=way(p,H);if(off()){pose(d,null);return}yield .35;const near=()=>gapTo(p,H)<d.r+2.4&&!me.down&&!room&&!trip;if(near()){peek(d,H,20);pose(d,K.crouch,.2);yield .5;yield*hold(d,shudder,.35,.06);SND.play('tap',{x:p.x,z:p.z,r:1.5,gap:0});SND.play('tap',{x:p.x,z:p.z,r:1.38,at:.17,gap:0});yield .45;TUTOR.tale.sewn(1);pose(d,K.mend,.16);MILL.sews(1);for(let t=0;t<2.2&&near()&&!off();t+=m.dt){m.aim=way(p,H);yield 0}MILL.sews(0);if(near()){mark(d,'heart');SND.play('got',{i:2,v:.7});for(let i=0;i<5;i++)art.spark(H.x,H.y+.8,H.z,0xe3d6ff,1,1.5,.05)}}pose(d,null,.3);MILL.stop(d);TUTOR.tale.sewn(2);yield .5}
  /* the circle is closed */
  function*vow(d){const m=d.mind,H=her(),p=at(d);peek(d,H,30);m.aim=way(p,H);pose(d,null,.25);mark(d,'heart');yield .25;
    /* a hug, unless they've just had one. She may still be in the middle of a roll or a spell */
    if(!d.hugged){for(let t=0;t<1.4&&!HUG.ask(d,'wild',1);t+=m.dt)yield 0;
      while(HUG.with(d)&&!HUG.on()){const q=gapTo(p,H);m.aim=way(p,H);if(q>d.r+1.1)send(d,H.x,H.z,q>4?m.N.run*.6:m.N.walk*1.5,d.r+.9);else m.go=null;yield 0}
      m.go=null;while(HUG.with(d))yield 0}
    /* a step back, facing her */
    pose(d,null,.25);yield .1;const w=way(H,p),b=[0,.45,-.45,.9,-.9,1.4,-1.4].map(o=>w+o).find(b=>free(p.x+SN(b)*.5,p.z+CS(b)*.5,d.r)&&free(p.x+SN(b),p.z+CS(b),d.r));
    if(b!==undefined)for(let t=0;t<.55;t+=m.dt){const v=SN(Math.min(1,t/.55)*Math.PI)*2.7;m.slip=[SN(b)*v,CS(b)*v];m.aim=way(p,H);yield 0}
    m.slip=null;m.aim=way(p,H);yield .3;if(MILL.mine(d))yield*tidy(d);
    pose(d,POSE[d.kind].thanks,.3);d.bye=.8;yield 9}
  /* from here on it's hers, even if the page is closed in the middle of the hug: then it waits at the coven */
  function vow_(d){d.offer=0;d.vow=1;sv.vow=d.kind;keep();d.mind.was=false;start(d,vow(d),4)}
  function freed_(d){const h=d.mind.h;if(!sv.met.includes(d.kind)){sv.met.push(d.kind);keep();fearT=0;newPage(d)}h.friend=true;TUTOR.tale.helped(d);eased(h,1);d.mind.was=false;start(d,thanks(d),3)}
  /* it doesn't forget who helped it */
  function*greet(d){const m=d.mind,H=her();peek(d,H,9);m.aim=way(at(d),H);mark(d,'heart');pose(d,d.kind==='imp'?POSE.imp.wag:null);yield .4;pose(d,null);for(let t=0;t<5;t+=m.dt){const q=gapTo(at(d),H);if(q<1.6||gapTo(at(d),m.g)>m.g.R+8)break;send(d,H.x,H.z,q>3.5?m.N.run*.8:m.N.walk*1.6,1.35);yield 0}m.go=null;m.aim=way(at(d),H);yield*hold(d,POSE[d.kind].thanks,1.9)}
  /* she wants to hug it: it comes to her. The shy ones need a moment */
  function*invited(d){const m=d.mind,H=her(),shy=SHY[d.kind]||0;m.go=null;peek(d,H,12);m.aim=way(at(d),H);pose(d,null);yield .12+shy;if(shy)mark(d,'heart');while(HUG.with(d)&&!HUG.on()){const q=gapTo(at(d),H);m.aim=way(at(d),H);if(q>d.r+.62)send(d,H.x,H.z,q>4?m.N.run*.7:m.N.walk*(shy?1.2:1.7),d.r+.5);else m.go=null;yield 0}m.go=null;const hug=HUG.with(d);while(HUG.with(d))yield 0;pose(d,null);yield .35;
    /* there's none like it with her yet, so it would come along */if(hug&&!owns(d.kind)&&TUTOR.tale.offers(d))yield*offer(d,1);else if(hug)TUTOR.tale.whyNot(d);
    yield*hold(d,POSE[d.kind].thanks,1.5);yield*goBack(d)}
  const SHY={cherub:.2,dark:.9,boss:.8,spider:.7,snake:.5,storm:.35,knife:.2,brute:.3};
  function invite(d){if(d.mind.play)stop(d.mind.g);if(d.mind.deaf>=1)mark(d,'!');start(d,invited(d),3)}
  /* ---- the ones at home and the one that comes along can hold a pose too ---- */
  function wear(o){if(!o.mind){limbsOf(o);o.mind={pose:null,pt:9,pd:.3,idle:false,eye:null,ey:0,ex:0,deaf:0,air:0,flame:0,v:0,leap:null,N:NATURE[o.kind]||NATURE.brute}}return o.mind}
  const shudder=(s,t)=>{const k=Math.max(0,1-t/.75);s('up',0,SN(t*42)*.10*k,0);s('head',0,SN(t*42+1)*.16*k,-SN(t*42+.7)*.18*k);return 1};

  return{offer,PLAYS,alone,do:{go,face:face_,leap,hold,send,jump},peek,live,dress,undress,leave,settle,away,moveIn,hit,calmed,gone:gone_,nudge,step,draw,marks,POSE,HABIT,MEET,PLAY,oops,start,quit,stop,pose,mates,begin,mark,wear,invite,freed:freed_,vow:vow_}})();
/* hit one and it fights back. Its friends decide for themselves, see hit() above */
function wake(d){const first=!d.mad&&d.mind;for(const o of demons)if((o===d||o.pack===d.pack&&!o.mind&&!d.mind)&&!o.dead&&!o.mad){o.mad=true;o.wait=.4+Math.random()*.7;SND.play(o.kind+'.mad',{x:o.g.position.x,z:o.g.position.z,far:28,gap:.3});float(o.g.position.x,o.g.position.z,o.k.h+.3,'!','#ff7d9a')}if(first)WILD.hit(d)}
/* two of them: two thirds of their health each. Three: half of it. d.whole: how much it can take on its own, d.many: with how many it has been at her so far */
function thin(d,n){const full=d.whole||(d.whole=d.max),m=Math.min(full,d.k.hp*T.ehp*(n>2?T.crowd:(1+2*T.crowd)/3));d.many=n;if(m<d.max){d.hp*=m/d.max;d.max=m}}
/* and each one that goes down while the others go on makes her spells ready sooner, so the next Blast is there right away. It flies over to her */
const gifts=[];
function giveBack(d,m=T.back){if(m>0)for(let i=0;i<7;i++)gifts.push({x:d.g.position.x,y:d.g.position.y+d.k.h*.6,z:d.g.position.z,t:-i*.07,a:i*2.4,n:m/7})}
function giftStep(dt){for(let i=gifts.length;i--;){const g=gifts[i],h=P.position;g.t+=dt/.5;if(g.t<0)continue;const u=Math.min(1,g.t),k=u*u*(3-2*u),w=Math.sin(u*Math.PI)*.75;
  if(dice()<dt*48)art.spark(g.x+(h.x-g.x)*k+Math.sin(g.a)*w,g.y+(h.y+1.05-g.y)*k+w*.8,g.z+(h.z-g.z)*k+Math.cos(g.a)*w,i%2?0x9fb2ff:0xd8ddff,1,.4,.095);
  if(u>=1){gifts.splice(i,1);SND.play('gift',{v:.7,gap:.05});if(!me.down)for(let k=0;k<4;k++)me.cd[k]=Math.max(0,me.cd[k]-g.n);art.spark(h.x,h.y+1.05,h.z,0xc3ceff,2,1.5,.06)}}}
function harm(d,n){if(d.dead||d.stun)return;const v=d.venom>0;if(v)n*=1.3;if(d.god&&d.god.take){n*=d.god.take();if(n<.5)return}d.hp-=n;d.flash=.12;SND.play(d.kind+'.hurt',{x:d.g.position.x,z:d.g.position.z,far:26,v:n>20?.9:.55,gap:.5,at:.03});/* what comes off it is fear, so the number has that color */float(d.g.position.x,d.g.position.z,d.k.h+.35,'-'+Math.max(1,Math.round(n)),d.god?'#ffd873':FEAR.num);{/* next to the bar, where it covers neither that nor the name. The next one right after it goes a little lower */const f=floats[floats.length-1];d.nth=now2-(d.hitT||0)<.3?(d.nth||0)+1:0;d.hitT=now2;f.ox=(d.kind==='boss'?40:28)+19+d.nth*7;f.oy=d.nth*15;f.vx=14}if(d.fear&&!d.god)knock(d,n);wake(d);
  if(d.god){if(d.hp<=0){d.hp=0;if(d.god.out)d.god.out()}}else if(d.hp<=0)stun(d);else if(d.fear&&!d.rage&&!d.easy&&d.hp<=d.max*T.rage&&/* only the last one goes wild */!demons.some(o=>o!==d&&o.mad&&!o.dead&&!o.stun))enrage(d)}
function nearest(r,any){let b=null,bd=r;for(const d of demons){if(d.dead||d.stun||!d.mad&&!(any&&d.fear))continue;const q=dist2(d.g.position,P.position);if(q<bd){bd=q;b=d}}return b}
const HARD=1.5,LAST=32;
function wound(n){const a=Math.min(n,Math.max(0,me.hp-LAST));me.hp-=a+(n-a)/T.last}
/* k: how bad it is, 0 at 42 and 1 at 12. The heart goes faster, with every beat it gets darker around the edges, the colors go, and she drags one leg */
const LOW={k:0,ph:0,beat:0,
  step(dt){const to=me.down>0?1:Math.max(0,Math.min(1,(42-me.hp)/30));this.k+=(to-this.k)*(1-Math.exp(-(to>this.k?9:2)*dt));if(this.k<.004)this.k=0;
    this.ph=this.k?(this.ph+dt*(1.05+.8*this.k))%1:0;const b=(t,w)=>{const x=(this.ph-t)/w;return x<0?0:x*Math.exp(1-x)};this.beat=this.k?Math.min(1,b(0,.07)+.65*b(.25,.07)):0;art.U.uLow.value=this.k*.7},
  draw(){const e=$('low'),k=this.k;if(!k){if(!e.hidden){e.hidden=true;$('hp').nextElementSibling.style.transform=''}return}e.hidden=false;e.style.opacity=(Math.min(1,k*1.5)*(lazy.matches?.7:.52+.48*this.beat)).toFixed(3);$('hp').nextElementSibling.style.transform=`scale(${(1+.38*k*this.beat).toFixed(3)})`}};
function hurt(n,quick){
  if(dg||me.down||me.inv>(quick?.1:0)||busy())return;
  if(me.ward>0){me.ward=0;me.inv=.4;SND.play('ward.hit');float(P.position.x,P.position.z,1.9,'Blocked','#7fd4ff');return}
  if(guard())return;
  n*=HARD*T.edmg*TUTOR.soft;wound(n);me.inv=.55;me.hit=1;SND.play('hurt');SND.play('witch.ow',{at:.04,v:.9});float(P.position.x,P.position.z,1.9,'-'+Math.round(n),'#ff8f9f');
  fall()}
function fall(){if(me.hp<=0){if(MERCY.saves()){SND.play('mercy');return}me.hp=0;me.down=1.8;SND.play('down');SND.play('fall',{at:.32});if(me.hum)me.hum.stop();me.cast=0;target=null;if(!TUTOR.down())say('Everything goes dark…',3)}}
function deny(i,why){me.bad[i]=.35;SND.play('deny',{gap:.25});float(P.position.x,P.position.z,1.9,why,'#fff1d9')}
/* Frost: the cold slows a devil down. A snowflake of ice spreads on the ground under it, and now and then a flake comes off it.
   flake: the sign itself, only lines. The one on the wheel is the same */
const flake=(x,X,Y,R,forks=[.52])=>{for(let k=0;k<6;k++){const a=k*Math.PI/3,u=Math.sin(a),v=-Math.cos(a),at=(r,q)=>[X+(u*r-v*q)*R,Y+(v*r+u*q)*R];x.moveTo(X,Y);x.lineTo(...at(1,0));for(const f of forks)for(const s of[-1,1]){x.moveTo(...at(f,0));x.lineTo(...at(f+.34,s*.31))}}};
const COLD=(()=>{const all=[];let map=null;
  const ice=()=>{const n=128,c=document.createElement('canvas');c.width=c.height=n;const x=c.getContext('2d'),m=n/2,g=x.createRadialGradient(m,m,0,m,m,m);g.addColorStop(0,'rgba(190,236,255,.62)');g.addColorStop(.55,'rgba(170,226,252,.34)');g.addColorStop(1,'rgba(160,220,250,0)');x.fillStyle=g;x.fillRect(0,0,n,n);x.lineCap='round';for(const[w,s]of[[11,'rgba(118,200,238,.85)'],[5.5,'#f6fdff']]){x.lineWidth=w;x.strokeStyle=s;x.beginPath();flake(x,m,m,m*.86,[.24,.54]);x.stroke()}return new THREE.CanvasTexture(c)};
  return{
    on(d){d.cold=true;const p=d.g.position;art.spark(p.x,d.k.h*.55,p.z,0xffffff,7,2.6,.055);let q=all.find(q=>q.d===d);if(q){q.left=d.slow;return}
      q=all.find(q=>!q.d);if(!q){const m=new THREE.Mesh(new THREE.PlaneGeometry(1,1).rotateX(-Math.PI/2),new THREE.MeshBasicMaterial({map:map||(map=ice()),transparent:true,depthWrite:false}));m.rotation.y=.7854;m.renderOrder=2;scene.add(m);all.push(q={m})}q.d=d;q.left=d.slow;q.k=q.n=0},
    step(dt){for(const q of all){const d=q.d;if(!d)continue;q.left-=dt;const p=d.g.position,cold=d.cold&&q.left>0&&d.slow>0&&!d.stun&&!d.dead&&d.g.visible;q.k+=((cold?Math.min(1,q.left/.5):0)-q.k)*(1-Math.exp(-13*dt));
      if(!cold){d.cold=false;if(q.k<.03){q.m.visible=false;q.d=null;continue}}
      const s=(d.r+.56)*2*(.6+.4*q.k);q.m.visible=true;q.m.position.set(p.x,ground(p.x,p.z)+.05,p.z);q.m.scale.set(s,1,s);q.m.material.opacity=q.k*.74;
      if(cold&&(q.n-=dt)<0){q.n=.24;art.spark(p.x,p.y+d.k.h*.55,p.z,0xf2fbff,1,1.1,.04)}}},
    /* the ball leaves a few flakes behind */
    trail(s,dt){if((s.n=(s.n||0)-dt)<0){s.n=.045;const p=s.o.position;art.spark(p.x,p.y,p.z,0xeafaff,1,.5,.036)}}}})();
const SPELL={bolt:0x8f6dff,blast:0xff7a1c,frost:0x6fd0ff,chex:0x2fd0b4,cburn:0xff9524,cweb:0xf3e2c8};
function shoot(kind,d,from){const o=art.orb(SPELL[kind],kind==='blast'?.8:.5),q=from||P.position;SND.play({chex:'hit.hexer',cburn:'torch',cweb:'hit.web'}[kind]||kind,{x:q.x,z:q.z,v:from?.6:1});
  o.position.set(q.x,.9,q.z);shots.push({o,kind,d});if(!from)me.face=.3}
/* is she in a fight? Something is after her, or she has locked on to one. left: the compass stays a moment longer, so it doesn't flicker. k: how much of it you see */
const DUEL={left:0,k:0,
  get on(){return !!target&&!target.dead&&!target.stun||demons.some(d=>d.mad&&!d.dead&&!d.stun)},
  step(dt){this.left=this.on?.8:Math.max(0,this.left-dt)},
  show(dt){const to=this.left>0||this.on?1:0;this.k=dt>0?Math.max(0,Math.min(1,this.k+(to?dt/.16:-dt/.35))):to;return this.k}};
/* the story waits for a swipe, in any direction: see sweeps there */
function cast(i){if(TUTOR.tale.sweeps(i))return;
  /* no fight, no magic: no bubble in the middle of the village because a finger slipped */
  if(!DUEL.on)return;
  if(SEES.who){if(!me.down&&!TALK.talks())SEES.no(i);return}
  if(stag.t>0){stag.next=[i,now2];return}
  if(me.down||me.cast>0||dg||TALK.talks()||TUTOR.no('s'+i)||TUTOR.holds)return;
  if(me.cd[i]>0){if(me.cd[i]<.38){me.soon=[i,now2];return}return deny(i,'Not ready')}
  if(i===2){me.cd[2]=T.k2;me.ward=5;SND.play('ward');return}
  if(!target)target=nearest(RANGE,1);
  if(!target)return deny(i,'Too far');
  if(dist2(target.g.position,P.position)>RANGE)return deny(i,'Too far');
  if(i===1){me.cast=.7;me.hum=SND.play('charge');return}
  me.cd[i]=T['k'+i];shoot(i===0?'bolt':'frost',target)}
/* its bar was empty, and she hits it anyway. It cries and makes itself small, and new fear grows on it */
function again(d){const p=d.g.position;d.cry=1.5;d.flash=.12;d.rage=0;SND.play(d.kind+'.hurt',{x:p.x,z:p.z,far:28,v:1.15,r:1.16,gap:0});WILD.mark(d,'!');say('It’s calm now. Hitting it would only scare it again.',4)}
function cryStep(d,dt){const p=d.g.position;d.cry-=dt;d.hp=Math.min(d.max*.25,d.hp+d.max*.25*dt/1.3);if(dice()<26*dt){const s=dice()<.5?-1:1;art.spark(p.x+RT.x*s*d.r*.5-F.x*d.r*.5,p.y+d.k.h*.62,p.z+RT.z*s*d.r*.5-F.z*d.r*.5,0x9fdcff,1,1.5,.05)}
  if(d.cry<=0){d.cry=0;d.stun=false;d.b.rotation.z=0;d.mad=false;wake(d);d.wait=.7}}
function land(s){const d=s.d,p=d.g.position;if(s.again){if(d.stun&&!d.bye&&!(d.cry>0))again(d);return}SND.play({chex:'hit.hexer',cburn:'hit.fire',cweb:'hit.web'}[s.kind]||s.kind+'.hit',{x:p.x,z:p.z,v:s.kind[0]==='c'?.6:1,far:30});art.spark(p.x,d.k.h*.55,p.z,SPELL[s.kind],s.kind==='blast'?12:6,3.2,.075);
  if(s.kind==='bolt')harm(d,T.d0);
  else if(s.kind==='chex'){d.slow=Math.max(d.slow,3);harm(d,8)}
  else if(s.kind==='cburn'){d.burn=4;d.burnT=.4}
  else if(s.kind==='cweb'){d.held=2.6;snag(d);show('web','c',p.x,p.z,0,d.r+.8,d.r+.8,.1);float(p.x,p.z,d.k.h,'Stuck','#fff1d9')}
  else if(s.kind==='frost'){d.slow=4;COLD.on(d);harm(d,4)}
  else{for(const o of demons)if(!o.dead&&o!==d&&o.mad&&dist2(o.g.position,p)<1.8)harm(o,T.d1*.5);
    for(let i=0;i<8;i++)puff(p.x,p.z,Math.sin(i*.785)*2.5,Math.cos(i*.785)*2.5);harm(d,T.d1)}
  /* your spell landed: Knives adds a cut */
  if(pet&&pet.kind==='knife'&&pet.cd<=0&&pet.mode==='follow'&&!d.dead&&!d.stun&&(s.kind==='bolt'||s.kind==='blast'||s.kind==='frost')){pet.mode='wind';pet.t=.14;pet.foe=d}}

const bubble=art.shield(1.12,0x62c8f5);bubble.position.y=.88;bubble.visible=false;P.add(bubble);
const ring=art.lockRing();ring.position.y=.045;ring.visible=false;scene.add(ring);
const charge=art.orb(0xff7a1c,.5);charge.position.set(0,1.02,.62);charge.visible=false;rig.add(charge);
function turn(a,b,k){let f=b-a;f=Math.atan2(Math.sin(f),Math.cos(f));return a+f*k}

function combat(dt){
  if(sayT>0){sayT-=dt;if(sayT<=0)tipEl.classList.add('gone')}MIND.step(dt);
  for(let i=0;i<4;i++){me.cd[i]=Math.max(0,me.cd[i]-dt*(SIPS.on('quick')?2:1));me.bad[i]=Math.max(0,me.bad[i]-dt)}
  if(me.soon){const[i,t]=me.soon;if(now2-t>.6||me.down)me.soon=null;else if(me.cd[i]<=0){me.soon=null;cast(i)}}
  me.inv=Math.max(0,me.inv-dt);me.ward=Math.max(0,me.ward-dt);if(me.web<=0)me.web=0;me.face=Math.max(0,me.face-dt);me.hit=Math.max(0,me.hit-dt*2.5);
  if(me.down>0){me.down=Math.max(.01,me.down-dt);if(me.down<.3&&!TUTOR.up())travel(()=>{TUTOR.next();me.down=0;me.hp=100;me.cd.fill(0);me.ward=0;st.v=100;if(!TUTOR.tale.found())goHome()})}
  const foes=demons.reduce((n,d)=>n+(d.mad&&!d.dead&&!d.stun?1:0),0),fighting=foes>0;DUEL.step(dt);giftStep(dt);
  if(foes>1)for(const d of demons)if(d.mad&&!d.dead&&!d.stun&&(d.many||1)<Math.min(3,foes))thin(d,Math.min(3,foes));
  if(!fighting&&!me.down)me.hp=Math.min(100,me.hp+8*dt);LOW.step(dt);
  if(target&&(target.dead||dist2(target.g.position,P.position)>LEASH))target=null;
  if(me.cast>0){me.cast-=dt;me.face=.2;
    if(!target)me.cast=0;
    else if(me.cast<=0){me.cast=0;me.cd[1]=T.k1;shoot('blast',target)}}
  /* locked on: face the target, except mid-roll or sprinting. Casting turns her to it for a moment either way */
  if(target&&!dg&&!me.down&&(!running||me.face>0)){yaw=turn(yaw,Math.atan2(target.g.position.x-P.position.x,target.g.position.z-P.position.z),1-Math.exp(-(me.face>0?22:14)*dt));rig.rotation.y=yaw}
  roll.rotation.z=me.down?Math.min(1,(1.8-me.down)*4)*1.45:TUTOR.tale.lies*1.45;
  bubble.visible=me.ward>0;bubble.rotation.y+=dt;bubble.material.uniforms.a.value=me.ward<1?.35+.65*Math.abs(Math.sin(me.ward*12)):1;
  charge.visible=me.cast>0;charge.scale.setScalar(.2+(1-me.cast/.7)*.62);if(me.cast>0&&Math.random()<30*dt)art.spark(P.position.x+Math.sin(yaw)*.62,P.position.y+1.02,P.position.z+Math.cos(yaw)*.62,SPELL.blast,1,1.4,.05);

  readHer(dt);
  const half=share(.5,dt);
  for(const d of demons)try{
    if(d.mind)WILD.undress(d);
    if(d.dead>0){d.dead-=dt;if(d.dead<=0){d.dead=0;reset(d)}continue}
    if(d.bye>0){bindStep(d,dt);continue}
    if(d.stun){stunStep(d,dt);continue}
    const p=d.g.position,gap=dist2(p,P.position);d.slow=Math.max(0,d.slow-dt);d.flash=Math.max(0,d.flash-dt);
    const q=dt*(d.slow>0?.5:1);
    if(d.hop)hopStep(d,q);else if(d.b.position.y)d.b.position.y=Math.max(0,d.b.position.y-9*dt);
    if(d.held>0)d.held-=dt;
    if(!d.mad&&d.hp<d.max&&(gap>14||me.down>0)&&(d.sore=(d.sore||0)-dt)<0){d.hp=Math.min(d.max,d.hp+d.max*.2*dt);if(d.rage&&d.hp>d.max*T.rage)d.rage=0}
    if(d.mad&&!me.down){
      if(gap>LEASH+3||Math.hypot(p.x-d.home.x,p.z-d.home.z)>LEASH+4){d.mad=false;d.sore=5;if(d.whole){d.hp*=d.whole/d.max;d.max=d.whole;d.whole=d.many=0}d.run=null;d.wind=0;d.dash=d.rush=null;d.later.length=0;clearOf(d);unhop(d);WILD.calmed(d)}
      for(let i=d.later.length;i--;){const l=d.later[i];l.t-=q;if(l.t<=0){d.later.splice(i,1);l.f()}}
      if(d.dash){const s=d.dash,h=Math.min(q,s.t);p.x+=Math.sin(s.a)*s.spd*h;p.z+=Math.cos(s.a)*s.spd*h;s.t-=q;if(s.t<=1e-4)d.dash=null}
      if(d.rush)rushStep(d,q);
      if(d.aim)aimStep(d,q);
      d.wait-=q;
      if(d.run){while(d.run&&d.wait<=0){const r=d.run.next();if(r.done){d.run=null;d.wait=d.k.rest*(.8+Math.random()*.4)*(foes>1?.6+.4*foes:1);
          /* wild: hardly any rest, and sometimes none at all */
          if(d.rage){d.wait*=.62;if(d.trick>1)d.wait=.15;else if(!d.more&&dice()<.35){d.more=1;d.wait=.2}else d.more=0}}else d.wait+=r.value}}
      /* webbed to the spot: it can only glare at you */
      else if(d.held>0){d.yaw=turn(d.yaw,toMe(d),1-Math.exp(-7*q));d.wait=Math.max(d.wait,.2)}
      else{
        let v=gap>d.k.near+.3?1:(d.k.keep&&gap<d.k.near-1.5?-.8:0);
        const past=v>0?detour(d,p,q):null,a=past===null?toMe(d):past;d.yaw=turn(d.yaw,a,1-Math.exp(-7*q));
        /* cutting you off: read your sideways motion across the line between us and match it, up to its own top speed.
           The read lags slightly and ignores dodge rolls, so a quick change of direction can still fool it */
        if(!dg){const k=1-Math.exp(-7*q);d.sx+=(vel.x-d.sx)*k;d.sz+=(vel.z-d.sz)*k}
        const top=d.k.cut*T.cut,side=top&&past===null?Math.max(-top,Math.min(top,d.sx*Math.cos(a)-d.sz*Math.sin(a))):0;
        if(top)v*=1-.4*Math.abs(side)/top;
        const V=v*d.k.spd*(d.fast||1);p.x+=(Math.sin(a)*V+Math.cos(a)*side)*q;p.z+=(Math.cos(a)*V-Math.sin(a)*side)*q;
        const L=gap<d.k.near+2.2?d.k.moves:gap<d.k.reach?d.k.far:null;if(d.wait<=0&&L&&d.rage&&d.trick!==1&&(d.trick>1||dice()<.5)){d.trick=1;d.run=d.k.wild(d);d.wait=0}
        else if(d.wait<=0&&L){d.trick=0;let i=Math.floor(Math.random()*L.length);if(i===d.last)i=(i+1)%L.length;d.last=i;d.run=L[i](d);d.wait=0}}
    }else if(!d.mad&&d.mind){if(!stuck(d))WILD.live(d,q)}
    else if(!d.mad){const h=Math.hypot(d.home.x-p.x,d.home.z-p.z);if(stuck(d));else if(h>.2){const a=Math.atan2(d.home.x-p.x,d.home.z-p.z);d.yaw=turn(d.yaw,a,share(.1,dt));p.x+=Math.sin(a)*2.5*dt;p.z+=Math.cos(a)*2.5*dt}else d.yaw+=Math.sin(now2*.7+d.home.x)*.36*dt}
    for(const o of demons)if(o!==d&&!o.dead&&!d.dash&&!d.hop&&!stuck(d)){const s=dist2(p,o.g.position),R=d.r+o.r;if(s<R&&s>1e-3){const k=(R-s)*half/s;p.x+=(p.x-o.g.position.x)*k;p.z+=(p.z-o.g.position.z)*k}}
    solid(p,d.r);
    /* a calm one steps aside when she walks into it */
    if(d.mind&&!d.mad&&!d.fear&&!me.down&&!HUG.with(d)){const s=dist2(p,P.position),R=d.r+.3;if(s<R&&s>1e-3){const k=(R-s)*.8/s;p.x+=(p.x-P.position.x)*k;p.z+=(p.z-P.position.z)*k;solid(p,d.r);WILD.nudge(d)}}
    if(!d.dash&&!d.hop&&!dg&&!me.down&&!HUG.with(d)){const s=dist2(p,P.position),R=d.r+.3;if(s<R&&s>1e-3){P.position.x=p.x+(P.position.x-p.x)/s*R;P.position.z=p.z+(P.position.z-p.z)/s*R}}
    p.y=ground(p.x,p.z);d.g.rotation.y=d.yaw;d.sq+=((d.wind?1:0)-d.sq)*(1-Math.exp(-12*q));
    const br=Math.sin(now2*3+d.home.z)*.02,sy=(d.dash?1.08:1-.2*d.sq)+br;d.b.scale.set(1+.12*d.sq,sy,d.dash?1.3:1+.12*d.sq);d.b.rotation.x=d.dash?.35:0;art.act(d,q,now2,{wind:d.mind&&d.mind.mood==='wind'?1:d.wind,dash:!!(d.dash||d.hop),calm:!d.mad,low:!!d.rush&&d.wind>0,run:!!d.rush&&!d.wind});if(d.mind)WILD.dress(d,q);else if(d.kind==='fire')d.w.rage=d.mad?1-d.hp/d.max:0;
    for(const x of d.ms)x.emissive.setHex(d.flash>0?0xaaaaaa:d.slow>0?d.cold?0x143f58:0x1c4a14:x.userData.e);
  }catch(e){slip(e)}
  fogStep(dt);COLD.step(dt);
  for(let i=teles.length;i--;){const t=teles[i];t.t+=dt*(t.d.slow>0?.5:1);{const q=t.o.material.uniforms;q.k.value=Math.min(t.t/t.dur,1);q.o.value=Math.min(1,t.t/.16)*(t.t>t.dur?Math.max(0,1-(t.t-t.dur)/t.hold):1)*(/* a lot of light and a lot of dark around that one */t.d.god?1.5:1)}
    if(t.ride){const p=t.d.g.position;t.o.position.x=p.x;t.o.position.z=p.z;t.o.rotation.y=t.d.yaw}
    if(t.t>=t.dur+t.hold){dropTele(t);teles.splice(i,1)}}
  for(let i=hits.length;i--;){const h=hits[i];h.t+=dt;const out=Math.min(h.t/h.go,1);
    if(h.front<h.l){if(!h.own)sweep(h,h.l*out);h.front=h.l*out}
    if(h.t>=h.o.userData.life){art.give(h.o);hits.splice(i,1);continue}
    if(h.from)lies(h,dt);
    art.blowStep(h.o,h.t)}
  for(let i=shots.length;i--;){const s=shots[i],p=s.o.position,t=s.d.g.position,dx=t.x-p.x,dz=t.z-p.z,q=Math.hypot(dx,dz),v=(s.kind==='blast'?11:15)*dt;if(s.kind==='frost')COLD.trail(s,dt);
    /* it has had enough: what's still on its way fades */if(!s.again&&!s.d.dead&&(s.d.stun||!s.d.mad&&!s.d.fear)){for(let k=0;k<5;k++)art.spark(p.x,p.y,p.z,SPELL[s.kind],1,1.2,.05);art.give(s.o);shots.splice(i,1);continue}
    const end=s.d.dead||q<v+s.d.r*.6;if(end){if(!s.d.dead)land(s);art.give(s.o);shots.splice(i,1)}
    else{p.x+=dx/q*v;p.z+=dz/q*v;p.y+=(s.d.k.h*.55-p.y)*share(.1,dt);if(Math.random()<42*dt)art.spark(p.x,p.y,p.z,SPELL[s.kind],1,.5,s.kind==='blast'?.09:.06)}}
  petStep(dt);SHADE.late(dt);tend(dt);wispStep(dt);gloomStep(dt);
  ring.visible=!!target;if(target){const r=target.r*1.35+Math.sin(now2*5)*.03;ring.position.x=target.g.position.x;ring.position.z=target.g.position.z;ring.scale.set(r,1,r);ring.rotation.y=now2*.6}
}

/* rites on a worn-out devil: slash to free it, circle to take it home.
   In a fight only strokes that start by the devil count, so spells still work */
const trails=[],cuts=[];
function span(p){let a=1e9,b=1e9,c=-1e9,d=-1e9;for(const[x,y]of p){a=Math.min(a,x);b=Math.min(b,y);c=Math.max(c,x);d=Math.max(d,y)}return[c-a,d-b,(a+c)/2,(b+d)/2]}
function riteSpot(d){const p=d.g.position,[x,y]=onScreen(p.x,d.k.h*.45,p.z),[gx,gy]=onScreen(p.x,0,p.z),[ex,ey]=onScreen(p.x+RT.x*(d.r+.75),0,p.z+RT.z*(d.r+.75));const R=Math.hypot(ex-gx,ey-gy);const top=onScreen(p.x,d.k.h*.85,p.z);return{x,y,gx,gy,tx:top[0],ty:top[1],R,B:Math.max(26,R*d.r/(d.r+.75)*1.25)}}
/* how close a stroke comes to it, from its feet to the top of its head */
function misses(p,q){let m=1e9;for(let j=0;j<=4;j++){const X=q.gx+(q.tx-q.gx)*j/4,Y=q.gy+(q.ty-q.gy)*j/4;for(let i=1;i<p.length;i++){const[a,b]=p[i-1],[c,d]=p[i],u=c-a,v=d-b,l=u*u+v*v||1,t=Math.max(0,Math.min(1,((X-a)*u+(Y-b)*v)/l)),e=Math.hypot(a+u*t-X,b+v*t-Y);if(e<m)m=e}}return m}
function riteAt(x,y){const d=stunned(),war=unrest();if(!d||war&&!d.stun)return null;if(!target&&!war)return d;
  const q=riteSpot(d);return Math.hypot(x-q.x,y-q.y)<q.R+46?d:null}
/* the slash has to cut through the devil (a near miss is fine); the circle has to be one loop around it (rough or overlapping ends are fine) */
function readRite(p,d){
  const q=riteSpot(d),[w,h,mx,my]=span(p),a=p[0],b=p[p.length-1],cx=b[0]-a[0],cy=b[1]-a[1],chord=Math.hypot(cx,cy);
  if(p.length<2||!w&&!h)return null;
  let len=0,turn=0,back=0,wind=0;const ang=(x,y,X,Y)=>Math.atan2(y-Y,x-X),rad=[],W=Math.max(w,1)/2,H=Math.max(h,1)/2,wrap=t=>Math.atan2(Math.sin(t),Math.cos(t));
  for(let i=0;i<p.length;i++){const[x,y]=p[i];rad.push(Math.hypot((x-mx)/W,(y-my)/H));if(!i)continue;const[u,v]=p[i-1];
    len+=Math.hypot(x-u,y-v);const t=wrap(ang((x-mx)/W,(y-my)/H,0,0)-ang((u-mx)/W,(v-my)/H,0,0));turn+=t;back+=Math.abs(t);wind+=wrap(ang(x,y,q.x,q.y)-ang(u,v,q.x,q.y))}
  /* slash: more or less straight, and across any part of it. It doesn't have to come out the other side, and nobody has to hit the middle */
  if(chord>=Math.max(40,q.R*.7)&&chord/len>.8)return misses(p,q)<=q.B*1.15?'slash':null;
  /* circle: around the devil once, turning the same way, roughly round, ends near each other or overlapping */
  const mean=rad.reduce((m,v)=>m+v,0)/rad.length,dev=Math.sqrt(rad.reduce((m,v)=>m+(v-mean)**2,0)/rad.length)/mean,T1=Math.abs(turn);
  if(p.length>8&&T1>5.1&&T1<9&&back/T1<1.2&&Math.abs(wind)>4.8&&dev<.22&&(T1>6.28||chord<(w+h)*.33)&&Math.min(w,h)>q.R*.8&&Math.max(w,h)/Math.min(w,h)<2.4&&Math.max(w,h)<q.R*5)return'circle';
  return null}
/* a quick finger in a slow moment leaves only a few points. The curve through them is what was drawn, so a circle stays a circle */
function readShape(p,d){
  const k=readRite(p,d),n=p.length;if(k||n<4||n>8)return k;
  const o=[p[0]];for(let i=1;i<n;i++){const a=p[Math.max(0,i-2)],b=p[i-1],c=p[i],e=p[Math.min(n-1,i+1)];
    for(let j=1;j<=4;j++){const t=j/4,q=v=>b[v]+.5*t*(c[v]-a[v]+t*(2*a[v]-5*b[v]+4*c[v]-e[v]+t*(3*b[v]-a[v]-3*c[v]+e[v])));o.push([q(0),q(1)])}}
  return readRite(o,d)==='circle'?'circle':null}
function finishRite(g){
  let d=g.rite,k=readShape(g.pts,d),ok=false;
  /* there's another one lying there, and it went right across that one */if(k!=='slash')for(const o of demons)if(o!==d&&o.stun&&!o.bye&&!o.odd&&dist2(o.g.position,P.position)<12&&readRite(g.pts,o)==='slash'){d=o;k='slash';break}
  /* several of them have come to her: the one the circle goes around */if(k!=='slash'){let b=null,bd=1e9,x=0,y=0;for(const p of g.pts){x+=p[0]/g.pts.length;y+=p[1]/g.pts.length}for(const o of demons)if(o.offer&&!o.vow&&!o.bye&&dist2(o.g.position,P.position)<14&&readRite(g.pts,o)==='circle'){const q=riteSpot(o),l=Math.hypot(q.x-x,q.y-y);if(l<bd){bd=l;b=o}}if(b){d=b;k='circle'}}
  if(SEES.who){trails.push({pts:g.pts,k:'no',t:0});SEES.no(-1);return}
  /* not a slash but one of her spells, from where the signs for them are: it lands on a devil that has had enough */
  if(d.stun&&!k&&!TUTOR.on&&!unrest()&&inWheel(g.x,g.y)&&now2-d.sunk>.9){const a=g.pts[0],b=g.pts[g.pts.length-1],x=b[0]-a[0],y=b[1]-a[1];if(Math.hypot(x,y)>=T.swipe){const i=Math.abs(x)>Math.abs(y)?(x>0?1:3):(y>0?2:0);if(i!==2){shoot(['bolt','blast','','frost'][i],d);shots[shots.length-1].again=1;return}}}
  if((d.stun||d.offer)&&!d.bye&&!vowing()){
    if(k==='slash'&&d.stun){ok=true;const a=g.pts[0],b=g.pts[g.pts.length-1],q=riteSpot(d);cuts.push({x:q.x,y:q.y,a:Math.atan2(b[1]-a[1],b[0]-a[0]),R:q.R*2.1,t:0});choose(false,d)}
    else if(k==='circle'&&d.offer){ok=true;choose(true,d)}
    else if(d.stun)say(k?'Dispel it first. Slash straight through.':'Slash straight through to dispel it.');else{d.tried=1;if(!TUTOR.no('circle'))say('Draw a circle around it to keep it.')}}
  trails.push({pts:g.pts,k:ok?k:'no',t:0});if(!ok)SND.play('circle.no')}
const RITE={slash:'255,160,60',circle:'160,120,255',no:'150,135,165'};
function drawTrail(p,c,al){if(p.length<2)return;ctx.lineCap=ctx.lineJoin='round';for(const[w,o,q]of[[19,.34,'44,28,66'],[12,.75,c],[4.5,1,'255,250,240']]){ctx.beginPath();p.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.lineWidth=w;ctx.strokeStyle=`rgba(${q},${o*al})`;ctx.stroke()}}
function blade(x,y,a,L,w,al,edge=0){ctx.save();ctx.translate(x,y);ctx.rotate(a);ctx.globalAlpha=al;ctx.beginPath();ctx.moveTo(-L,0);ctx.quadraticCurveTo(0,-w,L,0);ctx.quadraticCurveTo(0,w,-L,0);if(edge){ctx.lineJoin='round';ctx.lineWidth=edge;ctx.strokeStyle=INK;ctx.stroke()}ctx.fill();ctx.restore()}
function riteHud(dt){
  const d=stunned(),cut=d&&d.stun;
  if(d&&!SEES.who&&(cut||!unrest())){const q=riteSpot(d),u=(now2*.7)%1.5,drawing=[...gest.values()].some(g=>g.rite&&g.pts.length>3);
    ctx.save();
    if(cut&&!drawing){const L=q.R*1.1,a=-.7;ctx.fillStyle='#5a2f3f';blade(q.x,q.y,a,L*1.05,15,.38);ctx.fillStyle='#ff9d2e';blade(q.x,q.y,a,L,10,.95);ctx.fillStyle='#fff3d6';blade(q.x,q.y,a,L*.86,4.5,1);
      if(u<1){const k=(u*2-1)*L;blade(q.x+Math.cos(a)*k,q.y+Math.sin(a)*k,a,20,13,Math.sin(u*Math.PI))}}
    if(!cut){ctx.setLineDash([3,10]);ctx.lineDashOffset=-now2*22;ctx.lineCap='round';for(const o of demons){if(o!==d&&!(o.offer&&!o.vow&&!o.dead))continue;const s=o===d?q:riteSpot(o);ctx.beginPath();ctx.ellipse(s.gx,s.gy,s.R,s.R*.6,0,0,6.284);for(const[w,c]of[[8.5,INK],[4.5,'#d2bcff']]){ctx.lineWidth=w;ctx.strokeStyle=c;ctx.stroke()}}ctx.setLineDash([])}
    const y=onScreen(d.g.position.x,d.k.h,d.g.position.z)[1]-30,line=(t,c,yy)=>words(t,q.gx,yy,'600 15px Fredoka,sans-serif',c);
    if(TUTOR.tells);else if(cut)line('Slash to dispel it','#ffd391',y);else line('Circle to keep it','#d8c6ff',y);
    ctx.restore()}
  for(const g of gest.values())if(g.rite&&g.pts.length>1){const k=readRite(g.pts,g.rite);drawTrail(g.pts,RITE[k&&(k==='slash')===!!g.rite.stun?k:'no'],1)}
  for(let i=trails.length;i--;){const t=trails[i];t.t+=dt;if(t.t>.35){trails.splice(i,1);continue}drawTrail(t.pts,RITE[t.k],1-t.t/.35)}
  for(let i=cuts.length;i--;){const c=cuts[i];c.t+=dt;if(c.t>.28){cuts.splice(i,1);continue}const k=1-c.t/.28;ctx.fillStyle='#ffa53d';blade(c.x,c.y,c.a,c.R*(1.14-.1*k),20*k,.9);ctx.fillStyle='#fff8ea';blade(c.x,c.y,c.a,c.R*(1.1-.1*k),11*k,1)}
}

