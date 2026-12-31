# watches every home in the wild for a few minutes and looks for anything that shouldn't happen. python3 wild_test.py page.html [seconds]
import os
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
import asyncio,sys,json
sys.path.insert(0,ROOT+'/tests')
from shots2 import session
JS="""([i,secs])=>{const W=G.WILD,g=G.packs[i],K=G.KINDS;G.goOut(g.x+22,g.z+22,.8);W.oops.length=0;const who=()=>G.haunts.filter(h=>h.g===g&&h.d).map(h=>h.d),o={home:i+' '+g.kinds.join('+'),n:who().length,far:0,wet:0,stuck:0,in_:0,nan:0,moving:0,plays:{},habits:{},still:0,close:0,err:0};
 const last=new Map();let t=0,N=0;const p=G.P.position,x0=p.x,z0=p.z;
 for(let k=0;k<secs*60;k++){p.x=x0;p.z=z0;G.run(1);if(g.play&&g.play!==o.lp){o.plays[g.last]=(o.plays[g.last]||0)+1;o.lp=g.play}
  const l=who();for(const d of l){const q=d.g.position,m=d.mind;N++;if(!isFinite(q.x+q.z+d.yaw+d.b.position.y)){o.nan++;continue}const h=Math.hypot(q.x-g.x,q.z-g.z);o.far=Math.max(o.far,h-g.R);if(G.art.waterAt(q.x,q.z)<.05&&G.art.lift(q.x,q.z)<=.01)o.wet++;
   const c={x:q.x,z:q.z};G.art.bump(c,d.r*.8);if(Math.hypot(c.x-q.x,c.z-q.z)>.12)o.in_++;const a=last.get(d);if(a){const v=Math.hypot(q.x-a.x,q.z-a.z)*60;if(v>.15)o.moving++;if(m.go&&m.go.v>.3&&v<.05&&!m.wait)a.s++;else a.s=0;if(a.s===90)o.stuck++;if(m.run&&m.last!==a.h){o.habits[d.kind+m.last]=(o.habits[d.kind+m.last]||0)+1;a.h=m.last}a.x=q.x;a.z=q.z}else last.set(d,{x:q.x,z:q.z,s:0,h:-1})}
  for(let i=0;i<l.length;i++)for(let j=0;j<i;j++)if(Math.hypot(l[i].g.position.x-l[j].g.position.x,l[i].g.position.z-l[j].g.position.z)<(l[i].r+l[j].r)*.6)o.close++}
 delete o.lp;o.moving=Math.round(100*o.moving/N)+'%';o.far=+o.far.toFixed(1);o.err=W.oops.slice(0,3);return o}"""
async def f(pg):
    secs=float(sys.argv[2]) if len(sys.argv)>2 else 60
    n=await pg.evaluate("()=>{/* everybody has been helped, so all of them are at home and calm */G.calm();return G.packs.length}");tot=0
    for i in range(n):
        o=await pg.evaluate(JS,[i,secs]);e=o.pop('err');h=o.pop('habits');bad=[k for k in('wet','stuck','nan') if o[k]] + (['far'] if o['far']>8.6 else [])
        print(('!! ' if bad or e else '   ')+json.dumps(o),'habits',len(h));tot+=len(e)
        for q in e:print('      ',q[:300])
    print('mistakes',tot)
asyncio.run(session(sys.argv[1],f,300,300,1))
