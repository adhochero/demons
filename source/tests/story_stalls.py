# which moments of the story make the page wait: plays every part for a while and writes down every step that takes long. python3 story_stalls.py page.html [ms]
import os
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
import sys;sys.path.insert(0,ROOT+'/tests')
import tl
MS=float(sys.argv[2]) if len(sys.argv)>2 else 40
async def fn(pg):
    ev=pg.evaluate;await ev("("+open(ROOT+'/tests/story_bot.js').read()+")()");n=await ev("G.TUTOR.tale.PARTS.length")
    for p in ([int(v) for v in sys.argv[3].split(",")] if len(sys.argv)>3 else range(n)):
        r=await ev(f"(()=>{{G.bot.said.clear();G.bot.log.length=0;G.TUTOR.tale.jump({p});const l=[];for(let i=0;i<60*50;i++){{const a=performance.now();G.bot.step();const m=performance.now();G.run(1);const b=performance.now();if(b-m>{MS})l.push([+(i/60).toFixed(1),Math.round(b-m),G.trip?'dark':'',(G.bot.log[G.bot.log.length-1]||['',''])[1].slice(0,36)])}}return l}})()")
        print(p,await ev(f"G.TUTOR.tale.PARTS[{p}][0]"),r,flush=True)
    print(await ev("G.TUTOR.oops"))
tl.go(sys.argv[1],fn)
