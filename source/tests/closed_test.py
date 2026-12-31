# the page is closed in the middle of one of the big quests and opened again: it goes on. python3 closed_test.py page.html [22,27] [8,25,45]
import os
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
import sys,json;sys.path.insert(0,ROOT+'/tests')
import os;os.environ.setdefault('KNOWS_CH','6')
import tl,shots2
bad=[]
RUNS=[(22,'hand',80,[2,8,16]),(23,'bear',260,[12,40,62]),(24,'sled',220,[12,30,48]),(25,'wood',220,[12,30]),(26,'laughed',420,[10,45,75,100]),(27,'show',420,[10,45,75,100]),(28,'marshAsk',200,[4]),(29,'marsh',420,[12,40,60,68])]
ONLY=[int(v) for v in sys.argv[2].split(',')] if len(sys.argv)>2 and sys.argv[2]!='-' else None
AT=[float(v) for v in sys.argv[3].split(',')] if len(sys.argv)>3 else None
if ONLY:RUNS=[q for q in RUNS if q[0] in ONLY]
BOT="("+open(ROOT+'/tests/story_bot.js').read()+")()"
async def fn(pg):
    ev=pg.evaluate;await ev(BOT)
    for i,u,s,at in RUNS:
        for T in AT or at:
            await ev("""(i)=>{const B=G.bot;G.TUTOR.tale.jump(i);const c=G.TUTOR.tale.PARTS[i][1];G.sv.ch=-1;let k=0;while(G.sv.ch!==c&&k++<400)G.run(1);G.JOBS.s.rest=1e7;G.sv.jobs=[];B.log.splice(0);B.said.clear();B.t=0;G.TUTOR.oops.splice(0);G.sv.time=0}""",i)
            a=await ev("""([u,T])=>{const B=G.bot;B.run(T,()=>G.sv.did.includes(u)&&!G.TUTOR.tale.acts);const p=G.P.position,R=G.at(1,0),F=G.at(0,1);const r=[G.sv.did.includes(u),G.sv.did.slice(-2).join(' '),[+(p.x*R[0]+p.z*R[1]).toFixed(0),+(p.x*F[0]+p.z*F[1]).toFixed(0)],G.TUTOR.tale.acts,G.TALK.on(),G.sv.ch];window.dispatchEvent(new Event('pagehide'));return r}""",[u,T])
            if a[0]:print('  -',i,u,T,'done before that');continue
            await pg.reload();await pg.wait_for_function("()=>window.G&&G.TUTOR");await ev(BOT)
            b=await ev("""()=>{const p=G.P.position,R=G.at(1,0),F=G.at(0,1);G.run(30);G.JOBS.s.rest=1e7;return[G.sv.ch,G.sv.did.slice(-2).join(' '),!!G.room,[+(p.x*R[0]+p.z*R[1]).toFixed(0),+(p.x*F[0]+p.z*F[1]).toFixed(0)]]}""")
            r=await ev("([u,s])=>{const t=G.bot.run(s,()=>G.sv.did.includes(u)&&!G.TUTOR.tale.acts);return[t<s,+t.toFixed(0),G.bot.log.splice(0).filter(l=>/STUCK|EMPTY/.test(l[1])).slice(0,3),G.TUTOR.oops.splice(0).map(o=>o.slice(0,500)),G.sv.did.slice(-3),G.TUTOR.tale.aim]}",[u,s])
            ok=r[0] and not r[3] and not any('EMPTY' in l[1] for l in r[2]);print('ok ' if ok else 'BAD',i,u,'closed after',T,a[1:],'->',b,'->',r[1],'s',r[2],r[3][:1],'' if ok else r[4:],flush=True)
            if not ok:bad.append((i,u,T))
    print('ALL FINE' if not bad else 'BAD %s'%bad)
tl.go(sys.argv[1],fn,390,780,1)
