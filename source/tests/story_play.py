import os
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
import sys,json;sys.path.insert(0,ROOT+'/tests')
import tl
page,part,secs=sys.argv[1],int(sys.argv[2]),float(sys.argv[3])
stop=sys.argv[4] if len(sys.argv)>4 else 'null'
async def fn(pg):
    await pg.evaluate("("+open(ROOT+'/tests/story_bot.js').read()+")()")
    await pg.evaluate(f"G.TUTOR.tale.jump({part});G.run(40)")
    left=secs
    while left>0:
        r=await pg.evaluate(f"[G.bot.run({min(20,left)},{stop}),G.bot.log.splice(0),G.TUTOR.oops.splice(0),G.sv.ch,G.sv.did.slice(-3)]")
        for t,l in r[1]:print('%6.1f  %s'%(t,l))
        for o in r[2]:print('OOPS',o[:700])
        left-=20
        if r[0]<20 and stop!='null':break
    b=await pg.evaluate(tl.BASE);print({k:v for k,v in b.items() if v})
tl.go(page,fn)
