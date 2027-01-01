/* ================= buildings and other things people made ================= */
/* A building is a model plus what belongs to it: leaf tufts, lights, smoke and the solid spots you bump into.
   Its front looks along +z. Turned 0 or 90 degrees, you see its front and one side, the way the camera likes it */
const TONE=(c,v)=>hex(c).map(q=>clamp(q*(1+jit(v))));
const cross3=(a,b,c)=>[(b[1]-a[1])*(c[2]-a[2])-(b[2]-a[2])*(c[1]-a[1]),(b[2]-a[2])*(c[0]-a[0])-(b[0]-a[0])*(c[2]-a[2]),(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])];
/* a flat side that always looks away from a middle point */
const out=(o,q,c,m,op)=>{const n=cross3(q[0],q[1],q[2]),k=q.reduce((s,p)=>[s[0]+p[0]/q.length,s[1]+p[1]/q.length,s[2]+p[2]/q.length],[0,0,0]);return o.face((k[0]-m[0])*n[0]+(k[1]-m[1])*n[1]+(k[2]-m[2])*n[2]<0?[...q].reverse():q,c,op)};
const box=(o,x0,x1,y0,y1,z0,z1,c,{top=c,skip=''}={})=>{const m=[(x0+x1)/2,(y0+y1)/2,(z0+z1)/2],S={f:[[x0,y0,z1],[x1,y0,z1],[x1,y1,z1],[x0,y1,z1]],b:[[x0,y0,z0],[x1,y0,z0],[x1,y1,z0],[x0,y1,z0]],r:[[x1,y0,z0],[x1,y0,z1],[x1,y1,z1],[x1,y1,z0]],l:[[x0,y0,z0],[x0,y0,z1],[x0,y1,z1],[x0,y1,z0]],t:[[x0,y1,z0],[x1,y1,z0],[x1,y1,z1],[x0,y1,z1]]};
  for(const k in S)if(!skip.includes(k))out(o,S[k],k==='t'?top:c,m);return o};
/* a beam from a to b */
const bar=(o,a,b,w,h,c,{end=c}={})=>{const T=new THREE.Vector3(b[0]-a[0],b[1]-a[1],b[2]-a[2]).normalize(),S=new THREE.Vector3().crossVectors(T,Math.abs(T.y)>.95?new THREE.Vector3(0,0,1):new THREE.Vector3(0,1,0)).normalize().multiplyScalar(w/2),U_=new THREE.Vector3().crossVectors(S,T).normalize().multiplyScalar(h/2),m=[0,1,2].map(i=>(a[i]+b[i])/2);
  const p=(q,s,u)=>[q[0]+S.x*s+U_.x*u,q[1]+S.y*s+U_.y*u,q[2]+S.z*s+U_.z*u],R4=[[-1,-1],[1,-1],[1,1],[-1,1]];for(let i=0;i<4;i++){const[s,u]=R4[i],[t,v]=R4[(i+1)%4];out(o,[p(a,s,u),p(b,s,u),p(b,t,v),p(a,t,v)],c,m)}
  out(o,R4.map(([s,u])=>p(a,s,u)),end,m);out(o,R4.map(([s,u])=>p(b,s,u)),end,m);return o};
/* a round pole from a to b */
const pole=(o,a,b,r0,r1,n,c,cap)=>{const d=new THREE.Vector3(b[0]-a[0],b[1]-a[1],b[2]-a[2]),L=d.length(),q=new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0,1,0),d.normalize());
  const R_=[{y:0,r:0,c:cap===undefined?c:cap},{y:0,r:r0},{y:0,r:r0,cut:1,c},{y:L,r:r1},{y:L,r:r1,cut:1,c:cap===undefined?c:cap},{y:L,r:0}];return o.add(clay().loft(n,R_),new THREE.Matrix4().compose(new THREE.Vector3(...a),q,new THREE.Vector3(1,1,1)))};
/* a soft patch through a grid of points */
function sheet(o,P,C){const n=P.length,m=P[0].length,b=o.g.length,N=P.map(q=>q.map(()=>[0,0,0]));
  for(let i=0;i<n-1;i++)for(let j=0;j<m-1;j++)for(const t of[[[i,j],[i+1,j],[i+1,j+1]],[[i,j],[i+1,j+1],[i,j+1]]]){const k=cross3(...t.map(([a,c])=>P[a][c]));for(const[a,c]of t)for(let q=0;q<3;q++)N[a][c][q]+=k[q]}
  for(let i=0;i<n;i++)for(let j=0;j<m;j++){const k=N[i][j],l=Math.hypot(...k)||1,c=hex(C(i,j));o.p.push(...P[i][j]);o.n.push(k[0]/l,k[1]/l,k[2]/l);o.t.push(c[0],c[1],c[2]);o.g.push(0);o.u.push(0,0);o.s.push(0)}
  for(let i=0;i<n-1;i++)for(let j=0;j<m-1;j++){const a=b+i*m+j,c=a+m;o.ix.push(a,c,c+1,a,c+1,a+1)}return o}

const BEAM=0x8a5d40,BEAM_D=0x5f3f33,PLANK=0x7f5440,SAND=0xe6bd88,SAND_D=0xb98a5f,GLOW=0xffc566;
const ROCKS=[0xb0a2a2,0x9c8f97,0xbdaea6,0x8a7e8a,0xa79a92],SANDS=[0xebc48f,0xdcae78,0xf0d0a0,0xd09c69,0xe3b987],MOSSES=[0x738b48,0x628043,0x879a50,0x557340,0x98a452];
/* loose stones painted onto a wall that is w wide and h high, seen from +z. no(x,y) says where there is a door or window */
const stones=(w,h,n,tones,no,s=.22)=>{const o=clay();for(let i=0,t=0;i<n&&t<n*8;t++){const x=jit(w/2-s),y=s*.8+R()*(h-s*1.4);if(no&&no(x,y))continue;const c=TONE(pick(tones),.05),k=5+Math.floor(R()*2),a0=R()*TAU,q=s*(.75+R()*.55);
  o.face([...Array(k)].map((_,j)=>{const a=a0+j/k*TAU;return[x+Math.cos(a)*q*1.25,y+Math.sin(a)*q*.8,.018+i*.0006]}),c);i++}return o};
/* upright boards */
const boards=(w,y0,top,c,n)=>{const o=clay();for(let i=0;i<n;i++){const a=-w/2+w*i/n,b=-w/2+w*(i+1)/n,g=.018;o.face([[a+g,y0,.02],[b-g,y0,.02],[b-g,top(b-g),.02],[a+g,top(a+g),.02]],TONE(c,.07))}return o};
/* a window with light behind it */
const windowOf=(w,h,{arched=0,lit=1,frame=BEAM,box:pot=0}={})=>{const o=clay(),t=.09;const A=arched?arch(w/2,h,5):[[-w/2,0],[w/2,0],[w/2,h],[-w/2,h]],B=arched?arch(w/2+t,h+t,5):[[-w/2-t,-t],[w/2+t,-t],[w/2+t,h+t],[-w/2-t,h+t]];
  o.slab(B,0,.07,frame,{shape:.98,bevel:.01});o.face(A.map(([x,y])=>[x,y,.075]),lit?GLOW:0x4a4660,{g:lit?1:0});for(const[a,b,c,d]of[[-.022,.022,0,h*(arched?.96:1)],[-w/2,w/2,h*.48,h*.48+.045]])o.face([[a,c,.085],[b,c,.085],[b,d,.085],[a,d,.085]],frame);
  if(pot)box(o,-w/2-.08,w/2+.08,-.3,-.08,.02,.3,0x9a5f42);return o};
const doorOf=(w,h,c,{frame=BEAM,knob=1}={})=>{const o=clay();o.slab(arch(w/2+.13,h+.12,6),0,.10,frame,{shape:.98,bevel:.02});o.slab(arch(w/2,h,6),.05,.13,c,{shape:.98,bevel:.02});for(let i=1;i<4;i++){const x=-w/2+w*i/4,t=h-w/2*.9+Math.sqrt(Math.max(0,1-(x/(w/2))**2))*w/2*.86;o.face([[x-.014,.02,.137],[x+.014,.02,.137],[x+.014,t,.137],[x-.014,t,.137]],mixc(c,0x2a1420,.5))}
  if(knob)o.face([0,1,2,3,4].map(i=>{const a=i/5*TAU;return[w*.3+Math.cos(a)*.05,h*.45+Math.sin(a)*.05,.15]}),0xffd070,{g:.5});return o};
/* a chimney made of stones */
const chimney=(o,x,z,y0,y1,s,tones=ROCKS)=>{o.loft(4,[{y:y0,r:s*1.1,x,z,c:tones[1]},{y:y1-.22,r:s*.95,x,z,c:tones[0]},{y:y1-.22,r:s*1.25,x,z,cut:1,c:tones[2]},{y:y1,r:s*1.2,x,z},{y:y1,r:s*1.2,x,z,cut:1,c:0x5a4c58},{y:y1-.05,r:0,x,z}],{turn:Math.PI/4});
  for(const[yaw,X,Z]of[[0,x,z+s*.745],[Math.PI/2,x+s*.745,z]])o.add(stones(s*1.3,y1-y0-.3,Math.round((y1-y0)*3.4),tones,null,.13),mat4(X,y0,Z,yaw));return o};

/* roofs. All run front to back over a body w wide and l long, with walls h high */
function mossRoof(B,{w,l,h,rise,ov=.55,tones=MOSSES,patch=null}){const o=B.o,nu=7,nv=8,hw=w/2+ov,hl=l/2+ov,P=[],K=[];for(let i=0;i<=nu;i++){P.push([]);K.push([]);for(let j=0;j<=nv;j++){const v=j/nv*2-1,a=Math.abs(v),e=i===0||i===nu||j===0||j===nv;
    P[i].push([v*hw+jit(.05),h-rise*ov/(w/2)*.92+(rise+rise*ov/(w/2)*.92)*(1-Math.pow(a,1.08))+.26-(a<.02?.06:0)+(e?0:jit(.09)),lerp(-hl,hl,i/nu)+(e?jit(.07):jit(.1))]);K[i].push(mixc(pick(tones),pick(tones),R()))}}
  const S=P.map(q=>q),c=(i,j)=>patch&&patch(i/nu,j/nv*2-1)||K[i][j];
  /* two halves, so the ridge keeps a crease */
  sheet(o,S.map(q=>q.slice(0,nv/2+1)),(i,j)=>mixc(c(i,j),0x3f4a2e,patch&&patch(i/nu,j/nv*2-1)?0:.45));sheet(o,S.map(q=>q.slice(nv/2)),(i,j)=>mixc(c(i,j+nv/2),0x3f4a2e,.45));
  const drop=(a,b,m)=>out(o,[a,b,[b[0]*.985,b[1]-.26,b[2]*.985],[a[0]*.985,a[1]-.26,a[2]*.985]],0x6d5138,m);const m=[0,h,0];for(let j=0;j<nv;j++){drop(P[nu][j],P[nu][j+1],m);drop(P[0][j],P[0][j+1],m)}for(let i=0;i<nu;i++){drop(P[i][0],P[i+1][0],m);drop(P[i][nv],P[i+1][nv],m)}
  const yAt=a=>h-rise*ov/(w/2)*.92+(rise+rise*ov/(w/2)*.92)*(1-Math.pow(a,1.08))+.26,nrm=Math.hypot(rise,w/2),HI=[0xa9b254,0x98a84e,0xb9b85c,0x8c9f4c],LO=[0x55703c,0x4d6a3a,0x647a3e];
  const moss=(v,u,q,lift=0)=>{const a=Math.abs(v),k=Math.sign(v)*(a<.06?0:1);if(patch&&patch(u,v))return;const old=R()<.09;B.leaf.push([v*hw+jit(.12),yAt(Math.min(a,1))+lift+jit(.05),lerp(-hl,hl,u)+jit(.14),[k*rise/nrm,.9,.12],q*(.85+R()*.4),1,old?0xe9a349:pick(HI),old?0xa9552e:pick(LO)])};
  const step=.62,nr=Math.round(Math.hypot(hw,rise)/step),nc=Math.round(2*hl/step);for(const side of[1,-1])for(let a=0;a<=nr;a++)for(let b=0;b<=nc;b++){if(side<0&&(a+b)%2)continue;moss(side*clamp(a/nr+jit(.03)+.02,0,1),b/nc,.86)}for(let b=0;b<=nc;b++)moss(0,b/nc,.9,.06);
  return P}
function tileRoof(B,{w,l,h,rise,ov=.45,tones=[0xc98058,0xb86c4a,0xd99a6c,0xa85f48,0xc7a184],rows=5,cols:nc=6,moss=.12,gap=.0,under=0x6d3f36,slabs=0}){const o=B.o,hw=w/2+ov,hl=l/2+ov,ye=h-rise*ov/(w/2)+.16,yr=h+rise+.2,k=(v,lift)=>[v*hw,lerp(yr,ye,v)+lift];
  for(const s of[-1,1]){sheet(o,(s>0?[-hl,hl]:[hl,-hl]).map(z=>[[0,yr-.02,z],[s*hw,ye-.02,z]]).reverse(),()=>under);
    for(let i=0;i<rows;i++){const v0=i/rows,v1=(i+1)/rows+.02,off=slabs?(i%2)*.5:0,n=nc+(off?1:0);for(let j=0;j<n;j++){const a=clamp((j-off)/nc),b=clamp((j+1-off)/nc);if(b-a<.01)continue;const z0=lerp(-hl,hl,a)+gap,z1=lerp(-hl,hl,b)-gap,[xa,ya]=k(v0+(slabs?.008:0),.03),[xb,yb]=k(Math.min(v1,1.02)-(slabs?.03:0),.095+R()*.03),c=R()<moss?TONE(pick(MOSSES),.05):TONE(pick(tones),.05);
      out(o,[[s*xa,ya,z0],[s*xa,ya,z1],[s*xb,yb,z1],[s*xb,yb,z0]],c,[0,h-5,0]);if(!slabs||i===rows-1)out(o,[[s*xb,yb,z0],[s*xb,yb,z1],[s*xb,yb-.1,z1],[s*xb,yb-.1,z0]],mixc(c,0x3a2230,.45),[0,yb,0])}}}
  return{ye,yr,hw,hl}}
/* the timber around a gable: sloping boards, a beam across and a ridge log with a pale round end */
function gable(o,{w,h,rise,ov=.5,z,c=BEAM,log=1,tie=1}){const e=ov/(w/2),y0=h-rise*e+.02;for(const s of[-1,1])bar(o,[s*(w/2+ov-.02),y0,z],[0,h+rise+.06,z],.2,.26,c,{end:0xd9a876});if(tie)bar(o,[-w/2-.12,h-.02,z-.16],[w/2+.12,h-.02,z-.16],.2,.22,c,{end:0xd9a876});if(log)pole(o,[0,h+rise-.12,z-.7],[0,h+rise-.12,z+.34],.23,.23,7,BEAM_D,0xe2b684)}

const BUILD={};
const fresh=()=>({o:clay(),leaf:[],lamp:[],smoke:[],col:[]});
const solidBox=(B,x0,x1,z0,z1,r=.5)=>{const nx=Math.max(1,Math.round((x1-x0-2*r)/(r*1.5))),nz=Math.max(1,Math.round((z1-z0-2*r)/(r*1.5)));for(let i=0;i<=nx;i++)for(let j=0;j<=nz;j++)if(!i||!j||i===nx||j===nz)B.col.push([lerp(x0+r,x1-r,i/nx),lerp(z0+r,z1-r,j/nz),r])};
const WALLS={stone:{c:0x94868c,t:ROCKS,n:1},plaster:{c:0xeed7b0,t:[0xc9b49c,0xb7a598,0xdac3a0],n:.28},sand:{c:0xe0b681,t:SANDS,n:.9},mauve:{c:0xc7aca0,t:[0xb59b94,0xd8bfab,0xe6cfb0],n:.35}};

/* a cottage: stone or plaster below, boards in the gable, an arched door with a step, warm windows, a chimney */
function cottage({w=5,l=6,h=2.35,rise=2.5,ov=.55,wall='stone',roof='moss',moss=.12,door=0,chim=[-1.1,-1.2],tones,pots=1,doorC=0xa0633f,patch=null,rows,bench=0,sideWin=2,step=1}={}){const B=fresh(),o=B.o,W0=WALLS[wall],hw=w/2,hl=l/2,skirt=mixc(W0.c,0x5a5a3c,.45);
  /* walls with a mossy foot */
  for(const[y0,y1,c]of[[0,.42,skirt],[.42,h,W0.c]])box(o,-hw,hw,y0,y1,-hl,hl,c,{skip:'t'});
  const dw=1.05,dh=1.85,hole=(x,y)=>Math.abs(x-door)<dw/2+.3&&y<dh+.25||(sideWin?Math.abs(x-(door>0?-hw*.55:hw*.55))<.55&&y>.75&&y<1.95:0);
  o.add(stones(w-.2,h-.1,Math.round(w*h*2.1*W0.n),W0.t,hole),mat4(0,0,hl));o.add(stones(l-.2,h-.1,Math.round(l*h*2.0*W0.n),W0.t,(x,y)=>sideWin&&(Math.abs(Math.abs(x)-l*.24)<.6&&y>.75&&y<1.95)),mat4(hw,0,0,Math.PI/2));o.add(stones(l-.2,h-.1,Math.round(l*h*.6*W0.n),W0.t),mat4(-hw,0,0,-Math.PI/2));
  /* gable ends */
  for(const s of[1,-1]){out(o,[[-hw,h,s*hl],[hw,h,s*hl],[0,h+rise,s*hl]],mixc(PLANK,0x2a1a24,.35),[0,h,0]);if(s>0)o.add(boards(w-.1,h,x=>h+Math.max(.02,rise*(1-Math.abs(x)/hw)-.02),PLANK,Math.round(w*1.7)),mat4(0,0,hl))}
  if(wall!=='sand')for(const[x,z]of[[-hw,hl],[hw,hl],[hw,-hl]])bar(o,[x,0,z],[x,h,z],.24,.24,BEAM);
  if(wall==='plaster'){bar(o,[-hw,1.25,hl+.02],[hw,1.25,hl+.02],.08,.13,BEAM);bar(o,[hw+.02,1.25,hl],[hw+.02,1.25,-hl],.08,.13,BEAM);bar(o,[hw+.02,1.25,0],[hw+.02,h,0],.13,.08,BEAM);bar(o,[hw+.02,h-.05,hl],[hw+.02,h-.05,-hl],.1,.16,BEAM)}
  if(roof==='moss')mossRoof(B,{w,l,h,rise,ov,tones,patch});else tileRoof(B,{w,l,h,rise,ov,tones,moss,rows:rows||Math.round(rise*2.1),cols:Math.round(l*1.15)});
  gable(o,{w,h,rise,ov,z:hl+ov-.12});
  o.add(doorOf(dw,dh,doorC),mat4(door,.1,hl));if(step){box(o,door-.75,door+.75,0,.14,hl,hl+.62,0x9a8a88,{top:0xc4b4a8});box(o,door-.6,door+.6,.14,.24,hl,hl+.34,0x9a8a88,{top:0xcbbbae})}
  o.add(windowOf(.62,.62),mat4(0,h+rise*.26,hl+.02));B.lamp.push([0,h+rise*.26+.3,hl+.2,.8,0]);
  if(sideWin){const x=door>0?-hw*.55:hw*.55;o.add(windowOf(.72,.78,{box:pots}),mat4(x,1.02,hl));B.lamp.push([x,1.4,hl+.2,1.1,2.4]);if(pots)for(let i=0;i<4;i++)B.leaf.push([x-.35+i*.23,1.02,hl+.2,[-.2,.9,.4],.3,3,...pick(BLOOM)]);
    for(const z of sideWin>1?[-l*.24,l*.24]:[l*.1]){o.add(windowOf(.72,.78),mat4(hw,1.02,-z,Math.PI/2));B.lamp.push([hw+.2,1.4,-z,1.1,2.2])}}
  if(chim){const[x,z]=chim,top=h+rise+.95;chimney(o,x,z,h+rise*(1-Math.abs(x)/hw)-.6,top,.42);B.smoke.push([x,top,z])}
  if(bench){const z=-l*.02;box(o,hw+.14,hw+.6,.42,.52,z-.75,z+.75,0xb98058,{top:0xd29a6c});for(const q of[-.6,.6])box(o,hw+.2,hw+.5,0,.42,z+q-.07,z+q+.07,BEAM_D)}
  solidBox(B,-hw,hw,-hl,hl,.55);B.foot=[hw+ov,hl+ov];B.tall=h+rise;return B}
BUILD.cotA=()=>cottage({bench:1});
BUILD.cotB=()=>cottage({w:4.8,l:5.6,wall:'plaster',roof:'tile',chim:[1.0,-1.3],door:-.7,doorC:0x7d8f6a});
BUILD.cotC=()=>cottage({w:5.6,l:6.4,h:2.4,rise:2.7,chim:[-1.2,-.6],door:.8,doorC:0x8c5a6e,roof:'tile',tones:[0x63748a,0x55657a,0x73849a,0x4d5b70],moss:.34});
BUILD.cotD=()=>cottage({w:4.6,l:5.2,wall:'plaster',chim:[.9,-1.0],door:-.6,doorC:0xb06a45});
BUILD.cotE=()=>cottage({w:4.4,l:5.8,h:2.2,rise:2.3,roof:'tile',tones:[0x7f7480,0x8f8390,0x6c6472,0xa08d8a],chim:[-1,1.0],door:.7,doorC:0x6f7f9a});
/* the inn: two floors, a sign, more windows */
BUILD.inn=()=>{const B=cottage({w:6.4,l:7.4,h:4.5,rise:2.9,wall:'plaster',roof:'tile',tones:[0xc98058,0xb86c4a,0xd99a6c,0xa85f48],chim:[1.5,-2.0],door:-1.2,doorC:0x8a4a46,sideWin:0}),o=B.o,hw=3.2,hl=3.7;
  box(o,-hw-.06,hw+.06,.0,1.9,-hl-.06,hl+.06,0x94868c,{skip:'t'});o.add(stones(6.2,1.8,24,ROCKS,(x)=>Math.abs(x+1.2)<.85||Math.abs(x-1.3)<.75),mat4(0,0,hl+.06));o.add(stones(7.2,1.8,26,ROCKS,(x)=>Math.abs(Math.abs(x)-1.8)<.7),mat4(hw+.06,0,0,Math.PI/2));o.add(doorOf(1.15,1.95,0x8a4a46),mat4(-1.2,.1,hl+.06));
  bar(o,[-hw-.1,2.0,hl+.1],[hw+.1,2.0,hl+.1],.2,.24,BEAM);bar(o,[hw+.1,2.0,hl],[hw+.1,2.0,-hl],.2,.24,BEAM);for(const x of[-1.1,1.1])bar(o,[x,2,hl+.04],[x,4.5,hl+.04],.14,.08,BEAM);
  o.add(windowOf(1.0,.85,{box:1}),mat4(1.3,.85,hl+.06));B.lamp.push([1.3,1.3,hl+.3,1.4,3]);for(const x of[-2.1,0,2.1]){o.add(windowOf(.72,.95,{box:x?1:0}),mat4(x,2.85,hl));B.lamp.push([x,3.3,hl+.2,1,0])}for(const z of[-1.9,1.9]){o.add(windowOf(.8,.85),mat4(hw+.06,.85,z,Math.PI/2));o.add(windowOf(.72,.95,{box:1}),mat4(hw,2.85,z,Math.PI/2));B.lamp.push([hw+.2,1.3,z,1.2,2.4],[hw+.2,3.3,z,1,0])}
  bar(o,[-2.5,2.9,hl],[-2.5,2.9,hl+1.15],.09,.09,0x4b3a4a);o.add(clay().slab([[-.42,-.3],[.42,-.3],[.42,.3],[-.42,.3]],-.04,.04,0xb06a45,{side:BEAM_D,back:true,shape:.9}).face([0,1,2,3,4,5,6].map(i=>{const a=i/7*TAU;return[Math.cos(a)*.17,Math.sin(a)*.17,.045]}),0xffd070,{g:.4}),mat4(-2.5,2.4,hl+.72,Math.PI/2));return B};

/* the church: pale mauve walls, green slabs, a bell gable with a flower window, and a tower. Its sign is a ring on a spike, the mark of the Order */
BUILD.church=()=>{const B=fresh(),o=B.o,w=6.6,l=12.5,h=4.4,rise=3.6,hw=w/2,hl=l/2,C=WALLS.mauve,TRIM=0xecd3ac,GREEN=[0x8db38c,0x84aa88,0x9dc097,0x78a083,0x93b792],SL=[0x656b79,0x5b6272,0x747a86],RED=0xb04f5c;
  for(const[y0,y1,c]of[[0,.5,mixc(C.c,0x6a6a50,.5)],[.5,h,C.c]])box(o,-hw,hw,y0,y1,-hl,hl,c,{skip:'t'});for(const s of[1,-1])out(o,[[-hw,h,s*hl],[hw,h,s*hl],[0,h+rise,s*hl]],C.c,[0,h,0]);
  const brick=(W1,H1,n,no)=>{const q=clay();for(let i=0,t=0;i<n&&t<90;t++){const x=jit(W1/2-.4),y=.6+R()*(H1-1);if(no&&no(x,y))continue;const c=pick([0xe9d2b4,0xd9bfae,0xb0958f]);for(let k=0;k<2+R()*2;k++){const a=x+(k%2)*.34,b=y+k*.17;q.face([[a,b,.015],[a+.3,b,.015],[a+.3,b+.13,.015],[a,b+.13,.015]],TONE(c,.04))}i++}return q};
  o.add(brick(w,h,6,x=>Math.abs(x)<1.9),mat4(0,0,hl));o.add(brick(l,h,11,x=>Math.abs((x+7.6)%3-1.5)<.8),mat4(hw,0,0,Math.PI/2));
  tileRoof(B,{w,l,h,rise,ov:.42,tones:GREEN,rows:4,cols:5,moss:.03,gap:.035,under:0x4c665d,slabs:1});
  for(const s of[-1,1])bar(o,[s*(hw+.42),h-rise*.42/hw+.1,hl+.36],[0,h+rise+.16,hl+.36],.26,.3,TRIM);bar(o,[hw+.44,h-rise*.42/hw+.06,hl+.4],[hw+.44,h-rise*.42/hw+.06,-hl-.4],.16,.16,TRIM);
  for(const[x,z]of[[-hw,hl],[hw,hl],[hw,-hl]])bar(o,[x,0,z],[x,h+.1,z],.42,.42,TRIM);
  /* buttresses and tall windows along the side you see */
  for(let i=0;i<5;i++){const z=hl-.2-i*(l-.4)/4;if(i&&i<4){box(o,hw,hw+.62,0,2.3,z-.28,z+.28,mixc(C.c,TRIM,.4),{skip:'l'});out(o,[[hw,3.1,z-.28],[hw+.62,2.3,z-.28],[hw+.62,2.3,z+.28],[hw,3.1,z+.28]],TRIM,[hw-1,1,z]);out(o,[[hw,2.3,z+.28],[hw+.62,2.3,z+.28],[hw,3.1,z+.28]],mixc(C.c,TRIM,.4),[hw,2.5,z])}
    if(i<4){const q=z-(l-.4)/8;o.add(windowOf(.78,2.05,{arched:1,frame:TRIM}),mat4(hw+.01,1.35,q,Math.PI/2));B.lamp.push([hw+.25,2.3,q,1.4,2.6])}}
  /* bell gable */
  const G=[[-1.75,0],[1.75,0],[1.75,5.5],[1.62,6.0],[1.3,6.25],[1.3,7.5],[1.12,8.0],[.6,8.35],[-.6,8.35],[-1.12,8.0],[-1.3,7.5],[-1.3,6.25],[-1.62,6.0],[-1.75,5.5]];o.slab(G,hl-.1,hl+.72,C.c,{side:TRIM,shape:.9,bevel:.12});
  o.face([...Array(12)].map((_,i)=>{const a=i/12*TAU;return[Math.cos(a)*1.02,5.05+Math.sin(a)*1.02,hl+.73]}),0x8f5f5c);for(let i=0;i<8;i++){const a=i/8*TAU+.2,p=(d,q)=>[Math.cos(a+q)*d,5.05+Math.sin(a+q)*d,hl+.745];o.face([p(.24,-.22),p(.72,-.26),p(.92,0),p(.72,.26),p(.24,.22)],i%2?0xffa24e:0xffc27a,{g:.9})}B.lamp.push([0,5.05,hl+1,2.4,0]);
  o.add(doorOf(1.5,2.65,RED,{frame:TRIM}),mat4(0,.12,hl+.68));box(o,-1.5,1.5,0,.14,hl+.6,hl+1.7,0xa8948e,{top:0xd3beac});box(o,-1.15,1.15,.14,.27,hl+.6,hl+1.25,0xa8948e,{top:0xdbc7b2});
  /* tower at the back */
  const tx=-.6,tz=-hl+1.3,tw=1.75,th=11,D=mixc(C.c,0x8a7f8c,.35);box(o,tx-tw,tx+tw,0,th,tz-tw,tz+tw,D);for(const[a,b]of[[-1,1],[1,1],[1,-1]])bar(o,[tx+a*tw,0,tz+b*tw],[tx+a*tw,th,tz+b*tw],.3,.3,mixc(TRIM,D,.35));for(const y of[7.4,th])for(const[a,b]of[[[-1,1],[1,1]],[[1,1],[1,-1]]])bar(o,[tx+a[0]*(tw+.05),y,tz+a[1]*(tw+.05)],[tx+b[0]*(tw+.05),y,tz+b[1]*(tw+.05)],.3,.26,TRIM);
  for(const[X,Z,yaw]of[[tx,tz+tw,0],[tx+tw,tz,Math.PI/2]]){const q=clay().slab(arch(.72,2.1,6),0,.06,TRIM,{shape:.98,bevel:.01});q.face(arch(.56,1.85,6).map(([x,y])=>[x,y+.05,.07]),0x3b3350);q.loft(7,[{y:.62,r:.33,z:.22,c:0xd99a3c},{y:.72,r:.27,z:.22,c:0xf2bd57},{y:1.12,r:.16,z:.22},{y:1.24,r:0,z:.22}]);o.add(q,mat4(X,8.15,Z,yaw));o.add(windowOf(.36,1.1,{lit:0,frame:TRIM}),mat4(X,5.2,Z,yaw))}
  const e=tw+.5,py=th+.1,ph=3.3;for(let s=0;s<4;s++){const a=[[-1,1],[1,1],[1,-1],[-1,-1]][s],b=[[-1,1],[1,1],[1,-1],[-1,-1]][(s+1)%4];for(let i=0;i<3;i++)for(let j=0;j<2;j++){const v0=1-i/3,v1=1-(i+1)/3,P=(q,v)=>[tx+lerp(a[0],b[0],q)*e*v,py+ph*(1-v),tz+lerp(a[1],b[1],q)*e*v],q0=j/2,q1=(j+1)/2;out(o,v1>.01?[P(q0,v0),P(q1,v0),P(q1,v1),P(q0,v1)]:[P(q0,v0),P(q1,v0),P(q1,0)],TONE(pick(s%2?GREEN:SL),.04),[tx,py,tz])}}
  pole(o,[tx,py+ph-.2,tz],[tx,py+ph+1.5,tz],.06,.04,5,0xd9a050);o.add(clay().loft(10,[{y:-.05,r:.34,c:0xf0bd5c},{y:.05,r:.34},{y:.05,r:.24,cut:0},{y:-.05,r:.24},{y:-.05,r:.34}]),new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(Math.PI/2,0,-Math.PI/4,'ZYX')).setPosition(tx,py+ph+1.15,tz));
  solidBox(B,-hw,hw,-hl,hl+.7,.7);B.foot=[hw+.7,hl+.9];B.tall=h+rise;return B};

/* a barn with a bent roof, crossed doors and hay in the loft */
BUILD.barn=()=>{const B=fresh(),o=B.o,w=7,l=9,h=2.9,hw=w/2,hl=l/2,RED=0x9c4b3b,T=0xe0bd92;box(o,-hw,hw,0,.4,-hl,hl,0x8a7a7c,{skip:'t'});box(o,-hw,hw,.4,h,-hl,hl,RED,{skip:'t'});const G=[[-hw,h],[hw,h],[hw*.68,h+1.9],[0,h+2.95],[-hw*.68,h+1.9]];
  for(const s of[1,-1])out(o,G.map(([x,y])=>[x,y,s*hl]),mixc(RED,0x3a1a24,.3),[0,h,0]);const top=x=>{const a=Math.abs(x)/hw;return a>.68?lerp(h+1.9,h,(a-.68)/.32):lerp(h+2.95,h+1.9,a/.68)};o.add(boards(w,.4,x=>top(x)-.03,RED,13),mat4(0,0,hl));o.add(boards(l,.4,()=>h,RED,16),mat4(hw,0,0,Math.PI/2));
  const S=[[-hw-.5,h-.45],[-hw*.68-.12,h+1.98],[0,h+3.15],[hw*.68+.12,h+1.98],[hw+.5,h-.45]],Z=hl+.45;for(let k=0;k<4;k++){const[a,b]=[S[k],S[k+1]],rows=k%3?3:4;for(let i=0;i<rows;i++)for(let j=0;j<6;j++){const p=(t)=>[lerp(a[0],b[0],t),lerp(a[1],b[1],t)],[x0,y0]=p(i/rows),[x1,y1]=p((i+1)/rows),z0=lerp(-Z,Z,j/6),z1=lerp(-Z,Z,(j+1)/6),d=k<2?-1:1;out(o,[[x0,y0,z0],[x1,y1,z0],[x1,y1,z1],[x0,y0,z1]],R()<.1?TONE(MOSSES[0],.05):TONE(pick([0xb0885c,0xa37a52,0xc09a6a,0x957050]),.05),[0,h-3,0])}
    bar(o,[a[0],a[1]-.08,Z],[b[0],b[1]-.08,Z],.16,.26,T)}
  for(const s of[-1,1]){const x0=s<0?-1.45:.04,x1=s<0?-.04:1.45;box(o,x0,x1,.05,2.75,hl,hl+.1,mixc(RED,0x5a2a28,.35));for(const[a,b]of[[[x0,.12],[x1,.12]],[[x0,2.66],[x1,2.66]],[[x0+.06,.1],[x0+.06,2.7]],[[x1-.06,.1],[x1-.06,2.7]],[[x0,.15],[x1,2.62]],[[x0,2.62],[x1,.15]]])bar(o,[a[0],a[1],hl+.13],[b[0],b[1],hl+.13],.06,.13,T)}
  box(o,-.75,.75,3.3,4.5,hl,hl+.06,0x3b2633);box(o,-.62,.62,3.32,3.95,hl,hl+.4,0xe3b963,{top:0xf2d183});for(const[a,b]of[[[-.8,3.25],[.8,3.25]],[[-.8,4.55],[.8,4.55]],[[-.8,3.2],[-.8,4.6]],[[.8,3.2],[.8,4.6]]])bar(o,[a[0],a[1],hl+.09],[b[0],b[1],hl+.09],.08,.15,T);bar(o,[0,h+2.7,hl],[0,h+2.7,hl+1.3],.18,.2,BEAM);
  o.add(windowOf(.8,.8,{frame:T,lit:0}),mat4(hw,1.3,1.8,Math.PI/2));o.add(windowOf(.8,.8,{frame:T,lit:0}),mat4(hw,1.3,-1.8,Math.PI/2));solidBox(B,-hw,hw,-hl,hl,.7);B.foot=[hw+.6,hl+.6];B.tall=h+2.95;return B};
BUILD.farmhouse=()=>{const B=cottage({w:5.8,l:8.6,h:2.6,rise:2.7,wall:'plaster',roof:'tile',tones:[0xb9654a,0xc97a55,0xa65a46,0xd59470],chim:[-1.4,-2.2],door:.9,doorC:0x6f8a6a,bench:0}),o=B.o,hw=2.9;
  /* a porch along the side */
  for(const z of[-2.9,-.4,2.1])bar(o,[hw+1.7,.2,z],[hw+1.7,2.05,z],.16,.16,BEAM);box(o,hw,hw+1.9,0,.2,-3.3,2.5,0x9a6a4a,{top:0xc99166});for(let i=0;i<7;i++){const z0=-3.4+i*.86;out(o,[[hw,2.75,z0],[hw,2.75,z0+.84],[hw+2.1,1.98,z0+.84],[hw+2.1,1.98,z0]],TONE(pick([0xa97f58,0x9a724e,0xb98e64]),.05),[hw,0,0]);out(o,[[hw+2.1,1.98,z0],[hw+2.1,1.98,z0+.84],[hw+2.1,1.86,z0+.84],[hw+2.1,1.86,z0]],BEAM_D,[hw,1.9,0])}B.foot[0]+=1.6;for(const z of[-2.9,-.4,2.1])B.col.push([hw+1.7,z,.18]);return B};
/* the watermill: its wheel turns in front, where the river runs past */
BUILD.mill=()=>{const B=cottage({w:5.2,l:5.6,h:3.6,rise:2.5,chim:null,door:0,sideWin:1,roof:'tile',tones:[0x8f7f80,0x7d7078,0xa39288,0x6f6670],pots:0,step:0}),o=B.o,z=3.6;
  o.add(doorOf(1.05,1.9,0x8a5a42),mat4(2.6,.1,-1.2,Math.PI/2));const W1=clay(),N=12;for(const q of[-.42,.42])for(let i=0;i<N;i++){const a=i/N*TAU,b=(i+1)/N*TAU;bar(W1,[Math.cos(a)*2.05,Math.sin(a)*2.05,q],[Math.cos(b)*2.05,Math.sin(b)*2.05,q],.1,.24,0x8f6040);if(i%2===0)bar(W1,[0,0,q],[Math.cos(a)*2,Math.sin(a)*2,q],.09,.12,0x7a5038)}for(let i=0;i<N;i++){const a=i/N*TAU;bar(W1,[Math.cos(a)*1.75,Math.sin(a)*1.75,0],[Math.cos(a)*2.4,Math.sin(a)*2.4,0],.9,.07,0xb07a50)}pole(W1,[0,0,-.9],[0,0,.7],.17,.17,6,BEAM_D,0xd9a876);o.add(W1,mat4(-.4,1.75,z+.2));B.wheel=1;B.col.push([-.4,z+.2,.9],[-1.8,z+.2,.6],[1,z+.2,.6]);B.foot[1]+=1;return B};
BUILD.coop=()=>{const B=fresh(),o=B.o;for(const[x,z]of[[-1,.8],[1,.8],[1,-.8],[-1,-.8]])bar(o,[x,0,z],[x,2.0,z],.14,.14,BEAM);box(o,-1,1,.75,1.95,-.8,.8,PLANK);o.add(boards(2,.75,()=>1.95,0xa9744f,6),mat4(0,0,.8));o.add(boards(1.6,.75,()=>1.95,0xa9744f,5),mat4(1,0,0,Math.PI/2));out(o,[[-1,1.95,.8],[1,1.95,.8],[0,2.75,.8]],0x9a6645,[0,2,0]);
  for(const s of[-1,1])for(let i=0;i<4;i++)for(let j=0;j<4;j++){const v=i/4,u=(i+1)/4,z0=-1.05+j*.525,Q=t=>[s*t*1.35,2.95-t*1.15];const[a,b]=Q(v),[c,d]=Q(u+.02);out(o,[[a,b,z0],[a,b,z0+.51],[c,d+.03,z0+.51],[c,d+.03,z0]],TONE(pick([0xa97750,0x96673f,0xbb8a60]),.05),[0,0,0])}o.slab(arch(.28,.7,5).map(([x,y])=>[x,y+.95]),.8,.86,0x3b2633,{shape:.99,bevel:.01});bar(o,[0,.9,.9],[0,.06,2.0],.42,.05,0xb98058);solidBox(B,-1,1,-.8,.8,.45);B.foot=[1.4,1.6];B.tall=2.6;return B};
BUILD.well=()=>{const B=fresh(),o=B.o;o.loft(10,[{y:0,r:1.02,c:ROCKS[1]},{y:.12,r:.95,c:ROCKS[0],k:(a,i)=>i%2?1.03:.98},{y:.72,r:.92,c:ROCKS[2],k:(a,i)=>i%2?.98:1.04},{y:.78,r:1.04,c:0xc9b9ae},{y:.92,r:1.02},{y:.92,r:.74,c:0x8d8088},{y:.7,r:.72,cut:1,c:0x2f3350},{y:.7,r:0,c:0x27304c}]);for(const s of[-1,1])bar(o,[s*.95,.6,0],[s*.95,2.45,0],.14,.14,BEAM);pole(o,[-1.05,1.95,0],[1.05,1.95,0],.09,.09,6,0x9a6a48);
  for(const s of[-1,1])for(let j=0;j<4;j++){const x0=-1.35+j*.675;out(o,[[x0,3.05,0],[x0+.65,3.05,0],[x0+.65,2.35,s*.95],[x0,2.35,s*.95]],TONE(pick([0xb9654a,0xc97a55,0xa65a46]),.05),[0,0,0])}for(const x of[-1.37,1.37])out(o,[[x,2.4,.8],[x,2.4,-.8],[x,3.0,0]],PLANK,[0,2.6,0]);bar(o,[0,1.95,0],[0,1.25,0],.03,.03,0xd9b98a);o.loft(6,[{y:.95,r:.14,c:0x8a5a42},{y:1.25,r:.18,c:0xb07a50}]);B.col.push([0,0,1.05]);B.foot=[1.4,1.2];B.tall=2.9;return B};
const stall=(a,b,goods)=>{const B=fresh(),o=B.o;for(const[x,z]of[[-1.2,.7],[1.2,.7],[1.2,-.7],[-1.2,-.7]])bar(o,[x,0,z],[x,z>0?1.9:2.35,z],.1,.1,BEAM);box(o,-1.25,1.25,.1,.85,-.1,.75,0x9a6645,{top:0xc99166});for(let i=0;i<6;i++){const x=-1.4+i*.467,c=i%2?a:b;out(o,[[x,2.5,-.85],[x+.467,2.5,-.85],[x+.467,1.98,.95],[x,1.98,.95]],c,[0,0,0]);out(o,[[x,1.98,.95],[x+.467,1.98,.95],[x+.234,1.72,.98]],c,[0,1.9,0])}
  for(let i=0;i<9;i++)o.add(M_[goods[i%goods.length]],mat4(-1+i%5*.5+(i>4?.22:0),.85,.5-(i>4?.42:0),R()*TAU,.32+R()*.12));B.col.push([-.8,.3,.5],[0,.3,.5],[.8,.3,.5]);B.foot=[1.5,1.1];B.tall=2.1;return B};
BUILD.stallA=()=>stall(0xd58465,0xf8ead0,['pumpkin','pumpkinB']);BUILD.stallB=()=>stall(0x7c68a0,0xeadcf0,['shroom','pumpkinC','shroomR']);
/* the notice board where people ask for help */
BUILD.board=()=>{const B=fresh(),o=B.o;for(const s of[-1,1])bar(o,[s*.8,0,0],[s*.8,2.0,0],.13,.13,BEAM);box(o,-.85,.85,.75,1.75,-.05,.05,0xa9744f);for(const s of[-1,1])out(o,[[-1.05,2.25,0],[1.05,2.25,0],[1.05,1.95,s*.35],[-1.05,1.95,s*.35]],0x8f5f42,[0,0,0]);for(const[x,y,t,c]of[[-.55,1.35,.05,0xfff0cf],[-.05,1.42,-.06,0xf3dcb0],[.45,1.3,.04,0xfff3da],[-.3,.98,-.04,0xf6e3c0],[.3,.95,.08,0xffe7b8]])o.add(clay().face([[-.17,-.17,0],[.17,-.17,0],[.17,.17,0],[-.17,.17,0]],c),mat4(x,y,.06,0,1,0,t));B.col.push([-.6,0,.25],[0,0,.25],[.6,0,.25]);B.foot=[1.1,.4];B.tall=2.1;return B};
/* a signpost with arms: angles say where each one points, seen from above */
const signpost=as=>{const B=fresh(),o=B.o;pole(o,[0,0,0],[0,2.15,0],.09,.07,6,BEAM_D,0xd9a876);as.forEach((a,i)=>{const q=clay().slab([[.06,-.13],[.92,-.13],[1.12,0],[.92,.13],[.06,.13]],-.03,.03,0xc79064,{side:BEAM_D,back:true,shape:.94,bevel:.01});for(let k=0;k<3;k++)q.face([[.2+k*.22,-.03,.034],[.34+k*.22,-.03,.034],[.34+k*.22,.03,.034],[.2+k*.22,.03,.034]],0x5f3f33);o.add(q,mat4(0,1.9-i*.32,0,a))});B.col.push([0,0,.18]);B.foot=[.5,.5];B.tall=1.5;return B};

/* crossings: a stone bridge, a plank bridge and a landing. They run along x */
BUILD.bridge=()=>{const B=fresh(),o=B.o,L=4.9,hump=x=>.34*Math.cos(clamp(x/L,-1,1)*Math.PI/2);for(let i=0;i<9;i++){const a=-L+i*2*L/9,b=a+2*L/9;for(let q=0;q<4;q++)for(let h=0;h<2;h++){const e=(q%2)*.27,u0=lerp(a,b,h/2)+e,u1=lerp(a,b,(h+1)/2)+e-.05,z0=-1.55+q*.775+.025,z1=z0+.725;if(u1>L)continue;out(o,[[u0,hump(u0)+.05,z0],[u1,hump(u1)+.05,z0],[u1,hump(u1)+.05,z1],[u0,hump(u0)+.05,z1]],TONE(pick([0xcbb7a4,0xbfa99a,0xd6c3ab,0xb5a09a]),.04),[0,-9,0])}out(o,[[a,hump(a)+.03,-1.55],[b,hump(b)+.03,-1.55],[b,hump(b)+.03,1.55],[a,hump(a)+.03,1.55]],0x7d6f74,[0,-9,0]);for(const s of[-1,1]){const y=x=>hump(x)+.62;out(o,[[a,-.3,s*1.85],[b,-.3,s*1.85],[b,y(b),s*1.85],[a,y(a),s*1.85]],TONE(pick(ROCKS),.05),[0,0,0]);out(o,[[a,0,s*1.5],[b,0,s*1.5],[b,y(b),s*1.5],[a,y(a),s*1.5]],TONE(pick(ROCKS),.05),[0,0,s*9]);out(o,[[a,y(a)+.06,s*1.42],[b,y(b)+.06,s*1.42],[b,y(b)+.06,s*1.93],[a,y(a)+.06,s*1.93]],TONE(0xd2c2b0,.05),[0,-9,0])}}
  for(const x of[-L-.1,L+.1])for(const s of[-1,1])o.loft(4,[{y:0,r:.46,x,z:s*1.68,c:ROCKS[1]},{y:.95,r:.4,x,z:s*1.68,c:ROCKS[0]},{y:.95,r:.5,x,z:s*1.68,cut:1,c:0xd2c2b0},{y:1.08,r:.46,x,z:s*1.68},{y:1.25,r:0,x,z:s*1.68}],{turn:Math.PI/4});
  for(let i=-3;i<=3;i++)for(const s of[-1,1])B.col.push([i*1.55,s*1.75,.42]);B.foot=[L+.4,2];B.tall=1;return B};
BUILD.plankbridge=()=>{const B=fresh(),o=B.o,L=4.4,y=x=>.3*Math.cos(x/L*1.4);for(let i=0;i<15;i++){const a=-L+i*2*L/15,b=a+2*L/15-.05;out(o,[[a,y(a)+.05,-.95+jit(.05)],[b,y(b)+.05,-.95+jit(.05)],[b,y(b)+.05,.95+jit(.05)],[a,y(a)+.05,.95+jit(.05)]],TONE(pick([0xb98560,0xa87450,0xc99670]),.05),[0,-9,0])}for(const s of[-1,1]){for(const x of[-L,-L/2,0,L/2,L])bar(o,[x,-.2,s*1.02],[x,y(x)+.85,s*1.02],.13,.13,BEAM,{end:0xe2b684});for(let i=0;i<4;i++){const a=-L+i*L/2,b=a+L/2;bar(o,[a,y(a)+.72,s*1.02],[b,y(b)+.72,s*1.02],.08,.1,0xb07a50);bar(o,[a,y(a)-.05,s*.98],[b,y(b)-.05,s*.98],.12,.16,BEAM_D)}}
  for(let i=-4;i<=4;i++)for(const s of[-1,1])B.col.push([i*1.1,s*1.05,.2]);B.foot=[L,1.2];B.tall=1;return B};
BUILD.dock=()=>{const B=fresh(),o=B.o,L=5.5;for(let i=0;i<17;i++){const a=-L+i*2*L/17;out(o,[[a,.22,-1.05+jit(.07)],[a+.6,.22,-1.05+jit(.07)],[a+.6,.22,1.05+jit(.07)],[a,.22,1.05+jit(.07)]],TONE(pick([0xb98560,0xa87450,0xc99670]),.06),[0,-9,0])}for(const x of[-L+.2,-1.8,1.8,L-.1])for(const s of[-1,1])pole(o,[x,-.4,s*1.1],[x,.95,s*1.1],.13,.12,6,BEAM_D,0xe2b684);for(const s of[-1,1])out(o,[[-L,.22,s*1.02],[L,.22,s*1.02],[L,.02,s*1.02],[-L,.02,s*1.02]],BEAM_D,[0,.1,0]);B.foot=[L,1.2];B.tall=.8;return B};
/* a rowing boat. Both ends come to a point, with a post in front of the seam, and the edge joins the inside to the outside, so it would float */
BUILD.boat=()=>{const B=fresh(),o=B.o,n=6,ribs=(k,up,L,Q)=>{const H=[];for(let i=0;i<=n;i++){const t=i/n*2-1,w=i%n?k*Math.sqrt(1-t*t*.92):0,u=.16*t*t,lean=i%n?0:Math.sign(t);H.push(Q.map(([x,y,v,z])=>[w*x,y+u*v+up,t*L-lean*z]))}return H},
    H=ribs(.62,0,1.55,[[-1,.46,1,0],[-.7,.08,.6,.10],[0,-.02,.5,.16],[.7,.08,.6,.10],[1,.46,1,0]]),I=ribs(.555,.03,1.44,[[-1,.46,1,0],[-.66,.04,.7,.14],[.66,.04,.7,.14],[1,.46,1,0]]);
  sheet(o,[...H].reverse(),(i,j)=>j===0||j===4?0xe0b07c:0xa86a4a);sheet(o,I,()=>0x7a4f3a);
  for(let i=0;i<n;i++)for(const[a,b]of[[0,0],[4,3]])out(o,[H[i][a],H[i+1][a],I[i+1][b],I[i][b]],0xe6bb88,[0,-5,0]);
  for(const s of[-1,1])bar(o,[0,.02,s*1.41],[0,.77,s*1.60],.10,.12,BEAM_D,{end:0xe2b684});
  for(const z of[-.6,.45])box(o,-.5,.5,.3,.36,z-.13,z+.13,0xd29a6c);B.col.push([0,-.7,.6],[0,.7,.6]);B.foot=[.8,1.7];B.tall=.6;return B};
