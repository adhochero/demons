# pictures for the design doc: three phones, the map alone, and the whole coven
import os
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
import asyncio,sys,base64
sys.path.insert(0,ROOT+'/tests')
from shots2 import session
P=sys.argv[1]
async def phones(pg):
    e=pg.evaluate;s=lambda n:pg.screenshot(path=f'/tmp/dp_{n}.png')
    await e("()=>{document.getElementById('tip').style.display='none';G.sv.bound=['imp','fire','snake','storm','hexer','dark'];G.sv.soot=28;G.summon('storm');G.go(-119-3.2,-8-3.6,30);const d=G.demons.find(d=>d.kind==='brute');G.target=d;d.mad=true;d.wait=0;G.me.hp=78;G.me.mp=62;G.st.v=70;for(let i=0;i<260&&!d.wind;i++)G.run(1);G.run(26);document.getElementById('where').textContent=G.placeAt();G.draw()}");await s('fight')
    await e("()=>{G.target=null;G.go(.4,-7.9,60);G.run(40);G.draw()}");await pg.click('#mapb');await pg.wait_for_timeout(800);await s('map')
    d=await e("()=>{const c=document.createElement('canvas');CHART_.draw(c,3.4);return c.toDataURL('image/png')}".replace('CHART_','G.CHART'));open('/tmp/dp_chart.png','wb').write(base64.b64decode(d.split(',')[1]))
    await pg.click('#bookb');await pg.wait_for_timeout(700);await pg.click('.tab[data-k=dark]');await pg.wait_for_timeout(900);await s('book')
async def room(pg):
    e=pg.evaluate
    await e("()=>{for(const i of['tip','bars','kit','pad','vig'])document.getElementById(i).style.display='none';G.sv.bound=['imp','fire','snake','storm','hexer','dark'];G.sv.active=null;G.in(.95,1.75,0,60,.75)}")
    await e("""()=>{const T=G.THREE,t=.64,y=Math.PI/4,d=new T.Vector3(Math.sin(y)*Math.cos(t),Math.sin(t),Math.cos(y)*Math.cos(t)),c=new T.OrthographicCamera(-8.5,8.5,8.5*1440/1400,-8.5*1440/1400,.1,200),m=new T.Vector3(.95-.45,3.35,.6+.45);c.position.copy(m).addScaledVector(d,60);c.lookAt(m);c.updateMatrixWorld();G.art.EDGE.uRes.value.set(2600,2600);G.renderer.render(G.scene,c)}""");await pg.screenshot(path='/tmp/dp_coven.png')
async def main():
    await session(P,phones,390,844,2);await session(P,room,1400,1440,1.4)
asyncio.run(main())
