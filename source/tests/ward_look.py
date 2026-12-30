# pictures of the wardrobe and the home screen. python3 ward_look.py PAGE OUT.jpg WxH what   what: ward, home, make, list
import os
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
import os,sys,json,io;os.environ.setdefault('KNOWS_CH','6');sys.path.insert(0,ROOT+'/tests')
import tl,shots2
from PIL import Image
page,out,size,what=sys.argv[1:5];WHO=sys.argv[5] if len(sys.argv)>5 else 'imp';W,H=(int(v) for v in size.split('x'));ims=[]
shots2.HOOK=shots2.HOOK.replace("window.G={","window.G={HOME,WARD,VIEW,wear,gets,given,hero,get pet(){return pet},get up(){return up},",1)
async def fn(pg):
    ev=pg.evaluate
    async def shot(w=350):
        await pg.wait_for_timeout(w);ims.append(Image.open(io.BytesIO(await pg.screenshot(type='png'))).convert('RGB'))
    if what=='ward':
        await ev("()=>{G.TUTOR.tale.jump(6);let n=0;G.sv.ch=0;while(G.sv.ch!==6&&n++<400)G.run(1);G.run(100);for(const k of['hat:rope','hat:pages','hat:straw','coat:long','coat:robe','neck:silk','neck:wool','dye:red','dye:green','dye:blue'])G.gets(k);G.sv.fresh=['coat:long'];G.goHome(-3.36,1.9,1);G.run(60);G.draw()}");await shot()
        print(await ev("()=>[G.BAG.use.hidden,G.BAG.use.textContent,G.P.position.toArray().map(v=>+v.toFixed(2)),G.up]"))
        await ev("()=>{G.BAG.use.click();G.run(70);G.draw()}");await shot(500)
        await pg.click('#wtabs [data-t=hat]');await pg.wait_for_timeout(60);await pg.click('#wgrid [data-v=pages]');await ev("()=>{G.run(70);G.draw()}");await shot()
        await pg.click('#wtabs [data-t=coat]');await pg.click('#wgrid [data-v=long]');await pg.click('#wgrid [data-k=coatC][data-v=green]');await pg.click('#wtabs [data-t=hat]');await pg.click('#wgrid [data-k=hatC][data-v=green]');await ev("()=>{G.run(90);G.draw()}");await shot()
        await pg.click('#wtabs [data-t=face]');await ev("()=>{G.run(10);G.draw()}");await shot();await pg.click('#wtabs [data-t=hair]');await pg.click('#wgrid [data-v=curls]');await ev("()=>{G.run(90);G.draw()}");await shot()
        await pg.click('#wshut');await pg.wait_for_timeout(350);await ev("()=>{G.run(70);G.draw()}");await shot();print(await ev("()=>[G.sv.look,G.sv.fresh,G.WARD.on,G.VIEW.k]"))
    if what=='home':
        await ev("k=>{window.WHO_=k}",WHO)
        await ev("()=>{G.sv.bound=['imp','brute','boss'];G.sv.look={hat:'witch'};G.sv.time=4000;G.summon(WHO_);localStorage.setItem('demons-save-2',JSON.stringify({ch:3,tut:99,bound:[],at:Date.now()-3e7,time:900,look:{hat:'none',hair:'bob',tone:5,skin:4,eyes:2}}));localStorage.setItem('demons-save-3',JSON.stringify({ch:12,tut:99,bound:['imp','fire','boss'],at:Date.now()-3e8,time:19000,look:{hat:'hood',coat:'robe',neck:'none'}}));G.run(5);window.t_=1000;window.fr=n=>{for(let i=0;i<n;i++)G.HOME.frame(t_+=16.7)};document.body.classList.remove('fresh');G.HOME.first(t_,()=>{window.over=1});fr(20)}");await shot(1800)
        await pg.click('#hold');await ev("()=>fr(8)");await shot(500)
        await pg.click('.hg:nth-child(2) .hx');await shot(200)
    if what=='make':
        await ev("()=>{window.t_=1000;window.fr=n=>{for(let i=0;i<n;i++)G.HOME.frame(t_+=16.7)};G.HOME.first(t_,()=>{window.over=1});fr(5)}");await shot(1800)
        await pg.click('#hnew');await pg.wait_for_timeout(500);await ev("()=>fr(30)");await shot(700)
        await pg.click('#wtabs [data-t=hair]');await pg.click('#wgrid [data-v=braids]');await ev("()=>fr(60)");await shot(300)
        await pg.click('#wluck');await ev("()=>fr(60)");await shot(300)
    print(await ev("()=>[G.TUTOR.oops,G.WILD.oops]"))
tl.go(page,fn,W,H,1.5 if W<700 else 1.2)
S=Image.new('RGB',(sum(i.width for i in ims)+8*(len(ims)-1),ims[0].height)) if W<700 else Image.new('RGB',(ims[0].width*2+8,(ims[0].height+8)*((len(ims)+1)//2)))
for n,i in enumerate(ims):S.paste(i,(n*(i.width+8),0) if W<700 else (n%2*(i.width+8),n//2*(i.height+8)))
S.save(out,quality=88);print(S.size)
