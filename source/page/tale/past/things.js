 /* ---------- the cages, and what else the old story needs ----------
    Good strong oak, made by the woodcutter. open: how far the door stands open, in radians. The front looks to z */
 S.cage=(r,f,{yaw=0,open=0,k=1,old=0}={})=>{const o=A.clay(),n=rnd(31+Math.round(A_(r)*7)%97),T0=old?0x5a4a40:0x64452f,T1=old?0x8a7460:0x97693f,T2=old?0xa8927a:0xbf8c58,IR=0x3b3546,IL=0x6c6478,W=.80,D=.66,H=1.34,
   bar=(a,b,q,c0=T0,c1=T1)=>o.tube(4,[[...a,q],[(a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2,q],[...b,q]],[c0,c1,c1],{up:Math.abs(a[2]-b[2])>Math.abs(a[1]-b[1])?[0,1,0]:[0,0,1]}),
   bx=(x0,x1,y0,y1,z0,z1,c)=>{const v=[[x0,y0,z1],[x1,y0,z1],[x1,y1,z1],[x0,y1,z1],[x0,y0,z0],[x1,y0,z0],[x1,y1,z0],[x0,y1,z0]];for(const[q,m]of[[[0,1,2,3],.95],[[1,5,6,2],.82],[[5,4,7,6],.7],[[4,0,3,7],.86],[[3,2,6,7],0]])o.face(q.map(i=>v[i]),m?mix(0x1c1228,c,m):mix(c,0xffffff,.14))};
  /* the floor, two runners under it, four posts and what holds them together */
  for(let i=0;i<5;i++)bx(-W+i*W*.4+.015,-W+(i+1)*W*.4-.015,.09,.15,-D,D,mix(T1,n()<.5?T0:T2,n()*.5));bx(-W-.06,W+.06,0,.09,-D+.05,-D+.21,T0);bx(-W-.06,W+.06,0,.09,D-.21,D-.05,T0);
  for(const x of[-W,W])for(const z of[-D,D])bar([x,.03,z],[x+(n()-.5)*.02,H,z],.062);
  for(const z of[-D,D])bar([-W-.07,H-.04,z],[W+.07,H-.04,z],.055,T1,T2);for(const x of[-W,W])bar([x,H-.04,-D],[x,H-.04,D],.055,T1,T2);for(const x of[-.40,0,.40])bar([x,H,-D],[x,H,D],.036,T0,T1);
  /* the bars, and an iron band around them */
  for(const x of[-.48,-.16,.16,.48])bar([x,.14,-D],[x,H-.06,-D],.031);for(const s of[-1,1])for(const z of[-.33,0,.33])bar([s*W,.14,z],[s*W,H-.06,z],.031);
  bar([-W,.72,-D],[W,.72,-D],.026,IR,IL);for(const s of[-1,1])bar([s*W,.72,-D],[s*W,.72,D],.026,IR,IL);
  /* the door hangs on the left */
  const h=[-W+.05,D+.02],C_=Math.cos(open),Z_=Math.sin(open),L=W*2-.10,d=(u,y)=>[h[0]+u*C_,y,h[1]+u*Z_];
  bar(d(0,.20),d(0,H-.12),.040);bar(d(L,.20),d(L,H-.12),.040);bar(d(0,.20),d(L,.20),.036);bar(d(0,H-.12),d(L,H-.12),.036);for(let i=1;i<5;i++)bar(d(L*i/5,.20),d(L*i/5,H-.12),.028);bar(d(0,.72),d(L,.72),.026,IR,IL);
  o.loft(6,[{y:.66,r:.045,x:d(L-.03,0)[0]+Z_*.03,z:d(L-.03,0)[2]+C_*.03,c:IR},{y:.78,r:.050,x:d(L-.03,0)[0]+Z_*.03,z:d(L-.03,0)[2]+C_*.03,c:IL},{y:.80,r:0,x:d(L-.03,0)[0]+Z_*.03,z:d(L-.03,0)[2]+C_*.03,c:IL}]);
  /* nobody has needed it for a while */
  if(old)for(let i=0;i<7;i++){const s=n()<.5?-1:1,z=(n()-.5)*1.2;leaf(o,s*W,.05,z,s*1.57+(n()-.5),.22+n()*.10,.05,1.2,0x3a6a3c,0x86ac54,0xb8d07a,.03)}
  return S.add(o,r,f,yaw,0,k)};
 /* firewood on two runners, with a rope to pull it */
 S.sled=(r,f,yaw=0)=>{const o=A.clay(),n=rnd(77),log=(x,y,q,l,c)=>{const e=(n()-.5)*.10;o.tube(8,[[x,y,-l/2+e,q],[x,y,l/2+e,q]],[c,mix(c,0xc09468,.3)],{up:[0,1,0]});for(const s of[-1,1]){const F=[...Array(8)].map((_,i)=>{const a=s*i/8*TAU;return[x+Math.sin(a)*q*.99,y+Math.cos(a)*q*.99,s*l/2+e+s*.004]});o.face(F,0xe2c092);o.face([...Array(7)].map((_,i)=>{const a=s*i/7*TAU+.3;return[x+Math.sin(a)*q*.55,y+Math.cos(a)*q*.55,s*l/2+e+s*.009]}),0xc99c68)}};
  for(const x of[-.36,.36])o.tube(4,[[x,.10,-.85,.045],[x,.06,-.2,.045],[x,.06,.75,.045],[x,.22,1.02,.040]],[0x5a3c2a,0x7a5438,0x8a6242,0x9a7048]);
  for(const[x,y]of[[-.30,.25],[0,.24],[.30,.25],[-.15,.49],[.15,.48],[0,.71]])log(x,y,.135+n()*.02,1.35,mix(0x6a4732,0x8a5f42,n()));
  for(const z of[-.38,.36])o.tube(4,[[-.47,.12,z,.018],[-.44,.36,z,.018],[-.24,.66,z,.018],[0,.88,z,.018],[.24,.66,z,.018],[.44,.36,z,.018],[.47,.12,z,.018]],[0xd8b47a,0xe8cc94]);
  o.tube(4,[[-.36,.22,1.02,.016],[0,.20,1.75,.016],[.36,.22,1.02,.016]],[0xd8b47a,0xe8cc94]);return S.add(o,r,f,yaw)};
 /* his axe, where he left it */
 S.axe=(r,f,yaw=.6)=>{const o=A.clay();o.tube(5,[[0,.44,0,.024],[-.10,.66,-.02,.026],[-.30,1.02,-.03,.022],[-.33,1.07,-.03,.028]],[0xb98a5a,0xd0a26e,0xc09060,0xa87a4c]);const F=(p,c)=>{o.face(p,c);o.face(p.slice().reverse(),c)};
  o.loft(4,[{y:.36,r:.050,rz:.030,x:.03,z:0,c:0x7a7488},{y:.50,r:.060,rz:.034,x:-.03,z:0,c:0xa7a1b4},{y:.52,r:0,x:-.03,z:0,c:0xa7a1b4}]);F([[.02,.48,.0],[.20,.44,.0],[.24,.30,.0],[.06,.38,.0]],[0x8f889e,0xe8e4f0,0xf6f4fa,0x9a93a8].map(H));return S.add(o,r,f,yaw)};
 /* two mugs */
 S.mug=(x,y,z,k=1)=>{const o=A.clay().loft(8,[{y:0,r:.052,c:0x8a5f42},{y:.10,r:.060,c:0xb98a5e},{y:.115,r:.062,cut:1,c:0xe8d8b0},{y:.13,r:.052,c:0xfff6e0},{y:.14,r:0,c:0xffffff}]);o.tube(4,[[.055,.09,0,.011],[.100,.075,0,.011],[.095,.035,0,.011],[.055,.022,0,.011]],[0x9a6c46,0xb98a5e]);const g=S.X.group(x,y,z,S.X.mesh(o,S.X.mat()));g.scale.setScalar(k);G.scene.add(g);S.mine.push(g);return g};
 /* somebody has walked here. l: how many steps, shoes: which size */
 S.steps=(r,f,yaw,{n=7,s=1,off=0,c=0x5a3f33,e=0x7d5b46}={})=>{const o=A.clay(),q=rnd(9+n),oval=(x,z,a,b,c,h)=>{const F=[];for(let i=0;i<9;i++){const t=i/9*TAU;F.push([x+Math.sin(t)*a*s,h,z+Math.cos(t)*b*s])}o.face(F,c,{up:true})};
  for(let i=0;i<n;i++){const z=i*.64*s+off,d=i%2?-1:1,x=d*.125*s+(q()-.5)*.03;/* the front of the shoe, and the heel */oval(x,z+.055*s,.092,.150,e,.010);oval(x-d*.008*s,z-.150*s,.066,.072,e,.010);oval(x,z+.050*s,.070,.122,c,.014);oval(x-d*.008*s,z-.150*s,.046,.050,c,.014)}return S.add(o,r,f,yaw,.012)};
