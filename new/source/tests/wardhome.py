# the wardrobe at home, tab by tab: python3 wardhome.py PAGE OUT.jpg WxH [js first]
import sys,io,asyncio;sys.path.insert(0,'/home/claude/work/new/t')
import nl,shots2
from PIL import Image
a=sys.argv[1:]+['']*2;page,out=a[:2];W,H=(int(v) for v in a[2].split('x'));ims=[]
shots2.HOOK=shots2.HOOK.replace("window.G={","window.G={hero,VIEW,WARD,wear,YAW,",1)
async def fn(pg):
    await pg.evaluate("js=>{G.sv.own=['hat:straw','neck:silk','coat:wool','dye:orange','hat:hood'];G.sv.fresh=['hat:hood','dye:orange'];(0,eval)(js);G.in(-3.45,1.03,1);G.wear();G.WARD.open({at:G.P.position,yaw:G.YAW+.20,pitch:.22,open:.40,step:[-3.45,1.03]})}",a[3] or '0')
    for t in await pg.evaluate("[...document.querySelectorAll('#wtabs button')].map(b=>b.dataset.t)"):
        await pg.evaluate("t=>{document.querySelector('#wtabs button[data-t='+t+']').click();G.yaw=G.YAW+.2;for(let i=0;i<120;i++){G.VIEW.step(1/60)}G.run(20);G.VIEW.apply();G.renderer.render(G.scene,G.cam)}",t);await pg.wait_for_timeout(400)
        ims.append(Image.open(io.BytesIO(await pg.screenshot(type='png'))).convert('RGB'))
asyncio.run(shots2.session(page,fn,w=W,h=H,dpr=1.5,init=shots2.KNOWS))
S=Image.new('RGB',(sum(m.width+6 for m in ims),ims[0].height),'#222');x=0
for m in ims:S.paste(m,(x,0));x+=m.width+6
S.save(out,quality=87);print(S.size)
