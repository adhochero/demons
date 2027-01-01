# pictures of anything: python3 shots.py PAGE OUT.jpg WxH "js first" "js|seconds;js|seconds…" [columns] [ch, 0: a new game]
# seconds: how long it runs after that, before the picture is taken. The code runs inside the game, with everything that G has
import sys,io,os,asyncio;a=sys.argv[1:]+['']*3
os.environ.setdefault('KNOWS_CH',a[6] or '12')
sys.path.insert(0,'/home/claude/work/new/t')
import nl,shots2
from PIL import Image
shots2.HOOK=shots2.HOOK.replace("window.G={","window.G={MIST:typeof MIST==='undefined'?null:MIST,CANDLE_:typeof CANDLE==='undefined'?null:CANDLE,EVE_:EVE,",1)
page,out=a[0],a[1];W,H=(int(v) for v in a[2].split('x'));cols=int(a[5] or 4);ims=[]
async def fn(pg):
    if a[3]:print(await pg.evaluate("()=>{"+a[3]+"}"))
    for q in a[4].split(';;'):
        j,s=q.rsplit('|',1);r=await pg.evaluate("s=>{let o;"+(j if 'return' not in j else "o=(()=>{"+j+"})()")+";for(let i=0;i<s*60;i++){G.run(1);if(i%2)G.draw1&&G.draw1()}G.draw();return o}",float(s));await pg.wait_for_timeout(350)
        if r is not None:print(j[:40],r)
        ims.append(Image.open(io.BytesIO(await pg.screenshot(type='png'))).convert('RGB'))
    o=await pg.evaluate("[G.TUTOR.oops,G.WILD.oops||[]]");print('oops',o) if o[0] or o[1] else None
asyncio.run(shots2.session(page,fn,w=W,h=H,dpr=1,init=shots2.KNOWS.replace('demons-save','demons2-save').replace('did:[]',"did:['back','met','l:book','l:coat','l:glasses','l:cat','kneeAsk','kneeRead','glim','knees','chart','sewAsk','sewTea','eyes','mill','sewThx','shepAsk','drops','ring9','cloud','sniff','herd','sheep','window','part1','two','swap']")))
rows=[ims[i:i+cols] for i in range(0,len(ims),cols)];S=Image.new('RGB',(cols*(W+6),len(rows)*(H+6)),'#222')
for y,r in enumerate(rows):
    for x,i in enumerate(r):S.paste(i,(x*(W+6),y*(H+6)))
S.save(out,quality=86);print(S.size)
