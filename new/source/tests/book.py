# pages of her book: python3 book.py PAGE OUT.jpg WxH kind kind … ('' is the first page)
import sys,io,asyncio;sys.path.insert(0,'/home/claude/work/new/t')
import nl,shots2
from PIL import Image
page,out,wh=sys.argv[1:4];W,H=(int(v) for v in wh.split('x'));KS=sys.argv[4:];ims=[]
shots2.HOOK=shots2.HOOK.replace("window.G={","window.G={openBook,leaves_:()=>typeof leaf==='undefined'?null:leaf,setLeaf:k=>{leaf=k;paintBook()},",1)
async def fn(pg):
    await pg.evaluate("()=>{G.sv.bound=['imp','brute','fire'];G.sv.met=['imp','brute','hexer','storm','dark','fire','snake','spider','knife','boss'];G.sv.active='imp'}")
    for k in KS:
        await pg.evaluate("k=>{if(document.getElementById('book').hidden)document.getElementById('bookb').click();G.setLeaf(k==='-'?null:k)}",k);await pg.wait_for_timeout(700);ims.append(Image.open(io.BytesIO(await pg.screenshot(type='png'))).convert('RGB'))
asyncio.run(shots2.session(page,fn,w=W,h=H,dpr=1.5,init=shots2.KNOWS))
S=Image.new('RGB',(sum(m.width+6 for m in ims),ims[0].height),'#222');x=0
for m in ims:S.paste(m,(x,0));x+=m.width+6
S.save(out,quality=87);print(S.size)
