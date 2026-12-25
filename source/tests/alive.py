# how alive does the country feel? Walks and runs all over it, counts how often a devil is in sight, and walks through every home to see whether whoever lives there shows itself.
# python3 alive.py page.html
import os
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
import asyncio,sys
sys.path.insert(0,ROOT+'/tests')
from shots2 import session
LEGS=[[(-90,-80),(-114,-15)],[(-114,-15),(-140,85)],[(-140,85),(-184,196)],[(-184,196),(-60,222)],[(-60,222),(8,222)],[(8,222),(12,130)],[(12,130),(-12,75)],[(75,20),(124,60)],[(124,60),(165,118)],[(165,118),(150,196)],[(150,196),(147,256)],[(104,240),(20,225)],[(124,60),(156,0)],[(134,-35),(98,-100)],[(60,-112),(33,-88)],[(33,-88),(5,-55)],[(33,-88),(-40,-88)],[(-95,-90),(-160,-65)],[(-160,-65),(-92,12)],[(60,60),(96,150)],[(96,150),(20,190)],[(-20,250),(60,260)]]
JS="""()=>{window.ALIVE=(a,b,fast,seed,who)=>{const V=new G.THREE.Vector3(),p=G.P.position,[x,z]=G.at(a[0],a[1]);G.goOut(x,z,.8);for(let i=0;i<seed;i++)Math.random();G.run(20+seed*7);G.TRAIL.set(b[0],b[1],'x');const D=G.TRAIL.dbg(),K={};let t=0,n=0,s=0,none=0,longest=0,sum=0,most=0;
 while(G.TRAIL.mark&&t<7200){const q=D.pieces(D.land,D.steps,D.NR,D.NF,D.cellOf,D.spot,p.x,p.z,6,G.TRAIL.goal);if(q&&q.length>1)PLAY.steer(q[1][0],q[1][1],fast);G.st.v=100;G.me.hp=100;G.run(1);t++;if(t%6)continue;
  let k=0;for(const d of who===undefined?G.demons:G.WILD.mates(G.packs[who])){if(d.dead||!d.g.visible)continue;const e=d.g.position;V.set(e.x,.7,e.z).project(G.cam);if(Math.abs(V.x)<.96&&V.y<.86&&V.y>-.9){k++;K[d.kind]=(K[d.kind]||0)+1}}
  n++;sum+=k;most=Math.max(most,k);if(k){s++;none=0}else{none+=.1;longest=Math.max(longest,none)}}PLAY.stop();return[n,s,sum,most,longest,K]}}"""
async def main(page,name,w,h):
    async def f(pg):
        e=pg.evaluate;await e(open(ROOT+'/tests/play.js').read());await e(JS);print(name)
        for fast in(False,True):
            n=s=u=most=0;L=[];K={}
            for seed in(1,2,3):
                for a,b in LEGS:
                    q=await e("a=>ALIVE(...a)",[a,b,fast,seed]);n+=q[0];s+=q[1];u+=q[2];most=max(most,q[3]);L.append(q[4])
                    for k,v in q[5].items():K[k]=K.get(k,0)+v
            L.sort();print('  %-7s a devil in sight %2.0f%% of the way, %.2f on average, %d at most. Longest without any: %.0f s on half of the ways, %.0f s at worst.'%('running' if fast else 'walking',100*s/n,u/n,most,L[len(L)//2],L[-1]),', '.join('%s %.0f%%'%(k,100*v/n) for k,v in sorted(K.items(),key=lambda e:-e[1])),flush=True)
        H=await e("G.packs.map(g=>[.70711*(g.x-g.z),-.70711*(g.x+g.z)])");ok=all_=0;bad={}
        for i,(r,F) in enumerate(H):
            for x,y in((0,1),(1,0),(0,-1),(-1,0)):
                q=await e("a=>ALIVE(...a)",[[r-x*24,F-y*24],[r+x*12,F+y*12],False,1,i]);all_+=1;ok+=q[1]>=15
                if q[1]<15:bad[i]=bad.get(i,0)+1
        print('  walking through a home, she sees who lives there %.0f%% of the time.'%(100*ok/all_),'Shy ones:',sorted(bad.items(),key=lambda e:-e[1])[:6],flush=True)
    await session(page,f,w,h,.4)
for a in(('a phone held upright',390,844),('a window',1100,800)):asyncio.run(main(sys.argv[1],*a))
