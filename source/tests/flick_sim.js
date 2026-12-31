// thumbs that let go, some of them with a flick. How often does she roll? Out of 100, at 60 / 30 / 20 pictures a second, in brackets how often the wrong way.
// First column: how it was until December, the average speed of the last 100 ms. Second: page/flick.js. node flick_sim.js [px per ms] [px] [how far a thumb slips while it lifts, px]
const fs=require('fs'),[V=1,FAR=40,SLIP=11]=process.argv.slice(2).map(Number),T={R:64,flick:V,far:FAR};
const mix=k=>()=>{k|=0;k=k+0x6D2B79F5|0;let t=Math.imul(k^k>>>15,1|k);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
/* >>> what thumbs do. rnd: dice, slipping: px. Each gives where it comes down, [how long, across, down, how much of that it does before it's gone] one after the other, and which way was meant. dash_test.py uses this as well */
function thumbs(rnd,slipping){
  const U=(a,b)=>a+(b-a)*rnd(),G=()=>Math.sqrt(-2*Math.log(rnd()+1e-9))*Math.cos(6.2832*rnd()),jerk=u=>u*u*u*(10-15*u+6*u*u),any=()=>U(0,6.283),V=(a,d)=>[Math.cos(a)*d,Math.sin(a)*d],UP=-1.22,up=()=>UP+G()*.6,start=()=>V(any(),U(0,22));
  /* a thumb never just leaves. While it lifts, the spot it touches slips: mostly on towards its tip, sometimes some other way */
  const slip=()=>{const d=Math.min(48,slipping*Math.exp(.65*G())),a=rnd()<.6?UP+G()*.5:any(),c=U(.6,1);return[U(25,65)*c,...V(a,d/jerk(c)),c]},out=(a,D,t,c=1)=>[t*c,...V(a,D),c],even=(ms,a,d)=>Array.from({length:8},()=>[ms/8,...V(a,d/8)]);
  return{not:{
    'walks up, lets go'(){const[x,y]=start();return[x,y,[out(up(),U(45,75),U(110,300)),[U(260,900),...V(any(),U(0,8))],slip()]]},
    'walks some other way, lets go'(){const[x,y]=start();return[x,y,[out(any(),U(45,75),U(110,300)),[U(260,900),...V(any(),U(0,8))],slip()]]},
    'runs, lets go'(){const[x,y]=start();return[x,y,[out(up(),U(125,160),U(170,380)),[U(260,900),...V(any(),U(0,10))],slip()]]},
    'still pulls outward while it lets go'(){const[x,y]=start(),a=up(),ms=U(200,600);return[x,y,[out(a,U(45,70),U(110,300)),...even(ms,a,ms*U(.08,.3)),slip()]]},
    /* quick, but slower than a flick, and it doesn't stop before it lets go */
    'a quick push forward, still moving'(){const[x,y]=start();return[x,y,[[U(1,60),0,0],out(up(),U(50,130),U(150,300),U(.75,1))]]},
    'a quick push forward, lets go'(){const[x,y]=start();return[x,y,[out(up(),U(50,140),U(140,300)),[rnd()<.4?U(1,30):U(30,250),0,0],slip()]]},
    'steers around, lets go'(){const[x,y]=start();return[x,y,[1,2,3].map(()=>out(any(),U(12,55),U(200,450))).concat([out(any(),U(12,55),U(200,450),.6),slip()])]},
    'slides back to the middle, lets go'(){const a=any(),r=U(45,90);return[...V(a,r),[[U(200,600),0,0],out(a,-(r-U(-12,12)),U(140,320)),[U(0,300),0,0],slip()]]}},
  flick:{
    'comes down, flicks'(){const[x,y]=start(),a=any();return[x,y,[[U(1,60),0,0],out(a,U(55,150),U(50,125),U(.6,1))],a]},
    'a small one'(){const[x,y]=start(),a=any();return[x,y,[[U(1,60),0,0],out(a,U(38,60),U(50,120),U(.7,1))],a]},
    'was walking, flicks some other way'(){const b=any(),a=b+U(.8,5.48);return[...V(b,U(40,75)),[[U(200,900),...V(any(),U(0,8))],out(a,U(60,150),U(50,125),U(.6,1))],a]},
    'was walking, flicks straight on'(){const b=any(),a=b+U(-.5,.5);return[...V(b,U(40,70)),[[U(200,900),...V(any(),U(0,8))],out(a,U(60,130),U(50,125),U(.6,1))],a]},
    'rests a moment before it lets go'(){const[x,y]=start(),a=any();return[x,y,[[U(1,400),0,0],out(a,U(55,150),U(50,125)),[U(20,80),0,0]],a]},
    'out, back, lets go'(){const a=any(),D=U(70,150);return[...V(a,-U(0,20)),[[U(80,500),0,0],out(a,D,U(60,130)),[U(10,120),0,0],out(a,-D*.85,U(90,220))],a]}}}}
/* where the thumb is after t ms */
function where(x,y,parts,t){for(const[d,dx,dy,c=1]of parts){const u=t<=0?0:t>=d?c:t/d*c,j=u*u*u*(10-15*u+6*u*u);x+=dx*j;y+=dy*j;t-=d}return[x,y]}
/* <<< */
const src=fs.readFileSync(fs.existsSync(__dirname+'/flick.js')?__dirname+'/flick.js':__dirname+'/../page/flick.js','utf8'),make=new Function('T','DUEL','TUTOR','pad','cx','cy',src+';return{track,flung}');
/* what the page hears of it */
function hear([x,y,parts],fps,rnd){const end=parts.reduce((a,p)=>a+p[0],0),out=[[0,x,y]],f=1000/fps,shake=()=>rnd()*.8-.4;let l=out[0];for(let t=rnd()*f;t<end;t+=f){const s=Math.floor(t/16.67)*16.67;if(s<=l[0])continue;const p=where(x,y,parts,s);p[0]+=shake();p[1]+=shake();if(Math.hypot(p[0]-l[1],p[1]-l[2])>.8)out.push(l=[s,...p])}out.push([Math.max(l[0]+1,end+rnd()*8),...where(x,y,parts,end)]);return out}
function before(ev){const l=ev[ev.length-1],a=ev.find(q=>q[0]>=l[0]-100),t=Math.max(l[0]-a[0],8),x=l[1]-a[1],y=l[2]-a[2],d=Math.hypot(x,y);return a!==l&&d/t>=1.3&&d>T.R*.35?{x:x/d,y:y/d}:null}
function now(ev,on,fps){const pad={samples:[],f:1000/fps,x:0,y:0},F=make(T,{on,left:0},{},pad,0,0);for(const[t,x,y]of ev){F.track(x,y,t+1000);pad.x=x;pad.y=y}return F.flung(ev[ev.length-1][0]+1000)}
console.log(`needed: ${V} px/ms and ${FAR} px. A thumb slips about ${SLIP} px while it lifts, 1 in 20 more than ${Math.round(SLIP*2.91)}\n${' '.repeat(52)}before         now, in a fight     now, walking`);
for(const g of['not','flick'])for(const n in thumbs(Math.random,0)[g]){const row=[];for(const[how,w]of[[ev=>before(ev),15],[(ev,f)=>now(ev,true,f),20],[(ev,f)=>now(ev,false,f),0]])row.push([60,30,20].map(fps=>{const rnd=mix(99),K=thumbs(rnd,SLIP);let a=0,b=0,N=3000;for(let i=0;i<N;i++){const p=K[g][n](),r=how(hear(p,fps,rnd),fps);if(r){a++;if(p[3]!==undefined&&r.x*Math.cos(p[3])+r.y*Math.sin(p[3])<.8)b++}}return Math.round(a/N*100)+(b/N>.004?`(${Math.round(b/N*100)})`:'')}).join('/').padEnd(w));console.log(((g==='not'?'no flick: ':'FLICK:    ')+n).padEnd(52)+row.join(''))}
