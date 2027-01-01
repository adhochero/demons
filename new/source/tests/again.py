# closes the page in the middle of the story and opens it again, at many different moments, and looks whether it goes on from there: python3 again.py PAGE [WxH] [every how many seconds] [first] [last]
import sys,asyncio,json,time;sys.path.insert(0,'/home/claude/work/new/t')
import nl,shots2
a=sys.argv[1:]+['']*5;page=a[0];W,H=(int(v) for v in (a[1] or '390x760').split('x'));EV=float(a[2] or 24);A=int(a[3] or 0);B=int(a[4] or 999);BOT=open('/home/claude/work/new/t/bot1.js').read()
async def fn(pg):
    ev=pg.evaluate;await ev("("+BOT+")()");await ev("()=>{G.sv.bound=[];G.summon(null);G.TUTOR.begin(0)}");S=[];last=None
    for i in range(400):
        r=await ev("""s=>{const k=()=>G.sv.ch+'|'+G.sv.did.join(' ')+'|'+G.sv.tut+'|'+G.DAY.night;const a=k();G.bot.run(s,()=>k()!==a);G.bot.log.splice(0);return[k(),localStorage.getItem('demons2-save'),+G.bot.t.toFixed(0),G.sv.ch,G.room,G.TALK.on(),G.TUTOR.tale.acts,G.me.down]}""",EV)
        S.append(r)
        if r[3]>=4:break
    print(len(S),'moments, until',S[-1][2],'s');bad=0
    for n,r in enumerate(S[:-1]):
        if n<A or n>B or not r[1]:continue
        await ev("s=>{localStorage.clear();localStorage.setItem('demons2-save',s)}",r[1]);await pg.reload();await pg.wait_for_function("()=>window.G&&G.TUTOR");await ev("("+BOT+")()")
        q=await ev("""()=>{if(G.room===false)G.goHome();G.TUTOR.boot();document.body.classList.remove('fresh');const k=()=>G.sv.ch+'|'+G.sv.did.join(' ')+'|'+G.sv.tut;const a=k();G.run(60);const was=[G.sv.ch,G.sv.tut,G.room,G.DAY.night?'night':G.DAY.dusk?'dusk':'day',G.P.position.x.toFixed(0),G.P.position.z.toFixed(0)];const t=G.bot.run(420,()=>k()!==a);return[was,+t.toFixed(0),k().split('|')[1].split(' ').slice(-2),G.TUTOR.oops.splice(0),G.bot.log.slice(0,2).map(q=>q[1].slice(0,60)),G.TUTOR.tale.aim,G.TUTOR.wants(),document.getElementById('tip').textContent]}""")
        ok=q[1]<420;bad+=not ok;print(('   ' if ok else '!! ')+'%3d at %4d s %s room %s talk %s scene %s → goes on after %s s, %s'%(n,r[2],q[0],r[4],r[5],r[6],q[1],q[2]),'' if ok else q[3:],q[3] or '',flush=True)
    print(bad,'of them got stuck')
asyncio.run(shots2.session(page,fn,W,H,1,True,"if(!sessionStorage.getItem('x')){sessionStorage.setItem('x','1');localStorage.clear()}"))
