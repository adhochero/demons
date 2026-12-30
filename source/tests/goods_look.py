# pictures of the recipe book, the list at the pot, the bag, and what people give her. python3 goods_look.py PAGE OUT.jpg WxH book|pot|bag|gift|hud
import os
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
import os,sys,json,io;os.environ.setdefault('KNOWS_CH','6');sys.path.insert(0,ROOT+'/tests')
import tl,shots2
from PIL import Image
page,out,size,what=sys.argv[1:5];W,H=(int(v) for v in size.split('x'));ims=[]
shots2.HOOK=shots2.HOOK.replace("window.G={","window.G={HOME,WARD,VIEW,SIPS,GIFTS,wear,gets,given,hero,get pet(){return pet},",1)
async def fn(pg):
    ev=pg.evaluate
    async def shot(w=350):
        await pg.wait_for_timeout(w);ims.append(Image.open(io.BytesIO(await pg.screenshot(type='png'))).convert('RGB'))
    await ev("()=>{G.TUTOR.tale.jump(6);let n=0;G.sv.ch=0;while(G.sv.ch!==6&&n++<400)G.run(1);G.run(100);G.sv.jobs=[{i:2,st:1,door:false},{i:14,st:1,door:true}];G.sv.read=['plaster'];G.sv.bag={plaster:3,mallow:3,cattail:1,redcap:4,knitbone:1,berries:3,lavender:2,foxcap:1,skullcap:5,balm:1,heal:2,wind:1,bread:2,soup:1,apple:1};G.BAG.teach('dye:orange');G.BAG.teach('wind');G.gets('dye:red');G.run(5)}")
    if what=='book':
        await ev("()=>{G.BAG.recipe('@cure');G.draw()}");await shot();await ev("()=>G.BAG.recipe('@dye')");await shot();await ev("()=>G.BAG.recipe('@drink')");await shot();await ev("()=>G.BAG.recipe('plaster')");await shot();await ev("()=>G.BAG.recipe('dye:orange')");await shot();await ev("()=>G.BAG.recipe('dye:red')");await shot()
    if what=='pot':
        await ev("()=>{G.goHome(-.12,-.55);G.run(60);G.draw()}");await shot();print(await ev("()=>[G.BAG.use.hidden,G.BAG.use.textContent,G.BAG.able()]"));await ev("()=>{G.BAG.use.click();G.run(3);G.draw()}");await shot();n=await ev("()=>[...document.querySelectorAll('#pack .ln')].map(e=>e.dataset.k)");print(n)
        await pg.click('#pack .ln[data-k="dye:purple"]');await ev("()=>{G.run(40);G.draw()}");await shot();await ev("()=>{document.querySelectorAll('#cook .tray button').forEach(b=>b.click());G.run(110);const q=G.BAG.cooking;q.turn=3;G.run(50);G.draw()}");await shot(200);await ev("()=>{G.run(64);G.draw()}");await shot(100);await ev("()=>{G.run(60);G.draw()}");await shot();print(await ev("()=>[G.sv.own,G.sv.bag,G.sv.fresh]"))
    if what=='bag':
        await ev("()=>{G.goOut(...G.at(-20,-30),.8);G.run(60);document.getElementById('bagb').click();G.draw()}");await shot();await pg.click('#pack .cell[data-k=heal]');await shot();await pg.click('#pack .cell[data-k=apple]');await shot()
    if what=='hud':
        await ev("()=>{G.goOut(...G.at(-20,-30),.8);G.run(60);G.draw()}");await shot();await ev("()=>{G.sv.bound=['imp'];G.summon('imp');G.run(120);const p=G.P.position;const d=G.demons.find(d=>!d.dead);G.me.hp=30;G.run(2);document.querySelector('#sips [data-k=wind]').click();G.run(16);G.draw()}");await shot();await ev("()=>{G.run(40);G.me.hp=20;document.querySelector('#sips [data-k=bread]').click();G.run(34);G.draw()}");await shot();print(await ev("()=>[G.me.hp,G.SIPS.s,G.sv.bag]"))
    if what=='gift':
        for k,n in(('farmer',1),('woodcutter',1),('digger',1),('girl',1),('baker',1)):
            await ev("([k,n])=>{G.sv.own=[];G.sv.pages=[];G.sv.did=['people'];const p=G.TOWN.folk.find(p=>p.kind===k),i=G.JOBS.ALL.findIndex(j=>j.w===k);G.sv.jobs=[{i,st:1,door:false}];G.sv.bag={[G.JOBS.ALL[i].k]:1};G.goOut(p.x+1.3,p.z+1.3,.8);G.run(60);G.TALK.ask(p);let m=0;while(!G.TALK.talks()&&m++<400)G.run(1);const $=i=>document.getElementById(i);for(let j=0;j<900;j++){G.run(1);if(!$('tgift').hidden&&(!$('tmore').hasAttribute('hidden')||$('tpick').querySelector('.in')))break;const b=$('tpick').querySelector('.call.in');if(b)b.click();else if(!$('tmore').hasAttribute('hidden'))$('tpaper').click()}G.run(40);G.draw()}",[k,n]);await shot(700);await ev("()=>{G.TALK.leave();G.TALK.stop();G.run(40)}")
    print(await ev("()=>[G.TUTOR.oops,G.WILD.oops]"))
tl.go(page,fn,W,H,1.5 if W<700 else 1.2)
c=len(ims) if W<700 else 2
S=Image.new('RGB',((ims[0].width+8)*min(c,len(ims))-8,(ims[0].height+8)*((len(ims)+c-1)//c)-8))
for n,i in enumerate(ims):S.paste(i,(n%c*(i.width+8),n//c*(i.height+8)))
S.save(out,quality=88);print(S.size)
