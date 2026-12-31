# the way from the village to her door, every two metres, for the people who come to see her. python3 lane.py page.html -> tale/lane.txt. Has to run again when the world around it changes (calls_test.py says so)
import os
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
import os,sys,json;os.environ.setdefault('KNOWS_CH','12');sys.path.insert(0,ROOT+'/tests')
import tl
async def fn(pg):
    l=await pg.evaluate("""()=>{const n=G.TOWN.N.w3,l=G.TRAIL.way(n.x,n.z,-89.55,-88.15);const[a,b]=G.at(1,0),[c,d]=G.at(0,1);return l.map(p=>[+(p.x*a+p.z*b).toFixed(1),+(p.x*c+p.z*d).toFixed(1)])}""")
    n=sum(((a[0]-b[0])**2+(a[1]-b[1])**2)**.5 for a,b in zip(l,l[1:]));print(len(l),'points,',round(n),'m');print(l)
    if len(sys.argv)<3:open(ROOT+'/page/tale/lane.txt','w').write(' '.join('%g,%g'%tuple(p) for p in l))
tl.go(sys.argv[1],fn,390,780,.3)
