# somebody who only does what the screen says plays the beginning, with the page's own loop. python3 bot_test.py page.html "name:options;..." [w h]
# or with a few words out of the names in bot_cases.txt, or: all. ALL=1 prints everything that happens. options are javascript: {dt, from (which part), pick, react, read, mess, letgo, stop, max}
import os
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
import os
exec(open(ROOT+'/tests/begin_test.py').read())
W_,H_=(int(sys.argv[3]),int(sys.argv[4])) if len(sys.argv)>4 else (390,844)
CASES=sys.argv[2]
P0=PLAYER.replace("G.TUTOR.begin(+(new URLSearchParams(location.search).get('part')||0));return 1","G.renderer.render=()=>{};return 1")
WHOLE="stop:()=>!G.TUTOR.on"
async def one(pg,name,o,quiet=True):
    await pg.evaluate("()=>{localStorage.clear()}")
    r=await pg.evaluate("""([o])=>{const q=eval('('+o+')');ME.dt=q.dt||1/60;G.TUTOR.stop();G.TUTOR.quit();G.TUTOR.forget();G.sv.bound=[];G.summon(null);G.MILL.again();G.TRAIL.clear();ME.off();G.TUTOR.begin(q.from||0);const t0=ME.t;if(q.first)q.first();const ok=ME.auto(q);ME.off();return[ok,+(ME.t-t0).toFixed(1),G.TUTOR.part,G.TUTOR.on,G.sv.tut,G.me.hp|0]}""",[o])
    l=await pg.evaluate("()=>ME.L.splice(0)");oops=await pg.evaluate("()=>G.TUTOR.oops.splice(0)");bad=[q for q in l if any(w in q for w in('GAVE','STUCK','LONG','DOWN'))]
    print(('ok  ' if r[0] and not oops else 'BAD ')+name,r[1:],*bad,*[x[:600] for x in oops])
    if not quiet or not r[0] or os.environ.get('ALL'):
        for q in l if os.environ.get('ALL') else l[-22:]:print('      ',q)
async def f(pg):
    await pg.evaluate(P0)
    l=CASES.split(';;') if '::' in CASES else [q for q in open(ROOT+'/tests/bot_cases.txt').read().split('\n') if '::' in q and not q.startswith('#') and (CASES=='all' or any(w in q.split('::')[0] for w in CASES.split(',')))]
    for t in l:
        n,o=t.split('::',1);await one(pg,n.strip(),o)
if __name__=='__main__':asyncio.run(shots2.session(sys.argv[1],f,W_,H_,.25,init="localStorage.clear();window.requestAnimationFrame=()=>0"))
