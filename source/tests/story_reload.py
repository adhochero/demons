# every part of the story, closed right after it has begun and opened again. python3 story_reload.py page.html
import os
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
import sys;sys.path.insert(0,ROOT+'/tests')
import tl
async def fn(pg):
    n=await pg.evaluate("G.TUTOR.tale.PARTS.length")
    for i in range(n):
        await pg.evaluate(f"G.TUTOR.tale.jump({i});G.run(200)")
        a=await pg.evaluate("[G.sv.ch,G.sv.did.length,G.TUTOR.oops.length]")
        await pg.reload();await pg.wait_for_function("!!(window.G&&G.run)",timeout=60000)
        await pg.evaluate("G.run(260)");r=await pg.evaluate(tl.BASE)
        print(i,await pg.evaluate(f"G.TUTOR.tale.PARTS[{i}][0]"),a,'->',{k:v for k,v in r.items() if v and k in('ch','bag','brew','oops','room','nave','mark','tip','shout','talks')},await pg.evaluate("G.TUTOR.tale.aim&&G.TUTOR.tale.aim[2]"))
tl.go(sys.argv[1],fn)
