# is it true that they leave you alone on the roads? Follows the lights from place to place all over the country, walking and running, with everybody berserk as on the first day,
# and counts who goes for her, and where. python3 roads.py page.html
import os
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
import asyncio,sys
sys.path.insert(0,ROOT+'/tests')
import shots2
shots2.HOOK=shots2.HOOK.replace("window.G={","window.G={berserk,",1)
P=dict(docks=(52,-128),village=(6,-3),coven=(-88,-91),mill=(-43,79),farm=(153,-26),show=(98,-100),meadow=(124,62),marsh=(-150,-64),berries=(-92,12),forest=(-140,85),stones=(-184,196),ember=(8,222),house=(150,262),falls=(-45,272),fields=(20,190),gorge=(84,156))
JS="""([a,b,fast])=>{const p=G.P.position,rf=(x,z)=>[x*.70711-z*.70711,-.70711*(x+z)].map(v=>+v.toFixed(0)).join();G.first('imp');G.alone();G.goOut(...G.at(...a),.8);G.run(40);G.TRAIL.set(b[0],b[1],'x');const D=G.TRAIL.dbg(),o=[];let t=0,off=0,way=0,was=new Set(),near=99,seen=new Set();
 while(G.TRAIL.mark&&t<14400){const q=D.pieces(D.land,G.TRAIL.dbg().steps,D.NR,D.NF,D.cellOf,D.spot,p.x,p.z,6,G.TRAIL.goal);if(q&&q.length>1)PLAY.steer(q[1][0],q[1][1],fast);G.st.v=100;G.me.hp=100;const x=p.x,z=p.z;G.run(1);t++;way+=Math.hypot(p.x-x,p.z-z);if(G.art.pathAt(p.x,p.z)>.45)off+=Math.hypot(p.x-x,p.z-z);
  for(const d of G.demons){if(d.fear&&!d.stun){const l=Math.hypot(d.g.position.x-p.x,d.g.position.z-p.z);if(l<13)seen.add(d.mind.h);near=Math.min(near,l)}if(d.mad&&!d.stun&&!was.has(d)){was.add(d);o.push(d.kind+' '+Math.hypot(d.g.position.x-p.x,d.g.position.z-p.z).toFixed(1)+' m from her, '+Math.hypot(d.g.position.x-d.mind.den.x,d.g.position.z-d.mind.den.z).toFixed(1)+' m from its spot, at '+rf(p.x,p.z)+' road '+G.art.pathAt(p.x,p.z).toFixed(2));d.mad=false;d.mind.rest=30}}}
 PLAY.stop();return{t:t/60,way,off,o,near,seen:seen.size,there:!G.TRAIL.mark}}"""
async def f(pg):
    e=pg.evaluate;await e(open(ROOT+'/tests/play.js').read());n=list(P);tot=way=off=met=0
    for fast in(False,True):
        for i,a in enumerate(n):
            for b in(n[(i+1)%len(n)],n[(i+5)%len(n)]):
                r=await e(JS,[P[a],P[b],fast]);tot+=len(r['o']);way+=r['way'];off+=r['off'];met+=r['seen']
                if r['o'] or not r['there']:print('  ',a,'to',b,'running' if fast else 'walking','%.0f m'%r['way'],r['o'],'' if r['there'] else 'NEVER GOT THERE',flush=True)
    print('%.1f km along the lights, %.0f%% of it off the roads, past %d berserk ones less than 13 m away: %d of them attacked'%(way/1000,100*off/way,met,tot))
asyncio.run(shots2.session(sys.argv[1],f,390,844,.25))
