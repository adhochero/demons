# pictures of places in the new game. python3 look.py page.html out_prefix WxH "name r f" ...
import os
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
import asyncio,sys,json,time
sys.path.insert(0,ROOT+'/tests')
from shots2 import session
async def main():
    page,pre,size=sys.argv[1:4];w,h=[int(v) for v in size.split('x')]
    async def f(pg):
        for a in sys.argv[4:]:
            n,r,ff=a.split()[:3];t=time.time();await pg.evaluate(f"()=>{{const[x,z]=G.at({r},{ff});if(G.art.near)G.art.near(x,z,1e9);G.go({r},{ff},2)}}");q=await pg.evaluate("()=>{const i=G.renderer.info;i.autoReset=false;i.reset();G.draw();const a=[i.render.calls,i.render.triangles,G.art.patches?G.art.patches.size:0];i.autoReset=true;return a}")
            await pg.screenshot(path=f'{pre}{n}.png');print(n,'%.1fs'%(time.time()-t),q)
    t=time.time();await session(page,f,w,h,float(1.5));print('%.1fs'%(time.time()-t))
asyncio.run(main())
