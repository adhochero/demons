# plays the new story and prints everything that is said: python3 play.py PAGE [from: new, or the number of a part] [WxH] [seconds] [to: a word in sv.did, or ch4] [js to run first]
import sys,asyncio,json,time;sys.path.insert(0,'/home/claude/work/new/t')
import nl,shots2
a=sys.argv[1:]+['']*6;page,frm=a[0],a[1] or 'new';W,H=(int(v) for v in (a[2] or '390x844').split('x'));secs=float(a[3] or 900);to=a[4];js=a[5]
shots2.HOOK=shots2.HOOK.replace("window.G={","window.G={cast_:typeof cast==='undefined'?null:cast,",1)
async def fn(pg):
    ev=pg.evaluate;t0=time.time();await ev("("+open('/home/claude/work/new/t/bot1.js').read()+")()")
    if js:await ev("()=>{"+js+"}")
    await ev("frm=>{if(frm==='new'){G.travel(()=>{});G.sv.bound=[];G.summon(null);G.TUTOR.begin(0)}else if(/^r/.test(frm)){G.sv.bound=[];G.summon(null);G.TUTOR.begin(+frm.slice(1))}else G.TUTOR.tale.jump(+frm)}",frm);last=None;t=0
    while t<secs:
        r=await ev("to=>{const n=G.bot.run(10,()=>!G.TUTOR.on&&to&&(G.sv.did.includes(to)||to==='ch'+G.sv.ch));return[n,G.bot.log.splice(0),G.TUTOR.oops.splice(0),G.sv.ch,G.sv.did.join(' '),G.DAY.night?'night':G.DAY.dusk?'dusk':'day',G.TUTOR.on?G.TUTOR.part:null,(G.WILD.oops||[]).splice(0)]}",to)
        for x,l in r[1]:print('%6.1f  %s'%(x,l),flush=True)
        for o in r[2]+r[7]:print('OOPS',o[:900],flush=True)
        if(r[3],r[4],r[5],r[6])!=last:last=(r[3],r[4],r[5],r[6]);print('   == ch',r[3],'part',r[6],r[5],'…'+r[4][-90:],flush=True)
        t+=r[0];print('  .. %.1f' % t) if '-v' in sys.argv else None
        if r[0]<10:print('there after %.0f s'%t);break
    print('real time %.0f s'%(time.time()-t0),await ev("({at:G.TUTOR.me&&G.P.position.toArray().map(v=>+v.toFixed(1)),room:G.room,want:G.TUTOR.wants(),aim:G.TUTOR.tale.aim,holds:G.TUTOR.holds,acts:G.TUTOR.tale.acts,talk:G.TALK.on(),busy:G.busy(),bag:G.sv.bag,brew:G.sv.brew,mark:G.TRAIL.mark&&G.TRAIL.mark.n,hold:G.TUTOR.dbg(),crew:Object.keys(G.TUTOR.crew),cook:!!G.BAG.cooking,open:G.BAG.open,tip:document.getElementById('tip').className+document.getElementById('tip').textContent,demons:G.demons.map(d=>[d.kind,d.mad,d.stun,d.fear,d.offer,d.vow,d.chore])})"))
asyncio.run(shots2.session(page,fn,W,H,1,True,"localStorage.clear()"))
