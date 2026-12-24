# sprints along the roads and watches: is the ground always there, does she get stuck, how long does a frame's work take
import os
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
import asyncio,sys,json
sys.path.insert(0,ROOT+'/tests')
from shots2 import session
o=json.load(open(ROOT+'/page/cook.json'));R=o['roads'];pts=lambda n,rev=False:(R[n][1:][::-1] if rev else R[n][1:])
TOUR=pts('shore',True)+pts('south',True)[1:]+[[0,-30],[.6,-12],[3,6],[14,2],[27,-10]]+pts('east')[1:]+pts('farmUp')+pts('meadow',True)+[[24,12]]
TOUR2=pts('north')+pts('heath')+pts('ruins')
JS="""(T)=>{const W=G.at,out={miss:0,stuck:[],ms:[],slow:0,t:0,places:[],tris:0};let last='';G.st.v=100;
 const[x0,z0]=W(...T[0]);G.goOut(x0,z0,.8);G.run(2);
 for(const[r,f]of T.slice(1)){const[x,z]=W(r,f);let t=0;while(t<25){G.st.v=100;G.me.hp=100;const q=PLAY.steer(x,z,true);if(q<1.6)break;const a=performance.now();G.run(1);const d=performance.now()-a;out.ms.push(d);t+=1/60;out.t+=1/60;
   if(out.ms.length%10===0){const pr=G.P.position.x*.70711-G.P.position.z*.70711,pf=-(G.P.position.x+G.P.position.z)*.70711;for(const[a,b]of[[-6,-14],[6,-14],[-6,15],[6,15],[0,0]]){const i=Math.floor((pr+a+264)/8),j=Math.floor((pf+b+200)/8);if(!G.art.patches.has(j*66+i))out.miss++}const n=G.placeAt();if(n!==last)out.places.push(last=n)}
   if(G.room){out.stuck.push(['went inside at',r,f]);return out}}
  if(t>=25)out.stuck.push([r,f,G.P.position.toArray().map(v=>+v.toFixed(1)).join()])}
 PLAY.stop();const m=out.ms.slice().sort((a,b)=>a-b);out.p50=+m[m.length>>1].toFixed(2);out.p99=+m[Math.floor(m.length*.99)].toFixed(1);out.max=+m[m.length-1].toFixed(1);out.over8=m.filter(v=>v>8).length;out.n=m.length;delete out.ms;return out}"""
async def f(pg):
    await pg.evaluate(open(ROOT+'/tests/play.js').read())
    for t in(TOUR,TOUR2):print(json.dumps(await pg.evaluate(JS,t)))
asyncio.run(session(sys.argv[1],f,414,896,1))
