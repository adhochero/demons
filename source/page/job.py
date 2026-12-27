# Her job: brewing, gathering, the recipe book, and the people who need something. Runs after tuned.py. Most of it is in tale/bag.js

# ---- the brew can be stirred and changes color
r("uLow:{value:0},tGlow:","uLow:{value:0},uBrew:{value:new THREE.Vector4(0,0,0,0)},uBrewC:{value:new THREE.Vector3(.6,.4,.9)},tGlow:")
# her hands follow the spoon
r("  stag.pose();\n  /* down to whatever she's picking */","""  stag.pose();
  /* at the pot: both hands go where the spoon goes */
  {const q=BAG.reach;if(q.k>0){hero.arms.forEach((a,i)=>{AIM.copy(q.top);a.parent.worldToLocal(AIM).sub(a.position).normalize();AIMQ.setFromUnitVectors(DOWN_,AIM);a.quaternion.slerp(AIMQ,q.k)});hero.head.rotation.x-=.10*q.k;reached=true}else if(reached){reached=false;for(const a of hero.arms)a.rotation.y=0}}
  /* down to whatever she's picking */""")
r("function pose(dt,v,lf,ls){","const AIM=new THREE.Vector3(),AIMQ=new THREE.Quaternion(),DOWN_=new THREE.Vector3(0,-1,0);let reached=false;\nfunction pose(dt,v,lf,ls){")
# while the camera has a look at where she should go, she waits
r("  if(TUTOR.holds||TUTOR.no('stick')){spd=0;mode='idle'}","  if(TUTOR.holds||BAG.looks||TUTOR.no('stick')){spd=0;mode='idle'}")

# ---- the little lights show the way inside, too: to the pot, the recipes, the map
r("  function breathe(){const p=P.position;","  /* somewhere in the room she should go */\n  let aimIn=null,dueIn=0;\n  function inside(q){if(!q){aimIn=null;return}if(aimIn&&aimIn.x===q.x&&aimIn.z===q.z)return;rooms();aimIn={x:q.x,z:q.z,D:count(indoors.g,IW,near(indoors.g,IW,IH,Math.floor((q.x-IX)/Q),Math.floor((q.z-IZ)/Q)))};dueIn=.2}\n  function breathe(to=null){const p=P.position;")
r("pieces(indoors.g,indoors.D,IW,IH,(x,z)=>[Math.floor((x-IX)/Q),Math.floor((z-IZ)/Q)],c=>[IX+(c%IW+.5)*Q,IZ+(Math.floor(c/IW)+.5)*Q],p.x,p.z,90,[HALL.x,HALL.z])}","pieces(indoors.g,to?to.D:indoors.D,IW,IH,(x,z)=>[Math.floor((x-IX)/Q),Math.floor((z-IZ)/Q)],c=>[IX+(c%IW+.5)*Q,IZ+(Math.floor(c/IW)+.5)*Q],p.x,p.z,90,to?[to.x,to.z]:[HALL.x,HALL.z])}")
r("  function step(dt){\n    if(mark){","  function step(dt){\n    if(aimIn&&room&&!NAVE.in&&!trip&&!climb&&(dueIn-=dt)<=0){dueIn=2.4;breathe(aimIn)}\n    if(mark){")
r("else if(!NAVE.in&&due<=0&&!trip&&!climb){due=3.9;breathe()}}","else if(!NAVE.in&&!aimIn&&due<=0&&!trip&&!climb){due=3.9;breathe()}}")
r("  return{step,clear,/* done before the first picture","  return{step,clear,inside,/* done before the first picture")

# ================= gathering =================
# ---- the world: whatever can be picked comes out of the patch it stands in, and it's back the next time that patch is built
r("CARD=LIST.cards.map(([k,h,l])=>[k,by(h),by(l)]),FALLC=LIST.pal.map(q=>q.map(hex));\n","""CARD=LIST.cards.map(([k,h,l])=>[k,by(h),by(l)]),FALLC=LIST.pal.map(q=>q.map(hex));
/* what she can pick out there: mushrooms and cattails, and the flowers and berries that are made of leaves.
   n: a number of its own, k: what it is, x, y, z: where, top: how high it is */
const PICKS=(()=>{const KIND={shroomR:['redcap',.46],shroom:['foxcap',.40],shroomB:['bun',.36],reeds:['cattail',1.2]},LEAFY={0x9a6fd0:'lavender',0x7f5fc4:'lavender',0x8f7fd6:'lavender',0x6f8fe0:'lavender',0xd98fb0:'mallow',0xb07fd0:'mallow',0x6b4aa0:'berries',0xc23a5a:'berries'},at=new Map(),of=new Map(),taken=new Set(),leaf=new Map(),kinds={};
  const put=(t,o)=>{o.t=t;if(!at.has(t))at.set(t,[]);at.get(t).push(o);of.set(o.n,o);(kinds[o.k]=kinds[o.k]||[]).push(o)};
  for(let t=0;t<TW*TH;t++){for(let i=inst.at[t];i<inst.at[t+1];i++){const q=KIND[LIST.names[inst.m[i]]];if(q)put(t,{n:i,k:q[0],x:inst.x[i],z:inst.z[i],y:inst.y[i],top:q[1]*inst.sx[i]})}
    const l=[];for(let i=leaf1.at[t];i<leaf1.at[t+1];i++){const k=LEAFY[LIST.cards[leaf1.s[i]][1]];if(!k)continue;const x=leaf1.x[i],z=leaf1.z[i];let o=l.find(o=>o.k===k&&Math.hypot(o.x-x,o.z-z)<.24);if(!o){o={n:1e6+i,k,x,z,y:0,top:0};l.push(o);put(t,o)}o.top=Math.max(o.top,leaf1.y[i]+.08);leaf.set(i,o.n)}}
  /* it sinks into the ground, all its corners at once. Nothing has to be built again */
  function take(n){const o=of.get(n),p=o&&patches.get(o.t);taken.add(n);if(p&&p.pk.has(n))for(const[k,a,b]of p.pk.get(n)){const A=p.geo[k].attributes.position;for(let v=a;v<b;v++)A.array[v*3+1]=-60;const u=A.updateRange,e=u.count<0?0:u.offset+u.count,s=u.count<0?a*3:Math.min(u.offset,a*3);u.offset=s;u.count=Math.max(e,b*3)-s;A.needsUpdate=true}}
  function near(x,z,R){const o=[],a=RT.x*x+RT.z*z-R0,b=F.x*x+F.z*z-F0;for(let j=Math.max(0,Math.floor((b-R)/TS));j<=Math.min(TH-1,Math.floor((b+R)/TS));j++)for(let i=Math.max(0,Math.floor((a-R)/TS));i<=Math.min(TW-1,Math.floor((a+R)/TS));i++)for(const q of at.get(j*TW+i)||[])if(!taken.has(q.n)&&(q.x-x)*(q.x-x)+(q.z-z)*(q.z-z)<R*R)o.push(q);return o}
  return{taken,take,near,kinds,of:n=>of.get(n),leaf:i=>leaf.get(i),has:n=>of.has(n),back:n=>taken.delete(n)}})();
""")
r("function joiner(){","function joiner(){/* v: how many corners so far */")
r("  return{get n(){return i/3},clear(){v=i=0},","  return{get n(){return i/3},get v(){return v},clear(){v=i=0},")
r("  const k={get n(){return v/2},clear(){v=0;big=0},","  const k={get n(){return v/2},get v(){return v},clear(){v=0;big=0},")
r("function lay(t){const keepSeed=seed,E=new Float64Array(12),out=[];","function lay(t){const keepSeed=seed,E=new Float64Array(12),out=[],pk=new Map(),geo={};")
r("if(LIVES.has(q))continue;const big=","if(LIVES.has(q)||PICKS.taken.has(i))continue;const v0=J.solid.v,big=")
r("inst.sx[i]+inst.sz[i],inst.tx[i],inst.tz[i]),l)}\n","inst.sx[i]+inst.sz[i],inst.tx[i],inst.tz[i]),l);if(PICKS.has(i))pk.set(i,[['solid',v0,J.solid.v]])}\n")
r("{const[k,h,l]=CARD[leaf1.s[i]];J.leaf.card(leaf1.x[i],leaf1.y[i],leaf1.z[i],leaf1.nx[i],leaf1.ny[i],leaf1.nz[i],leaf1.d[i],k,h,l,1,leaf1.w[i])}","{const[k,h,l]=CARD[leaf1.s[i]],n=PICKS.leaf(i);if(n&&PICKS.taken.has(n))continue;const v0=J.leaf.v;J.leaf.card(leaf1.x[i],leaf1.y[i],leaf1.z[i],leaf1.nx[i],leaf1.ny[i],leaf1.nz[i],leaf1.d[i],k,h,l,1,leaf1.w[i]);if(n){if(!pk.has(n))pk.set(n,[]);pk.get(n).push(['leaf',v0,J.leaf.v])}}")
r("m.matrixAutoUpdate=m.frustumCulled=false;country.add(m);\n    let h=null;","m.matrixAutoUpdate=m.frustumCulled=false;country.add(m);geo[k]=g.geo;\n    let h=null;")
r("seed=keepSeed;return{t,out,wet,r:r+TS/2,f:f+TS/2}}","seed=keepSeed;return{t,out,wet,pk,geo,r:r+TS/2,f:f+TS/2}}")
r("survey,things,lift,near,patches,","survey,things,picks:PICKS,lift,near,patches,")

# ---- the people who need something
r("/* ================= what you pick, what you make of it, and your bag =================",open(ROOT+'/page/tale/jobs.js').read()+"\n/* ================= what you pick, what you make of it, and your bag =================")
r("know:[],free:[],seen:[],vow:null,/* the story:","know:[],free:[],seen:[],vow:null,/* what people are waiting for, see JOBS */jobs:[],cures:0,heard:[],read:[],/* the story:")
r("'home','priest','bag','odd','why'];","'home','priest','bag','odd','why','cure'];")
r("for(const k of['knitbone','bark','wax','fireweed','skullcap','honey','salve','burn','tea'])if(o.bag[k]>0)","for(const k of['knitbone','bark','wax','fireweed','skullcap','honey','redcap','foxcap','bun','cattail','lavender','mallow','berries','salve','burn','tea','balm','plaster','rub','ache','sneeze','cough','broth'])if(o.bag[k]>0)")
r("sv.brew=['salve','burn','tea'].includes(o.brew)?o.brew:null;","sv.brew=['salve','burn','tea'].includes(o.brew)?o.brew:null;sv.jobs=o.jobs;sv.cures=o.cures;sv.heard=o.heard;sv.read=o.read;")
r("\n/* ================= what you pick, what you make of it, and your bag =================","\nJOBS.load(sv);\n/* ================= what you pick, what you make of it, and your bag =================")
# what they say, and the bubble over their head
r("const t0=TUTOR.say(p);if(t0)return t0;if(WORRY.mine(p))","const t0=TUTOR.say(p);if(t0)return t0;{const j=JOBS.says(p);if(j)return j}if(WORRY.mine(p))")
r("TUTOR.on||p.led?null:TUTOR.tale.sign(p)?TUTOR.tale.sign(p):","TUTOR.on||p.led?null:TUTOR.tale.sign(p)?TUTOR.tale.sign(p):JOBS.sign(p)?JOBS.sign(p):")
r("const waits=p=>TUTOR.tale.stays(p)?TUTOR.tale.stays(p):","const waits=p=>TUTOR.tale.stays(p)?TUTOR.tale.stays(p):!p.far&&JOBS.stop(p)>=0?[JOBS.stop(p)]:")
r("  function draw(dt){if(s.k>.4||room)return;for(const p of TOWN.folk){const k=TUTOR.says(p)?null:LINES.about(p);","  function draw(dt){if(s.k>.4)return;for(const p of room?JOBS.s.guest&&!NAVE.in?[JOBS.s.guest]:[]:TOWN.folk){const k=TUTOR.says(p)?null:p.actor?JOBS.sign(p):LINES.about(p);")
r("onScreen(p.x,p.o.tall+.34,p.z),y=y0-12+Math.sin(now2*2.6)*2.2;","onScreen(p.x,p.o.tall+.34+(p.actor?p.y:0),p.z),y=y0-12+Math.sin(now2*2.6)*2.2;")
r("    /* they want to hear how it went */\n","    /* she has what they need */\n    cure(c){c.lineWidth=1.700;c.strokeStyle='#5d3a5c';c.beginPath();c.moveTo(-3,-10);c.lineTo(3,-10);c.lineTo(3,-4);c.bezierCurveTo(8,-2,10,2,10,5);c.bezierCurveTo(10,10,5,11.5,0,11.5);c.bezierCurveTo(-5,11.5,-10,10,-10,5);c.bezierCurveTo(-10,2,-8,-2,-3,-4);c.closePath();c.fillStyle='#fff';c.fill();c.save();c.clip();c.fillStyle='#7fc46a';c.fillRect(-11,3,22,10);c.restore();c.stroke();c.fillStyle='#b9855a';c.fillRect(-3.500,-12.5,7,3.500);c.strokeRect(-3.500,-12.5,7,3.500)},\n    /* they want to hear how it went */\n")
r("(room||!TOWN.tap(X,Y))","(room?!JOBS.tap(X,Y):!TOWN.tap(X,Y))")
# her devils hide when somebody is in the house
r("if(room){if(!trip){const k=who;who=null;summon(k)}return}","if(room){if(!trip&&!TUTOR.tale.company){const k=who;who=null;summon(k)}return}")
r("for(const o of guests)see(o,'guest')","for(const o of guests)if(!o.hid)see(o,'guest')")
r("if(near&&!climb&&q<R&&q>1e-3)","if(near&&!o.hid&&!climb&&q<R&&q>1e-3)")
# a way through the room
r("  /* the next metres of the way as a few straight pieces: follow the squares down, then pull the string tight */","  /* from one place in the room to another, every 30 cm */\n  function indoor(x,z,x1,z1){rooms();const cell=(x,z)=>[Math.floor((x-IX)/Q),Math.floor((z-IZ)/Q)],at=c=>[IX+(c%IW+.5)*Q,IZ+(Math.floor(c/IW)+.5)*Q],D=count(indoors.g,IW,near(indoors.g,IW,IH,...cell(x1,z1))),q=pieces(indoors.g,D,IW,IH,cell,at,x,z,900,[x1,z1]);return q?soften(q,1e9,.3):null}\n  /* the next metres of the way as a few straight pieces: follow the squares down, then pull the string tight */")
r("  return{step,clear,inside,/* done before","  return{step,clear,inside,indoor,/* done before")
# how much of it there is between the parts of the story
r("last:2,","last:2,jobs:2,")
r("  ['Bolt (swipe up)'],","  ['Her job'],['jobs','People to help before the story goes on',0,6,1,''],\n  ['Bolt (swipe up)'],")
# a short way around whatever is in between
r("  /* even steps along it, with the corners rounded off */","  /* a short way around whatever is in between, for something close by. Only the squares around her count. Empty: straight ahead. null: not from here */\n  function around(x,z,x1,z1){look();const W=30,[a,b]=cellOf((x+x1)/2,(z+z1)/2),I=a-W/2,J=b-W/2,g=new Uint8Array(W*W);for(let j=1;j<W-1;j++)for(let i=1;i<W-1;i++){const r=I+i,f=J+j;if(r>0&&f>0&&r<NR&&f<NF)g[j*W+i]=land[f*NR+r]}\n    const cell=(x,z)=>{const[r,f]=cellOf(x,z);return[r-I,f-J]},to=near(g,W,W,...cell(x1,z1),4);if(to<0)return null;const q=pieces(g,count(g,W,to),W,W,cell,c=>spot((Math.floor(c/W)+J)*NR+c%W+I),x,z,200);return q?q.slice(1,-1):null}\n  /* even steps along it, with the corners rounded off */")
r("  return{step,clear,inside,indoor,/* done before","  return{step,clear,inside,indoor,around,/* done before")
# somebody who waits for something stands where she can find them. They walk over there along the streets, like on any other day
r("p.day=p.far;p.far=null;const n=Math.floor(die()*p.day.filter(s=>!s.only).length),s=p.day[n];Object.assign(p,{n,x:s.x,z:s.z,yaw:s.at,path:null,","p.day=p.far;p.far=null;const w=JOBS.stop(p),n=w>=0?w:Math.floor(die()*p.day.filter(s=>!s.only).length),s=p.day[n];if(w>=0&&p.x<9e3&&p.o&&p.o.g.visible){Object.assign(p,{run:null,scare:0,stuck:0,k:0});const k=nearest(p);if(k)setOff(p,w,k);else Object.assign(p,{n:w,since:0,path:[{x:s.x,z:s.z,end:true}]});return}Object.assign(p,{n,x:s.x,z:s.z,yaw:s.at,path:null,")
r("if(kind==='farmer')TOWN.late(p,75)}","if(kind==='farmer'&&JOBS.stop(p)<0)TOWN.late(p,75)}")
# somebody who is on the way somewhere because of the story doesn't get sent home by anything else
r("function stop(){for(const p of TOWN.folk)if(p.far)TOWN.back(p);","function stop(){for(const p of TOWN.folk)if(p.far&&!p.led)TOWN.back(p);")
r("p.fear=0;if(p.hand)p.hand.visible=false;p.o.arms.forEach(a=>a&&a.rotation.set(0,0,0));TOWN.back(p);","p.fear=0;if(p.hand)p.hand.visible=false;p.o.arms.forEach(a=>a&&a.rotation.set(0,0,0));if(p.path===1)p.path=null;TOWN.back(p);")
# where the lights lead: counted a little at a time, from the goal outwards, so nothing stutters when she sets off
r("  function look(){if(land)return;","  function*spread(D,g,w,from,more){const B=Array.from({length:64},()=>[]),S=ways(w);let left=1,k_=0;D[from]=0;B[0].push(from);\n    for(let d=0;left>0;d++){const b=B[d&63];while(b.length){const c=b.pop();left--;if(D[c]!==d)continue;if(++k_>1200){k_=0;yield}\n      for(let k=0;k<8;k++){const[s,q]=S[k],n=c+s;if(!g[n])continue;if(k>3){const v=k<6?w:-w;if(!g[c+v]||!g[n-v])continue}const e=d+q+(g[n]<2?q:0)+more(n,q);if(e<D[n]){D[n]=e;B[e&63].push(n);left++}}}}}\n  let counting=null;const counts=ms=>{const t=performance.now();while(counting&&performance.now()-t<ms)if(counting.next().done)counting=null};\n  function look(){if(land)return;")
r("goal=spot(c);dodge(...goal);steps=count(land,NR,c,more);","goal=spot(c);dodge(...goal);steps=new Int32Array(N).fill(FAR);counting=spread(steps,land,NR,c,more);counts(3);")
r("  function step(dt){\n    if(aimIn&&room&&!NAVE.in","  function step(dt){if(counting)counts(3);\n    if(aimIn&&room&&!NAVE.in")
r("if(due<=0&&!fight&&!trip&&!me.down){due=3.9-Math.min(1.1,Math.hypot(vel.x,vel.z)*.18);breathe()}","if(due<=0&&!fight&&!trip&&!me.down){if(far>=FAR/5)due=.1;else{due=3.9-Math.min(1.1,Math.hypot(vel.x,vel.z)*.18);breathe()}}")
r("function clear(){mark=goal=steps=null;","function clear(){mark=goal=steps=counting=null;")

# whoever has had a fright and whoever needs something are two different people
r("!p.led&&p.kind!==lastWho&&p.w.fear!==what&&","!p.led&&!JOBS.mine(p)&&p.kind!==lastWho&&p.w.fear!==what&&")
r("p.actor?JOBS.sign(p):LINES.about(p);","p.actor?JOBS.sign(p)||LINES.about(p):LINES.about(p);")
