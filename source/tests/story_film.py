# play a part with the player and take pictures when something is said. python3 film.py page out.jpg part secs "word|word|..." [cols]
import os
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
import sys;sys.path.insert(0,ROOT+'/tests')
import tl
from PIL import Image
page,out,part,secs,words=sys.argv[1],sys.argv[2],int(sys.argv[3]),float(sys.argv[4]),sys.argv[5].split('|')
cols=int(sys.argv[6]) if len(sys.argv)>6 else 4;W,H=(int(v) for v in (sys.argv[7] if len(sys.argv)>7 else '390x844').split('x'))
async def fn(pg):
    await pg.evaluate("("+open(ROOT+'/tests/story_bot.js').read()+")()")
    await pg.evaluate(f"G.TUTOR.tale.jump({part});G.run(40)")
    pics=[];left=secs
    for w in words:
        # word[+seconds after]
        t,_,a=w.partition('+')
        r=await pg.evaluate(f"(()=>{{let n=0;while(n<{left}*60){{G.bot.step();G.run(1);n++;const s=(document.getElementById('tip').classList.contains('gone')?'':document.getElementById('tip').textContent)+'|'+(document.getElementById('shout').hidden||document.getElementById('shout').classList.contains('off')?'':document.getElementById('shout').textContent)+'|'+(G.TALK.talks()?document.getElementById('tsay').textContent:'');if(s.includes({t!r})){{G.bot.rest();break}}}}for(let i=0;i<{float(a or .6)}*60;i++)G.run(1);return n/60}})()")
        left-=r
        await pg.evaluate("G.draw()");await pg.wait_for_timeout(300);await pg.screenshot(path='/tmp/q.png');pics.append(Image.open('/tmp/q.png').convert('RGB'))
        if left<=0:print('time is up at',w);break
    n=len(pics);S=Image.new('RGB',(W*cols,H*((n+cols-1)//cols)))
    for i,p in enumerate(pics):S.paste(p,(i%cols*W,i//cols*H))
    S.save(out,quality=85);print(n,'pictures',await pg.evaluate("G.TUTOR.oops"))
tl.go(page,fn,W,H)
