# the three big quests, his two books and the priest, played by the test player: from the beginning, and picked up again in the middle after the page was closed. python3 past_test.py page.html
import os
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
import sys,json;sys.path.insert(0,ROOT+'/tests')
import os;os.environ.setdefault('KNOWS_CH','6')
import tl,shots2
bad=[]
#        from    until     seconds
RUNS=[(22,'hand',60),(23,'bear',160),(24,'sled',110),(25,'wood',110),(26,'laughed',220),(27,'laughed',150),(27,'show',220),(28,'marshAsk',80),(29,'marsh',200)]
# picked up in the middle: which flags are there already, where she is, what has to come next
MID=[(24,['bear'],[-90,12],'sled',150),(25,[],[-40,14],'wood',110),(27,['laughed'],[60,-60],'show',80),(28,['marshAsk','shed'],[-120,-20],'marsh',80),(27,['laughed','show'],[4,-6],'asked',80)]
ONLY=[int(v) for v in sys.argv[2].split(',')] if len(sys.argv)>2 else None
if ONLY:RUNS=[q for q in RUNS if q[0] in ONLY];MID=[q for q in MID if q[0] in ONLY]
async def fn(pg):
    ev=pg.evaluate;await ev("("+open(ROOT+'/tests/story_bot.js').read()+")()")
    async def start(i,did=(),at=None):
        await ev("""([i,did,at])=>{const B=G.bot;G.TUTOR.tale.jump(i);const c=G.TUTOR.tale.PARTS[i][1];G.sv.ch=-1;let k=0;while(G.sv.ch!==c&&k++<400)G.run(1);G.JOBS.s.rest=1e7;G.sv.jobs=[];for(const d of did)if(!G.sv.did.includes(d))G.sv.did.push(d);if(did.length)G.TUTOR.tale.halt();if(at){const[x,z]=G.at(...at);G.goOut(x,z,.8)}G.TUTOR.tale.again&&0;B.log.splice(0);B.said.clear();B.t=0;G.TUTOR.oops.splice(0)}""",[i,list(did),at])
    async def go(until,sec):
        r=await ev("([u,s])=>{const t=G.bot.run(s,()=>G.sv.did.includes(u)&&!G.TUTOR.tale.acts);return[t,G.sv.did.includes(u),G.bot.log.splice(0).filter(l=>/STUCK|EMPTY/.test(l[1])),G.TUTOR.oops.splice(0).map(o=>o.slice(0,500)),G.sv.did.slice(-3),G.TRAIL.mark&&G.TRAIL.mark.n,G.TUTOR.tale.aim]}",[until,sec]);return r
    for i,u,s in RUNS:
        await start(i);r=await go(u,s);ok=r[1] and not r[3] and not any('EMPTY' in l[1] for l in r[2]);print('ok ' if ok else 'BAD',i,u,'%.0f s'%r[0],r[2][:3],r[3][:1],r[4],r[5:] if not ok else '',flush=True)
        if not ok:bad.append((i,u))
    for i,d,at,u,s in MID:
        await start(i,d,at);r=await go(u,s);ok=r[1] and not r[3] and not any('EMPTY' in l[1] for l in r[2]);print('ok ' if ok else 'BAD','middle',i,d,'->',u,'%.0f s'%r[0],r[2][:3],r[3][:1],r[4],r[5:] if not ok else '',flush=True)
        if not ok:bad.append((i,d,u))
    print('ALL FINE' if not bad else 'BAD %s'%bad)
tl.go(sys.argv[1],fn,390,780,1)
