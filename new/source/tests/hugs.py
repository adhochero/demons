# hugs at every moment after one has calmed down, and looks whether the story goes on: python3 hugs.py PAGE [waits, with commas] [which: r4,9,10]
import sys,asyncio;sys.path.insert(0,'/home/claude/work/new/t')
import nl,shots2
page=sys.argv[1];WAITS=[float(v) for v in (sys.argv[2] if len(sys.argv)>2 else '.02,.6,1.3,2.2,3.2,4.5,6,8').split(',')];WHICH=(sys.argv[3] if len(sys.argv)>3 else 'r4,9,10').split(',')
JS="""([from,to,wait,times,sec])=>{const B=G.bot;B.log.length=0;B.said.clear();B.step_=B.step_||B.step;let n=0,t=0,hug=[];B.step=()=>{const P=G.P.position,d=G.demons.find(d=>d.mind&&!d.mad&&!d.fear&&!d.dead&&!d.stun&&!d.vow&&!d.chore&&d.g.visible&&Math.hypot(d.g.position.x-P.x,d.g.position.z-P.z)<9);if(d&&!G.HUG.with(d)&&n<times&&!G.TUTOR.holds){t+=1/60;if(t>wait){t=0;const a=G.onScreen(d.g.position.x,d.g.position.y+d.k.h*.5,d.g.position.z);G.HUG.tap(a[0],a[1]);if(G.HUG.with(d)){n++;hug.push(+B.t.toFixed(1)+(d.offer?' (offering)':''))}}}B.step_()};
 if(/^r/.test(from)){G.sv.bound=[];G.summon(null);G.TUTOR.begin(+from.slice(1))}else G.TUTOR.tale.jump(+from);const t0=B.t;let on_=false;const s=B.run(sec,()=>{if(!G.sv.did.includes(to))on_=true;return on_&&!G.trip&&!G.TUTOR.on&&G.sv.did.includes(to)});B.step=B.step_;return[+(B.t-t0).toFixed(0),s<sec,hug,G.TUTOR.oops.splice(0),B.log.slice(-2).map(q=>q[1]),JSON.stringify([G.TUTOR.on,G.TUTOR.part,G.TUTOR.holds,G.sv.ch,G.sv.did.slice(-2),G.TUTOR.tale.acts,Object.keys(G.TUTOR.crew),!!G.emb,G.trip?1:0,G.TUTOR.tale.path])]}"""
async def fn(pg):
    ev=pg.evaluate;await ev("("+open('/home/claude/work/new/t/bot1.js').read()+")()");bad=0
    for frm,to,sec,keep in(('r4','back',160,1),('9','mill',200,0),('10','herd',260,0)):
        if frm not in WHICH:continue
        for w in WAITS:
            for times in((1,3) if frm=='r4' else (2,)):
                r=await ev(JS,[frm,to,w,times,sec]);ok=r[1];bad+=not ok
                print('ok ' if ok else 'STUCK',frm,'hug after',w,'s, up to',times,'->',r[0],'s, hugs at',r[2],r[3] or '',''if ok else r[4:],flush=True)
    print('stuck:',bad)
asyncio.run(shots2.session(page,fn,390,844,1,True,"localStorage.clear()"))
