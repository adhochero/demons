import os
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
import asyncio,sys
sys.path.insert(0,ROOT+'/tests')
from shots2 import session
P=sys.argv[1]
async def one(w,h,d,n):
    async def f(pg):
        e=pg.evaluate;s=lambda q:pg.screenshot(path=f'/tmp/z_{n}_{q}.jpg',type='jpeg',quality=88)
        await e("()=>{G.sv.bound=['imp','fire','snake','storm','hexer','dark','spider','knife','brute','boss'];G.sv.soot=128;G.summon('storm');G.go(147,257,40);G.run(20);G.draw()}");await pg.wait_for_timeout(200);await s('hud')
        await pg.click('#mapb');await pg.wait_for_timeout(600);await s('map');await pg.click('#bookb');await pg.wait_for_timeout(600);await s('book')
    await session(P,f,w,h,d)
async def main():
    for a in((360,640,2,'small'),(844,390,2,'land'),(667,375,2,'land8'),(820,1180,1,'pad'),(1280,800,1,'desk')):await one(*a)
asyncio.run(main())
