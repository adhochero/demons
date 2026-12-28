/* ================= devils in the wild =================
   Every group has a home: a piece of country it keeps to, with the trees, stones and bushes that happen to stand there. Nobody walks a route.
   Each kind has habits, small things it does by itself with whatever is around, and now and then the group does something together.
   They look up when she comes near, each in its own way, and the calm ones never start a fight. */
/* where they live: which devil, how many, then right and up from the village square */
const HOMES=[
  /* the west and the marsh */ ['imp',3,-92,21],['spider',1,-119,45],['imp',3,-130,72],['brute',1,-118,-8],['snake',2,-151,-38],['snake',1,-141,-75],['hexer',1,-113,-85],['fire',2,-70,-99],['snake',1,-184,-60],['spider',1,-180,8],['dark',1,-76,-50],['hexer',1,-98,62],['dark',1,-172,48],['hexer',2,-197,89],['snake',1,-71,101],
  /* south, by the lake */ ['storm',2,-25,-92],['fire',2,-31,-60],['imp',3,22,-82],['storm',3,13,-61],['hexer',1,48,-117],
  /* the far farm and the travelling show */ ['hexer',3,99,-112],['brute',1,141,-74],['imp',2,122,-31],['knife',1,94,-16],['imp',3,165,10],['snake',1,85,-57],['knife',2,186,-60],
  /* the meadow and the east */ ['storm',2,140,36],['fire',2,92,25],['storm',5,127,78],['imp',2,154,86],['imp',3,170,133],['spider',1,190,112],['brute',1,169,184],['hexer',2,135,206],['knife',2,121,247],['hexer',2,94,232],['spider',1,100,275],['dark',1,164,235],['spider',1,96,148],['knife',1,136,155],['storm',2,189,56],['imp',2,60,75],
  /* the north */ ['fire',2,59,217],['fire',3,12,229],['storm',3,-12,184],['knife',2,19,171],['imp',4,10,132],['brute',1,8,95],['spider',1,-27,82],['snake',1,-53,212],['brute',1,-52,283],['imp',3,54,122],['storm',2,62,178],['hexer',1,-35,135],['imp',3,27,274],['fire',2,-23,249],
  /* the deep forest */ ['spider',1,-90,227],['imp',3,-125,227],['spider',1,-140,182],['knife',1,-118,157],['brute+imp',2,-110,122],['dark',2,-164,122],['imp',2,-175,156],['dark',2,-186,197],['hexer',1,-135,270],['snake',1,-95,154],['dark',1,-187,248],['imp',2,-99,288],
  /* by the old ruin, all by itself. It stays on this side of the wall, where she can see it */ ['boss',1,148,249.5,259.3]];
/* walk, run: metres a second. turn: how fast it can turn. roam: how far from home it goes. see: how near she has to be before it looks up.
   help: when she hits one, how likely the closest friend joins in, and then the next. Whoever doesn't, runs. Tough ones and loners get no help */
const NATURE={
  imp:{walk:1.3,run:3.9,turn:7,roam:9,see:8.5,help:[.55,.4]},
  brute:{walk:.85,run:2.8,turn:2.6,roam:10,see:7,help:[]},
  hexer:{walk:1.1,run:2.9,turn:6,roam:8,see:9,help:[.35]},
  fire:{walk:1.2,run:3.4,turn:7,roam:8.5,see:8.5,help:[.45]},
  dark:{walk:.8,run:2.7,turn:4,roam:8,see:9,help:[]},
  snake:{walk:.85,run:2.2,turn:3,roam:8,see:6.5,help:[]},
  spider:{walk:.9,run:3.2,turn:4,roam:8.5,see:7.5,help:[]},
  knife:{walk:1.2,run:3.6,turn:6,roam:8,see:8,help:[.6]},
  storm:{walk:.9,run:3.6,turn:4.5,roam:11,see:8,help:[.3]},
  boss:{walk:.7,run:2.3,turn:2.2,roam:9,see:9,help:[]}};
/* never more than this many at her at once, unless she hits yet another one herself */
const GANG=3;
/* the wild has its own dice, so a fight never depends on what goes on around it */
let luck=1+Math.floor(performance.now()*997)%2147483645;const dice=()=>(luck=luck*16807%2147483647)/2147483647;
const packs=HOMES.map(([kinds,n,r,f,top=1e9],i)=>{const k=kinds.split('+');return{i,n,top,kinds:Array.from({length:n},(_,j)=>k[Math.min(j,k.length-1)]),x:RT.x*r+F.x*f,z:RT.z*r+F.z*f,R:NATURE[k[0]].roam,on:false,spots:null,play:null,t:0,meet:0}});
/* one entry for each devil: whose home, and its body while she is near. back: when the next one moves in, after she took one away */
const haunts=packs.flatMap(g=>g.kinds.map((kind,j)=>({kind,pack:g.i+1,g,j,x:g.x,z:g.z,d:null,on:false,back:0,free:false})));for(const g of packs)g.who=haunts.filter(h=>h.g===g);
/* is it out for the moment. There is only one Death: once it lives with her, nobody else moves in */
const out=h=>h.back>now2||h.kind==='boss'&&sv.bound.includes('boss')||(!h.g.fear||h.free)&&TUTOR.no('smoke');
/* bodies are used again by whoever lives where she is */
const spare={};
function hush(h){h.on=false;const d=h.d;h.d=null;if(!d)return;WILD.leave(d);d.g.visible=false;clearOf(d);const i=demons.indexOf(d);if(i>=0)demons.splice(i,1);if(target===d)target=null;(spare[h.kind]||(spare[h.kind]=[])).push(d)}
function newBody(h){spawn(h.kind,h.pack,h.x,h.z);const d=demons.pop();d.g.visible=false;(spare[h.kind]||(spare[h.kind]=[])).push(d)}
/* a home comes to life well before she can see it. Bodies that are missing are made one at a time, so nothing stutters. now: all at once, while the screen is dark */
let stirT=0,shy=false;function stir(dt,now){stirT-=dt;if(stirT>0&&!now)return;stirT=.1;const p=P.position;
  /* the first one she has dispelled is calm, and from now on there are others like that. Whoever lives close by waits until she has been somewhere else */
  if(shy!==TUTOR.no('smoke')){shy=!shy;if(!shy&&!now)for(const g of packs)if(!g.on&&Math.hypot(p.x-g.x,p.z-g.z)<52)g.later=true}
  if(TUTOR.on)return;for(const g of packs){const q=Math.hypot(p.x-g.x,p.z-g.z);if(g.later&&(now||q>52))g.later=false;if(!g.on&&(q>62||g.later))continue;const who=g.who;
    if(!g.on){const here=who.filter(h=>!out(h));for(const h of here){const n=here.filter(o=>o.kind===h.kind).length;while((spare[h.kind]||[]).length<n){newBody(h);if(!now)return}}if(q<48&&here.length)WILD.settle(g,here)}
    else if(q>64&&!who.some(h=>h.d&&h.d.mad))WILD.away(g,who);
    else for(const h of who){if(h.on&&h.d.dead)hush(h);if(!h.on&&!out(h)){if(!(spare[h.kind]||[]).length){newBody(h);return}WILD.moveIn(h)}}}}
/* everybody off, when she goes through a door */
function empty(){for(const g of packs)if(g.on)WILD.away(g,g.who)}
/* while she is at home, bodies for the biggest groups are made ahead */
const STOCK={imp:5,storm:5,hexer:3,fire:3,knife:2,dark:2,snake:2};let stockT=2;function stock(dt){if((stockT-=dt)>0)return;stockT=.7;for(const kind in STOCK)if((spare[kind]||[]).length<STOCK[kind])return newBody({kind,pack:0,x:0,z:0})}

//DENS
const WILD=(()=>{
  const rnd=(a,b)=>a+dice()*(b-a),any=l=>l[Math.floor(dice()*l.length)],wrap=a=>Math.atan2(Math.sin(a),Math.cos(a)),ease=u=>{u=u<0?0:u>1?1:u;return u*u*(3-2*u)},lim=(v,a,b)=>v<a?a:v>b?b:v,SN=Math.sin,CS=Math.cos,AB=Math.abs;
  const gapTo=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z),way=(a,b)=>Math.atan2(b.x-a.x,b.z-a.z),at=d=>d.g.position,her=()=>P.position;

  /* ---- what stands around ---- */
  const T={x:0,z:0},free=(x,z,r)=>{T.x=x;T.z=z;solid(T,r);return Math.hypot(T.x-x,T.z-z)<.03};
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
  function by(d,...kinds){const l=kinds.flatMap(k=>d.mind.g.spots[k]),p=at(d);if(!l.length)return null;for(let i=0;i<9;i++){const s=oneOf(d,l),q=beside(d,s,.785+rnd(-1.25,1.25));if(gapTo(q,s)<3&&gapTo(q,d.mind.g)<d.mind.g.R+1.5&&!hidden(d.mind.g,q.x,q.z)&&free(q.x,q.z,d.r)&&open_(p,q.x,q.z,d.r*.8)&&!others(d).some(o=>gapTo(at(o),q)<o.r+d.r))return q}return null}
  /* somewhere free in its own country, in a straight line from here */
  function place(d,min=2,max=7){const g=d.mind.g,p=at(d),look=watched(d);let other=null;for(let i=0;i<(look?28:16);i++){const a=dice()*6.283,q=rnd(min,max),x=p.x+SN(a)*q,z=p.z+CS(a)*q,h=Math.hypot(x-g.x,z-g.z),s=!look||shown(x,z);if(!s&&other)continue;if(h>g.R&&h>gapTo(p,g)-1||hidden(g,x,z)||!free(x,z,d.r+.15)||!open_(p,x,z,d.r))continue;if(others(d).some(o=>gapTo(at(o),{x,z})<o.r+d.r+.3))continue;if(s)return{x,z};other={x,z}}return other||{x:g.x+rnd(-1,1),z:g.z+rnd(-1,1)}}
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
    if(m.leap){const l=m.leap,h=Math.min(dt,l.T-l.t);p.x+=l.vx*h;p.z+=l.vz*h;l.t+=dt;const u=Math.min(1,l.t/l.T);m.air=l.h*4*u*(1-u);if(u>=1){m.leap=null;m.air=0;if(l.dust)for(let i=0;i<3;i++)puff(p.x,p.z,rnd(-1,1),rnd(-1,1))}if(l.face!==undefined)d.yaw+=wrap(l.face-d.yaw)*(1-Math.exp(-12*dt));return}
    if(m.go){const g=m.go,dx=g.x-p.x,dz=g.z-p.z,q=Math.hypot(dx,dz);if(q<g.near)m.go=null;
      else{let ux=dx/q,uz=dz/q;const l=Math.min(q,.75+m.v*.3);T2.x=p.x+SN(d.yaw)*l;T2.z=p.z+CS(d.yaw)*l;const x0=T2.x,z0=T2.z;solid(T2,d.r+.06);const ox=T2.x-x0,oz=T2.z-z0;
        if(AB(ox)+AB(oz)>.01){const k=2.2/Math.max(.4,l);ux+=ox*k;uz+=oz*k;/* straight at it: pick a side */const s=ox*SN(d.yaw)+oz*CS(d.yaw),t=ox*CS(d.yaw)-oz*SN(d.yaw);if(AB(t)<.1&&s<0){ux+=CS(d.yaw)*.7*m.side;uz-=SN(d.yaw)*.7*m.side}}else if(dice()<1.2*dt)m.side=dice()<.5?1:-1;
        a=Math.atan2(ux,uz);if(m.weave)a+=SN(now2*3+m.id)*m.weave;const off=AB(wrap(a-d.yaw));want=g.v*(q<.8&&!g.run?.4+.6*q/.8:1)*(off>1.9?.10:off>1?.45:1)}}
    else if(m.aim!==null)a=m.aim;
    if(m.spin)d.yaw+=m.spin*dt;else if(a!==null){const off=wrap(a-d.yaw);d.yaw+=lim(off*(1-Math.exp(-8*dt)),-N.turn*dt,N.turn*dt)}
    m.v+=(want-m.v)*(1-Math.exp(-(want>m.v?5:9)*dt));if(m.v<.01&&!want)m.v=0;
    p.x+=SN(d.yaw)*m.v*dt;p.z+=CS(d.yaw)*m.v*dt;if(m.slip){p.x+=m.slip[0]*dt;p.z+=m.slip[1]*dt}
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
  const mark=(d,k,s=1)=>{if(marks.length<24)marks.push({d,k,t:0,s,x:rnd(-.12,.12)})},marks=[];
  /* snores while it sleeps. She can come quite close before it wakes */
  function*sleep(d,f,s,dur=.6){const m=d.mind;pose(d,f,dur);m.deaf=1;yield 1.2;for(let t=0;t<s;t+=1.5){mark(d,'z',.8);yield .5;mark(d,'z',1.1);yield 1}m.deaf=0}

//POSES
//HABITS
//PLAYS
//REACT
//FEAR

  return{live,dress,undress,leave,settle,away,moveIn,hit,calmed,gone:gone_,nudge,step,draw,marks,POSE,HABIT,MEET,PLAY,oops,start,quit,stop,pose,mates,begin,mark,wear,invite,freed:freed_,relieve}})();
