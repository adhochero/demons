# something is in between a devil and her: does it get to her, and how fast? python3 blocked_test.py page [how many]
import os
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
import sys;sys.path.insert(0,ROOT+'/tests')
import tl
page=sys.argv[1];N=int(sys.argv[2]) if len(sys.argv)>2 else 40
JS="""([k,N])=>{let sd=77;const rnd=()=>(sd=sd*16807%2147483647)/2147483647,h=G.P.position,out=[];Math.random=rnd;const kill=()=>{for(let i=G.demons.length;i--;){G.scene.remove(G.demons[i].g);G.demons.splice(i,1)}G.teles.length=G.hits.length=G.shots.length=0};
 for(const q of G.haunts)q.back=1e12;
 for(let n=0,tries=0;n<N&&tries<9000;tries++){const[x,z]=G.at(-85+rnd()*200,-95+rnd()*190),a=rnd()*6.283,l=6+rnd()*4,X=x+Math.sin(a)*l,Z=z+Math.cos(a)*l;
  const w=G.TRAIL.around(X,Z,x,z);if(!w||w.length<1||w.length>3)continue;let c=Math.hypot(w[0][0]-X,w[0][1]-Z);for(let i=1;i<w.length;i++)c+=Math.hypot(w[i][0]-w[i-1][0],w[i][1]-w[i-1][1]);const e=w[w.length-1];c+=Math.hypot(e[0]-x,e[1]-z);if(c>l*2.2)continue;
  const free=(x,z,r)=>{const t={x,y:0,z};G.solid_(t,r);return Math.hypot(t.x-x,t.z-z)<.02};if(!free(x,z,.3)||!free(X,Z,.6))continue;
  kill();h.set(x,0,z);G.vel.set(0,0,0);Object.assign(G.me,{hp:100,mp:100,inv:9,ward:0,cast:0,down:0});G.spawn(k,99,X,Z);const d=G.demons[G.demons.length-1];d.home={x,z};d.mad=true;d.fear=1;d.easy=true;d.wait=.6;G.target=null;
  let t=0,near=99;for(;t<14;t+=1/60){h.set(x,h.y,z);G.me.hp=100;G.run(1);const p=d.g.position;near=Math.min(near,Math.hypot(p.x-h.x,p.z-h.z));if(near<d.k.near+1||!d.mad)break}
  n++;out.push([+t.toFixed(1),+near.toFixed(1),d.mad])}
 kill();return out}"""
import shots2
shots2.HOOK=shots2.HOOK.replace('window.G={','window.G={solid_:solid,',1)
async def fn(pg):
    ev=pg.evaluate;await ev("()=>{G.TUTOR.tale.jump(21);let n=0;while((G.room||n<200)&&n++<900)G.run(1);if(G.room){const[x,z]=G.at(0,-30);G.goOut(x,z,0)}G.run(60)}")
    for k in 'imp,hexer,knife,brute,fire,dark,snake,spider,storm,boss'.split(','):
        r=await ev(JS,[k,N]);ok=[t for t,n,m in r if t<13.9]
        print('%-7s %2d of %d get to her, after %.1f s on average, the slowest %.1f'%(k,len(ok),len(r),sum(ok)/max(1,len(ok)),max(ok) if ok else 0),' the others stop at',sorted([n for t,n,m in r if t>=13.9])[:8],flush=True)
import os;os.environ.setdefault('KNOWS_CH','12')
tl.go(page,fn)
