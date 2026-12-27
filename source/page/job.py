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
