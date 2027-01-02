const puffGeo=(()=>{const o=clay(),c=hex(0xf6ecdd),G=new THREE.IcosahedronGeometry(1,0).attributes.position;for(const[x,y,z,r]of[[0,0,0,.74],[.58,.02,.22,.50],[-.46,.16,.38,.54],[-.12,.34,-.50,.50]])for(let i=0;i<G.count;i++){const q=[G.getX(i),G.getY(i),G.getZ(i)];o.p.push(x+q[0]*r,y+q[1]*r,z+q[2]*r);o.n.push(...q);o.t.push(...c);o.g.push(0);o.u.push(0,0);o.s.push(0);o.ix.push(o.g.length-1)}return o.geo()})();
const puffMesh=()=>{const q=new THREE.Mesh(puffGeo,puffMat);q.receiveShadow=true;q.visible=false;scene.add(q);return q};
/* thin white wind lines behind anything moving fast */
const lines=[];
{const G=(()=>{const N=7,p=[],u=[],ix=[];for(let i=0;i<=N;i++){const t=i/N,w=Math.sin(t*Math.PI)*.5;p.push(t,Math.sin(t*Math.PI)*.10,w, t,Math.sin(t*Math.PI)*.10,-w);u.push(t,0,t,1);if(i<N)ix.push(i*2,i*2+1,i*2+2,i*2+1,i*2+3,i*2+2)}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(new Float32Array(p),3));g.setAttribute('uv',new THREE.BufferAttribute(new Float32Array(u),2));g.setIndex(ix);return g})();
for(let i=0;i<9;i++){const m=new THREE.Mesh(G,new THREE.ShaderMaterial({side:THREE.DoubleSide,transparent:true,depthWrite:false,uniforms:{k:{value:0}},vertexShader:'varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec2 u;uniform float k;void main(){float a=smoothstep(k*1.5-.75,k*1.5-.45,u.x)*(1.-smoothstep(k*1.5-.05,k*1.5,u.x));if(a<.02)discard;gl_FragColor=vec4(1.,.985,.94,a*.9);}'}));m.visible=false;m.renderOrder=5;scene.add(m);lines.push({m,t:1})}}
let li=0;const gust=(x,y,z,dx,dz,len=1.2)=>{const l=lines[li++%lines.length];l.t=0;l.m.visible=true;l.m.position.set(x,y,z);l.m.rotation.set(jit(.5),Math.atan2(-dz,dx),0,'YXZ');l.m.scale.set(len,1+R(),.045+R()*.025)};
const airStep=dt=>{for(const l of lines)if(l.t<1){l.t+=dt/.34;l.m.material.uniforms.k.value=l.t;if(l.t>=1)l.m.visible=false}};
/* effects are reused, so nothing has to be prepared in the middle of a fight */
const shelf={},take=(k,make)=>{const m=(shelf[k]||(shelf[k]=[])).pop()||make();m.userData.k=k;m.visible=true;scene.add(m);return m},give=m=>{if(m.parent)m.parent.remove(m);shelf[m.userData.k].push(m)};
/* a glowing ball that always faces you: white heart, colored body, soft halo. For spells and spirits */
const glowGeo=new THREE.PlaneGeometry(2,2),glowMats={};
const orb=(color,size,core=.36)=>{const key='orb'+color+'|'+core,q=take(key,()=>{const mat=glowMats[key]||(glowMats[key]=new THREE.ShaderMaterial({transparent:true,depthWrite:false,blending:THREE.CustomBlending,blendSrc:THREE.OneFactor,blendDst:THREE.OneMinusSrcAlphaFactor,uniforms:{c:{value:new THREE.Color(color)},w:{value:core}},
  vertexShader:'varying vec2 q;void main(){q=position.xy;float s=length(modelMatrix[0].xyz);vec4 v=modelViewMatrix*vec4(0.,0.,0.,1.);v.xy+=position.xy*s;v.z+=.25;gl_Position=projectionMatrix*v;}',
  fragmentShader:`varying vec2 q;uniform vec3 c;uniform float w;void main(){float d=length(q),b=1.-smoothstep(w*1.05,w*1.75,d),h=1.-smoothstep(w*.25,w*1.25,length(q-vec2(-.04,.05))),g=pow(max(0.,1.-d),1.7);
  vec3 k=mix(c*g*.85,mix(c,vec3(1.,.98,.93),h),b);gl_FragColor=vec4(k,max(b,g*.6));}`}));const m=new THREE.Mesh(glowGeo,mat);m.renderOrder=7;m.frustumCulled=false;m.userData.c=color;return m});q.scale.setScalar(size);return q};
/* a wisp: what is left of a devil once you send it home. Dark smoke with no edge and no shape of its own: a loose smudge that trails thin, curling strands along the way it just came */
const WN=30,WL=.95,wispAll=[],wispGeo=(()=>{const p=[],ix=[];for(let k=0;k<5;k++)for(let i=0;i<WN;i++){const b=p.length/3;p.push(-1,i/(WN-1),k,1,i/(WN-1),k);if(i<WN-1)ix.push(b,b+1,b+2,b+1,b+3,b+2)}const b=p.length/3;p.push(-1,-1,9,1,-1,9,-1,1,9,1,1,9);ix.push(b,b+1,b+2,b+1,b+3,b+2);
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(new Float32Array(p),3));g.setIndex(ix);return g})();
const WISP_V=`#define N ${WN}
varying vec3 q;varying float go;uniform vec4 path[N];uniform float uTime,seed;void main(){q=position;float a=q.y,k=q.z;vec4 v;
  /* the faster it goes, the more the smudge is drawn out along its way. */
  vec2 D=(mat3(viewMatrix)*(path[0].xyz-path[8].xyz)).xy;go=clamp(length(D)*1.5,0.,1.);
  if(k>8.){D=normalize(D+vec2(0.,.02));v=viewMatrix*vec4(path[0].xyz,1.);v.xy+=vec2(-D.y,D.x)*q.x*(.23-.02*go)+D*(q.y*(.30+.22*go)+.02-.40*go);}
  else{int i=int(a*float(N-1)+.5);vec4 p=path[i],T=path[i<N-3?i+3:N-1]-path[i>3?i-3:0];v=viewMatrix*vec4(p.xyz,1.);vec2 t=(mat3(viewMatrix)*T.xyz).xy+vec2(0.,.0004),S=normalize(vec2(-t.y,t.x));
    /* strands leave the smudge from one point, then each curls off its own way. The curls stay where they were left, so they look like smoke
       and not like string. Where the way folds back on itself, as you see it, a strand thins out, or it would crease */
    float r=k-2.,reach=1.-.16*abs(r),d=p.w-uTime*.35,wave=sin(d*(4.2+k*.7)+k*2.4+seed)+.45*sin(d*(9.-k*.8)+k*4.1+seed*1.7),open=smoothstep(0.,.60,a);
    v.xy+=S*(r*.055*smoothstep(0.,.30,a)*(1.-a*.6)+wave*.150*open*(1.-.30*a));v.xy+=S*q.x*(k<.5||k>3.5?.055:k<1.5||k>2.5?.085:.120)*1.12*pow(max(0.,1.-a/reach),.70)*(.35+.65*smoothstep(0.,.24,a))*smoothstep(.12,.50,length(t)/max(T.w,.0001));q.y=a/reach;}
  v.z+=.25;gl_Position=projectionMatrix*v;}`;
const WISP_F=`varying vec3 q;varying float go;uniform float uTime,seed,o,lit;uniform sampler2D tNoise;void main(){float b,al;vec3 c;
  if(q.z>8.){vec2 u=vec2(q.x*.105,q.y*.085+uTime*(.09+.30*go))+vec2(seed*.137,seed*.071);float n=texture2D(tNoise,u).g,m=texture2D(tNoise,u*2.1+.37).r,w=mix(.40+.60*smoothstep(1.,-.35,q.y),.42+.58*smoothstep(-1.,.45,q.y),go);
    b=1.-length(vec2(q.x/w,q.y))-(n-.44)*.85-(m-.5)*.42;al=smoothstep(.02,1.10,b)*.80;}
  else{float a=q.y;if(a>1.)discard;float n=texture2D(tNoise,vec2(q.x*.030+q.z*.31+seed*.11,a*.62-uTime*.24)).g,m=texture2D(tNoise,vec2(q.x*.060+q.z*.53,a*1.30-uTime*.44+seed*.2)).r,e=1.-q.x*q.x;
    b=e*(1.10-a*.55)-(n-.42)*.70-(m-.5)*.40;al=smoothstep(.02,1.10,b)*e*.78*(1.-a*a*a)*smoothstep(0.,.20,a);}
  al*=o;if(al<.012)discard;
  /* mostly shadow. Only its heart still glows a little */
  c=mix(vec3(.140,.075,.230),vec3(.285,.170,.480),smoothstep(.20,.80,b));c=mix(c,vec3(.500,.345,.830),smoothstep(.60,1.10,b)*(q.z>8.?.46:.26));if(lit>.5){c=mix(vec3(.55,.36,.80),vec3(1.,.74,.36),smoothstep(.10,.50,b));c=mix(c,vec3(1.,.97,.84),smoothstep(.42,.90,b)*lit);al=min(1.,al*1.35)*lit;}gl_FragColor=vec4(c,al);}`;
const wisp=(quiet,lit=0)=>{const o=take(lit?'wisplit':'wisp',()=>{const m=new THREE.Mesh(wispGeo,new THREE.ShaderMaterial({transparent:true,depthWrite:false,side:THREE.DoubleSide,uniforms:{path:{value:[...Array(WN)].map(()=>new THREE.Vector4())},seed:{value:0},o:{value:0},lit:{value:lit},uTime:U.uTime,tNoise:U.tNoise},vertexShader:WISP_V,fragmentShader:WISP_F}));m.frustumCulled=false;m.renderOrder=7;return m}),d=o.userData;
  d.h=[];d.age=d.gone=d.fade=0;d.quiet=quiet;o.material.uniforms.o.value=0;o.material.uniforms.seed.value=nth(wispAll.length+U.uTime.value*7)*40;if(!wispAll.includes(o))wispAll.push(o);return o};
/* fear itself: soft dark smoke, of the same stuff as the wisps. One mesh for all of it. It has its own dice, so nothing in a fight depends on it */
const SMK=170,smk={n:0,on:0,life:new Float32Array(SMK)},smkA=new THREE.InstancedBufferAttribute(new Float32Array(SMK*4).fill(-1),4),smkV=new THREE.InstancedBufferAttribute(new Float32Array(SMK*4),4),smkS=new THREE.InstancedBufferAttribute(new Float32Array(SMK*2),2);
let smkD=7;const haze=()=>(smkD=smkD*16807%2147483647)/2147483647;
const smokeM=(()=>{const g=new THREE.InstancedBufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(new Float32Array([-1,-1,0,1,-1,0,-1,1,0,1,1,0]),3));g.setIndex([0,1,2,1,3,2]);for(const[n,a]of[['at',smkA],['go',smkV],['big',smkS]]){a.setUsage(THREE.DynamicDrawUsage);g.setAttribute(n,a)}g.instanceCount=SMK;
  const m=new THREE.Mesh(g,new THREE.ShaderMaterial({transparent:true,depthWrite:false,side:THREE.DoubleSide,uniforms:{uTime:U.uTime,tNoise:U.tNoise},
    vertexShader:`attribute vec4 at,go;attribute vec2 big;varying vec4 q;varying float al;void main(){float t=at.w;q=vec4(position.xy,go.w,t);al=big.y;if(t<0.||t>=1.){gl_Position=vec4(2.,2.,2.,1.);return;}
  vec4 v=viewMatrix*vec4(at.xyz,1.);vec2 D=(mat3(viewMatrix)*go.xyz).xy;float l=length(D),st=clamp(l*.34,0.,1.1),s=big.x*(.42+.80*sqrt(t));D=l>.02?D/l:vec2(0.,1.);
  v.xy+=vec2(-D.y,D.x)*position.x*s*(.74-.20*st)+D*position.y*s*(.92+.75*st);v.z+=.35;gl_Position=projectionMatrix*v;}`,
    fragmentShader:`varying vec4 q;varying float al;uniform float uTime;uniform sampler2D tNoise;void main(){float t=q.w;vec2 u=q.xy*vec2(.115,.095)+vec2(q.z*.137,q.z*.071-uTime*.05);float n=texture2D(tNoise,u).g,m=texture2D(tNoise,u*2.1+.37).r,
  b=1.-length(q.xy*vec2(1.12,1.))-(n-.44)*(1.0+.5*t)-(m-.5)*.46,a=smoothstep(.02,1.0,b)*al*smoothstep(0.,.14,t)*(1.-t)*(1.-t*.35);if(a<.012)discard;
  vec3 c=mix(vec3(.140,.075,.230),vec3(.285,.170,.480),smoothstep(.20,.80,b));c=mix(c,vec3(.500,.345,.830),smoothstep(.55,1.05,b)*.42*(1.-t));gl_FragColor=vec4(c,a);}`}));
  m.frustumCulled=false;m.renderOrder=7;m.visible=false;scene.add(m);return m})();
const smoke=(x,y,z,vx,vy,vz,size=.5,life=1.4,al=.8)=>{const i=smk.n=(smk.n+1)%SMK;smkA.setXYZW(i,x,y,z,0);smkV.setXYZW(i,vx,vy,vz,haze()*40);smkS.setXY(i,size,al);smk.life[i]=life;smk.on=Math.max(smk.on,life);smkS.needsUpdate=true};
const smokeStep=dt=>{if(smk.on<=0){smokeM.visible=false;return}smk.on-=dt;smokeM.visible=true;const a=smkA.array,v=smkV.array,k=Math.exp(-1.1*dt);for(let i=0;i<SMK;i++){const j=i*4;if(a[j+3]<0)continue;a[j+3]+=dt/smk.life[i];if(a[j+3]>=1){a[j+3]=-1;continue}
    const w=Math.sin(U.uTime.value*2.3+v[j+3])*.35*dt;a[j]+=v[j]*dt+w;a[j+1]+=v[j+1]*dt;a[j+2]+=v[j+2]*dt-w;v[j]*=k;v[j+2]*=k;v[j+1]+=(.55-v[j+1])*(1-k)}smkA.needsUpdate=smkV.needsUpdate=true};
/* it has reached the witch: the head is gone, and the last of the smoke is drawn in after it */
const wispIn=o=>{o.userData.gone=.001};
const wispAir=dt=>{for(let i=wispAll.length;i--;){const o=wispAll[i],d=o.userData,u=o.material.uniforms,h=d.h,p=o.position;if(!o.parent){wispAll.splice(i,1);continue}if(d.quiet)continue;
  d.age+=dt;if(d.gone){d.gone+=dt;p.copy(U.uHero.value);p.y=.95;if(d.gone>.34){give(o);wispAll.splice(i,1);continue}}
  if(d.fade){d.fade+=dt;if(d.fade>.55){give(o);wispAll.splice(i,1);continue}}
  h.unshift([p.x,p.y,p.z,d.age]);while(h.length>2&&d.age-h[h.length-2][3]>WL)h.pop();u.o.value=Math.min(1,d.age/.16)*(d.gone?Math.max(0,1-d.gone/.34):1)*(d.fade?Math.max(0,1-d.fade/.55):1);
  /* where it was a moment ago, up to two metres back, and how far the smoke has drifted since */
  let back=Math.min(WL,d.age),run=0;for(let k=1;k<h.length;k++){run+=Math.hypot(h[k][0]-h[k-1][0],h[k][1]-h[k-1][1],h[k][2]-h[k-1][2]);if(run>1.9){back=Math.min(back,d.age-h[k][3]);break}}
  let j=0,far=0;const s=u.seed.value;for(let k=0;k<WN;k++){const w=k/(WN-1)*back,t=d.age-w;while(j<h.length-2&&h[j+1][3]>t)j++;const A=h[j],B=h[Math.min(j+1,h.length-1)],f=A[3]-B[3]>1e-6?clamp((A[3]-t)/(A[3]-B[3])):0,x=A[0]+(B[0]-A[0])*f,y=A[1]+(B[1]-A[1])*f,z=A[2]+(B[2]-A[2])*f,g=w*w*1.1,P=u.path.value,q=P[k];
    q.set(x+Math.sin(w*7+s-d.age*2.1)*g*.6,y+w*.45,z+Math.cos(w*6+s*1.7-d.age*1.8)*g*.6,0);if(k)far+=Math.hypot(q.x-P[k-1].x,q.y-P[k-1].y,q.z-P[k-1].z);q.w=far}}};
/* ---------- attacks ---------- */
/* where a hit is about to land: a faint red tint with a thin edge. It deepens from the start outward and is full when the hit comes.
   Same shapes, sizes and timing as the hit itself */
const WARN_V='varying vec2 q;varying vec2 w;void main(){q=position.xz;vec4 p=modelMatrix*vec4(position,1.);w=p.xz;gl_Position=projectionMatrix*viewMatrix*p;}';
/* e: metres to the edge, f: metres behind the front, m: metres across and along, or angle and radius */
const AREA={c:'float d=length(q);e=(1.-d)*s.x;f=(k-d)*s.x;m=vec2(atan(q.x,q.y),d*s.x);',r:'e=min((.5-abs(q.x))*s.x,min(q.y,1.-q.y)*s.y);f=(k-q.y)*s.y;m=vec2(q.x*s.x,q.y*s.y);',o:'float d=length(q)*s.x;e=min(s.x-d,d-s.y);f=mix(s.y,s.x,k)-d;m=vec2(atan(q.x,q.y),d);'};
const warnFs=(shape,seen='1.')=>`varying vec2 q,w;uniform vec2 s;uniform float k,o;uniform vec4 uGloom;uniform sampler2D tNoise;void main(){float e,f;vec2 m;${shape}
  float a=max(fwidth(e),.004),in_=smoothstep(-a,a,e);if(in_<.01)discard;float br=texture2D(tNoise,w*.42).b-.5,on=smoothstep(-.20,.06,f+br*.18),dim=uGloom.w*(1.-smoothstep(uGloom.z*.68,uGloom.z,distance(w,uGloom.xy)));
  float rim=1.-smoothstep(.028,.028+a*1.7,e),soft=1.-smoothstep(0.,.45,e);
  gl_FragColor=vec4(mix(vec3(.72,.10,.19),vec3(.90,.20,.24),on),((.06+.15*on+.14*on*(1.-smoothstep(0.,.45,f))+.12*soft+br*.05)*mix(1.,.72,dim)+.48*rim*mix(1.,.72,dim))*in_*o*(${seen}));}`;
const warnGeo={c:new THREE.PlaneGeometry(2,2).rotateX(-Math.PI/2),r:new THREE.PlaneGeometry(1,1).rotateX(-Math.PI/2).translate(0,0,.5)};warnGeo.o=warnGeo.c;warnGeo.open=warnGeo.r;
const warnFrag={c:warnFs(AREA.c),r:warnFs(AREA.r),o:warnFs(AREA.o),
  /* a charge: open at the far end, where it fades out */
  open:warnFs(AREA.r.replace('min(q.y,1.-q.y)','q.y'),'1.-smoothstep(.32,1.,q.y)')};
function warn(kind,w,l){const m=take('warn'+kind,()=>new THREE.Mesh(warnGeo[kind],new THREE.ShaderMaterial({transparent:true,depthWrite:false,extensions:{derivatives:true},uniforms:{s:{value:new THREE.Vector2(w,l)},k:{value:0},o:{value:1},tNoise:U.tNoise,uGloom:U.uGloom},vertexShader:WARN_V,fragmentShader:warnFrag[kind]}))),q=m.material.uniforms;q.s.value.set(w,l);q.k.value=q.o.value=0;m.scale.set(w,1,kind==='r'||kind==='open'?l:w);m.renderOrder=1;return m}
/* what the hit looks like. Every devil has one idea of its own, made of the same stuff as itself: Fangs' teeth, the Bear's claws, the Clown's diamonds,
   flames, eyes in the dark, and dark magic. A few small shapes come up as the front of the hit passes and are gone a moment later.
   Under them a quick wash of the devil's color shows exactly where it landed. The graphics chip does all the moving */
const nth=i=>{const q=Math.sin(i*12.9898+4.1)*43758.5453;return q-Math.floor(q)};
/* [model, across or angle, along 0-1, turn, size, lean at first, lean when up, how it moves: 0 grows, 1 slides out of the ground, 2 flickers, 3 looks at you] */
const flock=list=>{const o=clay(),pv=[],mo=[];list.forEach(([c,u,v,turn=0,size=1,l0=0,l1=0,how=0],i)=>{const b=o.g.length;for(const k of['p','n','t','g','u','s'])for(const x of c[k])o[k].push(x);for(const x of c.ix)o.ix.push(x+b);for(let j=0;j<c.g.length;j++){pv.push(u,v,turn,size);mo.push(l0,l1,nth(i),how)}});
  const g=o.geo();g.setAttribute('pv',new THREE.BufferAttribute(new Float32Array(pv),4));g.setAttribute('mo',new THREE.BufferAttribute(new Float32Array(mo),4));return g};
const HIT={};
{const PI=Math.PI,H=PI/2,seq=(n,f)=>[...Array(n)].map((_,i)=>f(i,n>1?i/(n-1):0)),LR=[-1,1];
  const spike=(m,path,c,gl=0)=>clay().tube(m,path,c,{gl});
  /* Fangs: a mouth in the ground that snaps shut */
  const tooth=[.74,.60].map(h=>spike(4,[[0,-.06,0,.25,.8],[0,h*.45,.03,.175,.8],[0,h,0,0]],[0xf7b9b6,0xfff0dc,0xffffff],[.1,.25,.3]));
  const gum=clay().loft(6,[{y:-.05,r:.36,rz:.20,c:0x8f1d45},{y:.10,r:.29,rz:.15,c:0xc92b5e},{y:.17,r:0,c:0xe8507e}]);
  const lip=v=>Math.pow(Math.sin(PI*clamp(v,.02,.98)),.45);
  HIT.imp={stay:.10,sink:.13,st:0,
    r:()=>LR.flatMap(s=>seq(6,i=>{const v=.07+(i+(s>0?.5:0))/6.5,b=lip(v),q=-s*H-s*(v-.5)*.9;return[[tooth[i%2],s*.54*b,v,q,.72+.28*b,-1.9,.86],[gum,s*.55*b,v,q,.80+.20*b,0,0,1]]}).flat()),
    c:()=>[...seq(8,i=>[tooth[i%2],i/8*TAU,.92,PI,.86,-1.9,.80]),...seq(8,i=>[gum,i/8*TAU,.94,PI,.86,0,0,1])]};
  /* the Bear: claws that rip along the ground, and paws that crack it and send out a shockwave */
  /* four claw strokes, thick in the middle, dark behind and bright in front */
  const swipe=clay();for(let i=0;i<4;i++)for(const[w,z,A,B]of[[.150,0,0x5a2a22,0xa8492c],[.082,.05,0xffd9a8,0xfff8ea]]){const at=t=>{const e=Math.sin(t*PI),x=(i-1.5)*.40+.62*(t-.5)+.24*e,y=1.62-1.56*t,r=w*Math.pow(e,.65);return[[x-r,y,z],[x+r,y,z]]};
    for(let k=0;k<5;k++){const[a,b]=at(k/5),[c,d]=at((k+1)/5),A1=hex(k%2?A:B);swipe.face([c,d,b,a],[A1,A1,A1,A1],{g:1})}}
  HIT.brute={stay:.12,sink:.26,st:1,wave:1,r:()=>[[swipe,0,1.0,0,1,0,0,4]]};
  HIT.paws={stay:.16,sink:.22,st:1};
  /* the Clown: diamonds off its costume, dealt out in a row */
  const gem=(a,b)=>clay().loft(4,[{y:-.04,r:0,c:a},{y:.44,r:.215,rz:.12,c:a,g:.25},{y:.44,r:.215,rz:.12,cut:1,c:b,g:.25},{y:1,r:0,c:b,g:.45}]);
  const teal=gem(0x1f7f80,0x5df0cf),gold=gem(0xb07a34,0xf6d17c),navy=gem(0x15323f,0x2f9a94);
  HIT.hexer={stay:.13,sink:.14,st:2,
    r:()=>seq(13,(i,t)=>[i%2?gold:teal,0,.035+t*.945,PI/4*(nth(i)-.5),.80+.12*(i%2),0,0,0]),
    c:()=>[[teal,0,0,.4,1.45,0,0,0],...seq(6,i=>[gold,i/6*TAU,.50,0,.92,0,.24,0]),...seq(11,i=>[i%2?teal:navy,i/11*TAU+.2,.90,0,.98,0,.42,0])]};
  /* Fire */
  const lick=[0,1].map(k=>spike(5,[[0,-.05,0,.17],[.05-.10*k,.26,0,.225],[-.05+.10*k,.58,.02,.14],[.03-.06*k,1,0,0]],[0xd93a1e,0xff6a1c,0xffb63a,0xfff0b0],[.75,.9,1,1]));
  HIT.fire={stay:.14,sink:.24,st:3,
    r:w=>w>.8?seq(17,(i,t)=>[lick[i%2],[-.32,.32,0][i%3],.03+t*.80,0,(.74+.5*nth(i))*(i%3===2?1.25:.95),0,.12,2]):seq(14,(i,t)=>[lick[i%2],(i%2?.20:-.20),.03+t*.95,0,.62+.42*nth(i+2),0,.10,2]),
    c:()=>[[lick[0],0,0,0,1.75,0,0,2],...seq(5,i=>[lick[i%2],i/5*TAU+.5,.52,0,1.12+.25*nth(i),0,.10,2]),...seq(8,i=>[lick[i%2],i/8*TAU,.90,0,.74+.22*nth(i+7),0,.24,2])]};
  /* The Dark: it rises like a wave, and something in it opens its eyes */
  const lap=[0,1].map(k=>spike(5,[[0,-.12,-.02,.33],[.05-.10*k,.30,-.08,.30],[-.03+.06*k,.70,-.02,.17],[.08-.16*k,1.12,.24,0]],[0x0d0b2b,0x1d1960,0x3f3ab0,0x9a94ff],[.35,.35,.45,.85]));
  const eye=clay();for(const s of LR){const x=s*.20,q=(a,b,z,c)=>eye.face([[x-a,.62,z],[x-a*.55,.62-b*.8,z],[x+a*.55,.62-b*.8,z],[x+a,.62,z],[x+a*.5,.62+b*(s<0?.35:1),z],[x-a*.5,.62+b*(s<0?1:.35),z]],c,{g:1});q(.145,.125,0,0xffe08a);q(.040,.105,.02,0x120f34)}
  const waves=rows=>rows.flatMap(([v,n],k)=>seq(n,i=>[lap[(i+k)%2],(i+k*.5)/n*TAU,v,.25*(nth(i+k*31)-.5),.80+.45*nth(i*3+k),-.5,.34,1])),eyes=rows=>rows.flatMap(([v,n],k)=>seq(n,i=>[eye,(i+.35+.4*nth(i+k*7))/n*TAU,v+.10*(nth(i+k*17)-.5),0,.85+.5*nth(i+k*5),0,0,3]));
  HIT.dark={stay:.13,sink:.24,st:4,
    r:()=>[...LR.flatMap(s=>seq(7,(i,t)=>[lap[i%2],s*.40,.05+t*.82,s*(1.05+.3*(nth(i+s)-.5)),.86+.34*nth(i*2+s),-.6,.50,1])),...seq(5,(i,t)=>[eye,(i%2?.52:-.52),.14+t*.62,0,1.05,0,0,3])],
    c:()=>[...waves([[.32,6],[.86,13]]),...eyes([[.62,4]])],
    o:w=>w<5.5?[...waves([[.08,11],[.52,16],[.94,21]]),...eyes([[.30,4],[.74,6]])]:[...waves([[.08,22],[.52,28],[.94,34]]),...eyes([[.30,7],[.74,9]])]};
  /* Death: dark magic, no solid shapes at all. It is drawn further down */
  HIT.boss={stay:.12,sink:.30,st:5,dark:1};
  /* the god devil: feathers of light that shoot up out of the ground, and between them a few of its eyes */
  const quill=[0,1].map(k=>spike(4,[[0,-.06,0,.07,.5],[.03-.06*k,.38,0,.19,.42],[-.03+.06*k,.98,.03,.15,.42],[.02-.04*k,1.62,.02,0]],[0xb5601a,0xffb43c,0xffe39a,0xffffff],[.75,1,1,1]));
  HIT.fallen={stay:.16,sink:.26,st:3,
    r:w=>w>1.5?[...seq(20,(i,t)=>[quill[i%2],[-.36,.36,0][i%3],.02+t*.96,.5*(nth(i)-.5),(.62+.44*nth(i+3))*(i%3===2?1.22:.9),-.35,.16,1]),...seq(4,(i,t)=>[eye,(i%2?.20:-.20),.12+t*.72,0,1.15,0,0,3])]:seq(15,(i,t)=>[quill[i%2],(i%2?.20:-.20),.02+t*.96,.5*(nth(i)-.5),.58+.40*nth(i+2),-.3,.14,1]),
    c:()=>[[quill[0],0,0,0,1.5,0,0,1],...seq(6,i=>[quill[i%2],i/6*TAU+.4,.50,0,.98+.22*nth(i),-.3,.14,1]),...seq(10,i=>[quill[i%2],i/10*TAU,.90,0,.66+.26*nth(i+7),-.5,.34,1]),...seq(2,i=>[eye,i*PI+.8,.44,0,.95,0,0,3])],
    o:()=>[...[[.10,18],[.52,24],[.92,28]].flatMap(([v,n],k)=>seq(n,i=>[quill[(i+k)%2],(i+k*.5)/n*TAU,v,.5*(nth(i+k*31)-.5),.72+.44*nth(i*3+k),-.45,.26,1])),...seq(8,i=>[eye,(i+.4*nth(i))/8*TAU,.5,0,1.05,0,0,3])]};
}
/* the wash and its two colors: settled, and hot at the front */
const HUE={imp:[0x4a0c2a,0xff4a80],brute:[0x3a2220,0xffc48a],paws:[0x3a2220,0xb98a62],hexer:[0x1f8f8a,0xf0c566],fire:[0xe2451c,0xffd666],dark:[0x0b0926,0x6a63e0],boss:[0x2c0f3f,0xa56bff],fallen:[0xb86a1e,0xffecb0]};
const washFs=(shape,round)=>`varying vec2 q,w;uniform vec2 s;uniform float k,z,st;uniform vec3 c,c2;uniform sampler2D tNoise;void main(){float e,f;vec2 m;${shape}
  float a=max(fwidth(e),.004),in_=smoothstep(-a,a,e);if(in_<.01)discard;vec4 nz=texture2D(tNoise,w*.42);float br=nz.b-.5,on=smoothstep(-.06,.06,f+br*.12);if(on<.01)discard;
  float hot=on*(1.-smoothstep(0.,1.1,f)),left=1.-z,torn=smoothstep(0.,.20,e+(nz.g-.5)*.34);vec4 o;
  if(st<.5)o=vec4(mix(c,c2,hot*.45),.86*smoothstep(0.,.07,${round?'e-z*s.x':'s.x*(.56*pow(max(0.,sin(3.1416*clamp(q.y,0.,1.))),.45)*(1.-z)-abs(q.x))'}));
  else if(st<1.5){${round?`float n=m.x/6.2832*9.,i=floor(n+.5),x=(n-i)*.698*m.y+(texture2D(tNoise,vec2(m.y*.21,i*.137)).r-.5)*.62*min(m.y,1.6),b=.17*(1.-m.y/s.x)+.022;`
    :`float t=m.y/s.y,i=clamp(floor(m.x/(s.x*.235)+2.),0.,3.),x=m.x-(i-1.5)*s.x*.235*(.80+.35*sin(t*3.1416))+(nz.g-.5)*.05,b=.105*pow(max(0.,4.*t*(1.-t)),.55);`}
    float g=smoothstep(a,-a,abs(x)-b),r=smoothstep(.080,.0,abs(x)-b);o=vec4(mix(mix(mix(vec3(.62,.36,.22),c2,hot),vec3(1.,.90,.72),r*.7),c,g),max(mix(${round?'.12,.50':'.24,.70'},hot)*torn,max(r*.60,g*.94)*smoothstep(0.,.05,e))*left);}
  else if(st<2.5){vec2 p=${round?'vec2(q.x-q.y,(q.x+q.y)*.62)*s.x*1.05':'vec2(m.x/s.x+.5,m.y*1.25)'},i=fract(p)-.5;float g=smoothstep(-.03,.03,.5-abs(i.x)-abs(i.y));o=vec4(mix(mix(c*.45,c,g),c2,hot*.6),mix(.42,.85,hot)*left);}
  else if(st<3.5){float b=smoothstep(.35,.65,nz.g+hot*.5-z*.5);o=vec4(mix(mix(vec3(.20,.07,.06),c,b),c2,hot),mix(.50,.92,hot)*torn*(1.-z*z));}
  else if(st<4.5){float g=smoothstep(0.,.50,e+(nz.g-.5)*.7),tw=step(.990,fract(sin(dot(floor(w*9.),vec2(12.99,78.23)))*43758.55));o=vec4(mix(c,c2,hot*.35)+tw*vec3(1.,.93,.76)*.9,.88*g*(1.-z*z));}
  else{${round?`float R=s.x,a1=1.-smoothstep(.030,.030+a*1.5,abs(m.y-R*.90)),a2=1.-smoothstep(.020,.020+a*1.5,abs(m.y-R*.70)),g=m.x*7./6.2832+z*.35,sign_=smoothstep(.02,.0,abs(fract(g)-.5)*2.-.30-.22*sin(floor(g)*2.7))*step(R*.745,m.y)*step(m.y,R*.855);
      float rune=max(max(a1,a2),sign_);`:`float rune=0.,mid=1.-smoothstep(.0,.05+s.x*.10,abs(m.x+(texture2D(tNoise,vec2(m.y*.21,.4)).r-.5)*s.x*.7));`}
    float vein=1.-smoothstep(.02,.07,abs(nz.g*.6+texture2D(tNoise,w*.9+z*.2).r*.4-.5));
    ${round?`o=vec4(mix(mix(c,c2,max(vein*.55,hot)),vec3(.88,.76,1.),rune*.85),max(mix(.55,.85,hot)*torn,rune*.95)*(1.-z*z));`:`o=vec4(mix(c,c2,max(mid*(1.-z),hot)),max(mix(.46,.85,hot),mid*.85)*smoothstep(.0,.16,e+(nz.g-.5)*.30)*(1.-z));`}}
  gl_FragColor=vec4(o.rgb,o.a*in_*on);}`;
const washFrag={c:washFs(AREA.c,1),r:washFs(AREA.r,0),o:washFs(AREA.o,1)},hitGeo={};
/* The Snake: its neck does the striking. Drops of venom fly off along the way, and what it spits lies there for a while.
   The Spider: threads snap up where she lands, and a web stays where she spun it. Knives: two clean cuts, side by side */
{const PI=Math.PI,seq=(n,f)=>[...Array(n)].map((_,i)=>f(i,n>1?i/(n-1):0)),LR=[-1,1];
  /* goo: a finger with a round tip, and loose drops */
  const goo=[0,1].map(k=>clay().loft(6,[{y:-.04,r:.115,c:0x5f9f22,g:.35},{y:.12,r:.050,x:.02,c:0x86c92f,g:.45},{y:.25,r:.046,x:.045-.09*k,c:0x9be03a,g:.55},{y:.35,r:.078,x:.05-.10*k,c:0xb4ec4c,g:.65},{y:.44,r:.050,x:.05-.10*k,c:0xdcff8a,g:.85},{y:.47,r:0,x:.05-.10*k,c:0xf0ffb4,g:1}]));
  const drop=[0,1].map(k=>clay().loft(6,[{y:.20+.24*k,r:0,c:0x7fc02c,g:.5},{y:.23+.24*k,r:.050,c:0x9be03a,g:.6},{y:.30+.24*k,r:.056,c:0xc9f35f,g:.8},{y:.36+.24*k,r:0,c:0xf0ffb4,g:1}]));
  HIT.snake={stay:.10,sink:.18,st:0,own:1,
    r:()=>LR.flatMap(s=>seq(8,(i,t)=>[drop[(i+(s>0?1:0))%2],s*(.34+.22*nth(i*3+s)),.14+t*.84,s*PI/2,.9+.9*nth(i+s*5),0,.35,0])),
    c:()=>[...seq(9,i=>[goo[i%2],i/9*TAU,.72,0,.95+.55*nth(i),0,.50,0]),...seq(7,i=>[drop[i%2],i/7*TAU+.3,.45+.35*nth(i+4),0,1.3+.5*nth(i+9),0,.30,0])]};
  HIT.venom={stay:2.6,sink:.45,pop:.10,out:.18,st:1,own:1,lie:1,c:HIT.snake.c};
  /* one thread: up from the ground and over toward the middle */
  const strand=clay().tube(3,[[0,-.03,0,.034],[0,.30,.13,.028],[0,.44,.40,.022],[0,.40,.72,.012]],[0xcdb5a4,0xfff0dc,0xfffaf0,0xfffaf0],{gl:.5});
  HIT.spider={stay:.14,sink:.26,st:2,own:1,c:()=>seq(8,i=>[strand,(i+.5)/8*TAU,.97,PI,1.25+.2*nth(i),-.9,.0,0])};
  HIT.web={stay:2.6,sink:.40,pop:.16,out:.24,st:2,own:1,lie:1,c:()=>seq(8,i=>[strand,(i+.5)/8*TAU,.97,PI,.95+.2*nth(i),-.9,.10,0])};
  /* a swing of a blade through the air: a sickle of light, white at the edge and red behind it, tipped one way or the other */
  const swing=(T,h=.62,d=.36,R=1)=>{const o=clay(),S=Math.sin(T),C=Math.cos(T),at=t=>{const a=(t-.5)*3.3,x=Math.sin(a)*R,z=Math.cos(a)*R,b=d*Math.max(0,Math.cos(a*.95))+.004,P=(x,z)=>[x*C,h+x*S,z];return[P(x,z),P(x*(1-b*.10),z-b*.42),P(x*(1-b*.22),z-b)]};
    for(let k=0;k<10;k++){const A=at(k/10),B=at((k+1)/10);for(const[i,c,e]of[[0,0xffffff,0xffe3e8],[1,0xf0567a,0xa3163c]]){const p=hex(c),q=hex(e);o.face([A[i],B[i],B[i+1],A[i+1]],[p,p,q,q],{g:1})}}return o},sw=[swing(.42),swing(-.42)],turn=[swing(.10,.30,.26),swing(-.10,.36,.26)];
  HIT.knife={stay:.06,sink:.15,st:3,own:1,
    r:()=>seq(4,(i,t)=>[sw[i%2],0,.12+t*.72,(i%2?.35:-.35),.78+.20*Math.sin(t*PI),0,0,0]),
    c:w=>[0,1].map(i=>[turn[i],0,0,i*PI+.5,w*.92,0,0,0])};
  /* the extra cut it gives your spells: two strokes that cross in front of the devil */
  const gash=s=>{const o=clay();for(const[w,z,A,B]of[[.150,.80,0xc4264a,0xe8456a],[.072,.83,0xffffff,0xffeef1]]){const at=t=>{const u=t*2-1,e=w*Math.pow(Math.max(0,1-u*u),.7),x=u*.92,y=.92+u*.62+.10*(1-u*u),n=.56;return[[s*(x-e*n),y+e,z],[s*(x+e*n),y-e,z]]};
    for(let k=0;k<8;k++){const[a,b]=at(k/8),[c,d]=at((k+1)/8),C=hex(k%2?A:B),f=[a,b,d,c];o.face(s<0?f:[...f].reverse(),[C,C,C,C],{g:1})}}return o};
  HIT.cut={stay:.09,sink:.15,st:3,own:1,c:()=>[[gash(1),0,0,0,1,0,0,3],[gash(-1),0,.55,0,1,0,0,3]]};
  /* Lightning: a bolt that comes straight down, and small ones that jump off the ground around it. Two shapes, so no two bolts in a row look the same */
  const zig=(pts,w,z,c,o=clay())=>{const P=pts.map(([x,y],i)=>{const a=pts[Math.max(0,i-1)],b=pts[Math.min(pts.length-1,i+1)],dx=b[0]-a[0],dy=b[1]-a[1],L=Math.hypot(dx,dy)||1,h=(i===0?.25:1)*w*(1-.45*i/(pts.length-1));return[[x-dy/L*h,y+dx/L*h,z],[x+dy/L*h,y-dx/L*h,z]]});for(let i=0;i<P.length-1;i++)o.face([P[i][0],P[i][1],P[i+1][1],P[i+1][0]],c,{g:1});return o};
  const main=[[[0,0],[.20,.62],[-.10,.72],[.24,1.55],[-.16,1.70],[.14,2.60],[-.22,2.78],[.02,3.80],[-.24,3.98],[-.04,5.6]],[[0,0],[-.22,.55],[.12,.68],[-.18,1.48],[.20,1.66],[-.10,2.52],[.26,2.74],[-.02,3.70],[.22,3.92],[.10,5.6]]],
    side=[[[.24,1.55],[.62,1.25],[.56,1.12],[.92,.70]],[[-.10,2.52],[-.55,2.20],[-.46,2.06],[-.86,1.55]]],
    sky=main.map((m,i)=>{const o=clay();zig(m,.215,0,0xffc21f,o);zig(side[i].slice().reverse(),.080,0,0xffc21f,o);zig(m,.120,.02,0xfff0a0,o);zig(m,.055,.04,0xffffff,o);return o}),
    jump=[0,1].map(k=>{const p=[[0,0],[.10,.20],[-.05,.26],[.07,.62]].map(([x,y])=>[k?-x:x,y]);return zig(p,.026,.01,0xffffff,zig(p,.062,0,0xffcf3a))});
  HIT.storm={stay:.10,sink:.16,st:4,own:1,c:w=>w<2?[[sky[0],0,0,0,1,0,0,3],...seq(5,i=>[jump[i%2],i/5*TAU+.4,.62+.2*nth(i),0,.9+.6*nth(i+3),0,0,3])]
    :[...seq(9,i=>[jump[i%2],i/9*TAU,.45,0,1.5+.6*nth(i),0,0,3]),...seq(13,i=>[jump[i%2],i/13*TAU+.2,.90,0,1.1+.6*nth(i+7),0,0,3])]};
  HIT.zap={stay:.10,sink:.16,st:4,own:1,c:()=>[[sky[1],0,0,0,1,0,0,3],...seq(4,i=>[jump[i%2],i/4*TAU+.9,.66,0,1+.5*nth(i+5),0,0,3])]};
}
Object.assign(HUE,{storm:[0x2b2a63,0xffe25a],zap:[0x2b2a63,0xffe25a]});
Object.assign(HUE,{cut:[0xc4264a,0xffffff]});
Object.assign(HUE,{snake:[0x3a2466,0xb9ef4e],venom:[0x86c92f,0xe4ff86],spider:[0x7a1435,0xfff0dc],web:[0x3a1c36,0xfff3df],knife:[0xc4264a,0xffffff]});
/* their own washes: scales, venom, a web, cuts */
const washOwn=(shape,round)=>`varying vec2 q,w;uniform vec2 s;uniform float k,z,st;uniform vec3 c,c2;uniform sampler2D tNoise;uniform float uTime;void main(){float e,f;vec2 m;${shape}
  float a=max(fwidth(e),.004),in_=smoothstep(-a,a,e);if(in_<.01)discard;vec4 nz=texture2D(tNoise,w*.42);float on=smoothstep(-.06,.06,f+(nz.b-.5)*.12);if(on<.01)discard;
  float hot=on*(1.-smoothstep(0.,1.1,f)),left=1.-z;vec4 o;
  ${round?`if(st<1.5){ /* a puddle with a soft lip that shrinks away at the end, and bubbles that swell and pop */
    float R=s.x*(1.-.45*z*z),edge=R-m.y-(nz.g-.5)*.34-.10-.05*sin(m.x*3.+uTime*1.7)*min(1.,st),b=smoothstep(-a,a,edge),rim=1.-smoothstep(.03,.11,edge),deep=smoothstep(.05,.75,edge);
    vec2 g=w*2.6,i=floor(g),u=fract(g)-.5;float h=fract(sin(dot(i,vec2(12.99,78.23)))*43758.55),t=fract(uTime*(.5+h*.5)+h*7.),r=.34*sqrt(t)*step(.45,h),d=length(u-(h-.5)*.3),bub=(1.-smoothstep(.02,.05,abs(d-r)))*step(.05,r)*(1.-smoothstep(.75,1.,t))*deep;
    vec3 lip=vec3(.17,.09,.33);float ln=1.-smoothstep(.045,.075,edge);o=vec4(mix(mix(mix(c*.62,c,deep*.65+nz.r*.35),c2,max(max(rim*.6,bub*.85),hot*.6)),lip,ln*.9),b*.92*(st<.5?left:1.-z*z*z));}
  else if(st<2.5){ /* a web: eight spokes, and threads that sag between them */
    float n=m.x/6.2832*8.,i=floor(n+.5),h=abs(n-i)*2.,r=m.y/s.x,rr=r/(1.-.17*h*(2.-h))+.016*sin(i*5.3+floor(r*5.)*2.1),sp=h*.3927*m.y,g=abs(fract(rr*5.+.5)-.5)/5.*s.x;
    float th=max(1.-smoothstep(.020,.020+a*1.5,sp),(1.-smoothstep(.017,.017+a*1.5,g))*step(rr,1.07)*step(.12,rr)),sh=max(1.-smoothstep(.03,.10,sp),(1.-smoothstep(.03,.10,g))*step(rr,1.07)*step(.12,rr));
    float grow=smoothstep(z*1.05-.02,z*1.05+.12,1.02-r*(.6+.4*nz.g));
    o=vec4(mix(c,c2,max(th,hot*.35)),max(th*.98,.24+.30*sh+.25*hot)*grow*smoothstep(0.,.08,e+th*.08));}
  else if(st>3.5){ /* a scorch mark, and light running out of it in cracks */
    float n=m.x/6.2832*7.,i=floor(n+.5),x=(n-i)*.8976*m.y+(texture2D(tNoise,vec2(m.y*.34,i*.137+.11)).r-.5)*.85*min(m.y,1.4),b=.050*(1.-m.y/s.x)+.010;
    float g=smoothstep(a,-a,abs(x)-b)*step(.08,m.y),halo=smoothstep(.16,.0,abs(x)-b),core=smoothstep(.34,.10,m.y+(nz.g-.5)*.2),fl=.75+.25*sin(uTime*70.+i*3.);
    o=vec4(mix(mix(c,c2,max(halo*.55,hot*.7)),vec3(1.,.99,.88),max(g,core)*fl),max(max((.34+.30*hot)*smoothstep(0.,.35,e+(nz.g-.5)*.3),halo*.55),max(g,core)*.96)*left);}
  else{ /* a turn on the spot: two long sickles, thin where they start */
    float n=fract(m.x/6.2832+.5),R=s.x,x1=abs(m.y-R*(.86-.04*n))-R*.060*pow(n,.7)*left,n2=fract(n+.5),x2=abs(m.y-R*(.60+.03*n2))-R*.045*pow(n2,.7)*left,x=min(x1,x2);
    float g=smoothstep(a,-a,x),core=smoothstep(a,-a,x+.028);o=vec4(mix(c,c2,max(core,hot*.4)),max(g*.95,(.10+.26*hot)*smoothstep(0.,.3,e))*left);}`
  :`if(st<1.5){ /* scales, in the shape of something long that went by */
    float t=m.y/s.y,cx=.13*s.x*sin(m.y*2.2),x=m.x-cx,b=s.x*(.33+.05*sin(m.y*1.1+1.))*smoothstep(0.,.10,t)*(1.-smoothstep(.93,1.,t)*.5)-abs(x);vec2 p=vec2(x/(s.x*.19),m.y*3.4);float row=floor(p.y);p.x+=mod(row,2.)*.5;vec2 u=vec2(fract(p.x)-.5,fract(p.y));
    float in2=smoothstep(-a,a,b),d=length(vec2(u.x,u.y*.86)),ln=1.-smoothstep(.03,.11,abs(d-.50)),rim=1.-smoothstep(.02,.07,b),gone=smoothstep(-.05,.18,t*.55+.62-z*1.25+(nz.g-.5)*.25);
    o=vec4(mix(mix(mix(c,vec3(.45,.33,.70),.55*(1.-u.y)),c*.5,ln*.8),c2,max(rim*.9,hot*.55)),in2*.86*gone);}
  else{ /* two blades, two cuts */
    float t=clamp(m.y/s.y,0.,1.),wd=pow(max(0.,4.*t*(1.-t)),.55),x=min(abs(m.x-s.x*.20),abs(m.x+s.x*.20))-s.x*.120*wd*(1.-z*.85);
    float g=smoothstep(a,-a,x),core=smoothstep(a,-a,x+s.x*.052),air=smoothstep(s.x*.5,0.,abs(m.x));o=vec4(mix(c,c2,max(core,hot*.5)),max(g*.96,(.08+.34*hot)*air*wd)*left);}`}
  if(o.a<.01)discard;gl_FragColor=vec4(o.rgb,o.a*in_*on);}`;
const washOwnF={c:washOwn(AREA.c,1),r:washOwn(AREA.r,0)};
/* dark magic. Her spells have a white heart; this has a black one, with a violet edge and light streaming through it.
   A bolt that tears along the ground and trails off behind, or a bubble that swells up out of it and burns away in patches */
const darkGeo={r:(()=>{const M=6,N=12,p=[],ix=[];for(let j=0;j<=N;j++)for(let i=0;i<=M;i++){const a=i/M*Math.PI;p.push(Math.cos(a),Math.sin(a),j/N);if(j<N&&i<M){const q=j*(M+1)+i;ix.push(q,q+1,q+M+1,q+1,q+M+2,q+M+1)}}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(new Float32Array(p),3));g.setIndex(ix);return g})(),c:new THREE.SphereGeometry(1,22,7,0,TAU,0,Math.PI/2)};
const DARK_V=`varying vec3 q,n,v;varying float body;uniform float k,z,uTime;uniform vec3 s;void main(){q=position;vec3 p,m;body=1.;
  if(s.z<.5){float a=q.z,tail=mix(max(0.,k-(s.x>1.?9.:5.6)/s.y),k,z),at=mix(tail,k,a),nose=sqrt(clamp((k-at)*s.y/.5,0.,1.)),r=pow(a,.70)*nose*(1.+.13*sin(at*s.y*3.4-uTime*37.)+.08*sin(at*s.y*7.3+uTime*23.));body=a;
    p=vec3(q.x*(.10+s.x*.55)*r,q.y*(.34+s.x*.24)*r,at*s.y);m=vec3(q.x,q.y*1.3,smoothstep(.86,1.,a)*1.3-.15);q.z=at;}
  else{float g=1.-(1.-k)*(1.-k),a=atan(q.x,q.z);p=q*vec3(s.x,s.y,s.x)*g*(1.+.035*sin(a*5.+uTime*13.)*(1.-q.y)+.07*z);m=q/vec3(s.x,s.y,s.x);}
  vec4 w=modelViewMatrix*vec4(p,1.);n=normalMatrix*m;v=-w.xyz;gl_Position=projectionMatrix*w;}`;
const DARK_F=`varying vec3 q,n,v;varying float body;uniform float k,z,uTime;uniform vec3 s;uniform sampler2D tNoise;void main(){float f=1.-abs(dot(normalize(n),normalize(v))),e,left,al;vec3 c;
  if(s.z<.5){ /* a bolt: long streaks run back from its head, both sides glow, the tail frays */
    float ang=atan(q.y,q.x)/3.1416,a=texture2D(tNoise,vec2(ang*.62+q.z*s.y*.012,q.z*s.y*.055-uTime*1.9)).g,b=texture2D(tNoise,vec2(ang*1.5,q.z*s.y*.12-uTime*2.7)).r;
    e=max(f*.92,pow(abs(q.x),2.6))+(a-.5)*.75+(1.-body)*.22;float lit=smoothstep(.60,.72,a*.55+b*.45)*.9;
    c=mix(vec3(.085,.025,.150),vec3(.36,.12,.52),smoothstep(.30,.52,e));c=mix(c,vec3(.64,.38,1.),max(lit,smoothstep(.62,.76,e)));c=mix(c,vec3(.93,.84,1.),smoothstep(1.06,1.20,e));
    left=smoothstep(-.02,.10,body*1.15-b*.62)*(1.-z*z);al=.94;}
  else{vec2 u=vec2(atan(q.x,q.z)*.31831+q.y*.45+uTime*.55,q.y*.55-uTime*.75);float a=texture2D(tNoise,u).g,b=texture2D(tNoise,u*vec2(2.,2.3)+.37).r,vein=(1.-smoothstep(.025,.075,abs(a*.65+b*.35-.5)))*smoothstep(.985,.90,q.y);e=f+(b-.5)*.22;
    c=mix(vec3(.085,.025,.150),vec3(.33,.11,.47),smoothstep(.22,.55,e));c=mix(c,vec3(.62,.36,1.),max(vein*.80,smoothstep(.58,.74,e)));c=mix(c,vec3(.93,.84,1.),smoothstep(.82,.90,e));
    left=smoothstep(z*1.25-.16,z*1.25,b*.55+a*.45+.02);al=mix(.50,1.,smoothstep(.25,.70,max(e,vein*.8)));}
  if(left<.02)discard;gl_FragColor=vec4(c,al*left);}`;
/* a shockwave: a bright edge of pushed air that rolls out fast and slows at the rim, thinning as it goes, with two fainter ripples behind it */
const waveGeo=(()=>{const N=56,M=6,p=[],u=[],ix=[];for(const e of[0,1,2])for(let i=0;i<=N;i++){const a=i/N*TAU;for(let j=0;j<=M;j++){p.push(Math.sin(a),[0,.35,.62,.78,.86,.93,1][j],Math.cos(a));u.push(e,i/N);if(i<N&&j<M){const q=e*(N+1)*(M+1)+i*(M+1)+j;ix.push(q,q+1,q+M+1,q+1,q+M+2,q+M+1)}}}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(new Float32Array(p),3));g.setAttribute('uv',new THREE.BufferAttribute(new Float32Array(u),2));g.setIndex(ix);return g})();
const WAVE_V=`varying float t,e;varying vec2 g;uniform float k,z;uniform vec3 s;void main(){t=position.y;e=uv.x;float R=max(0.,s.x*(k*(1.+.04*z)-e*(.17+.05*z))),W=min(R,(1.35-.40*e)*(1.-.45*z)),up=smoothstep(0.,.84,t)*(1.-smoothstep(.86,1.,t));
  g=vec2(uv.y,R);vec3 p=vec3(position.x,0.,position.z)*(R-(1.-t)*W);p.y=up*s.y*(1.-.36*e)*(1.-.6*z);gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`;
const WAVE_F=`varying float t,e;varying vec2 g;uniform float k,z;uniform sampler2D tNoise;void main(){float n=texture2D(tNoise,vec2(g.x*7.,t*.10-g.y*.05)).r,m=texture2D(tNoise,vec2(g.x*17.,t*.14-g.y*.08)).g;
  float lip=smoothstep(.74,.82,t)*(1.-smoothstep(.88,.97,t)),body=pow(smoothstep(0.,.80,t),2.2)*(1.-smoothstep(.86,1.,t))*mix(.35,1.,smoothstep(.38,.62,n*.6+m*.4));
  float al=max(lip*mix(1.,.70,e*.5),body*.50)*(1.-.30*e)*pow(1.-z,1.3)*smoothstep(0.,.10,k);if(al<.012)discard;gl_FragColor=vec4(mix(vec3(.98,.86,.67),vec3(1.,.985,.94),max(lip,smoothstep(.6,.9,t)*.5)),al);}`;
/* w: width or radius. l: length. hole: the safe middle of a ring. go: seconds the front travels */
const blow=(by,kind,w,l,hole,go)=>{const H=HIT[by],round=kind!=='r',look=H.dark?'dark':H.wave&&round?'wave':H[kind]?'bits':'',id=by+kind+(kind==='o'?(w<5.5?'a':'b'):round?(w<2?'s':''):w>1?'L':'');
  const o=take(id,()=>{const g=new THREE.Group(),h=HUE[by],s=new THREE.Mesh(warnGeo[kind],new THREE.ShaderMaterial({transparent:true,depthWrite:false,extensions:{derivatives:true},uniforms:{s:{value:new THREE.Vector2()},k:{value:0},z:{value:0},st:{value:H.st},c:{value:new THREE.Color(h[0])},c2:{value:new THREE.Color(h[1])},tNoise:U.tNoise},vertexShader:WARN_V,fragmentShader:H.own?washOwnF[kind]:washFrag[kind]}));if(H.own)s.material.uniforms.uTime=U.uTime;s.renderOrder=3;g.add(s);if(!look)return g;
    const m=look==='bits'?new THREE.Mesh(hitGeo[id]||(hitGeo[id]=flock(H[kind](w))),paint({pop:1,side:THREE.DoubleSide,px:0,grain:0,turned:[.80,.79,.88],shaded:[.70,.80,.88]}))
      :new THREE.Mesh(look==='wave'?waveGeo:darkGeo[kind],new THREE.ShaderMaterial({transparent:true,depthWrite:false,side:look==='wave'?THREE.DoubleSide:THREE.FrontSide,uniforms:{k:{value:0},z:{value:0},s:{value:new THREE.Vector3()},uTime:U.uTime,tNoise:U.tNoise},vertexShader:look==='wave'?WAVE_V:DARK_V,fragmentShader:look==='wave'?WAVE_F:DARK_F}));
    if(look==='bits')m.receiveShadow=true;else m.renderOrder=4;m.frustumCulled=false;g.add(m);return g});
  const[s,m]=o.children,u=s.material.uniforms,q=o.userData,v=m&&m.material.uniforms;s.scale.set(w,1,round?w:l);u.s.value.set(w,round?hole:l);u.k.value=-1;u.z.value=0;
  if(look==='bits'){v.uBox.value.set(w,round?hole:l,round?1:0);v.uPop.value.set(0,kind==='c'?go*.5:go,H.pop||H.stay,H.out||H.sink)}else if(look){v.s.value.set(w,look==='wave'?.22+w*.09:round?(w<2?w*1.12:w*.56):l,round?1:0);v.k.value=v.z.value=0}
  q.H=H;q.go=go;q.look=look;q.life=go+H.stay+H.sink+(look==='bits'?.13:0);return o};
const blowStep=(o,t)=>{const[s,m]=o.children,u=s.material.uniforms,v=m&&m.material.uniforms,{H,go,look}=o.userData;u.k.value=Math.min(1.001,t/go);u.z.value=H.lie?clamp((t-go-H.stay)/H.sink):clamp((t-go-H.stay*.5)/(H.sink+H.stay*.5));
  if(look==='bits')v.uPop.value.x=t;else if(look){v.k.value=look==='wave'?1-(1-Math.min(1,t/go/1.9))**2:Math.min(1,t/go);v.z.value=clamp((t-go-H.stay)/H.sink)}};
/* in the first seconds every kind of attack is drawn once, out of sight and one at a time, so the first hit of a fight doesn't stutter */
const warmUp=[()=>wisp(true),()=>{smoke(0,-9,0,0,0,0,.1,.3,0);return wisp(true)},()=>warn('c',1,1),()=>warn('r',1,1),()=>warn('o',2,1),()=>warn('open',1,1),...[['imp','r',1.1,4],['imp','c',.9,.9],['brute','c',2.7,2.7],['brute','r',1.6,2],['paws','r',1.6,2],['hexer','r',.5,10],['hexer','c',1.5,1.5],['fire','r',1.3,5.7],['fire','r',.5,10],['fire','c',.95,.95],['dark','o',4.3,4.3,1.7],['dark','o',7.2,7.2,4.3],['dark','c',2.1,2.1],['dark','r',1.3,5],['boss','r',2.2,6.4],['boss','r',.5,10],['boss','c',1.6,1.6],['boss','c',3.6,3.6],['snake','r',1.1,8],['venom','c',1.4,1.4],['spider','c',1.9,1.9],['web','c',1.7,1.7],['knife','r',.95,6],['knife','c',2.3,2.3],['cut','c',1.1,1.1],['storm','c',1.3,1.3],['storm','c',2.9,2.9],['zap','c',1,1]].map(q=>()=>blow(q[0],q[1],q[2],q[3],q[4]||0,.1))];let warmT=40,warmO=null;
const warmStep=()=>{if(warmO){give(warmO);warmO=null}if(warmUp.length&&--warmT<0){warmT=3;warmO=warmUp.shift()();warmO.position.copy(U.uHero.value);warmO.position.y=.05}};
/* a soap-bubble shield: clear in the middle, bright at the rim */
const shield=(size,color)=>new THREE.Mesh(new THREE.IcosahedronGeometry(size,2),new THREE.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{c:{value:new THREE.Color(color)},a:{value:1}},
  vertexShader:'varying vec3 n,v;void main(){vec4 p=modelViewMatrix*vec4(position,1.);n=normalMatrix*normal;v=-p.xyz;gl_Position=projectionMatrix*p;}',
  fragmentShader:'varying vec3 n,v;uniform vec3 c;uniform float a;void main(){vec3 m=normalize(n);float f=1.-abs(dot(m,normalize(v))),e=smoothstep(.35,.95,f),g=smoothstep(.955,.975,dot(m,normalize(vec3(-.55,.62,.56))));gl_FragColor=vec4(mix(c,vec3(1.),clamp(smoothstep(.72,1.,f)*.8+g,0.,1.)),clamp(.14+.80*e*e+g*.8,0.,1.)*a);}'}));
/* flat drawings that lie on the ground: the lock-on ring and the binding circle */
const mark=paintIt=>{const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d');x.translate(128,128);x.lineCap=x.lineJoin='round';paintIt(x);const t=new THREE.CanvasTexture(c);t.anisotropy=4;
  const m=new THREE.Mesh(new THREE.PlaneGeometry(2.3,2.3).rotateX(-Math.PI/2),new THREE.MeshBasicMaterial({map:t,transparent:true,depthWrite:false}));m.renderOrder=2;return m};
const PX=128/1.15,circ=(x,r,w,c)=>{x.beginPath();x.arc(0,0,r*PX,0,TAU);x.lineWidth=w;x.strokeStyle=c;x.stroke()};
const lockRing=()=>mark(x=>{circ(x,.92,27,'rgba(52,30,66,.7)');circ(x,.92,15,'#ffb03c');circ(x,.92,5,'#fff0c4');for(let i=0;i<4;i++){x.save();x.rotate(i*TAU/4+TAU/8);x.beginPath();x.moveTo(-19,-PX*1.0);x.lineTo(19,-PX*1.0);x.lineTo(0,-PX*.64);x.closePath();x.lineWidth=11;x.strokeStyle='rgba(52,30,66,.7)';x.stroke();x.fillStyle='#ffb03c';x.fill();x.restore()}});
const bindRing=()=>mark(x=>{circ(x,.94,22,'rgba(60,32,92,.66)');circ(x,.94,11,'#b794ff');circ(x,.94,4,'#f3eaff');circ(x,.76,10,'rgba(60,32,92,.5)');circ(x,.76,5,'#e2d0ff');const star=(w,c)=>{x.beginPath();for(let i=0;i<=5;i++){const a=i*2*TAU/5-TAU/4;x.lineTo(Math.cos(a)*.76*PX,Math.sin(a)*.76*PX)}x.lineWidth=w;x.strokeStyle=c;x.stroke()};star(10,'rgba(60,32,92,.5)');star(4.5,'#e2d2ff');for(let i=0;i<5;i++){const a=i*TAU/5-TAU/4;x.beginPath();x.arc(Math.cos(a)*.855*PX,Math.sin(a)*.855*PX,6,0,TAU);x.fillStyle='#fff6da';x.fill()}});
/* little diamonds that scatter from spells and hits */
const bits=[];{const g=new THREE.OctahedronGeometry(1,0);for(let i=0;i<36;i++){const m=new THREE.Mesh(g,new THREE.MeshBasicMaterial({color:0xffffff}));m.visible=false;scene.add(m);bits.push({m,t:0,v:new THREE.Vector3(),s:.05})}}
let bi=0;const spark=(x,y,z,color,n=1,speed=2,s=.055)=>{for(let i=0;i<n;i++){const b=bits[bi++%bits.length],a=Math.random()*TAU,u=Math.random();b.t=1;b.s=s*(.7+Math.random()*.6);b.m.visible=true;b.m.material.color.set(color);b.m.position.set(x,y,z);b.v.set(Math.cos(a)*speed*u,(.4+Math.random())*speed*.6,Math.sin(a)*speed*u);b.m.scale.set(b.s,b.s*1.7,b.s)}};
const bitStep=dt=>{moteStep(dt);warmStep();wispAir(dt);smokeStep(dt);for(const b of bits)if(b.t>0){b.t-=dt*2.4;if(b.t<=0){b.m.visible=false;continue}b.v.y-=dt*4;b.m.position.addScaledVector(b.v,dt);b.m.scale.set(b.s*b.t,b.s*b.t*1.7,b.s*b.t);b.m.rotation.y+=dt*7}};
return{rebuild,EXTRA,doorLeaf,fromChurch,atChurch,strewn,falls,tillAt,X_:{SOFT,mesh,group},coven,goIn,U,EDGE,W,CAMP,bump,survey,things,picks:PICKS,lift,near,patches,country,waterAt,rimAt,cobbleAt,pathAt,THREE,paint,clay,mat4,hex,mixc,mk,GL,VS_HEAD,FS_HEAD,sunDir,dirS,frame,glows,witch,looks:OUTFIT,folk:FOLK.make,prop:PROP,beasts:BEASTS,millk:MILLK,silk:SILK,strand:STRAND,wing:BIGWING,take,demon,act,spot,puffMesh,gust,airStep,orb,wisp,wispIn,smoke,warn,HIT,blow,blowStep,give,shield,lockRing,bindRing,spark,bitStep,face:swapFace}}
/* =============================== END ART =============================== */
