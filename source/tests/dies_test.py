# she goes down in the middle of one of the big quests, at any moment: it always goes on afterwards. python3 dies_test.py page.html [22,27] [8,25,45]
import os
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
import sys,json;sys.path.insert(0,ROOT+'/tests')
import os;os.environ.setdefault('KNOWS_CH','6')
import tl,shots2
shots2.HOOK=shots2.HOOK.replace("window.G={","window.G={hurt,",1)
bad=[]
RUNS=[(23,'bear',320),(24,'sled',260),(25,'wood',260),(26,'laughed',420),(27,'show',420),(29,'marsh',420)]
ONLY=[int(v) for v in sys.argv[2].split(',')] if len(sys.argv)>2 and sys.argv[2]!='-' else None
AT=[int(v) for v in sys.argv[3].split(',')] if len(sys.argv)>3 else [6,20,40]
if ONLY:RUNS=[q for q in RUNS if q[0] in ONLY]
async def fn(pg):
    ev=pg.evaluate;await ev("("+open(ROOT+'/tests/story_bot.js').read()+")()")
    for i,u,s in RUNS:
        for T in AT:
            await ev("""(i)=>{const B=G.bot;G.TUTOR.tale.jump(i);const c=G.TUTOR.tale.PARTS[i][1];G.sv.ch=-1;let k=0;while(G.sv.ch!==c&&k++<400)G.run(1);G.JOBS.s.rest=1e7;G.sv.jobs=[];B.log.splice(0);B.said.clear();B.t=0;G.TUTOR.oops.splice(0);G.sv.time=0}""",i)
            r=await ev("""([u,s,T])=>{const B=G.bot,ok=()=>!G.TUTOR.tale.acts&&!G.trip&&!G.me.down&&!G.TALK.on()&&!G.TUTOR.holds&&!G.room;let a=B.run(T,()=>G.sv.did.includes(u)&&!G.TUTOR.tale.acts);if(G.sv.did.includes(u))return['too late'];a=T+B.run(30,ok);const rf=p=>{const R=G.at(1,0),F=G.at(0,1);return[+(p.x*R[0]+p.z*R[1]).toFixed(0),+(p.x*F[0]+p.z*F[1]).toFixed(0)]};const at=rf(G.P.position),foe=G.demons.filter(d=>d.mad&&!d.dead).map(d=>d.kind);G.me.ward=0;G.me.inv=0;G.hurt(9999);const down=G.me.down;const t=B.run(s,()=>G.sv.did.includes(u)&&!G.TUTOR.tale.acts);return[t<s,at,foe,+down.toFixed(1),+t.toFixed(0),B.log.splice(0).filter(l=>/STUCK|EMPTY/.test(l[1])).slice(0,3),G.TUTOR.oops.splice(0).map(o=>o.slice(0,500)),G.sv.did.slice(-3),G.TUTOR.tale.aim,rf(G.P.position)]}""",[u,s,T])
            if r[0]=='too late':print('  -',i,u,T,'done before that');continue
            ok=r[0] and not r[6] and r[3]>0 and not any('EMPTY' in l[1] for l in r[5]);print('ok ' if ok else 'BAD',i,u,'down after',T,'at',r[1],r[2],'%s s'%r[4],r[5],r[6][:1],'' if ok else r[7:],'' if r[3]>0 else 'NOT DOWN',flush=True)
            if not ok:bad.append((i,u,T))
    print('ALL FINE' if not bad else 'BAD %s'%bad)
tl.go(sys.argv[1],fn,390,780,1)
