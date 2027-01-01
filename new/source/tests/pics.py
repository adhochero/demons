# pictures of the story, at the moments when somebody says something: python3 pics.py PAGE OUT.jpg WxH FROM "text|seconds later;text|…" [js first] [columns]
# FROM: new, r3 (part of the road) or the number of a part. The test player plays, and stops when the text is on the screen
import sys,io,asyncio,json;sys.path.insert(0,'/home/claude/work/new/t')
import nl,shots2
from PIL import Image
a=sys.argv[1:]+['']*4;page,out=a[0],a[1];W,H=(int(v) for v in a[2].split('x'));frm=a[3];want=[(q.split('|')+['0'])[:2] for q in a[4].split(';')];js=a[5];cols=int(a[6] or 4);ims=[]
async def fn(pg):
    ev=pg.evaluate;await ev("("+open('/home/claude/work/new/t/bot1.js').read()+")()")
    if js:await ev("()=>{"+js+"}")
    await ev("frm=>{if(frm==='new'||/^r/.test(frm)){G.sv.bound=[];G.summon(null);G.TUTOR.begin(frm==='new'?0:+frm.slice(1))}else G.TUTOR.tale.jump(+frm)}",frm)
    for t,d in want:
        ok=await ev("""([t,d])=>{const $=i=>document.getElementById(i),on=()=>{const a=$('tip'),b=$('shout'),c=$('talk');return!t||!!(G.MIND&&G.MIND.text.includes(t))||(!a.classList.contains('gone')&&a.textContent.includes(t))||(!b.hidden&&!b.classList.contains('off')&&b.textContent.includes(t))||(!c.hidden&&G.TALK.talks()&&$('tsay').textContent.includes(t))};
          let n=G.bot.run(t?400:0.02,on);const was=G.bot.talk;for(let i=0;i<Math.abs(d)*60;i++){/* less than 0: nobody plays */if(d<0){G.bot.rest()}else if(!t||!G.TALK.talks())G.bot.step();G.run(1)}G.draw();return[n,on(),G.bot.log.splice(0).map(q=>q[1]).slice(-2)]}""",[t,float(d)])
        await pg.wait_for_timeout(450);ims.append(Image.open(io.BytesIO(await pg.screenshot(type='png'))).convert('RGB'));print(t[:40],ok[0],ok[1],await ev("G.TUTOR.oops.splice(0)"))
asyncio.run(shots2.session(page,fn,w=W,h=H,dpr=1,init="localStorage.clear()"))
rows=[ims[i:i+cols] for i in range(0,len(ims),cols)];S=Image.new('RGB',(max(sum(i.width+6 for i in r) for r in rows),sum(r[0].height+6 for r in rows)),'#222');y=0
for r in rows:
    x=0
    for i in r:S.paste(i,(x,y));x+=i.width+6
    y+=r[0].height+6
S.save(out,quality=86)
