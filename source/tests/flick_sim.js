// flicks that are meant as one, and everything else a thumb does, 3000 of each, at 60, 30 and 20 pictures a second. How often does she roll?
// First number: how it was until December, a flick was the average of the last 100 ms. Second: page/flick.js. node flick_sim.js [px/ms needed] [more: the phone tells where the thumb was between two pictures]
const fs=require('fs'),V=+(process.argv[2]||.4);
const DUEL={},TUTOR={},T={R:64,pop:60,flick:V},pad={samples:[],x:0,y:0,spent:-1};
eval(fs.readFileSync(fs.existsSync(__dirname+'/flick.js')?__dirname+'/flick.js':__dirname+'/../page/flick.js','utf8').replace(/^function (\w+)/gm,'globalThis.$1=function $1').replace(/^const (\w+)=/gm,'globalThis.$1='));
let seed=7;const rnd=()=>{seed|=0;seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296},U=(a,b)=>a+(b-a)*rnd(),jerk=u=>u<=0?0:u>=1?1:u*u*u*(10-15*u+6*u*u);
/* where the thumb is at any time. parts: [how long, dx, dy, shape] */
function path(x,y,parts){const P=[];let t=0;for(const[d,dx,dy,cut=1]of parts){P.push({t,d,x,y,dx,dy,cut});x+=dx*jerk(cut);y+=dy*jerk(cut);t+=d}return{end:t,at(q){let p=P[0];for(const o of P)if(o.t<=q)p=o;const u=p.d?Math.min(1,(q-p.t)/p.d)*p.cut:1;return[p.x+p.dx*jerk(u),p.y+p.dy*jerk(u)]}}}
const dir=()=>{const a=U(0,6.283);return[Math.cos(a),Math.sin(a)]};
/* what the page hears of it: fps pictures a second, the thumb itself 60 times */
const MORE=process.argv[3]==='more';
function hear(p,fps){const out=[[0,...p.at(0),'down']],f=1000/fps,ph=U(0,f),jit=()=>U(-.4,.4);let last=out[0];for(let t=ph;t<p.end;t+=f){const s=Math.floor(t/16.67)*16.67;if(s<=last[0])continue;const[x,y]=p.at(s);const X=x+jit(),Y=y+jit();if(Math.hypot(X-last[1],Y-last[2])<.8)continue;{const c=[];if(MORE)for(let u=last[0]+16.67;u<s-8;u+=16.67){const[a,b]=p.at(u);c.push([u,a+jit(),b+jit()])}last=[s,X,Y,'move',c];out.push(last)}}const e=Math.max(last[0]+1,p.end+U(0,8));out.push([e,...p.at(p.end),'up']);return out}
/* as it was */
function old(ev){const s=[];for(const[t,x,y,k]of ev){s.push([t,x,y]);while(s.length&&t-s[0][0]>160)s.shift();if(k==='up'){const last=s[s.length-1],rec=s.filter(q=>q[0]>=last[0]-100);if(rec.length>=2){const a=rec[0],dt=Math.max(last[0]-a[0],8),dx=last[1]-a[1],dy=last[2]-a[2],d=Math.hypot(dx,dy);if(d/dt>=1.3&&d>64*.35)return[dx/d,dy/d,t]}}}return null}
/* as it is now */
function now(ev,duel,fps){pad.samples=[];pad.spent=0;pad.did=null;pad.f=1000/fps;pad.n=0;let got=null;for(const[t,x,y,k,c]of ev){if(c)for(const q of c)track(q[1],q[2],q[0]+1000);track(x,y,t+1000);pad.x=x;pad.y=y;
  if(k==='up'){const f=flung(t+1000,duel);if(f){pad.n++;got=got||[f.x,f.y,t]}}if(k==='move'&&duel){const f=jerked(t+1000);if(f){pad.n++;got=got||[f.x,f.y,t]}}}return got}
const spot=()=>{const[a,b]=dir(),r=U(0,70);return[a*r,b*r]};
const rest_=()=>{const[x,y]=spot(),[a,b]=dir(),D=U(35,130),t=U(60,190),c=rnd()<.5?U(.62,1):1;return[path(x,y,[[U(80,600),0,0],[t*c,a*D,b*D,c]]),[a,b]]},steer_=()=>{const[x,y]=spot(),P=[];for(let i=0;i<4;i++){const[a,b]=dir(),t=U(200,450),D=U(12,55);P.push([t,a*D,b*D])}P[3]=[P[3][0]*.6,P[3][1],P[3][2],.6];return[path(x,y,P)]};
const KIND={
  'FIGHT flick from a resting thumb, let go':[1,()=>rest_(),1],
  'WALK  flick from a resting thumb, let go':[1,()=>rest_()],
  'the same, but it rests a moment before it lets go':[1,()=>{const[x,y]=spot(),[a,b]=dir(),D=U(45,130),t=U(60,170);return[path(x,y,[[U(80,600),0,0],[t,a*D,b*D],[U(20,170),0,0]]),[a,b]]},1],
  'thumb comes down, flicks, lets go':[1,()=>{const[x,y]=spot(),[a,b]=dir(),D=U(35,130),t=U(60,170);return[path(x,y,[[U(0,50),0,0],[t,a*D,b*D]]),[a,b]]},1],
  'flick while steering, let go':[1,()=>{const[x,y]=spot(),[a,b]=dir(),[c,d]=dir(),q=U(150,500),D=U(40,130),t=U(60,180);return[path(x,y,[[q,c*q*.15,d*q*.15],[t,a*D,b*D]]),[a,b]]},1],
  'hard flick, thumb stays down (in a fight)':[1,()=>{const[x,y]=spot(),[a,b]=dir(),D=U(70,150),t=U(60,130);return[path(x,y,[[U(80,500),0,0],[t,a*D,b*D],[U(400,900),0,0]]),[a,b]]},1],
  'hard flick, then back to the middle (in a fight)':[1,()=>{const[a,b]=dir(),[x,y]=[a*-U(0,20),b*-U(0,20)],D=U(70,150),t=U(60,130);return[path(x,y,[[U(80,500),0,0],[t,a*D,b*D],[U(20,350),0,0],[U(90,220),-a*D*.9,-b*D*.9],[U(0,500),0,0]]),[a,b]]},1],
  'walks one way, then flicks the other way, lets go':[1,()=>{const[a,b]=dir(),r=U(0,15),D=U(40,70),E=U(45,130);return[path(-a*r,-b*r,[[U(0,60),0,0],[U(150,350),a*D,b*D],[U(30,500),0,0],[U(60,170),-a*E,-b*E]]),[-a,-b]]},1],
  'the same, thumb stays down (hard)':[1,()=>{const[a,b]=dir(),r=U(0,15),D=U(40,70),E=U(90,150);return[path(-a*r,-b*r,[[U(0,60),0,0],[U(150,350),a*D,b*D],[U(30,500),0,0],[U(60,130),-a*E,-b*E],[600,0,0]]),[-a,-b]]},1],
  'hard flick one way, soon after the other way (rolls twice)':[1,()=>{const[a,b]=dir(),r=U(0,20),D=U(80,130),E=U(150,230);return[path(-a*r,-b*r,[[U(0,60),0,0],[U(60,110),a*D,b*D],[U(250,600),0,0],[U(90,150),-a*E,-b*E],[600,0,0]]),[a,b]]},1],
  'just lets go':[0,()=>{const[x,y]=spot(),[a,b]=dir();return[path(x,y,[[U(200,900),0,0],[U(30,70),a*U(0,12),b*U(0,12)]])]}],
  'WALK  lets go in the middle of steering':[0,()=>steer_()],
  'FIGHT lets go in the middle of steering':[0,()=>steer_(),1],
  'starts to walk, stops':[0,()=>{const[a,b]=dir(),D=U(40,75);return[path(0,0,[[U(0,60),0,0],[U(110,300),a*D,b*D],[U(300,900),0,0],[50,a*U(0,8),b*U(0,8)]])]}],
  'pulls into a sprint, stops':[0,()=>{const[a,b]=dir(),D=U(125,160);return[path(0,0,[[U(0,60),0,0],[U(130,350),a*D,b*D],[U(400,900),0,0],[50,a*U(0,8),b*U(0,8)]])]}],
  'the same in a fight':[0,()=>{const[a,b]=dir(),D=U(125,160);return[path(0,0,[[U(0,60),0,0],[U(130,350),a*D,b*D],[U(400,900),0,0],[50,a*U(0,8),b*U(0,8)]])]},1],
  'turns round in a fight, thumb stays down':[0,()=>{const[a,b]=dir(),r=U(45,64);return[path(a*r,b*r,[[U(200,500),0,0],[U(160,380),-a*2*r,-b*2*r],[U(400,900),0,0],[50,0,0]])]},1],
  'WALK  stops: slides back to the middle, lets go':[0,()=>{const[a,b]=dir(),r=U(45,90),e=U(-12,12);return[path(a*r,b*r,[[U(200,600),0,0],[U(140,320),-a*(r-e),-b*(r-e)],[U(0,400),0,0]])]}],
  'FIGHT the same':[0,()=>{const[a,b]=dir(),r=U(45,90),e=U(-12,12);return[path(a*r,b*r,[[U(200,600),0,0],[U(140,320),-a*(r-e),-b*(r-e)],[U(0,400),0,0]])]},1],
  'taps on the stick':[0,()=>{const[x,y]=spot(),[a,b]=dir();return[path(x,y,[[U(40,150),a*U(0,8),b*U(0,8)]])]}]};
console.log('needed: '+V+' px/ms');
for(const[n,[want,make,duel]]of Object.entries(KIND)){const row=[];for(const fps of[60,30,20]){let a=0,b=0,off=0,twice=0,N=3000;for(let i=0;i<N;i++){const[p,d]=make(),ev=hear(p,fps),o=old(ev),q=now(ev,duel,fps);twice+=pad.n>1;a+=!!o;b+=!!q;if(q&&d&&q[0]*d[0]+q[1]*d[1]<.86)off++}row.push(`${(a/N*100).toFixed(0).padStart(4)}% ->${(b/N*100).toFixed(0).padStart(4)}%${want?` wrong way ${(off/N*100).toFixed(1)}%`:''}${twice?` twice ${(twice/N*100).toFixed(1)}%`:''}`)}console.log((want?'MEANT  ':'not    ')+n.padEnd(52),row.join('   '))}
