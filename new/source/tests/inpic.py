# pictures inside her house: python3 inpic.py PAGE OUT.jpg "x,z,up;..." [WxH]
import sys,io;sys.path.insert(0,'/home/claude/work/new/t')
import nl,shots2,asyncio
from PIL import Image
page,out,spots=sys.argv[1:4];W,H=(int(v) for v in (sys.argv[4] if len(sys.argv)>4 else '520x640').split('x'));ims=[]
async def fn(pg):
    for q in spots.split(';'):
        x,z,u=(float(v) for v in q.split(','))
        await pg.evaluate("([x,z,u])=>{G.in(x,z,u,40,.75);G.run(60);G.draw()}",[x,z,int(u)]);await pg.wait_for_timeout(300);ims.append(Image.open(io.BytesIO(await pg.screenshot(type='png'))).convert('RGB'))
asyncio.run(shots2.session(page,fn,w=W,h=H,dpr=1))
S=Image.new('RGB',(sum(i.width+6 for i in ims),ims[0].height));x=0
for i in ims:S.paste(i,(x,0));x+=i.width+6
S.save(out,quality=88)
