const BEASTS=(()=>{
  /* corners come in the order they were modelled: how many in a row hang on which joint */
  const make=(j,on,parts,tint)=>{const q={j,on,p:[],N:[],c:[],b:[],ix:[],R:0};for(const[o,rows]of parts){const v=q.b.length;for(const[n,b]of rows)for(let i=0;i<n;i++)q.b.push(b);if(q.b.length-v!==o.g.length)q.wrong=[q.b.length-v,o.g.length];
      q.p.push(...o.p);q.N.push(...o.n);for(let i=0;i<o.g.length;i++)for(let k=0;k<3;k++)q.c.push(o.t[i*3+k]*(tint&&!o.own?tint[k]:1));for(const i of o.ix)q.ix.push(i+v)}
    q.n=q.b.length;q.p=Float32Array.from(q.p);q.N=Float32Array.from(q.N);return q};
  const wing=(s,x0,x1,y,z,c)=>out(clay(),[[s*x0,y,z+.10],[s*x1,y-.10,z+.07],[s*x1*.98,y-.13,z-.13],[s*x0,y-.03,z-.10]],c,[0,y-.2,z]);
  /* what trails behind somebody who swims, and a ring on the water */
  const wake=()=>{const o=clay();for(const s of[-1,1]){const q=[[s*.10,.012,.16],[s*.17,.012,.06],[s*.47,.012,-.72],[s*.36,.012,-.70]];o.face(s>0?q:q.reverse(),0xc3e3dc,{up:true})}o.own=true;return o},ring=()=>{const o=clay(),P=(i,r)=>[Math.sin(i/10*TAU)*r,.012,Math.cos(i/10*TAU)*r];for(let i=0;i<10;i++)o.face([P(i,.93),P(i,1),P(i+1,1),P(i+1,.93)],0xbfe0da,{up:true});o.own=true;return o};
  const K={
    /* 0 body, 1 head, 2 to 5 legs, 6 and 7 ears */
    sheep:()=>make([[0,.46,0],[0,.58,.40],[-.16,.36,.24],[.16,.36,.24],[-.16,.36,-.24],[.16,.36,-.24],[-.10,.67,.52],[.10,.67,.52]],[-1,0,-1,-1,-1,-1,1,1],[[M_.sheep,[[24,2],[24,3],[24,4],[24,5],[37,0],[19,1],[3,6],[3,7]]],[clay().tube(6,[[0,.55,.26,.20],[0,.60,.50,.10]],0xf3e8d6),[[6,0],[6,1]]]]),
    /* 0 body, 1 head, 2 and 3 legs, 4 and 5 wings */
    hen:t=>make([[0,.15,-.01],[0,.35,.12],[-.05,.15,.02],[.05,.15,.02],[-.12,.32,.02],[.12,.32,.02]],[-1,0,-1,-1,0,0],[[M_.hen,[[29,0],[6,0],[13,1],[3,0],[24,2],[24,3]]],[wing(-1,.115,.158,.33,.0,0xe2d3bd),[[4,4]]],[wing(1,.115,.158,.33,.0,0xe2d3bd),[[4,5]]]],t),
    /* 0 body, 1 head, 2 tail, 3 wake, 4 ring */
    duck:t=>make([[0,.08,0],[0,.23,.20],[0,.24,-.26],[0,0,.10],[0,0,0]],[-1,0,0,-1,-1],[[M_.duck,[[25,0],[6,0],[16,1],[3,2]]],[wake(),[[8,3]]],[ring(),[[40,4]]]],t),
    /* 0 body, 1 2 3 neck and head, 4 tail, 5 and 6 legs, 7 and 8 wings, 9 wake */
    goose:()=>make([[0,.22,0],[0,.38,.20],[0,.55,.28],[0,.75,.27],[0,.38,-.25],[-.07,.20,.01],[.07,.20,.01],[-.15,.42,.02],[.15,.42,.02],[0,0,.10]],[-1,0,1,2,0,-1,-1,0,0,-1],[[M_.goose,[[25,0],[6,0],[6,1],[6,2],[12,3],[13,2],[3,3],[3,4],[27,5],[27,6]]],[wing(-1,.135,.205,.41,.0,0xeee6d8),[[4,7]]],[wing(1,.135,.205,.41,.0,0xeee6d8),[[4,8]]],[wake(),[[8,9]]]]),
    /* 0 body, 1 head, 2 and 3 ears, 4 5 6 tail */
    cat:o=>make([[0,.02,0],[0,.36,.06],[-.075,.54,.08],[.075,.54,.08],[0,.05,-.20],[.14,.04,-.30],[.26,.07,-.20]],[-1,0,1,1,-1,4,5],[[o,[[33,0],[33,1],[6,2],[3,1],[6,3],[3,1],[3,1],[5,0],[5,4],[5,5],[5,6]]]])};
  const D=[.72,.50,.38],B={},of=k=>B[k]||(B[k]=k==='hen'||k==='henB'?K.hen(k==='henB'?D:0):k==='duck'||k==='duckB'?K.duck(k==='duckB'?[.62,.44,.36]:0):k.startsWith('cat')?K.cat(M_[k]):K[k]());
  /* piece i of q turns around its joint: x nods, y looks around, z tips over. d: how far it moves, s: how big it is */
  const G=new Float64Array(12),set=(q,m,i,rx,ry,rz,dx=0,dy=0,dz=0,sx=1,sy=sx,sz=sx)=>{const a=Math.cos(ry),b=Math.sin(ry),c=Math.cos(rx),d=Math.sin(rx),e=Math.cos(rz),f=Math.sin(rz),[jx,jy,jz]=q.j[i],l=q.on[i],o=i*12+12,u=l*12+12;
    G[0]=(a*e+b*d*f)*sx;G[1]=(b*d*e-a*f)*sy;G[2]=b*c*sz;G[4]=c*f*sx;G[5]=c*e*sy;G[6]=-d*sz;G[8]=(a*d*f-b*e)*sx;G[9]=(b*f+a*d*e)*sy;G[10]=a*c*sz;
    G[3]=jx+dx-G[0]*jx-G[1]*jy-G[2]*jz;G[7]=jy+dy-G[4]*jx-G[5]*jy-G[6]*jz;G[11]=jz+dz-G[8]*jx-G[9]*jy-G[10]*jz;
    for(let r=0;r<12;r+=4)for(let k=0;k<4;k++)m[o+r+k]=m[u+r]*G[k]+m[u+r+1]*G[k+4]+m[u+r+2]*G[k+8]+(k===3?m[u+r+3]:0)},
    /* the animal as a whole: where it is, where it looks, how big it is */
    root=(m,x,y,z,a,s)=>{const c=Math.cos(a)*s,n=Math.sin(a)*s;m[0]=c;m[1]=0;m[2]=n;m[3]=x;m[4]=0;m[5]=s;m[6]=0;m[7]=y;m[8]=-n;m[9]=0;m[10]=c;m[11]=z},
    /* corners and which way they face. w: how many numbers a direction takes, f: how long it is */
    put=(q,m,P,N,v,w,f)=>{const p=q.p,h=q.N,b=q.b;for(let i=0,o=0,k=v*3,l=v*w;i<q.n;i++,o+=3,k+=3,l+=w){const g=b[i]*12+12,x=p[o],y=p[o+1],z=p[o+2],u=h[o],s=h[o+1],t=h[o+2];
      P[k]=m[g]*x+m[g+1]*y+m[g+2]*z+m[g+3];P[k+1]=m[g+4]*x+m[g+5]*y+m[g+6]*z+m[g+7];P[k+2]=m[g+8]*x+m[g+9]*y+m[g+10]*z+m[g+11];
      const a=m[g]*u+m[g+1]*s+m[g+2]*t,c=m[g+4]*u+m[g+5]*s+m[g+6]*t,d=m[g+8]*u+m[g+9]*s+m[g+10]*t,e=f/(Math.sqrt(a*a+c*c+d*d)||1);N[l]=a*e;N[l+1]=c*e;N[l+2]=d*e}};
  /* the one mesh. It is painted like the rest of the world */
  const mat=MATS.solid[0],A=(a,n,u)=>{const q=new THREE.BufferAttribute(a,n,u);q.setUsage(THREE.DynamicDrawUsage);return q};let geo=null,mesh=null,edge=null,cap=0,most=0,had=[];
  const grow=(n,t)=>{cap=Math.max(cap,Math.ceil(n*1.4));most=Math.max(most,Math.ceil(t*1.4));if(geo)geo.dispose();geo=new THREE.BufferGeometry();geo.setAttribute('position',A(new Float32Array(cap*3),3));geo.setAttribute('ns',A(new Int8Array(cap*4),4,true));geo.setAttribute('tg',A(new Uint8Array(cap*4),4,true));geo.setIndex(A(new Uint16Array(most),1));had=[];
    if(mesh){mesh.geometry=edge.geometry=geo;return}mesh=new THREE.Mesh(geo,mat);mesh.castShadow=mesh.receiveShadow=true;edge=new THREE.Mesh(geo,mat.userData.edge);edge.receiveShadow=true;edge.renderOrder=2;for(const o of[mesh,edge]){o.frustumCulled=o.matrixAutoUpdate=false;country.add(o)}};
  /* l: who is to be seen, each with q (what it's made of) and m (how its pieces stand) */
  const draw=l=>{let n=0,t=0;for(const b of l){n+=b.q.n;t+=b.q.ix.length}if(!n){if(mesh)mesh.visible=edge.visible=false;return}if(n>cap||t>most)grow(n,t);mesh.visible=edge.visible=true;
    const at=geo.attributes,P=at.position.array,N=at.ns.array;let v=0;for(const b of l){put(b.q,b.m,P,N,v,4,127);v+=b.q.n}
    for(const[a,w]of[[at.position,3],[at.ns,4]]){a.updateRange.count=v*w;a.needsUpdate=true}
    /* colors and triangles only change when somebody comes or goes */
    if(l.length!==had.length||l.some((b,i)=>b!==had[i])){had=l.slice();const T=at.tg.array,I=geo.index.array;let v=0,i=0;for(const b of l){const c=b.q.c;for(let k=0;k<b.q.n;k++){const o=(v+k)*4;T[o]=Math.min(255,c[k*3]*255);T[o+1]=Math.min(255,c[k*3+1]*255);T[o+2]=Math.min(255,c[k*3+2]*255);T[o+3]=0}for(const k of b.q.ix)I[i++]=k+v;v+=b.q.n}at.tg.needsUpdate=geo.index.needsUpdate=true;geo.setDrawRange(0,i)}};
  /* where they all were put when the world was made */
  const all=[];for(let i=0;i<inst.N;i++){const k=LIST.names[inst.m[i]];if(LIVES.has(k))all.push({kind:k,x:inst.x[i],y:inst.y[i],z:inst.z[i],yaw:inst.a[i]/4096*TAU,s:inst.sx[i]})}
  /* one on its own, painted like the witch and the devils, for inside the coven */
  /* shade: how bright a corner is, for light that comes from somewhere near */
  const alone=(k,shade)=>{const q=of(k),g=new THREE.BufferGeometry(),F=(a,n)=>new THREE.BufferAttribute(Float32Array.from(a),n),z=new Float32Array(q.n);g.setAttribute('position',F(q.p,3));g.setAttribute('normal',F(q.N,3));g.setAttribute('tint',F(q.c.map((c,i)=>{const o=i-i%3;return c*shade(q.p[o],q.p[o+1],q.p[o+2])}),3));g.setAttribute('glo',F(z,1));g.setAttribute('sway',F(z,1));g.setAttribute('uv',F(new Float32Array(q.n*2),2));g.setIndex(q.ix);
    const p=paint({px:1.9,side:THREE.DoubleSide}),o=new THREE.Mesh(g,p),e=new THREE.Mesh(g,p.userData.edge);e.renderOrder=2;o.frustumCulled=e.frustumCulled=false;const r=new THREE.Group();r.add(o,e);return{g:r,q,m:new Float64Array(12*(q.j.length+1)),show(){put(q,this.m,g.attributes.position.array,g.attributes.normal.array,0,3,1);g.attributes.position.needsUpdate=g.attributes.normal.needsUpdate=true}}};
  return{of,set,root,draw,all,alone,get wrong(){return Object.keys(B).filter(k=>B[k].wrong).map(k=>[k,...B[k].wrong])},get mesh(){return mesh}}})();

/* ---------- is somebody behind a house? ----------
   Walls and roofs open up around somebody who is behind them, but not next to somebody who stands in front of them.
   In front of a wall it stays closed, unless a house really is in the way of one of seven lines from them to the camera */
const BEHIND=(()=>{
  const FLAT=.07,LOW=.8,PTS=[[0,.9],[0,1.2],[-.3,1.05],[.3,1.05],[-.3,.45],[.3,.45],[0,.6]],WIDE=[[-1.1,.8],[1.1,.8]],s={a:0,b:0,A:0,B:0,ax:0,az:0,foe:null,bx:0,bz:0,n:0};
  /* the big faces of every house that look toward the camera, where they stand in the world: a corner and two edges each. The camera never turns, so they never change */
  const all=[];
  function take({p,ix},c,n,x,y,z,k,o){const area=FLAT*2;for(let i=0;i<ix.length;i+=3){const a=ix[i]*3,b=ix[i+1]*3,d=ix[i+2]*3,ax=p[b]-p[a],ay=p[b+1]-p[a+1],az=p[b+2]-p[a+2],bx=p[d]-p[a],by=p[d+1]-p[a+1],bz=p[d+2]-p[a+2],nx=ay*bz-az*by,ny=az*bx-ax*bz,nz=ax*by-ay*bx,A=nx*nx+ny*ny+nz*nz;
      if(A<area*area||(nx*c+nz*n)*CD.x+ny*CD.y+(nz*c-nx*n)*CD.z<-.15*Math.sqrt(A)||Math.max(p[a+1],p[b+1],p[d+1])*k+y<LOW)continue;const u=p[a],w=p[a+2];o.push((u*c+w*n)*k+x,p[a+1]*k+y,(w*c-u*n)*k+z,(ax*c+az*n)*k,ay*k,(az*c-ax*n)*k,(bx*c+bz*n)*k,by*k,(bz*c-bx*n)*k)}}
  function add(o){if(!o.length)return;let x0=1e9,x1=-1e9,z0=1e9,z1=-1e9,h=0;for(let i=0;i<o.length;i+=9)for(const k of[0,3,6]){const x=o[i]+(k?o[i+k]:0),y=o[i+1]+(k?o[i+k+1]:0),z=o[i+2]+(k?o[i+k+2]:0);x0=Math.min(x0,x);x1=Math.max(x1,x);z0=Math.min(z0,z);z1=Math.max(z1,z);h=Math.max(h,y)}
    const x=(x0+x1)/2,z=(z0+z1)/2;let r=0;for(let i=0;i<o.length;i+=9)for(const k of[0,3,6])r=Math.max(r,Math.hypot(o[i]+(k?o[i+k]:0)-x,o[i+2]+(k?o[i+k+2]:0)-z));all.push({x,z,r,h,f:new Float32Array(o)})}
  for(const l of homesOn.values())for(const[i,x,y,z,a,k]of l){const B=stand(i),c=Math.cos(a),n=Math.sin(a),o=[];take(B.skin.q,c,n,x,y,z,k,o);take(B.o.q,c,n,x,y,z,k,o);add(o)}
  /* does a house stand between here and the camera? What's lower than her chest doesn't count, that never opens, and neither does the wall right beside her */
  /* to: not to the camera but to this spot next to them, at the same height */
  function hit(x,y,z,low,to){const e=to||cam.position;let dx=e.x-x,dy=to?0:e.y-y,dz=e.z-z;const L=Math.hypot(dx,dy,dz)||1e-6,g=Math.hypot(dx,dz)/L;dx/=L;dy/=L;dz/=L;
    for(const H of all){const mx=H.x-x,mz=H.z-z,l=(mx*dx+mz*dz)/g;if(l<-H.r)continue;const w=(mx*dz-mz*dx)/g;if(w>H.r||w<-H.r||y+(l-H.r)*dy/g>H.h)continue;const f=H.f;
      for(let j=0;j<f.length;j+=9){const ax=f[j+3],ay=f[j+4],az=f[j+5],bx=f[j+6],by=f[j+7],bz=f[j+8],px=dy*bz-dz*by,py=dz*bx-dx*bz,pz=dx*by-dy*bx,d=ax*px+ay*py+az*pz;if(d<1e-7&&d>-1e-7)continue;
        const sx=x-f[j],sy=y-f[j+1],sz=z-f[j+2],u=(sx*px+sy*py+sz*pz)/d;if(u<0||u>1)continue;const qx=sy*az-sz*ay,qy=sz*ax-sx*az,qz=sx*ay-sy*ax,v=(dx*qx+dy*qy+dz*qz)/d;if(v<0||u+v>1)continue;
        const t=(bx*qx+by*qy+bz*qz)/d;if(to?t>.02&&t<L:t>.4&&y+dy*t>low)return true}}return false}
  /* is there a wall right beside or behind them that they stand in front of? The opening would reach into it. R: how far that can be */
  function beside(p,y,R){const x=p.x,z=p.z,h=y+.8;for(const H of all){const a=H.x-x,b=H.z-z,q=H.r+R;if(a*a+b*b>q*q)continue;const f=H.f;
      for(let j=0;j<f.length;j+=9){const ax=f[j+3],ay=f[j+4],az=f[j+5],bx=f[j+6],by=f[j+7],bz=f[j+8],nx=ay*bz-az*by,ny=az*bx-ax*bz,nz=ax*by-ay*bx,L=Math.sqrt(nx*nx+ny*ny+nz*nz),X=x-f[j],Y=h-f[j+1],Z=z-f[j+2],d=(X*nx+Y*ny+Z*nz)/L;if(d<.05||d>R)continue;
        const cx=(ax+bx)/3,cy=(ay+by)/3,cz=(az+bz)/3,r=R+Math.sqrt(Math.max(cx*cx+cy*cy+cz*cz,(ax-cx)*(ax-cx)+(ay-cy)*(ay-cy)+(az-cz)*(az-cz),(bx-cx)*(bx-cx)+(by-cy)*(by-cy)+(bz-cz)*(bz-cz)));if((X-cx)*(X-cx)+(Y-cy)*(Y-cy)+(Z-cz)*(Z-cz)<r*r)return true}}return false}
  const behind=(p,y,wide)=>{if(!beside(p,y,wide?3:2.1))return 1;for(const[a,h]of PTS)if(hit(p.x+RT.x*a,y+h,p.z+RT.z*a,y+LOW))return 1;/* and what's to the left and right of them, unless that is on the other side of the wall they stand in front of */if(wide)for(const[a,h]of WIDE){const q={x:p.x+RT.x*a,z:p.z+RT.z*a};if(!hit(p.x,y+h,p.z,0,q)&&hit(q.x,y+h,q.z,y+LOW))return 1}return 0};
  const ease=(k,to,dt)=>{k+=(to-k)*(1-Math.exp(-dt*(to?16:8)));return Math.abs(to-k)<.012?to:k};
  /* one of the two at a time. After a jump to somewhere else it's right at once */
  function step(dt,hero,foe,fight){if(U.shut){s.a=s.b=s.A=s.B=0;U.uHid.value.set(0,0);return}const far=(x,z,p)=>Math.abs(p.x-x)+Math.abs(p.z-z)>2.5,wide=fight>1,j=far(s.ax,s.az,hero),n=s.n^=1;s.ax=hero.x;s.az=hero.z;
    if(j||n)s.A=behind(hero,hero.y||0,wide);s.a=j?s.A:ease(s.a,s.A,dt);
    if(!foe)s.b=s.B=0;else{const i=!s.foe||far(s.bx,s.bz,foe);s.bx=foe.x;s.bz=foe.z;if(i||!n)s.B=behind(foe,foe.y||0,wide);s.b=i?s.B:ease(s.b,s.B,dt)}s.foe=foe;
    U.uHid.value.set(s.a,s.b)}
  return{step,all,s,hit,behind,beside}})();

/* called every frame: keeps the sun's shadow map on what you see, and moves the air */
const _v=new THREE.Vector3(),_r=new THREE.Vector3().crossVectors(new THREE.Vector3(0,1,0),sunDir).normalize(),_u=new THREE.Vector3().crossVectors(sunDir,_r).normalize();
function frame(dt,focus,hero,foe,dist,fight=0){
  U.uOpen.value=fight;U.uTime.value=(U.uTime.value+dt)%4000;U.uFar.value=dist;U.uHero.value.set(hero.x,hero.y+.8,hero.z);if(foe)U.uFoe.value.set(foe.x,.9,foe.z);else U.uFoe.value.set(0,-99,0);
  if(U.uIn.value<.5)BEHIND.step(dt,hero,foe,fight);
  const t=U.uTime.value;U.uFlick.value=.93+.05*Math.sin(t*6.1)+.03*Math.sin(t*11.3);
  if(U.uIn.value>.5){U.uFar.value=9000;return}
  /* step in whole shadow pixels so edges never crawl */
  const px=42/2048;_v.set(focus.x+F.x*5,0,focus.z+F.z*5);const a=Math.round(_v.dot(_r)/px)*px,b=Math.round(_v.dot(_u)/px)*px,c=_v.dot(sunDir);
  _v.set(0,0,0).addScaledVector(_r,a).addScaledVector(_u,b).addScaledVector(sunDir,c);sun.target.position.copy(_v);sun.position.copy(_v).addScaledVector(sunDir,48);sun.target.updateMatrixWorld();drift.at.value.copy(focus);near(focus.x,focus.z,3);cull()}


/* ---------- inside the coven ---------- */
/* The room was modelled and lit beforehand: only what the camera can see is stored, each point with its finished color.
   x runs down to the right, z down to the left. Floors: LOW the way in, CEL the cellar, MID the main floor, BAL the dressing balcony, TOP the book gallery */
