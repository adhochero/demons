# every page of the grimoire, and a page in the middle of turning
import os
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
import asyncio,sys
sys.path.insert(0,ROOT+'/tests')
from shots2 import session
P=sys.argv[1]
async def f(pg):
    e=pg.evaluate
    await e("()=>{document.getElementById('tip').style.display='none';G.sv.soot=12;G.go(.4,-7.9,40)}")
    await pg.click('#bookb');await pg.wait_for_timeout(500);await pg.screenshot(path='/tmp/g_none.png',clip=dict(x=0,y=250,width=390,height=440))
    await e("()=>{G.sv.bound=['imp','fire','snake','storm','hexer','dark','spider','knife','brute','boss'];G.summon('storm');G.run(30);G.draw()}")
    await pg.click('#bookb');await pg.click('#bookb');await pg.wait_for_timeout(500)
    for k in ['imp','fire','snake','storm','hexer','dark','spider','knife','brute','boss']:
        t=await e("(k)=>{const t=performance.now();const b=document.querySelector('.tab[data-k='+k+']');b.click();return performance.now()-t}",k);await pg.wait_for_timeout(600);print(k,round(t),end=' ');await pg.screenshot(path=f'/tmp/g_{k}.png',clip=dict(x=0,y=250,width=390,height=440))
    await e("()=>document.querySelector('.tab[data-k=fire]').click()");await pg.wait_for_timeout(120)
    await e("()=>{const a=document.getElementById('leaf').getAnimations()[0];if(a){a.pause();a.currentTime=150}}");await pg.screenshot(path='/tmp/g_turn1.png',clip=dict(x=0,y=250,width=390,height=440))
    await e("()=>{const a=document.getElementById('leaf').getAnimations()[0];if(a){a.currentTime=270}}");await pg.screenshot(path='/tmp/g_turn2.png',clip=dict(x=0,y=250,width=390,height=440));print()
asyncio.run(session(P,f,390,844,2))
