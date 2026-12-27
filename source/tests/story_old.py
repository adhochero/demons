# somebody who has played before there was a story, with every familiar already: can they still play all of it? python3 story_old.py page.html [secs]
import os
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
import sys,json;sys.path.insert(0,ROOT+'/tests')
import tl
page=sys.argv[1];secs=float(sys.argv[2]) if len(sys.argv)>2 else 1500
SAVE=dict(bound=['imp','brute','hexer','fire','dark','snake','spider','knife','storm','boss'],active='imp',mill=4,scarf=1,tut=99,road=0,know=['stick','run','roll','stam','heart','mana','s0','s1','s2','s3','map','book','smoke','circle','hide','call','read','home','priest'],free=[],seen=[],vow=None)
async def fn(pg):
    print(await pg.evaluate("JSON.stringify([G.sv,G.room])"))
    await pg.evaluate("("+open(ROOT+'/tests/story_bot.js').read()+")()")
    left=secs
    while left>0:
        r=await pg.evaluate("[G.bot.run(20,()=>G.sv.ch>11&&G.sv.did.includes('end')),G.bot.log.splice(0),G.TUTOR.oops.splice(0),G.sv.ch,G.sv.did.slice(-3)]")
        for t,l in r[1]:print('%6.1f  %s'%(t,l),flush=True)
        for o in r[2]:print('OOPS',o[:700],flush=True)
        left-=20
        if r[0]<20:break
    b=await pg.evaluate(tl.BASE);print({k:v for k,v in b.items() if v})
tl.go(page,fn,init="if(!localStorage.getItem('demons-save'))localStorage.setItem('demons-save',%r)"%json.dumps(SAVE))
