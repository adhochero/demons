/* ---------- the big world ---------- */
/* Everything is laid out the way you see it: r = right on screen, f = up the screen. The village square is 0,0 */
const cols=[],glows=[],tiles=new Map(),TILE=22,COT=1/Math.tan(EL);
const tile=(x,z)=>{const k=Math.floor(x/TILE)+','+Math.floor(z/TILE);let t=tiles.get(k);if(!t)tiles.set(k,t={solid:clay(),leaf:foliage(),flat:clay(),house:clay(),trim:clay()});return t};
const MID=80;/* the middle of the map, this far up from the square */
const OX=F.x*MID,OZ=F.z*MID;
/* soft round brush for the world maps. "max" keeps the stronger value, otherwise it adds */
function dab(map,n,ch,x,z,rad,amt,max=true){const s=n/SPAN,cx=(x-OX+SPAN/2)*s,cz=(z-OZ+SPAN/2)*s,q=rad*s;for(let j=Math.max(0,Math.floor(cz-q));j<=Math.min(n-1,Math.ceil(cz+q));j++)for(let i=Math.max(0,Math.floor(cx-q));i<=Math.min(n-1,Math.ceil(cx+q));i++){
  const d=Math.hypot(i+.5-cx,j+.5-cz)/q;if(d>=1)continue;const v=amt*(1-d*d)*(1-d*d*.4),o=(j*n+i)*4+ch;map[o]=max?(amt<0?Math.min(map[o],map[o]+v):Math.max(map[o],v)):map[o]+v}}
const ao=(x,z,rad,amt=.9)=>dab(field,MN,3,x,z,rad,amt),litter=(x,z,rad,amt=.8)=>dab(field,MN,2,x,z,rad,amt);
const land=new Float32Array(MN*MN*4),ZN=512,zone=new Float32Array(ZN*ZN*4);

/* a grid to find what is near a spot quickly */
const grid=c=>{const m=new Map(),k=(i,j)=>(i+4096)*8192+j+4096;return{add(r,f,v){const q=k(Math.floor(r/c),Math.floor(f/c)),l=m.get(q);l?l.push(v):m.set(q,[v])},
  each(r,f,R,fn){for(let i=Math.floor((r-R)/c);i<=Math.floor((r+R)/c);i++)for(let j=Math.floor((f-R)/c);j<=Math.floor((f+R)/c);j++){const l=m.get(k(i,j));if(l)for(const v of l)if(fn(v)===false)return}}}};
/* a smooth line through points */
function spline(q,step,cb){let run=0;for(let i=0;i<q.length-1;i++){const a=q[Math.max(0,i-1)],b=q[i],c=q[i+1],d=q[Math.min(q.length-1,i+2)],L=Math.hypot(c[0]-b[0],c[1]-b[1]),n=Math.ceil(L/step);
  for(let k=0;k<n;k++){const t=k/n,t2=t*t,t3=t2*t,h=j=>.5*(2*b[j]+(c[j]-a[j])*t+(2*a[j]-5*b[j]+4*c[j]-d[j])*t2+(3*b[j]-a[j]-3*c[j]+d[j])*t3);cb(h(0),h(1),run+=L/n,q[i][2]===undefined?0:lerp(q[i][2],q[i+1][2],t))}}return run}
const inPoly=(P,r,f)=>{let c=false;for(let i=0,j=P.length-1;i<P.length;j=i++){const[a,b]=P[i],[x,y]=P[j];if(b>f!==y>f&&r<(x-a)*(f-b)/(y-b)+a)c=!c}return c};
const polyDist=(P,r,f)=>{let m=1e9;for(let i=0,j=P.length-1;i<P.length;j=i++){const[a,b]=P[j],[c,d]=P[i],u=c-a,v=d-b,t=clamp(((r-a)*u+(f-b)*v)/(u*u+v*v)),q=Math.hypot(r-a-u*t,f-b-v*t);if(q<m)m=q}return inPoly(P,r,f)?m:-m};

/* ================= the plan ================= */
/* where the world ends. Lake below, cliffs above and to the right, deep forest and marsh to the left */
const RIM=[[-196,-74],[-160,-108],[-118,-124],[-70,-130],[-20,-126],[36,-138],[86,-140],[134,-128],[172,-108],[198,-76],[206,-30],[199,20],[209,70],[200,120],[206,170],[196,222],[176,268],[140,298],[92,304],[44,296],[-6,308],[-70,304],[-112,296],[-160,286],[-194,250],[-207,196],[-199,140],[-209,84],[-201,30],[-208,-24]];
const rim=(r,f)=>polyDist(RIM,r,f);
/* the shore of the lake, left to right */
const SHORE=[[-260,-96],[-196,-92],[-160,-104],[-118,-118],[-70,-124],[-36,-116],[-10,-118],[36,-130],[86,-134],[134,-122],[172,-102],[200,-70],[214,-30],[260,-10]];
const shoreAt=r=>{let i=0;while(i<SHORE.length-2&&r>SHORE[i+1][0])i++;const[a,b]=SHORE[i],[c,d]=SHORE[i+1],t=clamp((r-a)/(c-a));return lerp(b,d,t*t*(3-2*t))+Math.sin(r*.11)*2.2+Math.sin(r*.047+2)*3};
const lakeD=(r,f)=>{const s=(shoreAt(r+2)-shoreAt(r-2))/4;return(f-shoreAt(r))/Math.hypot(1,s)};
/* the river, from the waterfall down to the lake: r, f, half its width. It passes the mill, runs behind the houses, falls into a gorge and goes down the right side of the village */
const RIVERS=[[[-72,312,3],[-73,292,3.4],[-60,262,2.7],[-66,236,2.6],[-84,204,2.8],[-90,166,2.6],[-74,126,2.7],[-56,92,3.1],[-55,78,3.2],[-46,69,3.1],[-31,65,3.1],[-12,63.4,3.1],[8,65,3.3],[26,67,3.6],[41,65,4.4],[54,55,5.8],[62.5,44,5.3],[68,31,4.3],[71,17,3.7],[72.4,0,3.3],[72.2,-16,3.1],[73,-52,3.0],[76,-82,3.3],[78,-110,4.0],[79,-136,6]]];
const flow=[],flowG=grid(8),FL=RIVERS.map(q=>{const L=[];spline(q,.7,(r,f,s,w)=>{const v=[r,f,w*(1+Math.sin(s*.21)*.10)];L.push(v);flow.push(v);flowG.add(r,f,v)});return L});
/* the water lies a little below the grass. After the fall it lies deep, then slowly comes level again */
const LOW=.42,DEEP=4.1,MR=FL[0],dirOf=(L,i)=>{const a=L[Math.max(0,i-2)],b=L[Math.min(L.length-1,i+2)],l=Math.hypot(b[0]-a[0],b[1]-a[1])||1;return[(b[0]-a[0])/l,(b[1]-a[1])/l]};
const CREST=MR.findIndex(v=>v[0]>47&&v[1]<63),GEND=MR.findIndex(v=>v[0]>71&&v[1]<-8);
const depthOf=i=>i<CREST?LOW:lerp(DEEP,LOW,smooth(CREST+16,GEND-4,i));
const riverD=(r,f)=>{let m=16;flowG.each(r,f,15,([a,b,w])=>{const d=Math.hypot(r-a,f-b)-w;if(d<m)m=d});return m};
const PONDS=[[47,-53,7.5,5.5],[-168,-70,8,5],[-146,-88,9,6],[-184,-86,7,5],[-122,-104,7,4.5],[-158,-52,5,3.4],[-136,-64,3.2,2.2],[-174,-54,3.4,2.4],[-130,-86,3.6,2.4],[-164,-88,3.4,2.4],[-178,-74,3,2],[-150,-76,2.8,2]];
const pondD=(r,f)=>{let m=16;for(const[a,b,x,y]of PONDS){const u=(r-a)/x,v=(f-b)/y,k=Math.hypot(u,v),d=(k-1)*Math.min(x,y)+Math.sin(Math.atan2(v,u)*3+a)*.5;if(d<m)m=d}return m};
/* metres to the nearest water. Below zero is in it */
const wet=(r,f)=>Math.min(lakeD(r,f),riverD(r,f),pondD(r,f));

/* roads: half their width, then the points they run through */
const ROADS={
  south:[1.45,[52,-128],[47,-112],[33,-88],[17,-62],[5,-48],[.6,-40],[.2,-34]],
  west:[1.35,[-33.8,18.0],[-48.5,14.2],[-66,12.4],[-88,14],[-108,28],[-122,50],[-134,68],[-142,88]],
  north:[1.15,[-33.8,18.0],[-36,27],[-33,39],[-24,47.5],[-12,63.4],[-7,85],[3,102],[13,126],[14,150],[10,168],[-4,186],[-20,212]],
  /* to the last house on that side, and no further. The farm is reached over the upper bridge */
  east:[1.05,[31.4,-22.6],[37,-20.6],[42.2,-22.4]],
  farm:[1.2,[80.4,21.4],[84.4,11.5],[90.5,0],[99.5,-11.5],[110.5,-21],[122,-27.6],[134,-31],[150,-25.4],[156,-22]],
  meadow:[1.15,[27,17],[33,11.6],[43,8.8],[52,13.4],[70.6,19.6],[92,31],[107,51],[124,64]],
  /* from the green to the gate of the churchyard */
  yard:[.8,[-31.6,-71.5],[-26,-74.6],[-18.5,-77.6],[-11.4,-77.2]],
  loopA:[.9,[-142,88],[-164,108],[-180,140],[-168,172],[-150,186],[-126,172],[-114,140],[-122,108],[-142,88]],
  deep:[.85,[-150,186],[-152,208],[-134,226],[-112,234],[-94,236],[-71.3,226.4],[-46,217],[-20,212]],
  ring:[.65,[-168,172],[-184,186],[-186,204]],
  heath:[1,[-20,212],[14,222],[48,220],[80,234],[104,244]],
  ruins:[.52,[104,244],[118,249],[130,253],[139,257.6],[146.4,260.6]],
  farmUp:[1,[156,-22],[161,-4],[155,20],[142,44],[124,64]],
  high:[1,[124,64],[150,92],[166,118],[164,146],[166,172],[150,196],[128,214],[112,230],[104,244]],
  pass:[1,[166,118],[184,122],[204,124]],
  mill:[.95,[-12,73.4],[-20,79],[-32,81.4],[-42,80]],
  shore:[.95,[33,-88],[8,-94.5],[-20,-92.4],[-44,-90.4]],
  marsh:[.8,[-90,-94],[-112,-88],[-134,-74],[-152,-72],[-166,-58],[-158,-38],[-136,-20],[-110,-4],[-88,14]],
  camp:[1,[47,-112],[61,-112],[78.1,-111.4],[94,-108.4],[98,-104],[122,-92],[132,-72],[136,-50],[134,-31]],
  /* the lane: out of the village, past the church, home */
  coven:[1.05,[-26.6,-18.6],[-29.4,-30],[-29.8,-42],[-28.6,-53],[-29.6,-64],[-33.6,-76],[-42,-87.6],[-57,-94.4],[-74,-97],[-90,-94]],
  /* and a way through the trees, from her yard up to the mill, that never goes near the village. Hardly a path */
  night:[.38,[-86.5,-88.5],[-83.6,-80],[-86,-68],[-92,-54],[-92,-38],[-84,-20],[-80.5,0],[-79.5,13.6],[-80.4,34],[-79,54],[-74,72],[-68.5,86],[-56.2,93.4],[-47.2,95.4],[-40.6,91.6],[-38.8,84]]};
/* where a road meets the river. A bridge always goes square across, and the road runs straight onto it: road, about where, which arm */
const CROSS={north:[-12,63.4,0],meadow:[70.6,19.6,0],deep:[-71.3,226.4,0],night:[-56.2,93.4,0],camp:[78.1,-111.4,0]};
for(const n in CROSS){const[r0,f0,ri]=CROSS[n],L=FL[ri],q=ROADS[n];let k=0,m=1e9;L.forEach(([a,b],i)=>{const d=Math.hypot(a-r0,b-f0);if(d<m){m=d;k=i}});const[r,f,w]=L[k],A=L[Math.max(0,k-7)],B=L[Math.min(L.length-1,k+7)],l=Math.hypot(B[0]-A[0],B[1]-A[1]);let nx=-(B[1]-A[1])/l,ny=(B[0]-A[0])/l;
  const j=q.findIndex(p=>Array.isArray(p)&&Math.hypot(p[0]-r0,p[1]-f0)<.1),P=q[j-1],N=q[j+1];if((N[0]-P[0])*nx+(N[1]-P[1])*ny<0){nx=-nx;ny=-ny}q.splice(j,1,...[-10,-6,0,6,10].map(d=>[r+nx*d,f+ny*d]));if(nx<0){nx=-nx;ny=-ny}CROSS[n]=[r,f,YAW+Math.atan2(ny,nx),w,nx,ny]}
const worn=[],wornG=grid(4);let roadLen=0;const ROADLEN={};
const wear=(r,f,w)=>{const v=[r,f,w];worn.push(v);wornG.add(r,f,v)};
for(const n in ROADS){const[w,...q]=ROADS[n];roadLen+=ROADLEN[n]=spline(q,.55,(r,f,s)=>wear(r,f,w*ROADW*(1+Math.sin(s*.6)*.16)))}
/* trodden ground: yards, gates and the places where devils hang about */
const YARDS=[[156,-22,5.0],[-90,-92,4.5],[-42,80,4],[98,-106,7],[52,-126,4],[-186,206,5.5],[124,64,3.4],[166,118,2.2],[-20,212,2.4],[104,244,1.6]];
for(const[r,f,R]of YARDS)for(let i=0;i<7;i++){const a=i/7*TAU;wear(r+Math.cos(a)*R*.42,f+Math.sin(a)*R*.42,R*.62)}
const wornAt=(r,f)=>{let m=9;wornG.each(r,f,9,([a,b,w])=>{const d=Math.hypot(r-a,f-b)-w;if(d<m)m=d});return m};
/* the town: x runs down to the right, z down to the left, the way its houses stand. A small square, five streets that wander off,
   and narrow alleys that loop round behind the houses */
const TX=(r,f)=>[(r-f)*.70711,-(r+f)*.70711];
const LANES=[[1.75,[4.6,4.6],[10.4,10.9],[15.4,15.0],[20.6,21.2],[24.2,23.9]],            /* down to the south road */
  [1.5,[-5.6,3.6],[-14,4.0],[-22,4.5],[-29,7.0],[-35.6,10.8],[-36.6,11.2]],                 /* left, to the river and the forest */
  [1.5,[5.6,-4.2],[14,-4.3],[22,-5.0],[30,-4.5],[38.0,-6.0]],                               /* right, past the smithy */
  [1.5,[15.4,-4.4],[16.0,-12],[14.2,-20],[10.4,-26],[8.4,-29.6]],[2.7,[8.3,-28.9],[8.5,-29.6]], /* up to the church */
  [1.5,[-2.4,5.6],[-3.2,13],[-2.4,20],[-3.4,27],[-5.7,32]],                                 /* down to the left, to the coven */
  [.92,[-5.0,-5.0],[-7.3,-8.2],[-7.4,-13.5],[-6.4,-18.3],[-1,-18.9],[5,-18.4],[14.4,-18.6]],/* round behind the tavern */
  [.90,[-7.3,-8.0],[-11.4,-7.4],[-16.2,-7.0],[-16.6,-1.5],[-16.2,4.0]],                     /* past the foot of the tower */
  [.88,[4.9,-5.5],[5.0,-12],[4.9,-18.4]],                                                   /* between the tavern and the store */
  [.88,[-15.8,4.2],[-15.9,12],[-15.2,19.4],[-9,20.2],[-2.6,20.2]],                          /* round behind the bakery */
  [.85,[-2.8,22.6],[4.4,23.4],[10.6,21.4],[16.2,17.0]],                                     /* below the porch house */
  [.88,[18.4,18.8],[22.9,15.4],[24.0,9.4],[23.7,3.4],[24.0,-4.8]],                                     /* between the gardens */
  [.85,[26.6,-4.8],[27.0,-13],[24.4,-18.2],[14.6,-18.6]]];                                  /* behind the smithy */
const COB=[];for(const[w,...q]of LANES){let p=null;spline(q,1.1,(x,z)=>{if(p)COB.push([p[0],p[1],x,z,w]);p=[x,z]});if(p){const e=q[q.length-1];COB.push([p[0],p[1],e[0],e[1],w])}}
const cobD=(r,f)=>{if(Math.hypot(r-4,f+2)>50)return 9;const[x,z]=TX(r,f);let m=(Math.pow(Math.pow(Math.abs(x-.2)/7.5,2.7)+Math.pow(Math.abs(z)/7.2,2.7),1/2.7)-1)*7.0;for(const[a,b,c,d,w]of COB){const u=c-a,v=d-b,t=clamp(((x-a)*u+(z-b)*v)/(u*u+v*v||1)),q=Math.hypot(x-a-u*t,z-b-v*t)-w;if(q<m)m=q}return m+Math.sin(x*1.5+z*2.1)*.13+Math.sin(x*.7-z*.9)*.17};
/* old flagstones: r, f, radius */
const PAVED=[[143.6,258.8,1.5]];
const pavedAt=(r,f)=>{let m=cobD(r,f);for(const[a,b,R]of PAVED){const d=Math.hypot(r-a,f-b)-R;if(d<m)m=d}return m};
/* small homes with a fenced garden, a little outside the town: middle of the house, which way it is turned, which house, what grows */
const HOMESTEADS=[[-41,-2.5,0,'frame',['carrot','cabbage','sprout','carrot']],[23.5,-46,0,'barnhome',['carrot','sprout','carrot','cabbage']],[47,-29,1,'slidehome',['pumpkin','cabbage','pumpkin']],[-16.6,39,1,'porchhome',['sprout','carrot','cabbage']]];
const G3=(x,z)=>[(x-z)*.70711,-(x+z)*.70711];
const plotOf=([r,f,t])=>{const[x,z]=TX(r,f),q=t?[x-.4,z+7.9]:[x+7.9,z-.4];return G3(...q)};
/* tilled ground: middle, half size across and up, turned to the buildings' corners */
const FIELDS=[...HOMESTEADS.map(h=>[...plotOf(h),h[2]?2.9:3.5,h[2]?3.5:2.9]),[153.5,-36.4,7.6,4.6],[168.5,-36.0,4.4,4.6],[-100,-84,4.5,3.4],[...G3(17.8,12.8),2.1,1.4],[...G3(-22.8,20.6),2.2,1.7],[-43.0,-58.2,1.9,1.5]],FARM=HOMESTEADS.length;
const fieldD=(r,f)=>{let m=9;for(const[a,b,x,y]of FIELDS){const u=(r-a)*.7071-(f-b)*.7071,v=(r-a)*.7071+(f-b)*.7071,d=Math.max(Math.abs(u)-x,Math.abs(v)-y);if(d<m)m=d}return m};
/* kinds of country, as soft blobs */
const blob=(L,r,f)=>{let m=0;for(const[a,b,R]of L){const v=smooth(R,R*.66,Math.hypot(r-a,f-b));if(v>m)m=v}return m};
const LAND={wood:[[-150,112,46],[-162,160,54],[-130,216,50],[-182,214,44],[-118,150,36],[-190,96,40],[-176,264,44],[-122,272,40],[-196,40,28],[-200,150,40],[-92,262,26],[120,268,26],[132,240,24],[168,246,26],[162,284,22],[142,288,20],[14,118,48],[36,124,36],[-8,128,30]],
  meadow:[[122,62,46],[100,76,32],[146,48,30],[136,88,30],[-33.5,-75.5,17]],marsh:[[-160,-80,40],[-126,-96,30],[-188,-60,30],[-190,-90,30],[-146,-60,26]],
  heath:[[-14,216,46],[36,228,44],[-22,264,42],[56,268,34],[72,228,30],[24,276,34]],yard:[[-6,-67.5,10.5]],ruin:[[147.4,264,14]],town:[[0,0,54],[30,10,38],[156,-24,30]]};
const landAt=(k,r,f)=>blob(LAND[k],r+Math.sin(f*.07+r*.02)*4,f+Math.sin(r*.06)*4);

/* ---- paint the world maps ---- */
{const s=MN/SPAN,sd=new Float32Array(MN*MN).fill(4);
  for(const[r,f,w]of worn){const[x,z]=W(r,f),cx=(x-OX+SPAN/2)*s,cz=(z-OZ+SPAN/2)*s,q=(w+2.4)*s;for(let j=Math.max(0,Math.floor(cz-q));j<=Math.min(MN-1,cz+q);j++)for(let i=Math.max(0,Math.floor(cx-q));i<=Math.min(MN-1,cx+q);i++){const d=Math.hypot(i+.5-cx,j+.5-cz)/s-w,o=j*MN+i;if(d<sd[o])sd[o]=d}}
  for(let j=0;j<MN;j++)for(let i=0;i<MN;i++){const o=j*MN+i,x=(i+.5)/s-SPAN/2+OX,z=(j+.5)/s-SPAN/2+OZ,r=RT.x*x+RT.z*z,f=F.x*x+F.z*z;if(Math.abs(r)>250||f<-190||f>350){land[o*4]=f<-100?1:0;continue}
    field[o*4]=clamp(.5-sd[o]/1.9);{let m=9;for(const[a,b,R]of PAVED){const d=Math.hypot(r-a,f-b)-R;if(d<m)m=d}field[o*4+1]=clamp(.5-m/3)}
    const w=Math.min(lakeD(r,f),pondD(r,f),(i&3)|(j&3)?99:riverD(r,f));land[o*4]=clamp(.5-w/8);land[o*4+1]=clamp(.5-fieldD(r,f)/2);const cb=cobD(r,f);if(cb<3)land[o*4+3]=clamp(.5-cb/3)}
  /* the river is stamped along its line, like the roads */
  for(const[r,f,w]of flow){const[x,z]=W(r,f),cx=(x-OX+SPAN/2)*s,cz=(z-OZ+SPAN/2)*s,q=(w+4)*s;for(let j=Math.max(0,Math.floor(cz-q));j<=Math.min(MN-1,cz+q);j++)for(let i=Math.max(0,Math.floor(cx-q));i<=Math.min(MN-1,cx+q);i++){const v=clamp(.5-(Math.hypot(i+.5-cx,j+.5-cz)/s-w)/8),o=(j*MN+i)*4;if(v>land[o])land[o]=v}}
  {const A=MR[CREST],B=MR[GEND],a=dirOf(MR,CREST),b=dirOf(MR,GEND);for(let q=CREST-6;q<=GEND+6;q++){const[r,f,w]=MR[q],[x,z]=W(r,f),cx=(x-OX+SPAN/2)*s,cz=(z-OZ+SPAN/2)*s,k=(w+8)*s;for(let j=Math.floor(cz-k);j<=cz+k;j++)for(let i=Math.floor(cx-k);i<=cx+k;i++){const X=(i+.5)/s-SPAN/2+OX,Z=(j+.5)/s-SPAN/2+OZ,R1=RT.x*X+RT.z*Z,F1=F.x*X+F.z*Z,u=(R1-A[0])*a[0]+(F1-A[1])*a[1],v=(R1-B[0])*b[0]+(F1-B[1])*b[1];land[(j*MN+i)*4+2]=Math.max(land[(j*MN+i)*4+2],Math.min(clamp(.5+u*1.2),clamp(.5-v*1.2)))}}}
  const e=ZN/SPAN;for(let j=0;j<ZN;j++)for(let i=0;i<ZN;i++){const x=(i+.5)/e-SPAN/2+OX,z=(j+.5)/e-SPAN/2+OZ,r=RT.x*x+RT.z*z,f=F.x*x+F.z*z,o=(j*ZN+i)*4;zone[o]=landAt('wood',r,f);zone[o+1]=landAt('meadow',r,f);zone[o+2]=landAt('marsh',r,f);zone[o+3]=Math.max(landAt('heath',r,f),landAt('ruin',r,f)*.7)}}
for(let j=0;j<GN;j++)for(let i=0;i<GN;i++){const o=(Math.floor(j*ZN/GN)*ZN+Math.floor(i*ZN/GN))*4;glow[(j*GN+i)*4+1]=.36*(1-.62*Math.min(1,zone[o+1]+zone[o+3]))}

/* ---- placing things ---- */
const TREES=[],takenG=grid(6),taken={push(q){takenG.add(q[0],q[1],q)}};
/* room kept free: r, f, radius */
const CLEAR=[[1,-1,9.4],[31,14,4.6],[147.6,261.4,5.4],[98,-106,9],[-186,206,8],[156,-22,6.4],[-90,-92,5.5],[-33.5,-75.5,13.4],[7.5,-79.5,7.2],[-18.6,-71.6,3.4]];
/* from the church window to her front door: nothing tall in between */
const SIGHT=[[-26.2,-63.2],[-91,-89]],between=(r,f)=>{const[[a,b],[c,d]]=SIGHT,u=c-a,v=d-b,t=clamp(((r-a)*u+(f-b)*v)/(u*u+v*v));return t>.01&&t<.99?Math.hypot(r-a-u*t,f-b-v*t):99};
const open=(r,f,rad)=>{for(const[a,b,q]of CLEAR)if(Math.hypot(r-a,f-b)<q+rad*.6)return false;let ok=true;takenG.each(r,f,rad+7,([a,b,q])=>{if(Math.hypot(r-a,f-b)<q+rad)return ok=false});return ok};
/* like today's map: a tall tree never stands between you and one of the open places. Along the paths they may stand on both sides */
const hides=(r,f,h)=>between(r,f)<3.4||CLEAR.some(([a,b,q])=>Math.abs(r-a)<q*.8&&f<b&&f+h*1.2>b-q+.8);

/* things that stand in the water stand lower */
const sink=(r,f)=>wet(r,f)<-.2?-LOW:0;
/* the water in the gorge, a strip that follows the river */
const gorgeWater=()=>{const p=[],ix=[];for(let i=CREST;i<=GEND+3;i++){const[r,f,w]=MR[i],[a,b]=dirOf(MR,i),y=-Math.max(LOW+.04,depthOf(i));for(const s of[-1,1]){const[x,z]=W(r-b*s*(w+1.2),f+a*s*(w+1.2));p.push(x,y,z)}if(i>CREST){const k=(i-CREST)*2;ix.push(k-2,k,k-1,k-1,k,k+1)}}
  const G=new THREE.BufferGeometry();G.setAttribute('position',new THREE.BufferAttribute(new Float32Array(p),3));G.setIndex(ix);G.computeVertexNormals();const n=G.attributes.normal;if(n.getY(0)<0){for(let i=0;i<ix.length;i+=3)[ix[i+1],ix[i+2]]=[ix[i+2],ix[i+1]];G.setIndex(ix)}for(let i=0;i<n.count;i++)n.setXYZ(i,0,1,0);return G};
