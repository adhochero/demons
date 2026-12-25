
/* ---------- building the ground around you ---------- */
/* copies of models are joined into one mesh per patch. Points are kept small: 20 bytes each */
const PAL={amber:[0xffc650,0xcf6a2c],orange:[0xffa23f,0xb84a2b],red:[0xef6f3f,0x93313a],gold:[0xfbdc6a,0xc58f35],olive:[0xd3cb62,0x74843f],moss:[0xa9b85a,0x4d7048],rust:[0xd98a4a,0x84413a]};
const LEAFC=[0xf2a13a,0xe2702f,0xc9482f,0xf4c552,0xb5562f,0xe08a33],BLOOM=[[0xff9a45,0xd9542c],[0xffb25c,0xe06a30],[0xfff1d0,0xe7b48a]];
const tight=o=>o.q||(o.q={n:o.g.length,p:new Float32Array(o.p),N:new Float32Array(o.n),c:Uint8Array.from(o.t,v=>v*255+.5),g:Uint8Array.from(o.g,v=>v*255+.5),s:Int8Array.from(o.s,v=>Math.min(127,v*508)),ix:new Uint32Array(o.ix)});
const more=(A,n)=>{if(n<=A.length)return A;const B=new A.constructor(Math.max(n,A.length*2));B.set(A);return B};
/* the camera never turns, so what it can see is a box in its own directions: a across the screen, b up the screen, c toward it.
   "cast" is the same box with the shadow on the ground added */
const CD=new THREE.Vector3(Math.sin(YAW)*Math.cos(.64),Math.sin(.64),Math.cos(YAW)*Math.cos(.64)),CU=new THREE.Vector3().crossVectors(CD,RT),SX=sunDir.x/sunDir.y,SZ=sunDir.z/sunDir.y;
const boxes=(P,v,pad)=>{let a0=1e9,a1=-1e9,b0=1e9,b1=-1e9,c0=1e9,d0=1e9,d1=-1e9,e0=1e9,e1=-1e9,f0=1e9;
  for(let i=0;i<v*3;i+=3){const x=P[i],y=P[i+1],z=P[i+2],a=x*RT.x+z*RT.z,b=x*CU.x+y*CU.y+z*CU.z,c=x*CD.x+y*CD.y+z*CD.z;if(a<a0)a0=a;if(a>a1)a1=a;if(b<b0)b0=b;if(b>b1)b1=b;if(c<c0)c0=c;
    const X=x-SX*y,Z=z-SZ*y,d=X*RT.x+Z*RT.z,e=X*CU.x+Z*CU.z,f=X*CD.x+Z*CD.z;if(d<d0)d0=d;if(d>d1)d1=d;if(e<e0)e0=e;if(e>e1)e1=e;if(f<f0)f0=f}
  return{see:[a0-pad,a1+pad,b0-pad,b1+pad,c0-pad],cast:[Math.min(a0,d0)-pad,Math.max(a1,d1)+pad,Math.min(b0,e0)-pad,Math.max(b1,e1)+pad,Math.min(c0,f0)-pad]}};
function joiner(){let P=new Float32Array(24576),N=new Int8Array(32768),C=new Uint8Array(32768),I=new Uint32Array(49152),v=0,i=0;
  const room=(a,b)=>{P=more(P,(v+a)*3);N=more(N,(v+a)*4);C=more(C,(v+a)*4);I=more(I,i+b)};
  return{get n(){return i/3},clear(){v=i=0},
    /* e: where it goes, as three directions and a place. m: a little lighter or darker */
    add(o,e,m=1){const q=tight(o),n=q.n,l=q.ix.length;room(n,l);const[ax,ay,az,bx,by,bz,cx,cy,cz,X,Y,Z]=e,A=1/(ax*ax+ay*ay+az*az),B=1/(bx*bx+by*by+bz*bz),D=1/(cx*cx+cy*cy+cz*cz);
      for(let j=0,k=v*3,w=v*4;j<n;j++,k+=3,w+=4){const x=q.p[j*3],y=q.p[j*3+1],z=q.p[j*3+2],u=q.N[j*3]*A,s=q.N[j*3+1]*B,t=q.N[j*3+2]*D,a=ax*u+bx*s+cx*t,b=ay*u+by*s+cy*t,c=az*u+bz*s+cz*t,h=127/(Math.sqrt(a*a+b*b+c*c)||1);
        P[k]=ax*x+bx*y+cx*z+X;P[k+1]=ay*x+by*y+cy*z+Y;P[k+2]=az*x+bz*y+cz*z+Z;N[w]=a*h;N[w+1]=b*h;N[w+2]=c*h;N[w+3]=q.s[j];
        const r=q.c[j*3]*m,g=q.c[j*3+1]*m,f=q.c[j*3+2]*m;C[w]=r>255?255:r;C[w+1]=g>255?255:g;C[w+2]=f>255?255:f;C[w+3]=q.g[j]}
      for(let j=0;j<l;j++)I[i++]=q.ix[j]+v;v+=n},
    /* a small flat shape on the ground, lit from above */
    face(p,c,s=0){const n=p.length;room(n,n*3);const many=Array.isArray(c[0]);for(let j=0;j<n;j++){const q=p[j],t=many?c[j%c.length]:c,k=(v+j)*3,w=(v+j)*4;P[k]=q[0];P[k+1]=q[1];P[k+2]=q[2];N[w]=0;N[w+1]=127;N[w+2]=0;N[w+3]=s?s[j]*508:0;C[w]=Math.min(255,t[0]*255+.5);C[w+1]=Math.min(255,t[1]*255+.5);C[w+2]=Math.min(255,t[2]*255+.5);C[w+3]=0}
      for(let j=1;j<n-1;j++){I[i++]=v;I[i++]=v+j;I[i++]=v+j+1}v+=n},
    /* one-off shapes come ready made */
    raw(n,l,fp,fi){room(n,l);fp(P,N,C,v);for(let j=0;j<l;j++)I[i++]=fi(j)+v;v+=n},
    end(){const G=new THREE.BufferGeometry();G.setAttribute('position',new THREE.BufferAttribute(P.slice(0,v*3),3));G.setAttribute('ns',new THREE.BufferAttribute(N.slice(0,v*4),4,true));G.setAttribute('tg',new THREE.BufferAttribute(C.slice(0,v*4),4,true));
      G.setIndex(new THREE.BufferAttribute(v<65536?Uint16Array.from(I.subarray(0,i)):I.slice(0,i),1));return Object.assign({geo:G,tris:i/3},boxes(P,v,.15))}}}
/* leaves: 32 bytes a point */
function leafer(){let P=new Float32Array(24576),N=new Int8Array(32768),O=new Int16Array(32768),H=new Uint8Array(32768),L=new Uint8Array(32768),v=0,big=0;
  const k={get n(){return v/2},clear(){v=0;big=0},
    card(x,y,z,nx,ny,nz,size,kind,hi,lo,m,sway){if((v+4)*4>N.length){const n=(v+4)*4;P=more(P,n);N=more(N,n);O=more(O,n);H=more(H,n);L=more(L,n)}
      const rot=R()*TAU,c=Math.cos(rot)*size*.5,s=Math.sin(rot)*size*.5,rr=R()*255,a=(kind%2)*.5+.004,b=(kind>>1)*.5+.004,w=Math.min(127,sway*508);if(size>big)big=size;
      for(let q=0;q<4;q++,v++){const i=q===1||q===2?1:-1,j=q>1?1:-1,e=v*4;P[v*3]=x;P[v*3+1]=y;P[v*3+2]=z;N[e]=nx*127;N[e+1]=ny*127;N[e+2]=nz*127;N[e+3]=w;O[e]=(i*c-j*s)*8191;O[e+1]=(i*s+j*c)*8191;O[e+2]=(a+(i+1)*.246)*32767;O[e+3]=(b+(j+1)*.246)*32767;
        for(let u=0;u<3;u++){H[e+u]=Math.min(255,hi[u]*m);L[e+u]=Math.min(255,lo[u]*m)}H[e+3]=rr;L[e+3]=255}},
    ball(x,y,z,rx,ry,rz,n,size,kind,sway,low,hi,lo,mix){const off=R()*TAU;for(let i=0;i<n;i++){const ny=1-(1-low)*(i+.5)/n,a=off+i*2.39996+jit(.4),s=Math.sqrt(Math.max(0,1-ny*ny)),nx=Math.cos(a)*s,nz=Math.sin(a)*s,d=.78+R()*.24,v=1+jit(.07),m=mix&&R()<mix[0];
      k.card(x+nx*rx*d,y+ny*ry*d,z+nz*rz*d,nx,ny,nz,size*(.84+R()*.36),kind,m?mix[1]:hi,m?mix[2]:lo,v,sway*(.6+.8*(ny+1)*.5))}},
    end(){const G=new THREE.BufferGeometry(),n=v/4,I=new(v<65536?Uint16Array:Uint32Array)(n*6);for(let i=0;i<n;i++){const a=i*4,b=i*6;I[b]=a;I[b+1]=a+1;I[b+2]=a+2;I[b+3]=a;I[b+4]=a+2;I[b+5]=a+3}G.setAttribute('position',new THREE.BufferAttribute(P.slice(0,v*3),3));G.setAttribute('ns',new THREE.BufferAttribute(N.slice(0,v*4),4,true));G.setAttribute('ou',new THREE.BufferAttribute(O.slice(0,v*4),4,true));G.setAttribute('hi',new THREE.BufferAttribute(H.slice(0,v*4),4,true));G.setAttribute('lo',new THREE.BufferAttribute(L.slice(0,v*4),4,true));G.setIndex(new THREE.BufferAttribute(I,1));
      return Object.assign({geo:G,tris:n*2},boxes(P,v,.15+big*.71))}};return k}

/* ---- what stands where ---- */
const inst=table('inst',400,'m','y','a','sx','sy','sz','tx','tz'),ball=table('ball',400,'s','y','rx','ry','rz','d'),leaf1=table('card',400,'s','y','nx','ny','nz','d','w'),fall=table('fall',400,'p','d','c'),bumps=table('col',400,'q');
const by=c=>[c>>16&255,c>>8&255,c&255],BALL=LIST.balls.map(([n,h,l,k,w,b,m])=>[n,by(h),by(l),k,w,b,m?[m[0],by(m[1]),by(m[2])]:null]),CARD=LIST.cards.map(([k,h,l])=>[k,by(h),by(l)]),FALLC=LIST.pal.map(q=>q.map(hex));
const patchOf=(x,z)=>{const i=Math.floor((RT.x*x+RT.z*z-R0)/TS),j=Math.floor((F.x*x+F.z*z-F0)/TS);return i<0||j<0||i>=TW||j>=TH?-1:j*TW+i};
const homesOn=new Map();LIST.raised.forEach(q=>{const t=patchOf(q[1],q[3]);homesOn.has(t)?homesOn.get(t).push(q):homesOn.set(t,[q])});
const oneOff=new Map();{const t=col('cu.t'),b=col('cu.b'),v=col('cu.v'),n=col('cu.i');let a=0,c=0;for(let i=0;i<t.length;i++){const q=[b[i],a,v[i],c,n[i]];oneOff.has(t[i])?oneOff.get(t[i]).push(q):oneOff.set(t[i],[q]);a+=v[i];c+=n[i]}}
const CU_=Object.fromEntries(['x','y','z','nx','ny','nz','cr','cg','cb','g','s','ix'].map(k=>[k,col('cu.'+k)]));
/* a building is modelled once and then copied */
const stand=i=>{const[n,s]=LIST.builds[i];let B=STAND[n];if(!B){const k=seed;seed=s;B=STAND[n]=BUILD[n]();skinned(B);seed=k;for(const o of[B.o,B.skin]){tight(o);for(const q of['p','n','t','g','u','s','ix'])o[q].length=0}}return B};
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
function lay(t){const keepSeed=seed,E=new Float64Array(12),out=[];seed=1+(t*48271+977)%2147483646;for(const k in J)J[k].clear();
  const spin=(x,y,z,a,sx,sy,sz,tx,tz)=>{const cy=Math.cos(a),s=Math.sin(a),cx=Math.cos(tx),u=Math.sin(tx),cz=Math.cos(tz),w=Math.sin(tz);E[0]=(cy*cz+s*u*w)*sx;E[1]=cx*w*sx;E[2]=(-s*cz+cy*u*w)*sx;E[3]=(-cy*w+s*u*cz)*sy;E[4]=cx*cz*sy;E[5]=(s*w+cy*u*cz)*sy;E[6]=s*cx*sz;E[7]=-u*sz;E[8]=cy*cx*sz;E[9]=x;E[10]=y;E[11]=z;return E};
  for(let i=inst.at[t];i<inst.at[t+1];i++)J.solid.add(M_[LIST.names[inst.m[i]]],spin(inst.x[i],inst.y[i],inst.z[i],inst.a[i]/4096*TAU,inst.sx[i],inst.sx[i]+inst.sy[i],inst.sx[i]+inst.sz[i],inst.tx[i],inst.tz[i]),1+jit(.05));
  for(const[i,x,y,z,a,s]of homesOn.get(t)||[]){const B=stand(i),e=spin(x,y,z,a,s,s,s,0,0),c=Math.cos(a),n=Math.sin(a);(LIST.builds[i][2]?J.solid:J.trim).add(B.o,e);J.house.add(B.skin,e);
    for(const[u,v,w,N,q,k,h,l]of B.leaf)J.leaf.card(e[0]*u+e[3]*v+e[6]*w+x,e[1]*u+e[4]*v+e[7]*w+y,e[2]*u+e[5]*v+e[8]*w+z,N[0]*c+N[2]*n,N[1],-N[0]*n+N[2]*c,q*s,k,hex(h).map(v=>v*255),hex(l).map(v=>v*255),1,.012)}
  for(const[b,a,v,c,n]of oneOff.get(t)||[]){const r=R0+t%TW*TS,f=F0+Math.floor(t/TW)*TS,[X,Z]=W(r,f),q=CU_;J[['solid','flat','house','trim'][b]].raw(v,n,(P,N,C,o)=>{for(let j=0;j<v;j++){const k=(o+j)*3,w=(o+j)*4,i=a+j;P[k]=q.x[i]/500-40+X;P[k+1]=q.y[i]/500-40;P[k+2]=q.z[i]/500-40+Z;N[w]=(q.nx[i]-120)*1.05;N[w+1]=(q.ny[i]-120)*1.05;N[w+2]=(q.nz[i]-120)*1.05;N[w+3]=Math.min(127,q.s[i]);C[w]=q.cr[i];C[w+1]=q.cg[i];C[w+2]=q.cb[i];C[w+3]=q.g[i]}},j=>q.ix[c+j])}
  for(let i=ball.at[t];i<ball.at[t+1];i++){const[n,h,l,k,w,b,m]=BALL[ball.s[i]];J.leaf.ball(ball.x[i],ball.y[i],ball.z[i],ball.rx[i],ball.ry[i],ball.rx[i]+ball.rz[i],n,ball.d[i],k,w,b,h,l,m)}
  for(let i=leaf1.at[t];i<leaf1.at[t+1];i++){const[k,h,l]=CARD[leaf1.s[i]];J.leaf.card(leaf1.x[i],leaf1.y[i],leaf1.z[i],leaf1.nx[i],leaf1.ny[i],leaf1.nz[i],leaf1.d[i],k,h,l,1,leaf1.w[i])}
  for(let i=fall.at[t];i<fall.at[t+1];i++){const p=FALLC[fall.p[i]];for(let n=fall.c[i];n>0;n--){const a=R()*TAU,d=Math.sqrt(R())*fall.d[i];fallen(fall.x[i]+Math.cos(a)*d,fall.z[i]+Math.sin(a)*d,.075+R()*.065,R()<.72?mixc(p[0],p[1],R()):pick(LEAFC))}}
  const r=R0+t%TW*TS,f=F0+Math.floor(t/TW)*TS;for(let i=0;i<40;i++)small(r+R()*TS,f+R()*TS);
  let wet=false;for(let i=0;i<25;i++){const[x,z]=W(r+(i%5)*TS/4,f+Math.floor(i/5)*TS/4);if(waterAt(x,z)<.8)wet=true}
  for(const k in J){if(!J[k].n)continue;const g=J[k].end(),two=MATS[k],mat=two[0],m=new THREE.Mesh(g.geo,mat);m.castShadow=k!=='flat';m.receiveShadow=k!=='leaf';if(k==='leaf')m.customDepthMaterial=leafDepth;m.matrixAutoUpdate=m.frustumCulled=false;country.add(m);
    let h=null;if(mat.userData.edge){h=new THREE.Mesh(g.geo,mat.userData.edge);h.receiveShadow=true;h.matrixAutoUpdate=h.frustumCulled=false;h.renderOrder=2;country.add(h)}out.push({m,h,two:two[1]?two:null,see:g.see,cast:m.castShadow?g.cast:null,on:false,sh:false,tris:g.tris})}
  seed=keepSeed;return{t,out,wet,r:r+TS/2,f:f+TS/2}}

/* which patches are up. New ones are added a few at a time as you walk, far ones are dropped */
const patches=new Map();let todo=[],around='';
function near(x,z,ms){const r=RT.x*x+RT.z*z,f=F.x*x+F.z*z,wide=cam.aspect<1?20:31,i0=Math.max(0,Math.floor((r-wide-R0)/TS)),i1=Math.min(TW-1,Math.floor((r+wide-R0)/TS)),j0=Math.max(0,Math.floor((f-27-F0)/TS)),j1=Math.min(TH-1,Math.floor((f+31-F0)/TS)),key=[i0,i1,j0,j1].join();
  if(key!==around){around=key;todo=[];for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++)if(!patches.has(j*TW+i))todo.push(j*TW+i);const far=t=>Math.hypot(R0+(t%TW+.5)*TS-r,F0+(Math.floor(t/TW)+.5)*TS-f);todo.sort((a,b)=>far(b)-far(a));
    for(const[t,p]of patches){const i=t%TW,j=Math.floor(t/TW);if(i<i0-1||i>i1+1||j<j0-1||j>j1+1){for(const o of p.out){country.remove(o.m);if(o.h)country.remove(o.h);o.m.geometry.dispose()}patches.delete(t)}}}
  const t0=performance.now();while(todo.length){const t=todo.pop();patches.set(t,lay(t));if(performance.now()-t0>ms)break}}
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
const arc=(L,h)=>x=>h*Math.cos(clamp(x/L,-1,1)*Math.PI/2),SPANS=(c=>[[...c.west,4.9,1.38,x=>arc(4.9,.34)(x)+.05],[...c.north,5.6,1.12,x=>arc(5.6,1.05)(x)+.07],[...c.east,4.9,1.38,x=>arc(4.9,.34)(x)+.05],[...c.meadow,4.9,1.38,x=>arc(4.9,.34)(x)+.05],[...c.camp,4.4,.86,x=>.3*Math.cos(x/4.4*1.4)+.05],[...c.shore,4.4,.86,x=>.3*Math.cos(x/4.4*1.4)+.05],[...c.deep,3.3,.62,x=>.26*smooth(3.3,2.6,Math.abs(x))],[52.4,-134.5,0,0,0,-1,5.7,.98,()=>.22]])(LIST.cross).map(([r,f,,,nx,ny,L,w,h])=>{const[x,z]=W(r,f),[ux,uz]=W(nx,ny);return{x,z,ux,uz,L,w,h}});
const spanAt=(x,z,out=.6)=>{for(const s of SPANS){const a=(x-s.x)*s.ux+(z-s.z)*s.uz,b=-(x-s.x)*s.uz+(z-s.z)*s.ux;if(Math.abs(a)<s.L+out&&Math.abs(b)<s.w+.25)return[s,a,b]}return null};
/* how high the ground is */
const lift=(x,z)=>{const q=spanAt(x,z,0);return q?q[0].h(q[1]):0};
/* the whole country as squares of a metre, for finding the way: 0 nobody can stand there, 1 close to something, 2 open. r0 and f0: its lower left corner */
function survey(r0,f0,nr,nf){const g=new Uint8Array(nr*nf);for(let j=0,c=0;j<nf;j++)for(let i=0;i<nr;i++,c++){const[x,z]=W(r0+i+.5,f0+j+.5),e=rimAt(x,z)-1.6;if(e<0)continue;const d=Math.min(e,waterAt(x,z)-.38);g[c]=d<0?0:d<.7?1:2}
  for(let k=0;k<bumps.N;k++){const x=bumps.x[k],z=bumps.z[k],q=bumps.q[k]+.36,r=RT.x*x+RT.z*z-r0-.5,f=F.x*x+F.z*z-f0-.5,m=q+.6;for(let j=Math.max(0,Math.ceil(f-m));j<=Math.min(nf-1,f+m);j++)for(let i=Math.max(0,Math.ceil(r-m));i<=Math.min(nr-1,r+m);i++){const c=j*nr+i,d=Math.hypot(i-r,j-f)-q;if(d<0)g[c]=0;else if(d<.6&&g[c]>1)g[c]=1}}
  /* bridges last: they go over the water */
  for(const s of SPANS){const r=RT.x*s.x+RT.z*s.z-r0,f=F.x*s.x+F.z*s.z-f0,m=s.L+2;for(let j=Math.floor(f-m);j<f+m;j++)for(let i=Math.floor(r-m);i<r+m;i++){const[x,z]=W(r0+i+.5,f0+j+.5),a=(x-s.x)*s.ux+(z-s.z)*s.uz,b=-(x-s.x)*s.uz+(z-s.z)*s.ux;if(Math.abs(a)<(s.L>5.65?s.L-.4:s.L+.6)&&Math.abs(b)<Math.max(.75,s.w-.3))g[j*nr+i]=2}}
  return g}
/* nobody walks through things, into the water or off the edge of the world. r: how wide the walker is */
function bump(p,r){const a=RT.x*p.x+RT.z*p.z-R0,b=F.x*p.x+F.z*p.z-F0,m=3+r,i0=Math.max(0,Math.floor((a-m)/TS)),i1=Math.min(TW-1,Math.floor((a+m)/TS)),j0=Math.max(0,Math.floor((b-m)/TS)),j1=Math.min(TH-1,Math.floor((b+m)/TS));
  for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++){const t=j*TW+i;for(let k=bumps.at[t];k<bumps.at[t+1];k++){const dx=p.x-bumps.x[k],dz=p.z-bumps.z[k],d=Math.hypot(dx,dz),q=bumps.q[k]+r;if(d<q&&d>1e-4){p.x=bumps.x[k]+dx/d*q;p.z=bumps.z[k]+dz/d*q}}}
  const push=(at,want)=>{const d=at(p.x,p.z);if(d>=want)return;const e=.7,gx=at(p.x+e,p.z)-at(p.x-e,p.z),gz=at(p.x,p.z+e)-at(p.x,p.z-e),g=Math.hypot(gx,gz);if(g>1e-3){const k=Math.min(want-d,1.5);p.x+=gx/g*k;p.z+=gz/g*k}};
  const s=spanAt(p.x,p.z);if(!s)push(rimAt,1.2+r);
  if(s){const[q,u,v]=s;if(waterAt(p.x,p.z)<r+.35){const w=Math.max(0,q.w-r*.8);if(Math.abs(v)>w){const k=v-Math.sign(v)*w;p.x+=q.uz*k;p.z-=q.ux*k}if(q.L>5.65&&u>q.L-.4){const k=u-q.L+.4;p.x-=q.ux*k;p.z-=q.uz*k}}}else push(waterAt,r)}
/* what stands within R of a spot, as [name, x, z, turn, size]. Low round leaves are bushes */
function things(x,z,R){const o=[],a=RT.x*x+RT.z*z-R0,b=F.x*x+F.z*z-F0,near_=(u,v)=>(u-x)*(u-x)+(v-z)*(v-z)<R*R;
  for(let j=Math.max(0,Math.floor((b-R)/TS));j<=Math.min(TH-1,Math.floor((b+R)/TS));j++)for(let i=Math.max(0,Math.floor((a-R)/TS));i<=Math.min(TW-1,Math.floor((a+R)/TS));i++){const t=j*TW+i;
    for(let k=inst.at[t];k<inst.at[t+1];k++)if(near_(inst.x[k],inst.z[k]))o.push([LIST.names[inst.m[k]],inst.x[k],inst.z[k],inst.a[k]/4096*TAU,inst.sx[k]]);
    for(let k=ball.at[t];k<ball.at[t+1];k++)if(ball.y[k]-ball.ry[k]<.3&&ball.rx[k]<1.6&&near_(ball.x[k],ball.z[k]))o.push(['bush',ball.x[k],ball.z[k],0,ball.rx[k]])}
  return o}

