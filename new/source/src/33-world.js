const PICKS=(()=>{const KIND={shroomR:['redcap',.46],shroom:['foxcap',.40],shroomB:['bun',.36],reeds:['cattail',1.2]},LEAFY={0x9a6fd0:'lavender',0x7f5fc4:'lavender',0x8f7fd6:'lavender',0x6f8fe0:'lavender',0xd98fb0:'mallow',0xb07fd0:'mallow',0x6b4aa0:'berries',0xc23a5a:'berries'},at=new Map(),of=new Map(),taken=new Set(),leaf=new Map(),kinds={};
  const put=(t,o)=>{o.t=t;if(!at.has(t))at.set(t,[]);at.get(t).push(o);of.set(o.n,o);(kinds[o.k]=kinds[o.k]||[]).push(o)};
  for(let t=0;t<TW*TH;t++){for(let i=inst.at[t];i<inst.at[t+1];i++){const q=KIND[LIST.names[inst.m[i]]];if(q)put(t,{n:i,k:q[0],x:inst.x[i],z:inst.z[i],y:inst.y[i],top:q[1]*inst.sx[i]})}
    const l=[];for(let i=leaf1.at[t];i<leaf1.at[t+1];i++){const k=LEAFY[LIST.cards[leaf1.s[i]][1]];if(!k)continue;const x=leaf1.x[i],z=leaf1.z[i];/* in the village it's in somebody's garden */if(k==='lavender'&&Math.hypot(x,z)<62)continue;let o=l.find(o=>o.k===k&&Math.hypot(o.x-x,o.z-z)<.24);if(!o){o={n:1e6+i,k,x,z,y:0,top:0};l.push(o);put(t,o)}o.top=Math.max(o.top,leaf1.y[i]+.08);leaf.set(i,o.n)}}
  /* it sinks into the ground, all its corners at once. Nothing has to be built again */
  function take(n){const o=of.get(n),p=o&&patches.get(o.t);taken.add(n);if(p&&p.pk.has(n))for(const[k,a,b]of p.pk.get(n)){const A=p.geo[k].attributes.position;for(let v=a;v<b;v++)A.array[v*3+1]=-60;const u=A.updateRange,e=u.count<0?0:u.offset+u.count,s=u.count<0?a*3:Math.min(u.offset,a*3);u.offset=s;u.count=Math.max(e,b*3)-s;A.needsUpdate=true}}
  function near(x,z,R){const o=[],a=RT.x*x+RT.z*z-R0,b=F.x*x+F.z*z-F0;for(let j=Math.max(0,Math.floor((b-R)/TS));j<=Math.min(TH-1,Math.floor((b+R)/TS));j++)for(let i=Math.max(0,Math.floor((a-R)/TS));i<=Math.min(TW-1,Math.floor((a+R)/TS));i++)for(const q of at.get(j*TW+i)||[])if(!taken.has(q.n)&&(q.x-x)*(q.x-x)+(q.z-z)*(q.z-z)<R*R)o.push(q);return o}
  return{taken,take,near,kinds,of:n=>of.get(n),leaf:i=>leaf.get(i),has:n=>of.has(n),back:n=>taken.delete(n)}})();
const patchOf=(x,z)=>{const i=Math.floor((RT.x*x+RT.z*z-R0)/TS),j=Math.floor((F.x*x+F.z*z-F0)/TS);return i<0||j<0||i>=TW||j>=TH?-1:j*TW+i};
const homesOn=new Map();LIST.raised.forEach(q=>{const t=patchOf(q[1],q[3]);homesOn.has(t)?homesOn.get(t).push(q):homesOn.set(t,[q])});
const oneOff=new Map();{const t=col('cu.t'),b=col('cu.b'),v=col('cu.v'),n=col('cu.i');let a=0,c=0;for(let i=0;i<t.length;i++){const q=[b[i],a,v[i],c,n[i]];oneOff.has(t[i])?oneOff.get(t[i]).push(q):oneOff.set(t[i],[q]);a+=v[i];c+=n[i]}}
const CU_=Object.fromEntries(['x','y','z','nx','ny','nz','cr','cg','cb','g','s','ix'].map(k=>[k,col('cu.'+k)]));
/* a building is modelled once and then copied */
/* one of them can look different later on: what it's built as instead */
const INSTEAD={};
const stand=i=>{const[n0,s]=LIST.builds[i],n=INSTEAD[n0]||n0;let B=STAND[n];if(!B){const k=seed;seed=s;B=STAND[n]=BUILD[n]();if(WIND[n])WIND[n](B);skinned(B);seed=k;for(const o of[B.o,B.skin]){tight(o);for(const q of['p','n','t','g','u','s','ix'])o[q].length=0}}return B};
/* ---------- what the wind and the water move ---------- */
/* s says how far a corner goes, in metres. Below 0 it isn't the wind: a flame if it glows, otherwise foam, and -.25 is water that runs (see PACK in the paint) */
const moves=(o,f)=>{for(let i=0;i<o.s.length;i++){const c=o.t[i*3]*255+.5<<16|o.t[i*3+1]*255+.5<<8|o.t[i*3+2]*255+.5,w=f(o.p[i*3],o.p[i*3+1],o.p[i*3+2],c,o.g[i],i);if(w!==undefined)o.s[i]=w}return o};
const RUNS=-.25,WIND={
  fountain:B=>moves(B.o,(x,y,z,c,g)=>c===0xe8f8f6?(y>.6?-.05:-.02):g>.2&&g<.4||[0x8cc4cc,0xa9d8da,0xa3d4d8,0xc4e8e8].includes(c)?RUNS:undefined),
  tent:B=>moves(B.o,(x,y,z,c)=>c===0xffc566&&x>.1?.16:undefined),
  oldarch:B=>moves(B.o,(x,y,z,c)=>z>.46&&(c===0x7c9a9e||c===0xe0d2b0)?.07*clamp((3-y)/1.8):undefined),
  boat:B=>moves(B.o,(x,y)=>.025+Math.max(0,y)*.06),
  stallA:B=>moves(B.o,(x,y,z)=>z>.97&&y<1.75?.04:undefined)};
WIND.stallB=WIND.stallA;
moves(M_.lily,()=>.05);moves(M_.raft,(x,y)=>.03+y*.02);
moves(M_.scarecrow,(x,y,z,c)=>Math.abs(x)>.6?.05:y<.8&&c===0x7d4a5c?.035:undefined);
moves(M_.candle,(x,y,z,c,g)=>g>.9?(y>.25?-.022:y>.2?-.006:undefined):undefined);
moves(M_.fall,(x,y,z,c,g,i)=>i<108?RUNS:-.10);
/* a fire of its own for the travelling show. It used to be a very big candle */
M_.campfire=(()=>{const o=clay();for(let i=0;i<5;i++){const a=i/5*TAU+.3;pole(o,[Math.sin(a)*.50,.06,Math.cos(a)*.50],[Math.sin(a+2.6)*.15,.20,Math.cos(a+2.6)*.15],.075,.07,6,0x6b4636,0xe2b684)}
  for(let i=0;i<8;i++){const a=i*2.4,d=i?.10+.13*(i%3)/2:0,h=i?.34+.11*((i*5)%4):.86,r=i?.085:.13,x=Math.sin(a)*d,z=Math.cos(a)*d,n=o.s.length;o.loft(5,[{y:.06,r:r*.8,x,z,c:0xf2541a,g:1},{y:.10+h*.36,r:r*1.1,x,z,c:0xff7d22},{y:.10+h*.72,r:r*.55,x:x*.8+.02,z:z*.8,c:0xffa030},{y:.10+h,r:0,x:x*.7,z:z*.7,c:0xffc650}]);
    for(let j=n;j<o.s.length;j++){const y=o.p[j*3+1];o.s[j]=y>.09+h*.9?-.11:y>.09+h*.6?-.055:y>.2?-.018:0}}return o})();
/* all of them while the game loads: about half a second, and then no house makes you wait */
LIST.builds.forEach((_,i)=>stand(i));

/* each paint comes twice: the plain one, and one that opens up. The second is only used right around the witch and her target */
const LOOKS={solid:{px:1.9},trim:{px:1.9,turned:[.82,.82,.88],shaded:[.60,.63,.76]},house:{px:0,grain:.08,turned:[.82,.82,.88],shaded:[.60,.63,.76]},flat:{px:0,grain:.04}},MATS={leaf:[leafMat]};
for(const k in LOOKS){const o=Object.assign({side:THREE.DoubleSide,pack:1},LOOKS[k]);MATS[k]=[paint(o)];if(k!=='flat')MATS[k].push(paint(Object.assign({cut:k==='solid'?1:2},o)))}
const J={solid:joiner(),trim:joiner(),house:joiner(),flat:joiner(),leaf:leafer()};
const country=new THREE.Group();country.matrixAutoUpdate=false;scene.add(country);
/* one fallen leaf: two small triangles, a light half and a dark half */
function fallen(x,z,s,c){const a=R()*TAU,b=jit(.3),ca=Math.cos(a)*s,sa=Math.sin(a)*s,y=.028+R()*.02,q=(u,v,h)=>[x+ca*u-sa*v,y+h*s,z+sa*u+ca*v],A=q(-1,0,0),B=q(1,0,.12+b*.4),C=q(.1,.62,.18),D=q(.1,-.62,.05);c=hex(c);J.flat.face([A,C,B],c);J.flat.face([A,B,D],mixc(c,0x6b2a2a,.22))}
/* small things on the grass: paper-like tufts, clover, white dots, fallen leaves */
const small=(()=>{const rx=RT.x,rz=RT.z,flat=J.flat,DUSKY=hex(0x7d8a3c),PALEY=hex(0xfff2c0);
  const dome=(x,z,w,h,c)=>{const a=mixc(c,DUSKY,.45),l=jit(.03),C=hex(c);flat.face([[x-rx*w,0,z-rz*w],[x+rx*w,0,z+rz*w],[x+rx*(w*.8+l),h*.6,z+rz*(w*.8+l)],[x+rx*l,h,z+rz*l],[x-rx*(w*.8-l),h*.6,z-rz*(w*.8-l)]],[a,a,C,mixc(c,PALEY,.45),C],[0,0,.03,.05,.03])};
  const disc=(x,y,z,s,c,e=.8)=>flat.face([0,1,2,3,4,5,6].map(i=>{const a=-i/7*TAU;return[x+Math.cos(a)*s,y,z+Math.sin(a)*s*e]}),hex(c));
  const clover=(x,z,s,c)=>{const y=.05+R()*.05;disc(x+dirS[0]*y*COT*1.3,.014,z+dirS[1]*y*COT*1.3,s*1.02,mixc(0x55794f,0x4a6a52,R()));disc(x,y,z,s,c)},dot=(x,z)=>{const s=.03+R()*.028;disc(x+dirS[0]*.05,.013,z+dirS[1]*.05,s,0x5f7f58);disc(x,.05,z,s,0xfffaf0)};
  const bloom=(x,y,z,s)=>{const[h,l]=pick(BLOOM);J.leaf.card(x,y,z,-.30,.90,.30,s*(1.2+R()*.5),3,by(h),by(l),1,.05)};
  return(r,f)=>{const[x,z]=W(r,f);if(rimAt(x,z)<-1||cobbleAt(x,z)<.4||waterAt(x,z)<.35||tillAt(x,z)<.4||Math.hypot(r-143.6,f-258.8)<1.9)return;const w=pathAt(x,z),k=R();
    if(w<.12){if(k<.14)fallen(x,z,.07+R()*.06,pick(LEAFC));return}
    if(k<.40){const n=2+Math.floor(R()*5),c=pick([0xe3cf7a,0xd6c565,0xefd98c,0xc6bd5c]);for(let j=0;j<n;j++){const[a,b]=W(r+(j-n/2)*.17+jit(.05),f+jit(.12));if(pathAt(a,b)<.05)continue;dome(a,b,.045+R()*.035,.10+R()*.09,c)}}
    else if(k<.62){const n=2+Math.floor(R()*4);for(let j=0;j<n;j++){const[a,b]=W(r+jit(.3),f+jit(.22));clover(a,b,.05+R()*.05,pick([0x7f9b45,0x8fa94e,0x6d8d47,0xb7a24a]))}}
    else if(k<.76){for(let j=0;j<3;j++){const[a,b]=W(r+jit(.25),f+jit(.2));dot(a,b)}}
    else if(k<.95){for(let j=0;j<3;j++){const[a,b]=W(r+jit(.5),f+jit(.5));fallen(a,b,.075+R()*.06,pick(LEAFC))}}
    else for(let j=0;j<3;j++){const[a,b]=W(r+jit(.18),f+jit(.18));bloom(a,.1+R()*.08,b,.13)}}})();

/* build one patch. Its own random numbers, so it always looks the same when you come back */
function lay(t){const keepSeed=seed,E=new Float64Array(12),out=[],pk=new Map(),geo={};seed=1+(t*48271+977)%2147483646;for(const k in J)J[k].clear();
  const spin=(x,y,z,a,sx,sy,sz,tx,tz)=>{const cy=Math.cos(a),s=Math.sin(a),cx=Math.cos(tx),u=Math.sin(tx),cz=Math.cos(tz),w=Math.sin(tz);E[0]=(cy*cz+s*u*w)*sx;E[1]=cx*w*sx;E[2]=(-s*cz+cy*u*w)*sx;E[3]=(-cy*w+s*u*cz)*sy;E[4]=cx*cz*sy;E[5]=(s*w+cy*u*cz)*sy;E[6]=s*cx*sz;E[7]=-u*sz;E[8]=cy*cx*sz;E[9]=x;E[10]=y;E[11]=z;return E};
  for(let i=inst.at[t];i<inst.at[t+1];i++){const q=LIST.names[inst.m[i]],l=1+jit(.05);if(LIVES.has(q)||PICKS.taken.has(i))continue;const v0=J.solid.v,big=q==='candle'&&inst.sx[i]>2.5;J.solid.add(M_[big?'campfire':q],big?spin(inst.x[i],inst.y[i],inst.z[i],0,1,1,1,0,0):spin(inst.x[i],inst.y[i],inst.z[i],inst.a[i]/4096*TAU,inst.sx[i],inst.sx[i]+inst.sy[i],inst.sx[i]+inst.sz[i],inst.tx[i],inst.tz[i]),l);if(PICKS.has(i))pk.set(i,[['solid',v0,J.solid.v]])}
  for(const[i,x,y,z,a,s]of homesOn.get(t)||[]){const B=stand(i),e=spin(x,y,z,a,s,s,s,0,0),c=Math.cos(a),n=Math.sin(a);(LIST.builds[i][2]?J.solid:J.trim).add(B.o,e);J.house.add(B.skin,e);
    for(const[u,v,w,N,q,k,h,l]of B.leaf)J.leaf.card(e[0]*u+e[3]*v+e[6]*w+x,e[1]*u+e[4]*v+e[7]*w+y,e[2]*u+e[5]*v+e[8]*w+z,N[0]*c+N[2]*n,N[1],-N[0]*n+N[2]*c,q*s,k,hex(h).map(v=>v*255),hex(l).map(v=>v*255),1,.012)}
  for(const[b,a,v,c,n]of oneOff.get(t)||[]){const r=R0+t%TW*TS,f=F0+Math.floor(t/TW)*TS,[X,Z]=W(r,f),q=CU_;J[['solid','flat','house','trim'][b]].raw(v,n,(P,N,C,o)=>{for(let j=0;j<v;j++){const k=(o+j)*3,w=(o+j)*4,i=a+j;P[k]=q.x[i]/500-40+X;P[k+1]=q.y[i]/500-40;P[k+2]=q.z[i]/500-40+Z;N[w]=(q.nx[i]-120)*1.05;N[w+1]=(q.ny[i]-120)*1.05;N[w+2]=(q.nz[i]-120)*1.05;N[w+3]=q.g[i]===76?-127:q.g[i]===64?-44:Math.min(127,q.s[i]);C[w]=q.cr[i];C[w+1]=q.cg[i];C[w+2]=q.cb[i];C[w+3]=q.g[i]}},j=>q.ix[c+j])}
  for(let i=ball.at[t];i<ball.at[t+1];i++){const[n,h,l,k,w,b,m]=BALL[ball.s[i]];J.leaf.ball(ball.x[i],ball.y[i],ball.z[i],ball.rx[i],ball.ry[i],ball.rx[i]+ball.rz[i],n,ball.d[i],k,w,b,h,l,m)}
  for(let i=leaf1.at[t];i<leaf1.at[t+1];i++){const[k,h,l]=CARD[leaf1.s[i]],n=PICKS.leaf(i);if(n&&PICKS.taken.has(n))continue;const v0=J.leaf.v;J.leaf.card(leaf1.x[i],leaf1.y[i],leaf1.z[i],leaf1.nx[i],leaf1.ny[i],leaf1.nz[i],leaf1.d[i],k,h,l,1,leaf1.w[i]);if(n){if(!pk.has(n))pk.set(n,[]);pk.get(n).push(['leaf',v0,J.leaf.v])}}
  for(let i=fall.at[t];i<fall.at[t+1];i++){const p=FALLC[fall.p[i]];for(let n=fall.c[i];n>0;n--){const a=R()*TAU,d=Math.sqrt(R())*fall.d[i];fallen(fall.x[i]+Math.cos(a)*d,fall.z[i]+Math.sin(a)*d,.075+R()*.065,R()<.72?mixc(p[0],p[1],R()):pick(LEAFC))}}
  const r=R0+t%TW*TS,f=F0+Math.floor(t/TW)*TS;for(let i=0;i<40;i++)small(r+R()*TS,f+R()*TS);
  let wet=false;for(let i=0;i<25;i++){const[x,z]=W(r+(i%5)*TS/4,f+Math.floor(i/5)*TS/4);if(waterAt(x,z)<.8)wet=true}
  for(const k in J){if(!J[k].n)continue;const g=J[k].end(),two=MATS[k],mat=two[0],m=new THREE.Mesh(g.geo,mat);m.castShadow=k!=='flat';m.receiveShadow=k!=='leaf';if(k==='leaf')m.customDepthMaterial=leafDepth;m.matrixAutoUpdate=m.frustumCulled=false;country.add(m);geo[k]=g.geo;
    let h=null;if(mat.userData.edge){h=new THREE.Mesh(g.geo,mat.userData.edge);h.receiveShadow=true;h.matrixAutoUpdate=h.frustumCulled=false;h.renderOrder=2;country.add(h)}out.push({m,h,two:two[1]?two:null,see:g.see,cast:m.castShadow?g.cast:null,on:false,sh:false,tris:g.tris})}
  seed=keepSeed;return{t,out,wet,pk,geo,r:r+TS/2,f:f+TS/2}}

/* which patches are up. New ones are added a few at a time as you walk, far ones are dropped */
const patches=new Map();let todo=[],around='';
function near(x,z,ms){const r=RT.x*x+RT.z*z,f=F.x*x+F.z*z,wide=cam.aspect<1?20:31,i0=Math.max(0,Math.floor((r-wide-R0)/TS)),i1=Math.min(TW-1,Math.floor((r+wide-R0)/TS)),j0=Math.max(0,Math.floor((f-27-F0)/TS)),j1=Math.min(TH-1,Math.floor((f+31-F0)/TS)),key=[i0,i1,j0,j1].join();
  if(key!==around){around=key;todo=[];for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++)if(!patches.has(j*TW+i))todo.push(j*TW+i);const far=t=>Math.hypot(R0+(t%TW+.5)*TS-r,F0+(Math.floor(t/TW)+.5)*TS-f);todo.sort((a,b)=>far(b)-far(a));
    for(const[t,p]of patches){const i=t%TW,j=Math.floor(t/TW);if(i<i0-1||i>i1+1||j<j0-1||j>j1+1){for(const o of p.out){country.remove(o.m);if(o.h)country.remove(o.h);o.m.geometry.dispose()}patches.delete(t)}}}
  const t0=performance.now();while(todo.length){const t=todo.pop();patches.set(t,lay(t));if(performance.now()-t0>ms)break}}
/* from now on it's built like that. Only the patch it stands on is made anew, if it's there right now */
function rebuild(name,as){if((INSTEAD[name]||name)===as)return;INSTEAD[name]=as;const i=LIST.builds.findIndex(b=>b[0]===name),q=LIST.raised.find(q=>q[0]===i),t=patchOf(q[1],q[3]),p=patches.get(t);if(!p)return;for(const o of p.out){country.remove(o.m);if(o.h)country.remove(o.h);o.m.geometry.dispose()}patches.delete(t);patches.set(t,lay(t))}
/* what the camera sees, and whose shadow falls into it */
let low=null;
function cull(){const e=cam.position,tb=Math.tan(cam.fov*Math.PI/360)*1.03,ta=tb*cam.aspect*1.02,A=e.x*RT.x+e.z*RT.z,B=e.x*CU.x+e.y*CU.y+e.z*CU.z,C=e.x*CD.x+e.y*CD.y+e.z*CD.z,hit=q=>{const d=C-q[4];return q[1]>A-d*ta&&q[0]<A+d*ta&&q[3]>B-d*tb-.5&&q[2]<B+d*tb+.5};let wet=false;
  const who=[U.uHero.value,U.uFoe.value].filter(v=>v.y>-9).map(v=>[v.x*RT.x+v.z*RT.z,v.x*CU.x+v.y*CU.y+v.z*CU.z]),by=q=>who.some(([a,b])=>q[1]>a-3.2&&q[0]<a+3.2&&q[3]>b-3.2&&q[2]<b+3.2);
  for(const p of patches.values())for(const o of p.out){o.on=hit(o.see);o.sh=o.on||!!o.cast&&hit(o.cast);o.m.visible=o.on;if(o.h)o.h.visible=o.on;if(o.on&&o.two){const w=o.two[by(o.see)?1:0];if(o.m.material!==w){o.m.material=w;if(o.h)o.h.material=w.userData.edge}}if(o.on&&p.wet)wet=true}low.visible=wet||patches.size<4}
{const s=renderer.shadowMap,draw=s.render;s.render=(l,a,b)=>{if(!country.visible)return;const T=(k)=>{for(const p of patches.values())for(const o of p.out)o.m.visible=o[k]};T('sh');draw.call(s,l,a,b);T('on')}}
const ground=new THREE.Mesh(new THREE.PlaneGeometry(1100,1100).rotateX(-Math.PI/2),groundMat);ground.receiveShadow=true;ground.renderOrder=4;country.add(ground); /* drawn after everything solid, so covered ground costs nothing */
/* water lies a little below the grass; in the gorge it lies deep */
low=new THREE.Mesh(ground.geometry,groundMat);low.position.y=-LOW;low.updateMatrix();low.receiveShadow=true;low.renderOrder=5;country.add(low);
{const G=new THREE.BufferGeometry(),p=new Float32Array(LIST.gorge.p),n=new Float32Array(p.length);for(let i=1;i<n.length;i+=3)n[i]=1;G.setAttribute('position',new THREE.BufferAttribute(p,3));G.setAttribute('normal',new THREE.BufferAttribute(n,3));G.setIndex(LIST.gorge.ix);const m=new THREE.Mesh(G,groundMat);m.receiveShadow=true;m.renderOrder=5;country.add(m)}

/* ---- where you can walk ---- */
/* bridges, the landing and the stepping stones: middle, which way it runs, half its length, half its width, how high it is along the way */
const arc=(L,h)=>x=>h*Math.cos(clamp(x/L,-1,1)*Math.PI/2),SPANS=(c=>[[...c.north,5.6,1.12,x=>arc(5.6,1.05)(x)+.07],[...c.meadow,4.9,1.38,x=>arc(4.9,.34)(x)+.05],[...c.camp,4.4,.86,x=>.3*Math.cos(x/4.4*1.4)+.05],[...c.deep,3.3,.62,x=>.26*smooth(3.3,2.6,Math.abs(x))],[...c.night,3.7,.62,x=>.26*smooth(3.7,3.0,Math.abs(x))],[52.4,-134.5,0,0,0,-1,5.7,.98,()=>.22]])(LIST.cross).map(([r,f,,,nx,ny,L,w,h])=>{const[x,z]=W(r,f),[ux,uz]=W(nx,ny);return{x,z,ux,uz,L,w,h}});
const spanAt=(x,z,out=.6)=>{for(const s of SPANS){const a=(x-s.x)*s.ux+(z-s.z)*s.uz,b=-(x-s.x)*s.uz+(z-s.z)*s.ux;if(Math.abs(a)<s.L+out&&Math.abs(b)<s.w+.25)return[s,a,b]}return null};
/* how high the ground is */
/* the church, and the steps in front of it: x to the right along its front, z out of its door, the way the model has it */
const CHURCH_=(([,x,,z,a,s])=>({x,z,c:Math.cos(a),n:Math.sin(a),s}))(LIST.raised.find(q=>LIST.builds[q[0]][0]==='church')),atChurch=(x,z)=>{const q=CHURCH_,a=x-q.x,b=z-q.z;return[(a*q.c-b*q.n)/q.s,(a*q.n+b*q.c)/q.s]},fromChurch=(u,v)=>{const q=CHURCH_;return[q.x+(u*q.c+v*q.n)*q.s,q.z+(-u*q.n+v*q.c)*q.s]};
/* once its front is gone you can walk in: the floor in there, and the two steps up to the altar */
const openChurch=()=>INSTEAD.church==='churchB',inNave=(u,v)=>v<4.9&&v>-6.4&&u>-1.9&&u<4.3;
const stairs=(x,z)=>{const a=x-CHURCH_.x,b=z-CHURCH_.z;if(a*a+b*b>170)return 0;const[u,v]=atChurch(x,z);if(inNave(u,v)&&openChurch())return(PORCH_+.02+(v<.60?.34:v<.95?.17:0))*CHURCH_.s;for(const[w,z0,z1,h]of STEPS_)if(v>=z0-.1&&v<z1&&Math.abs(u-1.2)<w)return h*CHURCH_.s;return 0};
const lift=(x,z)=>{const q=spanAt(x,z,0);return q?q[0].h(q[1]):stairs(x,z)};
/* how thick the leaves lie there: 0 none, 1 a whole carpet. And where water comes down a cliff */
const strewn=(x,z)=>{const i=Math.floor((RT.x*x+RT.z*z-R0)/TS),j=Math.floor((F.x*x+F.z*z-F0)/TS);if(i<0||j<0||i>=TW||j>=TH)return 0;let n=0;const t=j*TW+i;for(let k=fall.at[t];k<fall.at[t+1];k++){const a=fall.x[k]-x,b=fall.z[k]-z,d=fall.d[k];if(a*a+b*b<d*d)n+=fall.c[k]/(d*d)}return Math.min(1,n/STREWN)},STREWN=9;
const falls=(()=>{const m=LIST.names.indexOf('fall'),l=[];for(let i=0;i<inst.at[TW*TH];i++)if(inst.m[i]===m)l.push({x:inst.x[i],z:inst.z[i]});return l})();
/* the hunter's camp isn't in the packed world. What stands there, right and up from his fire, and how far around it nobody walks. at: which of his spots he's at */
const CAMP={at:-1,o:[[0,0,.52],[-.1,2.45,.50],[.9,2.45,.50],[-.15,3.3,.52],[.95,3.3,.52],[.4,3.8,.50],[1.25,.25,.18],[2,.32,.18],[-1.35,2.7,.34]],all:[]};CAMP.sites=[[-137.3,102.3],[-126,200],[3,72],[139,107],[72,245],[-2,-85],[123,-110],[-133,-26]].map(([r,f])=>CAMP.o.map(([a,b,q])=>[...W(r+a,f+b),q]));CAMP.all=CAMP.sites.flat();
/* the whole country as squares of a metre, for finding the way: 0 nobody can stand there, 1 close to something, 2 open. r0 and f0: its lower left corner */
function survey(r0,f0,nr,nf){const g=new Uint8Array(nr*nf);for(let j=0,c=0;j<nf;j++)for(let i=0;i<nr;i++,c++){const[x,z]=W(r0+i+.5,f0+j+.5),e=rimAt(x,z)-1.6;if(e<0)continue;const d=Math.min(e,waterAt(x,z)-.38);g[c]=d<0?0:d<.7?1:2}
  for(let k=0;k<bumps.N+CAMP.all.length;k++){const o=CAMP.all[k-bumps.N],x=o?o[0]:bumps.x[k],z=o?o[1]:bumps.z[k],q=(o?o[2]:bumps.q[k])+.36,r=RT.x*x+RT.z*z-r0-.5,f=F.x*x+F.z*z-f0-.5,m=q+.6;for(let j=Math.max(0,Math.ceil(f-m));j<=Math.min(nf-1,f+m);j++)for(let i=Math.max(0,Math.ceil(r-m));i<=Math.min(nr-1,r+m);i++){const c=j*nr+i,d=Math.hypot(i-r,j-f)-q;if(d<0)g[c]=0;else if(d<.6&&g[c]>1)g[c]=1}}
  /* bridges last: they go over the water */
  for(const s of SPANS){const r=RT.x*s.x+RT.z*s.z-r0,f=F.x*s.x+F.z*s.z-f0,m=s.L+2;for(let j=Math.floor(f-m);j<f+m;j++)for(let i=Math.floor(r-m);i<r+m;i++){const[x,z]=W(r0+i+.5,f0+j+.5),a=(x-s.x)*s.ux+(z-s.z)*s.uz,b=-(x-s.x)*s.uz+(z-s.z)*s.ux;if(Math.abs(a)<(s.L>5.65?s.L-.4:s.L+.6)&&Math.abs(b)<Math.max(.75,s.w-.3))g[j*nr+i]=2}}
  return g}
/* in there: through the gap where the front was, between the benches, and up to the altar. false: not in there */
function nave(p,r){const a=p.x-CHURCH_.x,b=p.z-CHURCH_.z;if(a*a+b*b>170)return false;let[u,v]=atChurch(p.x,p.z);const q=r/CHURCH_.s;if(v>=5.3||v<-6||u<-.85||u>3.4)return false;v=Math.max(v,.36+q);
  const w=v<1.72-q?[-1.3+q,3.7-q]:v<4.1+q?[.34+q,2.06-q]:[-.85+q,3.38-q];if(u<w[0]||u>w[1]){const d=u<w[0]?w[0]-u:w[1]-u,e=v>3?4.1+q-v:v<2.4?1.72-q-v-.001:9;if(v<4.1+q&&v>=1.72-q&&Math.abs(e)<Math.abs(d))v+=e;else u+=d}
  [p.x,p.z]=fromChurch(u,v);return true}
/* what the story has put somewhere for good: x, z, how far around it nobody can walk */
const EXTRA=[];
/* nobody walks through things, into the water or off the edge of the world. r: how wide the walker is */
function bump(p,r,swims){if(openChurch()&&nave(p,r))return;for(const[x,z,k]of EXTRA){const dx=p.x-x,dz=p.z-z;if(Math.abs(dx)<3&&Math.abs(dz)<3){const d=Math.hypot(dx,dz),q=k+r;if(d<q&&d>1e-4){p.x=x+dx/d*q;p.z=z+dz/d*q}}}const a=RT.x*p.x+RT.z*p.z-R0,b=F.x*p.x+F.z*p.z-F0,m=3+r,i0=Math.max(0,Math.floor((a-m)/TS)),i1=Math.min(TW-1,Math.floor((a+m)/TS)),j0=Math.max(0,Math.floor((b-m)/TS)),j1=Math.min(TH-1,Math.floor((b+m)/TS));
  for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++){const t=j*TW+i;for(let k=bumps.at[t];k<bumps.at[t+1];k++){const dx=p.x-bumps.x[k],dz=p.z-bumps.z[k],d=Math.hypot(dx,dz),q=bumps.q[k]+r;if(d<q&&d>1e-4){p.x=bumps.x[k]+dx/d*q;p.z=bumps.z[k]+dz/d*q}}}
  const H=CAMP.sites[CAMP.at];if(H&&Math.abs(p.x-H[0][0])<9&&Math.abs(p.z-H[0][1])<9)for(const[x,z,k]of H){const dx=p.x-x,dz=p.z-z,d=Math.hypot(dx,dz),q=k+r;if(d<q&&d>1e-4){p.x=x+dx/d*q;p.z=z+dz/d*q}}
  const push=(at,want)=>{const d=at(p.x,p.z);if(d>=want)return;const e=.7,gx=at(p.x+e,p.z)-at(p.x-e,p.z),gz=at(p.x,p.z+e)-at(p.x,p.z-e),g=Math.hypot(gx,gz);if(g>1e-3){const k=Math.min(want-d,1.5);p.x+=gx/g*k;p.z+=gz/g*k}};
  const s=swims?null:spanAt(p.x,p.z);if(!s)push(rimAt,1.2+r);
  if(s){const[q,u,v]=s;if(waterAt(p.x,p.z)<r+.35){const w=Math.max(0,q.w-r*.8);if(Math.abs(v)>w){const k=v-Math.sign(v)*w;p.x+=q.uz*k;p.z-=q.ux*k}if(q.L>5.65&&u>q.L-.4){const k=u-q.L+.4;p.x-=q.ux*k;p.z-=q.uz*k}}}else if(!swims)push(waterAt,r)}
/* what stands within R of a spot, as [name, x, z, turn, size]. Low round leaves are bushes */
function things(x,z,R){const o=[],a=RT.x*x+RT.z*z-R0,b=F.x*x+F.z*z-F0,near_=(u,v)=>(u-x)*(u-x)+(v-z)*(v-z)<R*R;
  for(let j=Math.max(0,Math.floor((b-R)/TS));j<=Math.min(TH-1,Math.floor((b+R)/TS));j++)for(let i=Math.max(0,Math.floor((a-R)/TS));i<=Math.min(TW-1,Math.floor((a+R)/TS));i++){const t=j*TW+i;
    for(let k=inst.at[t];k<inst.at[t+1];k++)if(near_(inst.x[k],inst.z[k]))o.push([LIST.names[inst.m[k]],inst.x[k],inst.z[k],inst.a[k]/4096*TAU,inst.sx[k]]);
    for(let k=ball.at[t];k<ball.at[t+1];k++)if(ball.y[k]-ball.ry[k]<.3&&ball.rx[k]<1.6&&near_(ball.x[k],ball.z[k]))o.push(['bush',ball.x[k],ball.z[k],0,ball.rx[k]])}
  return o}

/* ---------- air: lantern halos, drifting leaves ---------- */
/* flat squares that face you. One mesh for all halos */
const halo=(()=>{const p=[],o=[],k=[],ix=[];glows.forEach(([x,y,z,s,r],i)=>{for(const[a,b]of[[-1,-1],[1,-1],[1,1],[-1,1]]){p.push(x,y,z);o.push(a,b);k.push(s,r)}ix.push(i*4,i*4+1,i*4+2,i*4,i*4+2,i*4+3)});
  const G=new THREE.BufferGeometry();G.setAttribute('position',new THREE.BufferAttribute(new Float32Array(p),3));G.setAttribute('off',new THREE.BufferAttribute(new Float32Array(o),2));G.setAttribute('k',new THREE.BufferAttribute(new Float32Array(k),2));G.setIndex(ix);
  const m=new THREE.Mesh(G,new THREE.ShaderMaterial({uniforms:U,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,
    vertexShader:`uniform float uTime;attribute vec2 off,k;varying vec2 q;varying float a;void main(){vec4 v=viewMatrix*vec4(position,1.);a=.86+.10*sin(uTime*7.+k.y*40.)+.06*sin(uTime*13.+k.y*90.);v.xy+=off*k.x*(.96+.04*a);v.z+=k.x;q=off;gl_Position=projectionMatrix*v;}`,
    fragmentShader:`varying vec2 q;varying float a;void main(){float d=length(q),g=pow(max(0.,1.-d),2.2);gl_FragColor=vec4(vec3(1.,.60,.24)*g*.34*a+vec3(1.,.84,.55)*pow(max(0.,1.-d*3.2),2.)*.30,1.);}`}));
  m.frustumCulled=false;m.renderOrder=6;country.add(m);return m})();
const drift=(()=>{const N=44,p=[],o=[],k=[],c=[],ix=[];for(let i=0;i<N;i++){const s=[R(),R(),R(),R()],q=hex(pick(LEAFC));for(const[a,b]of[[-1,0],[0,-.62],[1,0],[0,.62]]){p.push(0,0,0);o.push(a,b);k.push(...s);c.push(...(b>0?mixc(q,0x7a2f2c,.2):q))}ix.push(i*4,i*4+1,i*4+2,i*4,i*4+2,i*4+3)}
  const G=new THREE.BufferGeometry(),A=(a,n)=>new THREE.BufferAttribute(new Float32Array(a),n);G.setAttribute('position',A(p,3));G.setAttribute('off',A(o,2));G.setAttribute('k',A(k,4));G.setAttribute('tint',A(c,3));G.setIndex(ix);
  const at={value:new THREE.Vector3()};const m=new THREE.Mesh(G,new THREE.ShaderMaterial({uniforms:Object.assign({uAt:at},U),side:THREE.DoubleSide,
    vertexShader:`uniform float uTime,uFar;uniform vec3 uAt;uniform vec4 uGloom;attribute vec2 off;attribute vec4 k;attribute vec3 tint;varying vec3 c;
void main(){float life=mod(uTime*(.055+k.w*.05)+k.y,1.),s=.075+k.z*.06;vec3 b=vec3(k.x,0.,fract(k.x*7.31+k.y*3.7))*34.;b.xz+=vec2(uTime*.35,uTime*.12)+life*vec2(1.6,.7);
  vec3 p;p.xz=mod(b.xz-uAt.xz+17.,34.)-17.+uAt.xz;p.y=mix(8.2,.03,life);float a=uTime*(1.1+k.z)+k.x*30.,w=sin(a)*.5;p.x+=w;p.z+=cos(a*.8)*.35;
  float r=a*1.3,t=sin(a*1.7)*1.1;vec3 u=vec3(cos(r),sin(t)*.55,sin(r)),v=vec3(-sin(r)*cos(t),sin(t),cos(r)*cos(t));p+=(u*off.x+v*off.y)*s*smoothstep(0.,.06,life)*(1.-smoothstep(.97,1.,life));
  c=tint*(.82+.3*abs(cos(t)))*mix(1.,.42,uGloom.w*(1.-smoothstep(uGloom.z*.68,uGloom.z,distance(p.xz,uGloom.xy))));gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,
    fragmentShader:`varying vec3 c;void main(){gl_FragColor=vec4(c,1.);}`}));m.frustumCulled=false;country.add(m);return{m,at}})();
/* smoke from every chimney: soft puffs that rise and thin out. One mesh for all of them */
{const p=[],o=[],k=[],ix=[];let n=0;for(const[x,y,z]of SMOKE)for(let i=0;i<7;i++){for(const[a,b]of[[-1,-1],[1,-1],[1,1],[-1,1]]){p.push(x,y,z);o.push(a,b);k.push(i/7,((x*7+z*13)%1+1)%1)}ix.push(n,n+1,n+2,n,n+2,n+3);n+=4}
  const G=new THREE.BufferGeometry(),A=(a,m)=>new THREE.BufferAttribute(new Float32Array(a),m);G.setAttribute('position',A(p,3));G.setAttribute('off',A(o,2));G.setAttribute('k',A(k,2));G.setIndex(ix);
  const m=new THREE.Mesh(G,new THREE.ShaderMaterial({uniforms:U,transparent:true,depthWrite:false,vertexShader:`uniform float uTime;attribute vec2 off,k;varying vec2 q;varying float a;void main(){float t=fract(k.x+uTime*.045+k.y);vec3 w=position+vec3(${(RT.x*1.6).toFixed(3)},0.,${(RT.z*1.6).toFixed(3)})*t*t*1.6+vec3(sin(uTime*.5+t*5.+k.y*9.)*.18*t,t*3.4,0.);vec4 v=viewMatrix*vec4(w,1.);v.xy+=off*(.26+t*.95);a=smoothstep(0.,.12,t)*(1.-t)*(1.-t);q=off;gl_Position=projectionMatrix*v;}`,
    fragmentShader:`varying vec2 q;varying float a;void main(){float d=length(q+vec2(.12,-.16)*sin(q.x*3.));gl_FragColor=vec4(mix(vec3(.78,.74,.80),vec3(1.,.96,.90),clamp(.5+q.y*.5-q.x*.2,0.,1.)),smoothstep(1.,.25,d)*a*.62);}`}));m.frustumCulled=false;m.renderOrder=7;country.add(m)}


/* ---------- the animals: what they are made of, and one mesh that holds all that are near her ---------- */
/* They look the way they always did (M_.sheep and so on), but every corner now hangs on a joint. j: where the joints are, on: what each one hangs on (-1: the animal as a whole).
   Their corners are worked out anew for every picture. That is cheap, a sheep has about 170 of them, and it takes one mesh for all of them together */
const LIVES=new Set(['sheep','duck','duckB','goose','hen','henB','catA','catB','catC']);
