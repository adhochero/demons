import os
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
import asyncio,sys,json
sys.path.insert(0,ROOT+'/tests')
from shots2 import session
async def f(pg):
    e=pg.evaluate;await e(open(ROOT+'/tests/play.js').read())
    # thumb held the same way all along, diagonally at the door: must not bounce back out
    print(await e("()=>{G.goOut();G.run(5);const log=[];let r=G.room;const R=G.T.R;G.pad.id=1;G.pad.mode='walk';for(let i=0;i<600;i++){const w=[-.75,-.66];G.pad.x=(w[0]-w[1])*.70711*R;G.pad.y=(w[0]+w[1])*.70711*R;G.run(1);if(G.room!==r){log.push([+(i/60).toFixed(1),G.room?'in':'out']);r=G.room}}PLAY.stop();return[log,G.P.position.toArray().map(v=>+v.toFixed(2))]}"))
    # let go, push at the door again: out
    print(await e("()=>{G.run(10);const r=PLAY.go([[-2.55,4.3],[-2.55,2]]);G.run(50);return[r,G.room]}"))
    # knocked down out in the meadow: wakes up at home
    print(await e("()=>{G.go(130,30,30);G.me.hp=1;const at=G.P.position,q=d=>Math.hypot(d.g.position.x-at.x,d.g.position.z-at.z),d=G.demons.filter(d=>d.kind==='storm').sort((a,b)=>q(a)-q(b))[0];at.x=d.home.x+5;at.z=d.home.z+5;d.mad=true;G.target=d;let t=0;while(!G.room&&t<30){G.run(1);t+=1/60}G.run(40);return[+t.toFixed(1),G.room,G.me.hp,G.me.down,G.P.position.toArray(),G.demons.length,d.mad]}"))
    # beat one, bind it, and find it at home
    print(await e("()=>{G.sv.bound=[];G.summon(null);G.go(-131,-70,30);const p=G.P.position,q=d=>Math.hypot(d.g.position.x-p.x,d.g.position.z-p.z),d=G.demons.filter(d=>d.kind==='snake').sort((a,b)=>q(a)-q(b))[0];p.x=d.g.position.x+3;p.z=d.g.position.z;G.run(2);G.target=d;G.harm(d,999);G.run(5);G.choose(true,d);G.run(70);const a=[...G.sv.bound];const pet=G.pet&&G.pet.kind;G.summon(null);G.goHome();G.run(5);return[a,pet,G.guests.map(o=>[o.kind,o.g.position.toArray(),o.g.visible])]}"))
    await e("()=>{G.sv.bound=['imp','fire','snake','storm','hexer','dark','spider','knife','brute','boss'];G.goHome(6.35,.4,0,.8);G.run(60);document.getElementById('tip').style.display='none';G.draw()}");await pg.screenshot(path='/tmp/g_cel.png')
    await e("()=>{G.goHome(-1.2,-3.5,1,.8);G.run(60);G.draw()}");await pg.screenshot(path='/tmp/g_gal.png')
asyncio.run(session(sys.argv[1],f,414,896,1.5))
