# lets her run about at random, rolling, fighting and going through doors, and watches for anything that shouldn't happen
import os
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
import asyncio,sys,json
sys.path.insert(0,ROOT+'/tests')
from shots2 import session
JS="""([r0,f0,secs,sd])=>{let s=sd;const R=()=>(s=(s*16807)%2147483647)/2147483647,o={nan:0,wet:0,out:0,deep:0,rooms:0,max:0,far:0,fights:0};let a=R()*6.283,hold=0,room=G.room;if(r0===null)G.goHome();else{const[x,z]=G.at(r0,f0);G.goOut(x,z,.8)}const p=G.P.position,x0=p.x,z0=p.z;G.sv.bound=[];
 for(let i=0;i<secs*60;i++){if(hold--<=0){a+=(R()-.5)*2.4;hold=20+R()*90}const T=G.T.R,fast=R()<.995;G.pad.id=1;G.pad.mode=i%600<420?'sprint':'walk';G.pad.x=Math.cos(a)*T*(G.pad.mode==='sprint'?1.6:1);G.pad.y=Math.sin(a)*T*(G.pad.mode==='sprint'?1.6:1);G.st.v=100;if(R()<.01)G.startDodge(Math.cos(a),Math.sin(a));if(R()<.02)G.cast(Math.floor(R()*4));if(R()<.004&&G.demons.length){const d=G.demons[Math.floor(R()*G.demons.length)];if(Math.hypot(d.g.position.x-p.x,d.g.position.z-p.z)<15){G.target=d;o.fights++}}
  G.me.hp=Math.max(G.me.hp,30);G.run(1);if(!isFinite(p.x+p.y+p.z+G.camT.x+G.camT.y))o.nan++;if(G.room!==room){room=G.room;o.rooms++}
  if(!G.room){const w=G.art.waterAt(p.x,p.z),e=G.art.rimAt(p.x,p.z);if(w<-.15&&G.art.lift(p.x,p.z)<=0.01)o.wet++;if(w<-1&&G.art.lift(p.x,p.z)<=0.01)o.deep++;if(e<.6&&G.art.lift(p.x,p.z)<=0)o.out++}else{if(G.coven.room(p.x,p.z,G.up)<.02&&!G.climb)o.wet++}
  o.far=Math.max(o.far,Math.hypot(p.x-x0,p.z-z0));o.max=Math.max(o.max,G.demons.length)}
 G.pad.id=null;for(const d of G.demons)if(!isFinite(d.g.position.x))o.nan++;return o}"""
async def f(pg):
    for i,(r,ff) in enumerate(((None,None),(0,5),(-90,-90),(55,40),(-150,-72),(150,-25),(60,50),(-60,85),(-70,290),(147,255),(-180,200),(50,-128),(95,-108),(20,225),(180,120),(-20,60),(33,-60),(None,None))):
        print(r,ff,json.dumps(await pg.evaluate(JS,[r,ff,90,1000+i*77])))
asyncio.run(session(sys.argv[1],f,300,600,1))
