# the people she helps, again and again in a different order, with dice that can be thrown again. Stops when nothing has happened for a while, and says what it looks like then. python3 story_seeds.py page.html from to [part] [until chapter]
import os
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
import sys,json;sys.path.insert(0,ROOT+'/tests')
import tl
page,a,b=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]);part=int(sys.argv[4]) if len(sys.argv)>4 else 5;goal=int(sys.argv[5]) if len(sys.argv)>5 else 7
async def fn(pg):
    ev=pg.evaluate;await ev("("+open(ROOT+'/tests/story_bot.js').read()+")()")
    for sd in range(a,b):
        await ev(f"(()=>{{let s={sd*7919+17};Math.random=()=>(s=s*16807%2147483647)/2147483647;G.bot.said&&G.bot.said.clear();G.bot.log.length=0;G.bot.asked={{}};G.TUTOR.tale.jump({part});G.run(60)}})()");last=None;same=0;t=0;L=[]
        while t<1500:
            r=await ev(f"[G.bot.run(15,()=>G.sv.ch>={goal}),G.bot.log.splice(0),G.TUTOR.oops.splice(0),G.sv.ch,G.sv.did.join(' '),G.MILL.state(),JSON.stringify(G.sv.bag)]");t+=r[0];L+=r[1]
            for o in r[2]:print('OOPS',o[:500])
            k=r[3:];same=same+1 if k==last else 0;last=k
            if r[0]<15:print(sd,'fine after %.0f s'%t,flush=True);break
            if same>=16:
                s=await ev("""(()=>{const P=G.P.position,R=G.at(1,0),F=G.at(0,1),rf=p=>[+(p.x*R[0]+p.z*R[1]).toFixed(1),+(p.x*F[0]+p.z*F[1]).toFixed(1)];return JSON.stringify({at:rf(P),room:G.room,nave:G.NAVE.in,mark:G.TRAIL.mark&&G.TRAIL.mark.n,aim:G.TUTOR.tale.aim,want:G.TUTOR.tale.want,busy:G.busy(),talk:G.TALK.on(),scene:G.SCENE.busy,brew:G.sv.brew,foes:G.demons.filter(d=>d.mad||d.stun||d.offer).map(d=>d.kind),war:G.demons.filter(d=>d.mad).length,hold:G.TUTOR.holds,signs:G.TOWN.folk.filter(p=>G.LINES.about(p)).map(p=>p.kind)})})()""")
                print(sd,'NOTHING HAPPENS after %.0f s'%t,k,s);print('    ',L[-6:],flush=True);break
tl.go(page,fn)
