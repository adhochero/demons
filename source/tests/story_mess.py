# the test player plays the story, but every now and then something gets in the way: she goes home, turns up somewhere else, gets knocked out, opens the map, or the page is closed and opened again. Does she still get to the end? python3 story_mess.py page.html seed [from part] [secs] [every]
import os
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
import sys,json,random;sys.path.insert(0,ROOT+'/tests')
import tl
page,seed=sys.argv[1],int(sys.argv[2]);part=int(sys.argv[3]) if len(sys.argv)>3 else 0;secs=float(sys.argv[4]) if len(sys.argv)>4 else 2600;every=float(sys.argv[5]) if len(sys.argv)>5 else 45
D=random.Random(seed);PLACES=[(-88,-90),(.4,-8),(52,-120),(118,68),(49,50),(-40,78),(-160,118),(146,240),(150,-25),(-30,-60),(28,14)]
BOT="("+open(ROOT+'/tests/story_bot.js').read()+")()"
async def fn(pg):
    ev=pg.evaluate;await ev(BOT);await ev(f"G.TUTOR.tale.jump({part});G.run(60)");left=secs;t=0;why='';last=None;same=0
    while left>0:
        s=every*(.5+D.random());r=await ev(f"[G.bot.run({s},()=>G.sv.ch>11),G.bot.log.splice(0),G.TUTOR.oops.splice(0),G.sv.ch,G.sv.did.join(' ')+' mill'+G.MILL.state()+JSON.stringify(G.sv.bag),G.SCENE.busy,G.TUTOR.holds]");t+=r[0];left-=s
        for a,l in r[1]:
            if l.startswith('STUCK'):print('      ',l)
        for o in r[2]:print('OOPS',o[:600],flush=True)
        if r[0]<s-.05:print('the end after %.0f s'%t);break
        k=(r[3],r[4]);same=same+1 if k==last else 0
        if k!=last:print('%5.0f ch %d %s'%(t,r[3],r[4][-90:]),flush=True)
        last=k
        if same>14:
            b=await ev(tl.BASE);print('NOTHING HAPPENS',{q:v for q,v in b.items() if v},[l for a,l in r[1]][-4:]);break
        w=D.choice(['home','place','place','down','map','reload','none','none']);
        if w=='home':await ev("G.goHome();G.run(30)")
        elif w=='place':q=D.choice(PLACES);await ev(f"G.go({q[0]},{q[1]},30)");w+=str(q)
        elif w=='down':await ev("G.bot.god=false;G.me.inv=0;G.me.ward=0;G.me.hp=0.01;(()=>{let n=0;while(!G.me.down&&n++<900){G.bot.step();G.run(1)}G.run(400)})();G.bot.god=true")
        elif w=='map':await ev("document.getElementById('mapb').click();G.run(60);document.getElementById('dim').click();G.run(20)")
        elif w=='reload':
            await pg.reload();await pg.wait_for_function("!!(window.G&&G.run)",timeout=60000);await ev(BOT);await ev("G.run(60)")
        if w!='none':print('        ',w,flush=True)
    b=await ev(tl.BASE);print({k:v for k,v in b.items() if v})
tl.go(page,fn)
