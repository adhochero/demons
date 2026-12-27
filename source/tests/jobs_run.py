# the middle of the story with everybody who needs something, told line by line. python3 jobs_run.py page.html seed part until [quiet]
import os
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
import sys,json;sys.path.insert(0,ROOT+'/tests')
import tl
page,sd,part,goal=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]),int(sys.argv[4]);quiet=len(sys.argv)>5
async def fn(pg):
    ev=pg.evaluate;await ev("("+open(ROOT+'/tests/story_bot.js').read()+")()")
    await ev(f"(()=>{{let s={sd*7919+17};Math.random=()=>(s=s*16807%2147483647)/2147483647;G.TUTOR.tale.jump({part});G.run(60)}})()");last=None;same=0;t=0
    while t<4200:
        r=await ev(f"[G.bot.run(10,()=>G.sv.ch>={goal}),G.bot.log.splice(0),G.TUTOR.oops.splice(0),G.sv.ch,G.sv.did.join(' '),G.MILL.state(),JSON.stringify(G.sv.bag),G.sv.cures,JSON.stringify(G.sv.jobs.map(j=>[G.JOBS.job(j).w,G.JOBS.job(j).k,j.st,j.door]))]");t+=r[0]
        if not quiet:
            for a,l in r[1]:print('  %6.1f  %s'%(a,l))
        else:
            for a,l in r[1]:
                if 'STUCK' in l:print('  %6.1f  %s'%(a,l))
        for o in r[2]:print('OOPS',o[:700])
        k=r[3:]
        if k!=last:print('%5.0f'%t,'ch',r[3],r[4][-40:],'| mill',r[5],'| bag',r[6],'| helped',r[7],r[8],flush=True)
        same=same+1 if k==last else 0;last=k
        if r[0]<10:print('there after %.0f s'%t);break
        if same>=24:
            s=await ev("""(()=>{const P=G.P.position,R=G.at(1,0),F=G.at(0,1),rf=p=>[+(p.x*R[0]+p.z*R[1]).toFixed(1),+(p.x*F[0]+p.z*F[1]).toFixed(1)];return JSON.stringify({at:rf(P),room:G.room,nave:G.NAVE.in,mark:G.TRAIL.mark,aim:G.TUTOR.tale.aim,want:G.TUTOR.wants(),busy:G.busy(),talk:G.TALK.on(),scene:G.SCENE.busy,brew:G.sv.brew,rest:G.JOBS.s.rest,miss:G.BAG.missing(),unread:G.JOBS.unread(),crew:Object.keys(G.TUTOR.crew),foes:G.demons.filter(d=>d.mad||d.stun||d.offer).map(d=>d.kind),hold:G.TUTOR.holds})})()""")
            print('NOTHING HAPPENS after %.0f s'%t,s);break
tl.go(page,fn)
