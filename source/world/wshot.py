# pictures of the big world. python3 wshot.py page out W H dpr "js that sets the camera and draws"
import os
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
import asyncio,sys,io,os
sys.path.insert(0,ROOT+'/tests')
os.chdir(ROOT+'/world')
from PIL import Image
import shots
shots.HOOK=shots.HOOK.replace("window.G={","window.G={")
from shots import session
HIDE='#hud,#bars,#pet,#sootp,#tip,#pad,#book,#panel,#vig{display:none!important}'
SETUP="""()=>{const T=G.THREE;window.MAPCAM=(r0,r1,f0,f1,p,W,H)=>{const Y=Math.PI/4,cr=(r0+r1)/2,cf=(f0+f1)/2,[x,z]=G.at(cr,cf),hw=(r1-r0)/2,hh=hw*H/W,c=new T.OrthographicCamera(-hw,hw,hh,-hh,10,1600),d=700;c.position.set(x+Math.sin(Y)*Math.cos(p)*d,Math.sin(p)*d,z+Math.cos(Y)*Math.cos(p)*d);c.up.set(0,1,0);c.lookAt(x,0,z);c.updateMatrixWorld();return c}
 window.SUNALL=(r,f,half,n)=>{let s=null;G.scene.traverse(o=>{if(o.isDirectionalLight)s=o});const[x,z]=G.at(r,f),q=s.shadow.camera;s.target.position.set(x,0,z);const dir=G.art.sunDir||G.art.U.uSun.value;s.position.set(x,0,z).addScaledVector(dir,half*1.6+60);s.target.updateMatrixWorld();s.updateMatrixWorld();q.left=q.bottom=-half;q.right=q.top=half;q.near=1;q.far=half*3.4+140;q.updateProjectionMatrix();if(s.shadow.map){s.shadow.map.dispose();s.shadow.map=null}s.shadow.mapSize.set(n,n);s.shadow.bias=-.0009*(half/21)*(2048/n)*1.2}}"""
async def run(page,jobs,w,h,dpr):
    async def f(pg):
        await pg.add_style_tag(content=HIDE);await pg.evaluate(SETUP);print(await pg.evaluate("JSON.stringify([G.art.count,G.art.cols.length])"))
        for out,js in jobs:
            await pg.evaluate(js);await pg.screenshot(path=out,timeout=600000)
    await session(page,f,w,h,dpr)
