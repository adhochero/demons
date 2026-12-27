import os
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
import sys,json;sys.path.insert(0,ROOT+'/tests')
sys.argv=[sys.argv[0]]+sys.argv[1:]
import asyncio
page=sys.argv[1];part=int(sys.argv[2]) if len(sys.argv)>2 else 0
import begin_test as B, shots2
async def fn(pg):
    await B.start(pg,part)
    for k in range(40):
        d=await pg.evaluate("()=>{const r=ME.auto({max:20,stop:()=>!G.TUTOR.on});return[r,G.TUTOR.on,G.TUTOR.part,G.sv.ch]}")
        await B.flush(pg)
        if not d[1]:break
    print(d)
asyncio.run(shots2.session(page,fn,390,844,1,True,"localStorage.clear()"))
