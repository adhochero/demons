# pictures of a moment, frame by frame: python3 film.py PAGE OUT.jpg WxH PART "js that is true when it starts" FRAMES SECONDS_BETWEEN [columns] [js first] [nobody plays from then on: 1]
# the fast player plays up to there. The code runs inside the game, with everything that G has; did('…') works, too
import sys,io,os,asyncio;sys.path.insert(0,'/home/claude/work/new/t')
import nl,shots2
from PIL import Image
a=sys.argv[1:]+['']*4;page,out=a[0],a[1];W,H=(int(v) for v in a[2].split('x'));frm,cond,N,DT=a[3],a[4],int(a[5]),float(a[6]);cols=int(a[7] or N);js=a[8];still=a[9]=='1';ims=[]
async def fn(pg):
    ev=pg.evaluate;await ev("("+open('/home/claude/work/new/t/bot1.js').read()+")()")
    if js:await ev("()=>{"+js+"}")
    await ev("frm=>{if(frm==='new'||/^r/.test(frm)){G.sv.bound=[];G.summon(null);G.TUTOR.begin(frm==='new'?0:+frm.slice(1))}else G.TUTOR.tale.jump(+frm)}",frm)
    print('after',await ev("()=>{const did=k=>G.sv.did.includes(k),$=i=>document.getElementById(i),text=t=>{const a=$('tip'),b=$('shout');return!!(G.MIND&&G.MIND.text.includes(t))||!a.classList.contains('gone')&&a.textContent.includes(t)||!b.hidden&&!b.classList.contains('off')&&b.textContent.includes(t)||G.TALK.talks()&&$('tsay').textContent.includes(t)};return G.bot.run(600,()=>"+cond+").toFixed(1)}"),'s')
    for i in range(N):
        await ev("([dt,q])=>{for(let i=0;i<Math.round(dt*60);i++){if(!q)G.bot.step();else G.bot.rest();G.run(1)}if(G.DUEL&&G.DUEL.on)G.DUEL.k=1;G.draw()}",[DT if i else 0,still]);await pg.wait_for_timeout(120)
        if os.environ.get('SAY'):print(await ev('()=>JSON.stringify('+os.environ['SAY']+')'))
        ims.append(Image.open(io.BytesIO(await pg.screenshot(type='png'))).convert('RGB'))
    o=await ev("G.TUTOR.oops.splice(0)");print('oops',o) if o else None
asyncio.run(shots2.session(page,fn,w=W,h=H,dpr=1,init="localStorage.clear()"))
rows=[ims[i:i+cols] for i in range(0,len(ims),cols)];S=Image.new('RGB',(cols*(W+4),len(rows)*(H+4)),'#222')
for y,r in enumerate(rows):
    for x,i in enumerate(r):S.paste(i,(x*(W+4),y*(H+4)))
S.save(out,quality=86);print(S.size)
