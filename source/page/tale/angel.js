/* THE ANGEL. It has six wings, wheels full of eyes, and it never looks away. What people are afraid of is being watched.
   Two wings hide its face, two carry it, two are wrapped around it like a robe. Its halo is its horns */
{const HOLY={W:0xfff4de,W1:0xf0dab4,W2:0xd6b184,G:0xf3b843,GL:0xffdf8a,GD:0xb06a24,V:0x7a1f45,V1:0xa83a58,VD:0x3a0d28,FA:0x3b1029,IR:0xffc23a,ID:0xe0562a,EW:0xfff8e6,INK:0x1c0612,lin:[.50,.11,.26,.97],light:0xffd9a0};
const FALLEN={W:0x55405f,W1:0x3d2b49,W2:0x2a1b36,G:0xf0843a,GL:0xffc26a,GD:0x8c3322,V:0x8a1c33,V1:0xc8383c,VD:0x240a1c,FA:0x1f0a1a,IR:0xffd25a,ID:0xff5a2a,EW:0xffefcf,INK:0x12050d,lin:[.52,.10,.14,.97],light:0xffa060};
/* one feather: a blade with a ridge. at: root, a: which way it points in the plane of the wing, 0 is outward and -90 degrees is down */
const plume=(o,s,at,a,L,w,cs,{z=0,bend=0,ridge=.13,round=0}={})=>{const c=Math.cos(a),n=Math.sin(a),P=(u,v,f=0)=>[s*(at[0]+c*u-n*v),at[1]+n*u+c*v,at[2]+z+f+bend*(u/L)*(u/L)];
  const U=round?[0,.22,.52,.80,.94,1]:[0,.22,.55,.82,1],H=round?[.30,.47,.53,.46,.30,0]:[.30,.46,.52,.36,0],C=U.map(u=>u<.55?mixc(cs[0],cs[1],u/.55):mixc(cs[1],cs[2],smooth(.55,.92,u)));
  for(let i=0;i<U.length-1;i++)for(const k of[-1,1]){const h0=H[i]*w,h1=H[i+1]*w,q=[P(U[i]*L,0,ridge*w*(1-U[i]*.5)),P(U[i]*L,k*h0),h1?P(U[i+1]*L,k*h1):P(U[i+1]*L,0),...(h1?[P(U[i+1]*L,0,ridge*w*(1-U[i+1]*.5))]:[])],cc=h1?[C[i],C[i],C[i+1],C[i+1]]:[C[i],C[i],C[i+1]],cw=k*s>0;
    o.face(cw?q.slice().reverse():q,cw?cc.slice().reverse():cc)}
  return P};
/* an eye that lies on whatever it is put on. P(x,y,f): x to the right, y up, f off the surface */
const watch=(o,P,w,h,K,{look=[0,0],open=1,g=.85}={})=>{const N=9,al=(W,H)=>[...Array(N*2)].map((_,i)=>{const t=i/(N*2)*TAU,x=Math.cos(t);return[x*W,Math.sin(t)*H*(1-.42*x*x)]}),disc=(x,y,r,n=9)=>[...Array(n)].map((_,i)=>[x+Math.cos(i/n*TAU)*r,y+Math.sin(i/n*TAU)*r]),put=(q,f,c,gl=0)=>{const p=q.map(([x,y])=>P(x,y,f)),b=q.map(([x,y])=>[x,y]);const A=b.reduce((t,a,i)=>{const e=b[(i+1)%b.length];return t+a[0]*e[1]-e[0]*a[1]},0);const N3=cross3(p[0],p[Math.floor(p.length/3)],p[Math.floor(p.length*2/3)]),F=[0,1,2].map(i=>P(0,0,f+.1)[i]-P(0,0,f)[i]),d=N3[0]*F[0]+N3[1]*F[1]+N3[2]*F[2];o.face(d<0?[...p].reverse():p,c,{g:gl})};
  put(al(w*1.20,h*1.32),.014,K.VD);if(open<.3){put([[-w,h*.10],[0,-h*.26],[w,h*.10],[0,-h*.10]],.022,K.GL,.3);return}
  put(al(w*.98,h*open),.022,K.EW,.42);const r=Math.min(h*.80,w*.52),x=look[0]*w*.4,y=look[1]*h*.3;put(disc(x,y,r),.030,K.ID,g*.6);put(disc(x,y+r*.05,r*.78),.036,K.IR,g);put(disc(x,y,r*.48,8),.042,K.INK);put(disc(x,y,r*.18,6),.048,K.GL,1);put(disc(x-r*.42,y+r*.44,r*.20,5),.050,0xffffff,.6)};
/* a flat piece that looks the way you say, whichever way round its corners come */
const toward=(o,q,c,d,op)=>{const n=cross3(q[0],q[1],q[2]),f=n[0]*d[0]+n[1]*d[1]+n[2]*d[2]<0,cc=Array.isArray(c)&&Array.isArray(c[0]);return o.face(f?[...q].reverse():q,f&&cc?[...c].reverse():c,op)};
/* a ring with eyes on both sides, and spikes between them */
const wheel=(R,W,n,K)=>{const o=clay(),N=n*4,t=.055,at=(a,r,z)=>[Math.sin(a)*r,Math.cos(a)*r,z],Ro=R+W/2,Ri=R-W/2;
  for(let i=0;i<N;i++){const a=i/N*TAU,b=(i+1)/N*TAU,m=(a+b)/2,u=[Math.sin(m),Math.cos(m),0],c=i%2?hex(K.G):mixc(K.G,K.GL,.35),d=mixc(K.GD,K.G,.25);for(const z of[1,-1]){toward(o,[at(a,Ri,t*z),at(b,Ri,t*z),at(b,R,t*1.5*z),at(a,R,t*1.5*z)],c,[0,0,z]);toward(o,[at(a,R,t*1.5*z),at(b,R,t*1.5*z),at(b,Ro,t*z),at(a,Ro,t*z)],mixc(c,K.GD,.22),[0,0,z])}
    toward(o,[at(a,Ro,t),at(b,Ro,t),at(b,Ro,-t),at(a,Ro,-t)],d,u);toward(o,[at(a,Ri,t),at(b,Ri,t),at(b,Ri,-t),at(a,Ri,-t)],d,u.map(v=>-v))}
  for(let i=0;i<n;i++){const a=(i+.5)/n*TAU,e=i/n*TAU,L=Ro+W*(i%2?.95:.62);for(const z of[1,-1])toward(o,[at(a-.085,Ro-.01,z*t*.8),at(a+.085,Ro-.01,z*t*.8),at(a,L,0)],[hex(K.G),hex(K.G),hex(K.GL)],[Math.sin(a)*.3,Math.cos(a)*.3,z]);
    for(const z of[1,-1]){const c=Math.cos(e),q=Math.sin(e);watch(o,(x,y,f)=>[q*(R+y)+c*x,c*(R+y)-q*x,z*(t*1.5+f)],W*.62,W*.36,K)}}
  return blank(o)};
const headBits=(M,S,K,small)=>{
  /* ---- its real face, behind the wings ---- */
  const HR=[{y:0,r:.17,rz:.17,z:.12},{y:.10,r:.41,rz:.37,z:.09},{y:.29,r:.555,rz:.50,z:.04},{y:.50,r:.55,rz:.505,z:.0},{y:.70,r:.40,rz:.38,z:-.02},{y:.79,r:0,z:-.02}];
  S(K.light,K.lin,(p,l)=>cells(p,l,1.14,.79,0,m=>{p.fillStyle=css(K.FA);p.fillRect(-200,-260,400,290);p.fillStyle=fade(p,0,-90,0,20,[0,K.V,0],[1,K.V,.75]);p.fillRect(-200,-110,400,140);
    const o={iris:K.IR,deep:K.ID,ink:K.INK,white:K.EW,rx:.74,ry:.90,pup:[.30,.36],line:.12,wing:.16};
    for(const s of SD){const x=s*80,y=-104,a=54,b=52;if(m===1)shutP(p,x,y,a,b,s,K.GL);else{if(m===3){eyeP(p,l,x,y,a,b,s,{...o,inn:.08,out:.40,look:[0,.05]});dropP(p,x+s*42,y+58,7)}else eyeP(p,l,x,y,a,b,s,m===2?{...o,inn:.20,out:.0,arch:.12,rx:.60,ry:.74,pup:[.13,.18],glint:0}:small?{...o,deep:0x9c3a2a,inn:.02,out:.10,arch:.22,rx:.78,ry:.92,pup:[.36,.46],look:[0,-.10]}:{...o,inn:.26,out:.22,arch:.08});
      /* a ring within the ring */if(small&&m===0)continue;l.save();l.strokeStyle=css(K.GL,.95);l.lineWidth=3.4;l.beginPath();l.ellipse(x,y-(m===2?0:2),m===2?17:20,m===2?20:23,0,0,TAU);l.stroke();l.restore()}}
    if(m===2){/* it sings one long note */l.fillStyle=css(K.GL);l.beginPath();l.ellipse(0,-36,17,20,0,0,TAU);l.fill();l.fillStyle=css(K.ID);l.beginPath();l.ellipse(0,-35,12.5,15,0,0,TAU);l.fill();l.fillStyle=css(K.INK);l.beginPath();l.ellipse(0,-37,8,9.5,0,0,TAU);l.fill()}
    else if(m===3)lineP(p,[[-11,-20],[0,-26],[11,-20]],2.6,K.GL);else if(small){for(const s of SD){p.fillStyle=css(K.V1,.75);p.beginPath();p.ellipse(s*112,-48,20,11,0,0,TAU);p.fill()}lineP(p,[[-8,-33],[-3,-36.5],[2,-34],[8,-37]],2.8,K.GL)}else lineP(p,[[-10,-36],[0,-32],[10,-36]],2.6,K.GL)}));
  const{faces}=headOf(M,HR,16,4,12,.79,0,1.14,K.FA);
  const hair=hood([0,.88,-.05],[[0,[[.33,.82],[.555,.68],[.592,.58]]],[14,[[.33,.82],[.557,.68],[.600,.635]]],[30,[[.33,.82],[.562,.67],[.606,.55]]],[46,[[.33,.82],[.575,.65],[.632,.60]]],[60,[[.33,.82],[.590,.60],[.665,.34],[.655,.16]]],[76,[[.33,.82],[.595,.59],[.700,.28],[.800,-.10]]],[94,[[.33,.82],[.595,.58],[.690,.28],[.690,.02]]],[112,[[.33,.82],[.592,.58],[.700,.24],[.820,-.20]]],[134,[[.33,.82],[.590,.57],[.685,.24],[.690,-.04]]],[156,[[.33,.82],[.588,.57],[.690,.22],[.790,-.24]]],[180,[[.33,.82],[.585,.57],[.680,.22],[.690,-.06]]]],K.W,{cz:-.02,tint:(x,y)=>mixc(mixc(K.G,K.W1,smooth(-.18,.02,y)),K.W,smooth(.05,.45,y))});
  return{faces,hair}};
const angelOf=(M,S,K)=>{const{faces,hair}=headBits(M,S,K);
  /* horns that nearly close to a ring */
  const cy=1.36,Rh=.56,horn=blank(join(...SD.map(s=>{const q=[];for(let i=0;i<=9;i++){const f=lerp(-66,76,i/9)*Math.PI/180;q.push([s*Math.cos(f)*Rh,cy+Math.sin(f)*Rh,-.10,lerp(.130,.060,i/9)*(i===9?0:1)])}return clay().tube(6,q,[K.VD,K.V,K.V1,K.GD,K.G,K.G,K.G,K.G,K.GL,K.EW],{gl:[0,0,0,0,.05,.1,.1,.15,.4,1]})})));
  const third=clay();watch(third,(x,y,f)=>[x,cy+y,-.10+f],.30,.20,K,{g:.9});watch(third,(x,y,f)=>[-x,cy+y,-.10-f],.30,.20,K,{g:.9});blank(third);
  /* ---- two wings over its face: from the temple forward to the middle, and a little past it ---- */
  const veilOf=(s,rows,bend=-.10)=>{const o=clay(),n=7;for(const[lay,k,wd,zz,cs]of rows)for(let i=0;i<n;i++){const t=i/(n-1),a=lerp(.86,-1.04,t),L=(1.24+.10*Math.sin(t*Math.PI))*k;plume(o,-s,[0,lerp(.15,-.15,t),0],a,L,wd,cs,{z:zz+.012*i,bend,round:1})}return o},back=new THREE.Matrix4().makeRotationY(Math.PI),
  veil=s=>{const o=veilOf(s,[[0,1,.34,-.02,[K.W1,K.W,K.V1]],[1,.70,.31,.045,[K.W1,K.W,K.W2]],[2,.40,.27,.10,[K.GL,K.W,K.W]]]).add(veilOf(-s,[[0,.95,.32,.06,[K.VD,K.V,K.V1]],[1,.66,.29,.10,[K.VD,K.V,K.G]],[2,.36,.25,.15,[K.VD,K.VD,K.V1]]],.10),back);
    watch(o,(x,y,f)=>[-s*.56+x,.02+y,.175+f],.27,.19,K,{look:[-s*.25,.1],g:.8});return blank(o)};
  /* ---- two to fly with ---- */
  const big=s=>{const o=clay(),B=curve([[0,0],[.50,.52],[1.18,.92],[1.98,1.00],[2.66,.74]],40),at=t=>{const i=Math.min(39.999,t*40),k=i|0,f=i-k;return[lerp(B[k][0],B[k+1][0],f),lerp(B[k][1],B[k+1][1],f)]},ang=t=>lerp(-1.62,.02,Math.pow(t,1.15));
    const row=(n,t0,t1,k,w,z,cs,eye)=>{for(let i=0;i<n;i++){const t=lerp(t0,t1,i/(n-1)),[x,y]=at(t),L=(1.02+1.00*Math.sin(Math.min(1,t*1.12)*2.05))*k,a=ang(t),P=plume(o,s,[x,y,0],a,L,w*(1+.25*t),cs,{z:z+(n-i)*.012,bend:-.18});
        if(eye){const u=L*.74,r=-a*.0;watch(o,(X,Y,f)=>{const c=Math.cos(a*.35),q=Math.sin(a*.35),p=P(u,0,.05+f);return[p[0]+X*c-Y*q*s,p[1]+X*q*s+Y*c,p[2]]},.150,.098,K)}}};
    row(12,.06,1,1,.36,-.10,[K.W1,K.W,K.V1],1);row(10,.04,.97,.62,.34,.06,[K.W1,K.W,K.W2],0);row(9,.03,.94,.34,.30,.18,[K.GL,K.W,K.W],0);
    o.tube(6,[0,.18,.38,.58,.78,1].map((t,i)=>{const[x,y]=at(t);return[s*x,y,.20-.10*t,[.15,.15,.125,.10,.08,0][i]]}),[K.W1,K.W,K.W,K.GL,K.G,K.G]);
    for(const t of[.24,.50,.74]){const[x,y]=at(t);watch(o,(X,Y,f)=>[s*(x+.02)+X,y-.02+Y,.30-.10*t+f],.17,.12,K,{g:.8})}return blank(o)};
  /* ---- two around it like a robe ---- */
  const robe=clay();for(const[y0,y1,r0,r1,n,c]of[[.02,.72,.10,.30,9,0],[.34,1.10,.34,.43,11,1],[.74,1.52,.56,.52,13,0],[1.16,1.92,.70,.56,14,1],[1.58,2.28,.76,.50,14,0]]){const A=mixc(K.W1,K.W2,c?.15:.35);robe.loft(n*2,[{y:y0+.10,r:r0,k:(a,i)=>i%2?[.84,.20]:[1.08,-.12],c:(a,i)=>i%2?A:hex(K.V1)},{y:lerp(y0,y1,.42),r:lerp(r0,r1,.40)*1.05,k:(a,i)=>i%2?.95:1.03,c:(a,i)=>i%2?hex(K.W1):hex(K.W)},{y:y1,r:r1,c:K.W}],{turn:c?Math.PI/n/1:0})}
  const core=blank(clay().loft(10,[{y:1.9,r:.48,c:K.VD},{y:2.36,r:.44,c:K.V},{y:2.66,r:.30,c:K.V},{y:2.90,r:.18,c:K.VD}]));
  const ruff=blank(clay().loft(18,[{y:2.36,r:.82,rz:.76,k:(a,i)=>i%2?[.80,.12]:[1.10,-.10],c:(a,i)=>i%2?hex(K.W2):hex(K.G)},{y:2.60,r:.60,rz:.56,c:K.W1},{y:2.80,r:.30,c:K.W}]).loft(14,[{y:2.62,r:.64,rz:.60,k:(a,i)=>i%2?[.80,.10]:[1.08,-.06],c:(a,i)=>i%2?hex(K.W1):hex(K.W)},{y:2.82,r:.44,c:K.W},{y:2.96,r:.20,c:K.W1}]));
  /* the round window in its chest */
  const rose=clay(),Q=(x,y,f)=>{const a=x/.62;return[Math.sin(a)*(.64+f),1.98+y,Math.cos(a)*(.64+f)*.97+.02]},ringp=(r,n,f=0)=>[...Array(n)].map((_,i)=>[Math.cos(i/n*TAU+f)*r,Math.sin(i/n*TAU+f)*r]),lay=(q,f,c,g=0)=>rose.face(q.map(([x,y])=>Q(x,y,f)),c,{g});
  lay(ringp(.335,16),.020,K.GD);lay(ringp(.315,16),.040,K.G);lay(ringp(.255,16),.050,K.VD);for(let i=0;i<8;i++){const a=i/8*TAU+.2,p=(d,q)=>[Math.cos(a+q)*d,Math.sin(a+q)*d];lay([p(.075,-.30),p(.175,-.30),p(.232,0),p(.175,.30),p(.075,.30)],.060,i%2?K.ID:K.IR,.95)}lay(ringp(.055,7),.062,K.EW,1);blank(rose);
  /* ---- hands that float by themselves ---- */
  const hand=s=>{const o=clay(),sk=K.V,sd=K.VD,F=[[-.165,.03,.40,-.20],[-.058,.07,.50,-.06],[.052,.07,.48,.07],[.155,.02,.38,.22]];o.tube(8,[[0,-.36,0,.10,.75],[0,-.26,0,.135,.70],[0,-.10,.01,.205,.55],[0,.08,.01,.215,.48],[0,.16,0,.15,.45],[0,.20,0,0]],[sd,sd,sk,sk,K.V1,K.V1]);
    for(const[x,y,L,a]of F){const q=[];for(let i=0;i<=3;i++){const u=i/3;q.push([s*(x+Math.sin(a*(1+u*.5))*L*u),y+.05+Math.cos(a)*L*u,.02+.10*Math.sin(u*Math.PI)*.8+.02*u,lerp(.070,.050,u),.9])}const e=q[3],f=q[2];q.push([e[0]+(e[0]-f[0])*1.15,e[1]+(e[1]-f[1])*1.15,e[2]+.05,0]);o.tube(5,q,[sk,sk,K.V1,K.GD,K.GL],{gl:[0,0,0,0,.35]})}
    o.tube(5,[[s*.17,-.14,.03,.075],[s*.30,-.02,.09,.066],[s*.37,.12,.13,.052],[s*.40,.27,.15,0]],[sk,sk,K.G,K.GL],{gl:[0,0,0,.35]});
    o.loft(12,[{y:-.56,r:.27,rz:.24,k:(a,i)=>i%2?[.80,.09]:[1.12,-.05],c:(a,i)=>i%2?hex(K.W2):hex(K.W1)},{y:-.38,r:.18,rz:.16,c:K.W},{y:-.30,r:.12,rz:.10,c:K.W}]).loft(10,[{y:-.36,r:.172,rz:.15,c:K.GD},{y:-.31,r:.180,rz:.155,c:K.G},{y:-.26,r:.165,rz:.14,c:K.GL}]);return blank(o.add(clay(),ID))};
  const w={};w.faces=faces;w.halo=group(0,0,0,M(horn));w.third=group(0,0,0,M(third));
  w.veil=SD.map(s=>group(s*.76,.40,s>0?.10:.02,M(veil(s))));w.veil.forEach((g,i)=>{g.children[0].rotation.y=(i?1:-1)*.77});
  w.head=group(0,2.92,.04,...faces,M(blank(hair)),w.halo,w.third,...w.veil);
  w.big=SD.map(s=>group(s*.34,2.34,-.34,M(big(s))));w.hand=SD.map(s=>{const g=group(s*.13,1.62,1.02,M(hand(s)));g.scale.setScalar(1.32);return g});
  w.wheel=[group(0,2.12,-.62,M(wheel(1.96,.30,12,K))),group(0,.10,0,M(wheel(1.72,.32,10,K)))];
  w.body=group(0,0,0,M(blank(robe)),M(core),M(ruff),M(rose));w.up=group(0,.42,0,w.body,w.head,...w.big,...w.hand,...w.wheel);w.o=0;w.turn=0;w.all=[w.up];w.spot=[1.0,.9];return w};
/* what is left when all the fear is gone. Nobody is watching anybody any more */
DEMON.cherub=(M,S)=>{const K=HOLY,{faces,hair}=headBits(M,S,K,1);
  const horn=s=>{const q=[],T=s>0?52:-4;for(let i=0;i<=7;i++){const f=lerp(-66,T,i/7)*Math.PI/180;q.push([s*Math.cos(f)*.42,1.16+Math.sin(f)*.42,-.10,lerp(.105,.055,i/7)*(i===7?0:1)])}return blank(clay().tube(6,q,[K.V,K.V1,K.GD,K.G,K.G,K.GL,K.GL,K.EW],{gl:[0,0,0,.05,.1,.2,.4,.8]}))};
  const wing=(s,L0,n,a0,a1,z)=>{const o=clay();for(const[k,w,zz,cs]of[[1,.30,0,[K.W1,K.W,K.V1]],[.62,.27,.05,[K.W1,K.W,K.W]],[.34,.22,.09,[K.GL,K.W,K.W]]])for(let i=0;i<n;i++){const t=i/(n-1);plume(o,s,[0,lerp(.08,-.08,t),0],lerp(a0,a1,t),(L0+.12*Math.sin(t*Math.PI))*k,w,cs,{z:zz+.010*i,bend:z,round:1})}return blank(o)};
  const robe=clay();for(const[y0,y1,r0,r1,n]of[[.04,.42,.30,.30,8],[.24,.62,.35,.22,9]])robe.loft(n*2,[{y:y0+.05,r:r0,k:(a,i)=>i%2?[.86,.12]:[1.10,-.07],c:(a,i)=>i%2?mixc(K.W1,K.W2,.3):hex(K.V1)},{y:lerp(y0,y1,.45),r:lerp(r0,r1,.4)*1.04,c:(a,i)=>i%2?hex(K.W1):hex(K.W)},{y:y1,r:r1,c:K.W}]);
  const foot=s=>{const o=clay().loft(7,[{y:0,r:0,z:.05,c:K.V},{y:0,r:.085,rz:.125,z:.06},{y:.07,r:.080,rz:.10,z:.04,c:K.V},{y:.16,r:.05,c:K.VD}]);for(const k of[-1,0,1])o.tube(3,[[k*.045,.03,.16,.024],[k*.055,.012,.235,0]],[K.G,K.GL]);return blank(o)};
  const w={};w.faces=faces;w.horns=SD.map(s=>group(0,0,0,M(horn(s))));w.veil=SD.map(s=>group(s*.70,.30,s>0?.12:.04,M(wing(-s,.86,5,.55,-.75,-.08))));w.veil.forEach((g,i)=>{g.children[0].rotation.y=(i?1:-1)*.77});
  w.head=group(0,.50,.02,...faces,M(blank(hair)),...w.horns,...w.veil);w.head.scale.setScalar(.80);
  w.back=SD.map(s=>group(s*.12,.56,-.20,M(wing(s,.74,6,.62,-.95,-.10))));w.up=group(0,0,0,M(blank(robe)),w.head,...w.back);w.legs=SD.map(s=>group(s*.13,0,.10,M(foot(s))));w.all=[w.up,...w.legs];w.spot=[.42,.40];return w};
ACT.cherub=(w,q)=>{const{t,wind,stun,seed,e}=q,a=t*1.6+seed,at=wind;swapFace(w,(t*.31+seed)%1<.03?1:0);w.lit=0;w.o=(w.o||0)+((at?1:.42+.30*Math.sin(t*.9))-(w.o||0))*Math.min(1,e*.5);w.up.position.y=Math.abs(Math.sin(a))*.012;lean(w.head,-.22+.03*Math.sin(a),.06*Math.sin(a*.6),e);
  w.veil.forEach((g,i)=>{const s=i?1:-1;g.rotation.y=s*2.35*clamp(w.o+(i?.12:-.10));g.rotation.z=s*.12*w.o});w.back.forEach((g,i)=>{const s=i?1:-1;g.rotation.z=s*(.10+.10*Math.sin(t*3+i*.3));g.rotation.y=s*(.35+.12*Math.sin(t*3))})};
DEMON.angel=(M,S)=>angelOf(M,S,HOLY);DEMON.fallen=(M,S)=>angelOf(M,S,FALLEN);
ACT.angel=ACT.fallen=(w,q)=>{mood(w,q);const{t,dt,wind,dash,hit,stun,seed,e}=q,at=wind||hit||dash,a=t*1.1+seed;w.o+=((at?1:0)-w.o)*Math.min(1,e*.55);const o=w.o;
  w.up.position.y=.42+Math.sin(a)*.07;lean(w.head,-.16+.05*Math.sin(a*.8)-.10*o,Math.sin(a*.6)*.03,e);lean(w.body,.02*Math.sin(a*.9),.02*Math.sin(a*.7),e);
  w.veil.forEach((g,i)=>{const s=i?1:-1;g.rotation.y=s*(2.55*o+.03*Math.sin(a*1.3+i));g.rotation.z=s*.10*o});
  w.big.forEach((g,i)=>{const s=i?1:-1,b=Math.sin(t*(1.4+2.2*o));g.rotation.z=s*(lerp(-.36,.34,o)+b*.05);g.rotation.y=-s*(lerp(-.30,.10,o)+b*.06)});
  w.turn+=dt*(.22+1.5*o);w.wheel[0].rotation.set(-.10,0,w.turn);w.wheel[1].rotation.set(-1.571+.06*Math.sin(a*.7),.06*Math.sin(a*.5),-w.turn*1.2,'YXZ');w.wheel[1].position.y=.10-Math.sin(a)*.05;
  w.hand.forEach((g,i)=>{const s=i?1:-1;g.position.set(s*lerp(.115,1.95,o),lerp(1.10,1.62,o)+Math.sin(a*1.4+i*.6*o)*.05,lerp(1.08,1.05,o));g.rotation.set(lerp(-.22,-.20,o),lerp(-s*1.30,-s*.25,o),lerp(s*.10,-s*.34,o),'YXZ')});w.halo.scale.setScalar(1+.03*Math.sin(t*3)*o)};}
