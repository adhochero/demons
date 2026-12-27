# pictures of all of it: the knock, the puddles, the visitor, the bag with the dot, the book, the map, the hand-over, the village. python3 jobs_look.py page.html out_prefix [WxH] [dpr] [seed]
import os
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
import sys,json,io;sys.path.insert(0,ROOT+'/tests')
import tl
from PIL import Image
page,out=sys.argv[1],sys.argv[2];W_,H_=(int(v) for v in (sys.argv[3] if len(sys.argv)>3 else '390x844').split('x'));DPR=float(sys.argv[4]) if len(sys.argv)>4 else 1;SD=int(sys.argv[5]) if len(sys.argv)>5 else 4
async def fn(pg):
    ev=pg.evaluate;ims=[]
    async def go(s):
        """s seconds, drawn four times a second so whatever floats up is gone again"""
        n=max(1,int(s*4))
        for i in range(n):await ev("G.run(15);G.draw()")
    async def shot(name):
        await ev("G.run(2);G.draw()");await pg.wait_for_timeout(120);b=await pg.screenshot(type='png');im=Image.open(io.BytesIO(b)).convert('RGB');im.save(f'{out}_{len(ims):02d}_{name}.png');ims.append((name,im))
    await ev("("+open(ROOT+'/tests/story_bot.js').read()+")()")
    await ev(f"(()=>{{let s={SD}*7919+17;Math.random=()=>(s=s*16807%2147483647)/2147483647;G.sv.bound=['imp','storm','hexer','brute','spider','knife','fire'];G.sv.active='fire';G.TUTOR.tale.jump(21);G.run(120);G.goHome();G.run(40);G.JOBS.s.rest=.3}})()")
    await go(.5);await shot('before');await go(.5);await shot('knock');await go(.5);await shot('down1');await go(.5);await shot('down2');await go(1.5);await shot('in');await go(2.5);await shot('stairs')
    for k in range(60):
        await go(.25)
        if await ev("G.TALK.talks()"):break
    await go(1.75);await shot('asks')
    for k in range(80):
        if await ev("document.querySelectorAll('#tpick button.in').length"):break
        await ev("G.TALK.next()");await go(.5)
    await go(1);await shot('answers');await ev("document.querySelector('#tpick button.in').click()")
    for k in range(80):
        if not await ev("G.TALK.on()"):break
        await ev("G.TALK.next()");await go(.5)
    await go(2);await shot('leaves')
    for k in range(60):
        await go(.5)
        if not await ev("G.TUTOR.tale.company"):break
    await go(.25);await shot('up');await go(2);await shot('dot')
    await ev("document.getElementById('bagb').click()");await pg.wait_for_timeout(350);await shot('bag');await ev("document.querySelector('#pack .bk').click()");await pg.wait_for_timeout(350);await shot('book');await ev("document.querySelector('#pack .go').click()");await pg.wait_for_timeout(300)
    await ev("document.getElementById('mapb').click()");await pg.wait_for_timeout(600);await shot('map');await ev("document.getElementById('dim').click()");await pg.wait_for_timeout(250)
    if W_<420:
        w,h=ims[0][1].size;c=8;S=Image.new('RGB',(w*c,h*((len(ims)+c-1)//c)))
        for i,(n,m) in enumerate(ims):S.paste(m,(w*(i%c),h*(i//c)))
    else:
        w,h=ims[0][1].size;c=3;S=Image.new('RGB',(w*c,h*((len(ims)+c-1)//c)))
        for i,(n,m) in enumerate(ims):S.paste(m,(w*(i%c),h*(i//c)))
    S.save(out+'.jpg',quality=85);print(len(ims),await ev("G.TUTOR.oops"))
tl.go(page,fn,W_,H_,DPR)
