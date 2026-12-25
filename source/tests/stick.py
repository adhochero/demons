# where the thumbstick is on different phones, whether a thumb can pull it into a sprint in every direction before it reaches the edge, and a picture
# python3 stick.py page.html out.jpg
import os
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
import asyncio,sys
sys.path.insert(0,ROOT+'/tests')
import shots2
from PIL import Image
shots2.HOOK=shots2.HOOK.replace("window.G={","window.G={get stick(){return[cx,cy]},get wheel(){return wh},",1)
SIZES=[(320,454,'small old phone'),(360,640,'Android'),(375,553,'iPhone 8, bars showing'),(375,667,'iPhone 8, full screen'),(390,664,'iPhone 14'),(414,719,'iPhone XR'),(667,331,'iPhone 8 on its side'),(844,390,'iPhone 14 on its side')]
async def main():
    ims=[]
    for w,h,n in SIZES:
        async def f(pg):
            e=pg.evaluate;await e("()=>{const[x,z]=G.at(120,62);G.goOut(x,z,.8);G.sv.bound=['imp'];G.sv.active='imp';G.summon('imp');G.run(40);G.draw()}")
            (x,y),(wx,wy)=await e("()=>[G.stick,G.wheel]");R=await e("()=>[G.T.R,G.T.pop]");res=[]
            for name,dx,dy in(('left',-1,0),('down',0,1),('right',1,0),('up',0,-1)):
                await pg.mouse.move(x,y);await pg.mouse.down();best=None
                for d in range(0,200,4):
                    X=x+dx*d;Y=y+dy*d
                    if not(4<=X<=w-4 and 4<=Y<=h-4):break
                    await pg.mouse.move(X,Y)
                    if await e("()=>G.pad.mode")=='sprint':best=d;break
                await pg.mouse.up();res.append(name+(' ok, %d px left to the edge'%round({'left':X,'down':h-Y,'right':w-X,'up':Y}[name]) if best else ' NO'))
            print('%-24s %dx%d  stick at %d,%d  edge of the spells %d px away | %s'%(n,w,h,x,y,wx-74-(x+R[0]),' | '.join(res)))
            await e("()=>{G.pad.id=null;G.run(30);G.draw()}");await pg.screenshot(path='/tmp/st.png');ims.append(Image.open('/tmp/st.png').convert('RGB'))
        await shots2.session(sys.argv[1],f,w,h,1)
    H=max(i.height for i in ims);W=Image.new('RGB',(sum(i.width+10 for i in ims),H),'white');x=0
    for i in ims:W.paste(i,(x,0));x+=i.width+10
    W.save(sys.argv[2],quality=88);print(W.size)
asyncio.run(main())
