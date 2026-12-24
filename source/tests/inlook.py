# pictures inside the coven. python3 inlook.py page out_prefix WxH "name x z up [bound,kinds]" ...
import os
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
import asyncio,sys,json,time
sys.path.insert(0,ROOT+'/tests')
from shots2 import session
async def main():
    page,pre,size=sys.argv[1:4];w,h=[int(v) for v in size.split('x')]
    async def f(pg):
        for a in sys.argv[4:]:
            q=a.split();n,x,z,u=q[0],float(q[1]),float(q[2]),int(q[3]);b=q[4].split(',') if len(q)>4 else []
            await pg.evaluate("(b)=>{G.sv.bound=b;G.sv.active=null}",b);t=time.time();await pg.evaluate(f"G.in({x},{z},{u},40)")
            r=await pg.evaluate("()=>{const i=G.renderer.info;i.autoReset=false;i.reset();G.draw();const a=[i.render.calls,i.render.triangles,G.P.position.toArray().map(v=>+v.toFixed(2)).join()];i.autoReset=true;return a}");await pg.screenshot(path=f'{pre}{n}.png');print(n,'%.1fs'%(time.time()-t),r)
    await session(page,f,w,h,1.5)
asyncio.run(main())
