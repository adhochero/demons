/* ---- the well yard: every house its own shape. Straw roofs, round walls, a forge, an oven ---- */
const STRAW=[0xe6c27c,0xddb66e,0xebcb88,0xd6ab62,0xe2bd76];
/* rows of straw laid over a surface. S(u,v): u along, v from the top (0) to the eave (1). mid: a point inside */
const thatch=(o,S0,nu,nv,mid,{tones=STRAW,loop=false,lift=.12,fray=.5}={})=>{
  const S=(u,v)=>{if(v<=1)return S0(u,Math.max(.004,v));const a=S0(u,1),b=S0(u,.97),k=(v-1)/.03;return a.map((q,i)=>q+(q-b[i])*k)};
  const at=(u,v,h)=>{const e=.012,p=S(u,v),a=S(u+e,v),b=S(u,v-e),n=cross3(p,a,b),l=Math.hypot(...n)||1,k=n[0]*(p[0]-mid[0])+n[1]*(p[1]-mid[1])+n[2]*(p[2]-mid[2])<0?-h/l:h/l;return[p[0]+n[0]*k,p[1]+n[1]*k,p[2]+n[2]*k]};
  for(let i=nv-1;i>=0;i--){const n=typeof nu==='function'?nu(i):nu,off=(i%2)*.5,row=1+jit(.05);for(let j=0;j<n+(loop?0:1);j++){let u0=(j-off)/n,u1=(j+1-off)/n;if(!loop){u0=clamp(u0);u1=clamp(u1);if(u1-u0<.2/n)continue}
    const v0=Math.max(.004,(i-.25)/nv),v1=(i+1)/nv,um=lerp(u0,u1,.5),k=q=>v1+q/nv,c=TONE(pick(tones),.045).map(q=>q*row),dk=mixc(c,0x9a6634,.42),hi=mixc(c,0xfff0c8,.14),
      P=[at(u0,v0,.02),at(u1,v0,.02),at(u1,k(.02),lift*.8),at(lerp(u0,u1,.78),k(.12+R()*fray),lift),at(um,k(.02+R()*.1),lift),at(lerp(u0,u1,.24),k(.12+R()*fray),lift),at(u0,k(.02),lift*.8)],C=[dk,dk,c,hi,c,hi,c],N=cross3(P[0],P[1],P[2]);
    const flip=N[0]*(P[0][0]-mid[0])+N[1]*(P[0][1]-mid[1])+N[2]*(P[0][2]-mid[2])<0;o.face(flip?[...P].reverse():P,flip?[...C].reverse():C)}}};
/* stones painted on a round wall. rad(y): how wide it is at a height. Only the side you can ever see gets them */
const roundStones=(o,rad,y0,y1,n,tones,s=.26,no,a0=-.9,a1=2.5)=>{for(let i=0,t=0;i<n&&t<n*8;t++){const a=lerp(a0,a1,R()),y=lerp(y0+s*.6,y1-s*.6,R());if(no&&no(a,y))continue;const k=5+Math.floor(R()*2),b0=R()*TAU,q=s*(.75+R()*.55),r=rad(y);
  o.face([...Array(k)].map((_,j)=>{const b=b0+j/k*TAU,Y=y+Math.sin(b)*q*.72,A=a+Math.cos(b)*q*1.2/r,w=rad(Y)+.035;return[Math.sin(A)*w,Y,Math.cos(A)*w]}),TONE(pick(tones),.05));i++}};
const circle=(r,n=10)=>[...Array(n)].map((_,i)=>{const a=i/n*TAU;return[Math.cos(a)*r,Math.sin(a)*r]});
const roundWin=(r,{frame=BEAM,lit=1}={})=>{const o=clay();o.slab(circle(r+.1),0,.07,frame,{shape:.98,bevel:.01});o.face(circle(r).map(([x,y])=>[x,y,.075]),lit?GLOW:0x4a4660,{g:lit?1:0});o.face([[-.022,-r,.085],[.022,-r,.085],[.022,r,.085],[-.022,r,.085]],frame);o.face([[-r,-.022,.085],[r,-.022,.085],[r,.022,.085],[-r,.022,.085]],frame);return o};
const PALE=[0xd6bfb2,0xb8a19e,0xe0ccbc,0xa9949a,0xcbb3a8];

/* the round tower: stone below, a ring of windows, a straw cap */
BUILD.tower=()=>{const B=fresh(),o=B.o,rad=y=>lerp(2.14,1.76,clamp(y/6));
  o.loft(14,[{y:0,r:2.42,c:mixc(0x8a7d86,0x5a5a3c,.45)},{y:.3,r:2.26,c:0x9c8f95},{y:.32,r:2.13,c:0xc6a89c},{y:3,r:rad(3),c:0xd8b8aa},{y:5.7,r:rad(5.7)},{y:5.7,r:2.04,cut:1,c:BEAM},{y:5.92,r:2.08},{y:5.92,r:1.66,cut:1,c:0xe9d3ae},{y:7.3,r:1.66}]);
  roundStones(o,rad,.42,5.6,58,[0xe9c7b4,0xcfab9e,0xf2d6c2,0xc09e9a,0xdcbaa9],.31,(a,y)=>Math.abs(a-.1)<.62&&y<2.6||Math.abs(a-1.15)<.3&&Math.abs(y-3.2)<.75||Math.abs(a-.1)<.3&&Math.abs(y-4.5)<.7);
  const on=(m,a,y,r)=>o.add(m,mat4(Math.sin(a)*r,y,Math.cos(a)*r,a));
  on(clay().slab(arch(.86,2.28,7),-.3,.12,0x8d8088,{side:0xa99ca2,shape:.98,bevel:.03}),.1,0,2.12);on(doorOf(1.0,1.9,0x86573f,{frame:0xc6bab8}),.1,.08,2.2);
  on(windowOf(.34,.86,{arched:1,frame:0x8d8088}),1.15,2.8,rad(3.2)-.0);on(windowOf(.34,.86,{arched:1,frame:0x8d8088}),.1,4.1,rad(4.5));B.lamp.push([Math.sin(1.15)*2.2,3.2,Math.cos(1.15)*2.2,.8,0],[.2,4.5,2.1,.8,0]);
  for(let i=0;i<8;i++){const a=i/8*TAU+.38;bar(o,[Math.sin(a)*1.68,5.9,Math.cos(a)*1.68],[Math.sin(a)*1.68,7.3,Math.cos(a)*1.68],.15,.15,BEAM)}for(const a of[-.8,-.01,.77,1.56,2.34]){on(roundWin(.36),a,6.6,1.66);B.lamp.push([Math.sin(a)*1.9,6.6,Math.cos(a)*1.9,1.05,0])}
  const S=(u,v)=>{const a=u*TAU,r=2.72*Math.pow(Math.sin(v*Math.PI/2),.86);return[Math.sin(a)*r,7.02+2.35*(1-Math.pow(v,1.7)),Math.cos(a)*r]};o.loft(14,[0,.2,.45,.75,1].map(v=>{const q=S(0,Math.max(v,.02));return{y:q[1],r:q[2],c:0xa87a42}}));thatch(o,S,i=>[9,15,21,25,28][i],5,[0,6,0],{loop:true,lift:.12});
  o.loft(7,[{y:9.1,r:.5,c:0xa99ca2},{y:9.42,r:.44,c:0xc6bab8},{y:9.72,r:.24},{y:9.8,r:0}]);
  for(let i=0;i<8;i++){const a=i/8*TAU;B.col.push([Math.sin(a)*1.5,Math.cos(a)*1.5,.75])}for(const[a,y]of[[-.5,.7],[-.62,1.3],[-.4,1.9],[2.1,.8],[1.95,1.5]])B.leaf.push([Math.sin(a)*2.2,y,Math.cos(a)*2.2,[Math.sin(a),.3,Math.cos(a)],.8,1,0xa9b254,0x4d6a3c]);B.foot=[2.4,2.4];B.tall=9;return B};

/* the round hut: a low stone ring, a straw dome, and a big stone oven that is always warm */
BUILD.hut=()=>{const B=fresh(),o=B.o,n=18;
  for(const[r0,r1,y0,y1]of[[4.35,3.6,0,.32],[3.68,2.9,.32,.64]])for(let i=0;i<n;i++){const a=(i+(y0?.5:0))/n*TAU,b=a+TAU/n,p=(q,r,y)=>[Math.sin(q)*r,y,Math.cos(q)*r],c=TONE(pick(PALE),.05);out(o,[p(a+.012,r0,y0),p(b-.012,r0,y0),p(b-.012,r0-.05,y1),p(a+.012,r0-.05,y1)],mixc(c,0x5a4a68,.25),[0,y0,0]);o.face([p(a+.012,r0-.05,y1),p(b-.012,r0-.05,y1),p(b,r1,y1),p(a,r1,y1)],mixc(c,0xffffff,.14),{up:true})}
  o.loft(14,[{y:.6,r:2.98,c:0xd9c3a4},{y:1.0,r:2.95,c:0xeedcbc},{y:2.1,r:2.9}]);
  const S=(u,v)=>{const a=u*TAU,r=3.72*Math.pow(Math.sin(v*Math.PI/2),.9);return[Math.sin(a)*r,1.62+3.0*Math.pow(Math.cos(v*Math.PI/2),.82),Math.cos(a)*r]};o.loft(16,[.02,.2,.4,.6,.8,1].map(v=>{const q=S(0,v);return{y:q[1],r:q[2],c:0xa87a42}}));thatch(o,S,i=>[10,18,25,31,36,39][i],6,[0,1.2,0],{loop:true,lift:.13});
  o.loft(7,[{y:4.52,r:.42,c:0xcfa25a},{y:4.78,r:.3,c:0xe8c884},{y:4.95,r:0}]);
  /* door in a little porch, looking down to the right */
  const a=1.42,M=(x,y,z)=>mat4(Math.sin(a)*z+Math.cos(a)*x,y,Math.cos(a)*z-Math.sin(a)*x,a);o.add(clay().slab(arch(.92,2.2,7),-1.4,0,0xeedcbc,{side:0xd6ae68,shape:.98,bevel:.02}),M(0,.62,4.02));o.add(doorOf(1.0,1.78,0x7c8f6a),M(0,.64,4.02));B.lamp.push([Math.sin(a)*4.4,1.7,Math.cos(a)*4.4,1.2,2.4]);box(o,3.95,4.75,0,.34,-.2,1.4,0x9a8d92,{top:0xcfc3be});
  /* the oven: its chimney is as wide as a barrel */
  const x=-3.0,z=2.55,q=clay();q.loft(11,[{y:.0,r:1.22,c:0x8d8088},{y:.7,r:1.12,c:0xa99ca2},{y:1.6,r:.92,c:0xb5a8aa},{y:3.1,r:.8},{y:3.1,r:1.04,cut:1,c:0xc6bab8},{y:3.42,r:1.02},{y:3.42,r:1.02,cut:1,c:0xd8cdc6},{y:3.42,r:.66},{y:3.42,r:.66,cut:1,c:0x4a3d4c},{y:2.9,r:.6,c:0x2f2636},{y:2.9,r:0}]);roundStones(q,y=>y<.7?lerp(1.22,1.12,y/.7):y<1.6?lerp(1.12,.92,(y-.7)/.9):lerp(.92,.8,(y-1.6)/1.5),.1,3.05,30,PALE,.25,(A,y)=>Math.abs(A-.8)<.62&&y<1.35);
  q.add(clay().slab(arch(.5,1.0,6),0,.12,0xc6bab8,{shape:.98,bevel:.02}).face(arch(.36,.82,6).map(([X,Y])=>[X,Y+.02,.13]),0x40222c).face([[-.3,.04,.14],[.3,.04,.14],[.2,.34,.14],[0,.5,.14],[-.2,.34,.14]],0xffa24a,{g:1}),mat4(Math.sin(.8)*1.12,.18,Math.cos(.8)*1.12,.8));o.add(q,mat4(x,0,z));B.lamp.push([x+1,.6,z+1,1.4,3]);B.smoke.push([x,3.6,z]);B.col.push([x,z,1.1]);
  for(let i=0;i<14;i++){const A=i/14*TAU;B.col.push([Math.sin(A)*3.4,Math.cos(A)*3.4,.85])}B.foot=[4.3,4.3];B.tall=4.6;return B};

/* the long house: a steep straw roof that sags in the middle, pale walls, flowers under the window */
BUILD.longhouse=()=>{const B=fresh(),o=B.o,hw=2.7,hl=4.2,h=1.8,rise=3.75,C=0xf1e2c6,X=v=>Math.pow(v,.94)*(hw+.66),Y=(v,u)=>h-.42+(rise+.42)*(1-Math.pow(v,1.28))-.34*Math.sin(u*Math.PI)*(1-v*.7);
  box(o,-hw,hw,0,.36,-hl,hl,0x94868c,{skip:'t'});box(o,-hw,hw,.36,h+.4,-hl,hl,C,{skip:'t'});for(const s of[1,-1]){const G=[[-hw,h]];for(let i=-6;i<=6;i++){const v=Math.abs(i)/6*.8;G.push([Math.sign(i)*X(v)*.97,Y(v,0)-.12])}G.push([hw,h]);out(o,G.map(([x,y])=>[x,y,s*hl]),C,[0,h,0])}
  o.add(stones(hw*2-.2,.36,8,PALE,null,.14),mat4(0,0,hl));o.add(stones(hl*2-.2,.36,12,PALE,null,.14),mat4(-hw,0,0,-Math.PI/2));o.add(stones(hw*2-.4,h,5,[0xe0cdb0,0xf9eed8],x=>Math.abs(x+1.15)<.8||Math.abs(x-1.2)<.8,.18),mat4(0,.4,hl));
  for(const s of[-1,1]){const S=(u,v)=>[s*X(v),Y(v,u),lerp(-hl-.62,hl+.62,u)];sheet(o,(s>0?[0,.33,.67,1]:[1,.67,.33,0]).map(u=>[0,.25,.5,.75,1].map(v=>S(u,v))).reverse(),()=>0xa87a42);thatch(o,S,26,7,[0,h-1.5,0],{lift:.13})}
  /* the ridge: a rope of straw */
  for(let i=0;i<9;i++){const a=i/9,b=(i+1)/9,z=u=>lerp(-hl-.66,hl+.66,u);bar(o,[0,Y(0,a)+.10,z(a)],[0,Y(0,b)+.10,z(b)+.06],.42,.3,TONE(pick([0xcfa25a,0xdcb56c]),.05))}
  for(const x of[-hw,hw])bar(o,[x,0,hl],[x,h+.1,hl],.22,.22,BEAM);bar(o,[-hw-.1,h+.36,hl+.03],[hw+.1,h+.36,hl+.03],.14,.2,BEAM);bar(o,[0,h+.4,hl+.03],[0,h+rise-.7,hl+.03],.15,.1,BEAM);
  o.add(doorOf(1.05,1.85,0x9a5f48),mat4(-1.15,.1,hl));o.add(windowOf(.95,1.05,{arched:1,box:1}),mat4(1.2,.92,hl));o.add(roundWin(.3),mat4(.62,h+1.15,hl+.02));box(o,-1.9,-.4,0,.14,hl,hl+.62,0x9a8a88,{top:0xc4b4a8});B.lamp.push([1.2,1.4,hl+.25,1.4,3],[.62,h+1.15,hl+.2,.8,0]);for(let i=0;i<5;i++)B.leaf.push([.78+i*.21,.92,hl+.22,[-.2,.9,.4],.32,3,...pick(BLOOM)]);
  for(const z of[-1.9,.9]){o.add(windowOf(.72,.7),mat4(-hw,.82,z,-Math.PI/2));B.lamp.push([-hw-.2,1.1,z,1,2.2])}
  solidBox(B,-hw,hw,-hl,hl,.6);B.foot=[hw+.7,hl+.7];B.tall=h+rise;return B};

/* the smithy: dark red roof that runs down over an open forge */
M_.anvil=(()=>{const o=clay();o.loft(8,[{y:0,r:.34,c:BARK_D},{y:.42,r:.30,c:BARK},{y:.42,r:.30,cut:1,c:0xd9a876},{y:.42,r:0}]);box(o,-.13,.13,.42,.58,-.1,.1,0x4d465c);box(o,-.34,.26,.58,.76,-.13,.13,0x5e566e,{top:0x9a94a8});o.face([[.26,.76,-.1],[.26,.76,.1],[.52,.74,0]],0x9a94a8,{up:true}).face([[.26,.58,.12],[.52,.74,0],[.26,.76,.12]],0x5e566e);return o})();
M_.basket=(()=>{const o=clay().loft(9,[{y:0,r:.22,c:0x9a6a3e},{y:.2,r:.30,c:0xc99a5e},{y:.36,r:.33,c:0xb58450},{y:.36,r:.37,cut:1,c:0xdab072},{y:.42,r:.37},{y:.42,r:.29},{y:.32,r:.27,cut:1,c:0x6b4636},{y:.32,r:0}]);for(let i=0;i<6;i++){const a=i/6*TAU,k=i===5?0:.15;o.add(clay().loft(5,[{y:0,r:.06,c:0xb0432f},{y:.08,r:.11,c:0xd9603c},{y:.17,r:.05},{y:.17,r:0}]),mat4(Math.cos(a)*k,.34+(k?0:.06),Math.sin(a)*k))}return o})();
M_.basketB=clay().add(M_.basket,new THREE.Matrix4(),[1.02,1.0,.86]);
BUILD.smithy=()=>{const B=fresh(),o=B.o,hw=2.4,hl=2.8,h=2.55,rise=2.0,C=0xead6ba,RED=[0x9c5850,0x93504a,0xa46057,0x8b4a46],E=-hw-3.0;
  for(const[y0,y1,c]of[[0,.5,0x8d8088],[.5,h,C]])box(o,-hw,hw,y0,y1,-hl,hl,c,{skip:'t'});for(const s of[1,-1])out(o,[[-hw,h,s*hl],[hw,h,s*hl],[0,h+rise,s*hl]],C,[0,h,0]);o.add(stones(hw*2-.2,.5,9,ROCKS,null,.15),mat4(0,0,hl));o.add(stones(hl*2-.2,.5,10,ROCKS,null,.15),mat4(hw,0,0,Math.PI/2));
  /* timbers: posts, a sill, crossed braces */
  for(const[x,z]of[[-hw,hl],[0,hl],[hw,hl],[hw,0],[hw,-hl]])bar(o,[x,0,z],[x,h,z],.22,.22,BEAM);const T=(a,b)=>bar(o,a,b,.15,.13,BEAM);T([-hw,.55,hl+.04],[hw,.55,hl+.04]);T([-hw,h-.05,hl+.04],[hw,h-.05,hl+.04]);T([hw+.04,.55,hl],[hw+.04,.55,-hl]);T([hw+.04,h-.05,hl],[hw+.04,h-.05,-hl]);T([-hw+.1,.6,hl+.05],[-.1,h-.1,hl+.05]);T([-.1,.6,hl+.05],[-hw+.1,h-.1,hl+.05]);T([0,h,hl+.04],[0,h+rise-.2,hl+.04]);T([-1.2,h,hl+.04],[0,h+1.0,hl+.04]);T([1.2,h,hl+.04],[0,h+1.0,hl+.04]);
  o.add(doorOf(1.1,1.9,0x7d5a4c),mat4(1.2,.1,hl));for(const z of[-1.4,1.4]){o.add(windowOf(.85,.95),mat4(hw,1.05,z,Math.PI/2));B.lamp.push([hw+.2,1.5,z,1.2,2.4])}
  /* roof: broad boards from the ridge down. The far side runs on over the forge */
  const Z=hl+.55,n=9;for(let i=0;i<n;i++){const z0=lerp(-Z,Z,i/n),z1=lerp(-Z,Z,(i+1)/n)+.02,k=.02+(i%2)*.035,c=()=>TONE(pick(RED),.05),J=jit(.12),L=[[0,h+rise+.2+k],[-hw-.1,h+.24+k],[E+J,1.98+k]],Rr=[[0,h+rise+.2+k],[hw+.55+J,h-.34+k]];
    const run=(P,m)=>{for(let q=0;q<P.length-1;q++){const[a,b]=P[q],[d,e]=P[q+1];out(o,[[a,b,z0],[a,b,z1],[d,e,z1],[d,e,z0]],c(),m)}const[x,y]=P[P.length-1];out(o,[[x,y,z0],[x,y,z1],[x,y-.15,z1],[x,y-.15,z0]],0x5c2f33,[0,y,0]);if(i===n-1)for(let q=0;q<P.length-1;q++){const[a,b]=P[q],[d,e]=P[q+1];out(o,[[a,b,z1],[d,e,z1],[d,e-.2,z1],[a,b-.2,z1]],0x6d393a,[a,b,0])}};run(L,[0,0,0]);run(Rr,[0,0,0])}
  for(const P of[[[0,h+rise+.17],[-hw-.1,h+.2],[E+.05,1.94]],[[0,h+rise+.17],[hw+.45,h-.33]]])for(let q=0;q<P.length-1;q++){const[a,b]=P[q],[d,e]=P[q+1];out(o,[[a,b,-Z+.03],[a,b,Z-.03],[d,e,Z-.03],[d,e,-Z+.03]],0x5c2f33,[0,0,0])}
  bar(o,[0,h+rise+.2,-Z],[0,h+rise+.2,Z],.3,.16,0x7f3f3d);
  /* the forge */
  for(const z of[-hl+.1,0,hl+.2])bar(o,[E+.35,0,z],[E+.35,1.95,z],.18,.18,BEAM);bar(o,[E+.35,1.92,-hl],[E+.35,1.92,hl+.4],.16,.2,BEAM);{const y=.02;for(let i=0;i<4;i++)for(let j=0;j<6;j++)o.face([[E+.2+i*.72,y,-hl+j*.98],[E+.2+i*.72,y,-hl+j*.98+.92],[E+.86+i*.72,y,-hl+j*.98+.92],[E+.86+i*.72,y,-hl+j*.98]],TONE(pick(PALE),.05),{up:true})}
  const cx=-hw-1.0,cz=-1.0;box(o,cx-.95,-hw,0,.95,cz-.9,cz+.9,0x8d8088,{top:0x5a4c58});o.add(stones(1.8,.95,8,PALE,null,.18),mat4(cx+.02,0,cz+.9));o.face([[cx-.6,.98,cz-.5],[cx-.6,.98,cz+.7],[cx+.6,.98,cz+.7],[cx+.6,.98,cz-.5]],0xff8a38,{up:true,g:1});for(let i=0;i<6;i++)o.add(clay().loft(5,[{y:0,r:.12,c:0x4a2c34},{y:.12,r:.1,c:i%2?0xffb850:0xe0602c,g:i%2?1:.5},{y:.18,r:0}]),mat4(cx+jit(.5),.96,cz+.1+jit(.45)));B.lamp.push([cx,1.3,cz+.9,2.2,4.5]);
  o.loft(4,[{y:1.75,r:1.18,x:cx,z:cz-.2,c:0x8d8088},{y:2.5,r:.72,x:cx,z:cz-.2,c:0xa99ca2},{y:h+rise+.75,r:.62,x:cx,z:cz-.2},{y:h+rise+.75,r:.82,x:cx,z:cz-.2,cut:1,c:0xc6bab8},{y:h+rise+1.05,r:.8,x:cx,z:cz-.2},{y:h+rise+1.05,r:.8,x:cx,z:cz-.2,cut:1,c:0xd8cdc6},{y:h+rise+1.05,r:.5,x:cx,z:cz-.2},{y:h+rise+1.0,r:.48,x:cx,z:cz-.2,cut:1,c:0x3a2f40},{y:h+rise+1.0,r:0,x:cx,z:cz-.2}],{turn:Math.PI/4});for(const[X,ZZ,yaw]of[[cx,cz-.2+.48,0],[cx+.48,cz-.2,Math.PI/2]])o.add(stones(.86,h+rise-2.0,12,PALE,null,.15),mat4(X,2.6,ZZ,yaw));B.smoke.push([cx,h+rise+1.2,cz-.2]);
  o.add(M_.anvil,mat4(cx-.5,0,1.35,.5,1.1));o.add(M_.barrel,mat4(E+.75,0,hl+.9,0,1));o.add(M_.barrel,mat4(E+1.5,0,hl+1.25,1,.92));for(let i=0;i<4;i++)bar(o,[-hw-.06,1.25,.35+i*.4],[-hw-.1,1.8,.35+i*.4],.05,.05,i%2?0x9a94a8:0xb98058);
  solidBox(B,-hw,hw,-hl,hl,.55);solidBox(B,cx-1,-hw,cz-.9,cz+.9,.5);for(const z of[-hl+.1,0,hl+.2])B.col.push([E+.35,z,.2]);B.col.push([cx-.5,1.35,.45],[E+.9,hl+1,.5]);B.foot=[hw+2.2,hl+.6];B.tall=h+rise;return B};

/* the cottage with green tiles and a little wing */
BUILD.cotG=()=>{const G=[0x4f7d68,0x5d8b74,0x44705f,0x6b987f,0x4a7462],B=cottage({w:4.8,l:5.8,h:2.55,rise:3.35,wall:'plaster',roof:'tile',tones:G,moss:.05,chim:[1.0,-1.9],door:-.7,doorC:0x9a6a48,rows:7}),o=B.o,x0=2.4,x1=4.7,z0=-2.8,z1=-.3,h=2.1,rise=1.7,m=(z0+z1)/2,C=WALLS.plaster.c;
  box(o,x0,x1,0,.4,z0,z1,0x94868c,{skip:'t'});box(o,x0,x1,.4,h,z0,z1,C,{skip:'t'});out(o,[[x1,h,z0],[x1,h,z1],[x1,h+rise,m]],C,[0,h,m]);for(const s of[-1,1])for(let i=0;i<4;i++)for(let j=0;j<3;j++){const v0=i/4,v1=(i+1)/4+.02,P=v=>[lerp(h+rise+.12,h-.28,v),m+s*lerp(0,(z1-z0)/2+.42,v)],[a,b]=P(v0),[c,d]=P(v1),X0=lerp(x0-.4,x1+.4,j/3),X1=lerp(x0-.4,x1+.4,(j+1)/3);out(o,[[X0,a+.02,b],[X1,a+.02,b],[X1,c+.09,d],[X0,c+.09,d]],TONE(pick(G),.05),[0,h-4,m])}
  for(const s of[-1,1])bar(o,[x1+.34,h-.3,m+s*1.62],[x1+.34,h+rise+.02,m],.16,.2,BEAM);for(const z of[z0,z1])bar(o,[x1,0,z],[x1,h,z],.18,.18,BEAM);bar(o,[x1+.03,h,z0],[x1+.03,h,z1],.1,.14,BEAM);o.add(windowOf(.62,.7,{box:1}),mat4(x1,1.0,m,Math.PI/2));B.lamp.push([x1+.2,1.35,m,1,2.2]);solidBox(B,x0,x1,z0,z1,.5);B.foot=[4.4,3.4];return B};

/* the market stall by the bridge */
BUILD.stallC=()=>{const B=stall(0x6288ab,0x587c9e,['cabbage','pumpkin','pumpkinB','shroomR']),o=B.o;for(const[n,x,z,s]of[['basket',-1.75,.9,1],['basketB',-2.05,.15,1.1],['basket',1.75,1.0,1.05],['basketB',1.2,1.35,.9],['barrel',2.0,.1,.95]])o.add(M_[n],mat4(x,0,z,x*3,s));for(let i=0;i<5;i++)bar(o,[2.0+jit(.12),.6,.1+jit(.12)],[2.0+jit(.4),1.45+R()*.3,.1+jit(.3)],.045,.045,0xb98058);B.col.push([-1.8,.6,.5],[1.8,.6,.5]);return B};

/* the arched wooden bridge */
const HUMP=(x,L=5.6,H=1.05)=>H*Math.cos(clamp(x/L,-1,1)*Math.PI/2)+.05;
BUILD.woodbridge=()=>{const B=fresh(),o=B.o,L=5.6,N=20,y=x=>HUMP(x);for(let i=0;i<N;i++){const a=-L+i*2*L/N,b=a+2*L/N-.045,c=TONE(pick([0xa9744f,0x966445,0xb98560,0x8a5b40]),.05),e=1.42+jit(.07);out(o,[[a,y(a)+.02,-e],[b,y(b)+.02,-e],[b,y(b)+.02,e],[a,y(a)+.02,e]],c,[0,-9,0]);out(o,[[a,y(a)-.12,e],[b,y(b)-.12,e],[b,y(b)+.02,e],[a,y(a)+.02,e]],mixc(c,0x3a2230,.4),[0,0,0])}
  for(const s of[-1,1]){for(let i=0;i<8;i++){const a=-L+i*L/4,b=a+L/4;bar(o,[a,y(a)-.3,s*1.2],[b,y(b)-.3,s*1.2],.24,.4,BEAM_D);bar(o,[a,y(a)+.16,s*1.36],[b,y(b)+.16,s*1.36],.2,.22,0x9a6645,{end:0xe2b684})}for(const x of[-L,-L/3,L/3,L])pole(o,[x,-.5,s*1.42],[x,y(x)+(Math.abs(x)===L?.95:.62),s*1.42],.17,.15,7,0x86573f,0xe2b684);for(const x of[-L/3,L/3])pole(o,[x,-1,s*1.1],[x,y(x)-.2,s*1.1],.15,.15,6,BEAM_D)}
  for(let i=-4;i<=4;i++)for(const s of[-1,1])B.col.push([i*1.35,s*1.5,.28]);B.foot=[L,1.6];B.tall=1.6;return B};

/* a den under big stones. Somebody could live in there */
BUILD.cave=()=>{const B=fresh(),o=B.o,K=(n,x,y,z,a,b,c,yaw,tz=0)=>o.add(M_[n],mat4(x,y,z,yaw,[a,b,c],0,tz));
  K('rock',-2.75,0,.1,1.5,2.0,1.35,.3);K('rockB',-2.35,1.15,-.1,1.55,1.5,1.3,1.4,.1);K('rockB',2.7,0,.1,1.75,1.7,1.5,1.3);K('rock',2.45,1.15,-.1,1.35,1.75,1.3,2.0,-.1);K('rockB',-.95,2.35,-.35,1.75,1.55,1.5,2.7,.12);K('rock',1.05,2.4,-.35,1.5,1.7,1.4,.5,-.1);
  K('rock',0,1.6,-1.7,2.7,2.3,1.6,.1);K('rockB',-4.3,0,.5,1.3,1.35,1.2,.7);K('rock',4.35,0,.5,1.1,1.5,1.1,2.4);K('rockB',5.3,0,1.0,.75,.8,.8,.2);K('rock',-5.3,0,1.2,.6,.8,.7,1.9);K('rock',0,0,-2.6,3.4,2.6,1.4,.4);
  o.face(arch(1.75,2.85,9).map(([x,y])=>[x,y,.38]),0x33264c);o.face(arch(1.15,2.05,9).map(([x,y])=>[x,y,.42]),0x22183a);for(const[x,y,z]of[[-2.9,2.5,.7],[-1.8,3.5,.5],[2.9,2.4,.8],[.4,3.7,.5],[1.6,3.7,.4],[-4.3,1.1,1.2],[-.6,3.8,.4],[4.4,1.2,1.1]])B.leaf.push([x,y,z,[.1,.8,.5],.8,1,0xa9b254,0x4d6a3c]);
  for(const[x,z,q]of[[-2.7,.1,1.3],[2.7,.1,1.3],[0,-.7,1.4],[-4.3,.5,.9],[4.3,.5,.9]])B.col.push([x,z,q]);B.foot=[5.2,2.4];B.tall=3.9;return B};

/* the lookout: climb the ladder and see further */
BUILD.lookout=()=>{const B=fresh(),o=B.o,H=2.75,w=1.7,d=1.5,P=[[-w,d,5.0],[w,d,5.0],[w,-d,5.75],[-w,-d,5.75]];for(const[x,z,t]of P)bar(o,[x*1.08,0,z*1.08],[x,t,z],.24,.24,BEAM,{end:0xe2b684});
  for(let i=0;i<8;i++){const x=lerp(-w-.25,w+.25,i/8);box(o,x,x+.41,H,H+.12,-d-.2,d+.3,TONE(pick([0xa9744f,0x966445,0xb98560]),.05))}for(const z of[-d,d])bar(o,[-w-.2,H-.1,z],[w+.2,H-.1,z],.16,.22,BEAM_D);
  for(const[a,b]of[[P[0],P[1]],[P[3],P[0]]])for(const y of[.55,.98])bar(o,[a[0],H+y,a[1]],[b[0],H+y,b[1]],.09,.12,0x9a6645);bar(o,[w,H+.98,-d],[w,H+.98,.1],.09,.12,0x9a6645);bar(o,[-w,.3,d*1.06],[w,H-.3,d*1.03],.1,.14,BEAM_D);bar(o,[w,.3,d*1.06],[-w,H-.3,d*1.03],.1,.14,BEAM_D);bar(o,[w*1.06,.3,-d],[w*1.03,H-.3,d],.1,.14,BEAM_D);
  for(let i=0;i<9;i++){const x=lerp(-w-.6,w+.6,i/9),c=TONE(pick([0x9a6a48,0x86573f,0xa9744f]),.05),J=jit(.1);out(o,[[x,5.98,-d-.5],[x+.44,5.98,-d-.5],[x+.44,5.02,d+.6+J],[x,5.02,d+.6+J]],c,[0,0,0]);out(o,[[x,5.02,d+.6+J],[x+.44,5.02,d+.6+J],[x+.44,4.88,d+.6+J],[x,4.88,d+.6+J]],BEAM_D,[0,5,0])}
  for(const z of[.25,.95])bar(o,[w+1.15,0,z],[w+.22,H+.55,z],.1,.12,0xb98058);for(let i=1;i<7;i++){const t=i/7;bar(o,[w+1.15-.93*t*.83,H*t*1.03,.2],[w+1.15-.93*t*.83,H*t*1.03,1.0],.08,.08,0xc99166)}for(const[x,z]of P)B.col.push([x,z,.25]);B.col.push([w+.9,.6,.5]);B.foot=[2.2,1.9];B.tall=5.9;return B};

/* a raft that has come loose */
M_.raft=(()=>{const o=clay();for(let i=0;i<6;i++)pole(o,[-1.05+i*.42,.1,-1.25+jit(.12)],[-1.05+i*.42,.1,1.25+jit(.12)],.2,.2,7,TONE(0x8a5d40,.08),0xe2b684);for(const z of[-.8,.8])bar(o,[-1.25,.32,z],[1.25,.32,z],.12,.1,0xa9744f);pole(o,[.7,.3,0],[1.1,2.0,.2],.05,.04,5,0xb98058);return o})();

/* a step of planks across soft ground */
M_.plankstep=(()=>{const o=clay();for(let i=0;i<3;i++)box(o,-.8+i*.54,-.8+i*.54+.5,.05,.13,-.85+jit(.06),.85+jit(.06),TONE(pick([0xa9744f,0x966445,0xb98560]),.05),{skip:'b'});return o})();
