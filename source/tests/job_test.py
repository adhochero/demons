# pictures of the first job, while somebody plays it who only does what the screen says: the priest, the mill, the smoke, the circle, the seamstress, calling it back, home.
# python3 job_test.py page.html folder [w h dpr] [names]
import os
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
exec(open(ROOT+'/tests/begin_look.py').read().split("D=\"G.TUTOR")[0])
P0=PLAYER.replace("G.TUTOR.begin(+(new URLSearchParams(location.search).get('part')||0));return 1","return 1")
STEPS=[('priest',"!!G.TUTOR.crew&&!G.TUTOR.on&&!G.TRAIL.mark&&G.MILL.state()===0&&!G.room",30),('priest-talk',"G.TALK.talks()&&G.TALK.partner.kind==='priest'",150),('mill',"G.MILL.looks",90),('blast',"/Blast/.test(tip())",60),('ward',"/Ward/.test(tip())",60),
 ('smoke',"/That smoke/.test(tip())",46),('slash',"/^Slash/.test(tip())",50),('free',"G.demons.some(d=>d.offer)",36),('circle',"/^Draw a circle to/.test(tip())",92),('hug',"!!G.emb&&G.emb.ph==='hug'",60),('cleans',"G.MILL.busy()",60),('familiar',"G.sv.bound.length>0",60),
 ('hides',"!!G.SHADE.who",15),('visit',"G.TALK.talks()&&G.MILL.state()===3",140),('scarf',"G.MILL.state()===4&&!G.TALK.on()",60),('call',"/^Tap its picture/.test(tip())",50),('rises',"!G.SHADE.who",13),('read',"/grimoire/.test(tip())",40),('home',"!!G.room&&/new place/.test(tip())",60)]
async def f(pg):
    try:
        await pg.evaluate(P0);await pg.evaluate("()=>{window.tip=()=>{const t=document.getElementById('tip');return t.classList.contains('gone')?'':t.textContent};G.TUTOR.begin(5)}")
        for n,c,t in STEPS:
            r=await pg.evaluate("([c,t])=>{const f=eval('()=>'+c),ok=ME.auto({max:300,stuck:120,read:1,pick:/did it do|only scared/,stop:f});ME.off();ME.tick(t);return ok}",[c,t]);await snap(pg,n)
            if not r:print('never came:',n);break
    except Exception as x:print('EXC',str(x)[:900])
    await flush(pg)
if __name__=='__main__':asyncio.run(shots2.session(sys.argv[1],f,W_,H_,DP,init="localStorage.clear()"))
