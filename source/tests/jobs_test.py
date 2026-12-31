# somebody knocks at home and her devils hide, she says yes, looks it up, finds what goes in, brews it, and they come back for it. And somebody stops her in the village. python3 jobs_test.py page.html out.jpg [WxH]
import os
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
import sys,json,io;sys.path.insert(0,ROOT+'/tests')
import tl
from PIL import Image
page,out=sys.argv[1],sys.argv[2];W_,H_=(int(v) for v in (sys.argv[3] if len(sys.argv)>3 else '390x844').split('x'))
async def fn(pg):
    ev=pg.evaluate;ims=[];errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    async def shot():
        await ev("G.draw()");await pg.wait_for_timeout(110);ims.append(Image.open(io.BytesIO(await pg.screenshot(type='jpeg',quality=90))))
    ST="JSON.stringify({rest:+G.JOBS.s.rest.toFixed(1),jobs:G.sv.jobs,cures:G.sv.cures,guest:G.JOBS.s.guest&&[G.JOBS.s.guest.kind,+G.JOBS.s.guest.x.toFixed(1),+G.JOBS.s.guest.y.toFixed(1),+G.JOBS.s.guest.z.toFixed(1)],talk:G.TALK.on(),want:G.TUTOR.wants(),tip:document.getElementById('tip').classList.contains('gone')?'':document.getElementById('tip').textContent,shout:document.getElementById('shout').classList.contains('off')||document.getElementById('shout').hidden?'':document.getElementById('shout').textContent,oops:G.TUTOR.oops})"
    await ev("('+BOT+')()".replace("('+BOT+')","("+open(ROOT+'/tests/story_bot.js').read()+")"))
    await ev("(()=>{G.sv.bound=['imp','storm','hexer','brute','spider','knife'];G.sv.active='fire';G.sv.bound.push('fire');G.TUTOR.tale.jump(21);G.run(120);G.goHome();G.run(30);G.JOBS.s.rest=.5})()")
    print('home',await ev(ST));t=0;n=0;last=''
    shots=[1.0,2.0,3.2,5.0,7.5]
    while t<140:
        await ev("G.run(6)");t+=.1
        if shots and t>=shots[0]:shots.pop(0);await shot()
        if await ev("G.TALK.talks()"):break
    print('%.1f s'%t,await ev(ST));await ev("G.run(120)");await shot()
    # she says yes
    for k in range(60):
        if not await ev("G.TALK.on()"):break
        await ev("G.bot.run(.5)")
    print('said yes',await ev(ST));await ev("G.run(90)");await shot()
    for k in range(40):
        await ev("G.run(20)")
        if not await ev("G.TUTOR.tale.company"):break
    await ev("G.run(80)");await shot();print('gone again',await ev(ST))
    # to the recipes
    await ev("(()=>{const s=G.BAG.SPOTS.herbs;G.P.position.set(s.x,1.5,s.z);G.run(150)})()");print('at the table',await ev("[G.BAG.use.hidden,G.BAG.use.textContent]"))
    await ev("G.BAG.use.click()");await pg.wait_for_timeout(300);await shot();await ev("document.querySelector('#pack .go').click()");await pg.wait_for_timeout(260);print('where',await ev("[JSON.stringify(G.TRAIL.mark),JSON.stringify(G.BAG.missing()),JSON.stringify(G.BAG.pins().map(p=>[p.k,Math.round(p.r),Math.round(p.f)]))]"))
    await ev("document.getElementById('mapb').click()");await pg.wait_for_timeout(500);await shot();await ev("document.getElementById('dim').click()");await pg.wait_for_timeout(200)
    # everything for it, by magic
    await ev("(()=>{const m=G.BAG.missing();for(const k in m)G.BAG.add(k,m[k]);G.run(200)})()");print('has it all',await ev(ST));await shot()
    await ev("(()=>{const s=G.BAG.SPOTS.pot;G.P.position.set(s.x,1.5,s.z);G.run(60);G.BAG.use.click();G.bot.wait=0;for(let i=0;i<40&&G.BAG.cooking;i++)G.bot.run(1)})()");print('brewed',await ev(ST),await ev("JSON.stringify(G.sv.bag)"))
    t=0
    while t<140:
        await ev("G.run(6)");t+=.1
        if await ev("G.TALK.talks()"):break
    print('they come for it after %.1f s'%t,await ev(ST));await ev("G.run(90)");await shot()
    for k in range(60):
        if not await ev("G.TALK.on()"):break
        await ev("G.bot.run(.5)")
    print('handed over',await ev(ST),await ev("JSON.stringify(G.sv.bag)"));await ev("G.run(400)")
    # in the village
    await ev("(()=>{G.go(2,-6,40);G.run(30);G.JOBS.s.rest=.5})()");t=0;g=0
    while t<60:
        await ev("G.run(6)");t+=.1
        if not g and await ev("Object.keys(G.TUTOR.crew).length"):g=1;await ev("G.run(40)");await shot()
        if await ev("G.TALK.talks()"):break
    print('in the village after %.1f s'%t,await ev(ST),await ev("Object.keys(G.TUTOR.crew)"));await ev("G.run(60)");await shot()
    for k in range(60):
        if not await ev("G.TALK.on()"):break
        await ev("G.bot.run(.5)")
    await ev("G.run(300)");print(await ev(ST),await ev("JSON.stringify(G.TRAIL.mark)"));print('errors',errs,await ev("G.TUTOR.oops"))
    w,h=ims[0].size;c=7;S=Image.new('RGB',(w*c,h*((len(ims)+c-1)//c)))
    for i,m in enumerate(ims):S.paste(m,(w*(i%c),h*(i//c)))
    S.save(out,quality=86);print(len(ims),'pictures')
tl.go(page,fn,W_,H_,1)
