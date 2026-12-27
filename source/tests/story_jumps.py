import os
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
import sys;sys.path.insert(0,ROOT+'/tests')
import tl
async def fn(pg):
    n=await pg.evaluate("G.TUTOR.tale.PARTS.length");print('parts',n)
    for i in range(n):
        await pg.evaluate(f"G.TUTOR.tale.jump({i});G.run(150)")
        r=await pg.evaluate(tl.BASE);print(i,await pg.evaluate(f"G.TUTOR.tale.PARTS[{i}][0]"),{k:v for k,v in r.items() if v and k not in('did',)})
        await pg.evaluate("G.TUTOR.oops.length=0")
tl.go('/tmp/st1.html',fn)
