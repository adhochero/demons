# the new windows on phones of all sizes: python3 story_ui.py page.html out_prefix
import os
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
import sys;sys.path.insert(0,ROOT+'/tests')
import tl
from PIL import Image
page,out=sys.argv[1],sys.argv[2]
SIZES=[(390,844),(320,568),(844,390),(667,375),(768,1024)]
async def shot(pg,n):
    await pg.evaluate("G.draw()");await pg.wait_for_timeout(450);await pg.screenshot(path='/tmp/q.png');return Image.open('/tmp/q.png').convert('RGB')
def mk(w,h):
    async def fn(pg):
        P=[]
        await pg.evaluate("G.TUTOR.tale.jump(0);G.run(120)")
        # her place, on foot
        await pg.evaluate("G.goHome();G.run(200);");P.append(await shot(pg,'home'))
        await pg.evaluate("(()=>{const s=G.BAG.SPOTS.herbs;G.P.position.set(s.x,1.5,s.z);G.run(30)})()");P.append(await shot(pg,'use'))
        await pg.evaluate("G.BAG.use.click();G.run(20)");P.append(await shot(pg,'recipes'))
        await pg.evaluate("G.TUTOR.tale.jump(2);G.run(120);document.getElementById('bagb').click();G.run(10)");P.append(await shot(pg,'bag'))
        await pg.evaluate("(()=>{const g=document.querySelector('#pack .x');g&&g.click();G.run(30);const s=G.BAG.SPOTS.pot;G.P.position.set(s.x,1.5,s.z);G.run(30);G.BAG.use.click();G.run(70)})()");P.append(await shot(pg,'cut'))
        await pg.evaluate("(()=>{G.TUTOR.tale.jump(1);G.run(200);document.getElementById('mapb').click();G.run(30)})()");P.append(await shot(pg,'map'))
        S=Image.new('RGB',(w*len(P)+8*(len(P)-1),h),(0,0,0))
        for i,p in enumerate(P):S.paste(p,(i*(w+8),0))
        S.save(f'{out}_{w}x{h}.jpg',quality=86);print(w,h,await pg.evaluate("G.TUTOR.oops"))
    return fn
for w,h in SIZES:
    if len(sys.argv)>3 and f'{w}x{h}' not in sys.argv[3]:continue
    tl.go(page,mk(w,h),w,h)
