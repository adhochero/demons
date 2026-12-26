# closes the page in the middle of things and opens it again, and opens games from before. python3 reload_test.py page.html
import os
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
exec(open(ROOT+'/tests/begin_test.py').read())
P0=PLAYER.replace("G.TUTOR.begin(+(new URLSearchParams(location.search).get('part')||0));return 1","G.renderer.render=()=>{};ME.dt=1/60;return 1")
S_="G.demons.find(d=>d.kind==='spider'&&!d.dead&&d.mind&&d.mind.h.g===G.MILL.home)"
async def f(pg):
    async def fresh(save):
        await pg.evaluate("s=>{localStorage.clear();if(s)localStorage.setItem('demons-save',s)}",save);await pg.reload();await pg.evaluate(P0);await pg.evaluate("()=>ME.tick(2)")
    async def again():
        await pg.evaluate("()=>window.dispatchEvent(new Event('pagehide'))");await pg.reload();await pg.evaluate(P0);await pg.evaluate("()=>ME.tick(2)")
    async def play(stop,o=''):
        r=await pg.evaluate("([s,o])=>{const t0=ME.t,ok=ME.auto(eval('({max:500,stuck:95,stop:()=>'+s+','+o+'})'));ME.off();return[ok,+(ME.t-t0).toFixed(0)]}",[stop,o]);l=await pg.evaluate("()=>ME.L.splice(0)");oops=await pg.evaluate("()=>G.TUTOR.oops.splice(0)")
        return r,[q for q in l if any(w in q for w in('GAVE','STUCK','LONG'))]+[x[:500] for x in oops]
    state=lambda:pg.evaluate("()=>[G.TUTOR.on?'part '+G.TUTOR.part:'over','mill '+G.MILL.state(),G.sv.bound.join()||'nobody',G.SHADE.who||'-',G.sv.know.length+' known',document.body.className]")
    END="G.MILL.state()===4&&!G.TUTOR.no('read')"
    if len(sys.argv)<3 or 'new' in sys.argv[2]:
        for k in (range(8) if len(sys.argv)<4 else ()):
            await fresh(None);a=await play(f"G.TUTOR.part==={k}&&ME.t>{1 if k==0 else 0}");await pg.evaluate("()=>{ME.tick(70)}");await again();s=await state();b=await play("!G.TUTOR.on");print('closed in part',k,a,'->',s,'->',b,await state())
        # on the way home it goes on close to where she was
        for at in(70,120,160):
            await fresh(json.dumps({'tut':6,'know':[],'bound':[],'mill':0}));a=await play(f"G.TUTOR.me.s>{at}");await again();print('closed',at,'m from the docks ->',await pg.evaluate("()=>[G.TUTOR.part,+G.TUTOR.me.s.toFixed(0),+G.TUTOR.crew.farmer.s.toFixed(0),G.sv.road]"),'->',await play('!G.TUTOR.on'),await state())
        # inside, and when she has seen it already
        for name,stop in(('inside','G.room&&!G.trip'),('outside again',"!G.room&&!G.trip&&!G.TUTOR.no('home')")):
            await fresh(json.dumps({'tut':7,'know':[],'bound':[],'mill':0}));a=await play(stop);await again();print('closed',name,a,'->',await pg.evaluate("()=>G.TUTOR.no('home')?'has not seen it':'has seen it'"),await state(),'->',await play('!G.TUTOR.on'),await state())
    if len(sys.argv)<3 or 'job' in sys.argv[2]:
        for name,stop,o in (('before the priest',"!G.TUTOR.on",''),('after the priest',"!G.TUTOR.on&&!G.TUTOR.no('priest')&&!G.TALK.on()",''),('job taken',"G.MILL.state()===1",''),('in the fight',f"({S_}||{{}}).mad&&{S_}.hp<120",''),('it lies there',f"({S_}||{{}}).stun",''),('smoke off',f"({S_}||{{}}).offer",''),('hugging',"!!G.emb",''),('cleaning up',f"G.MILL.busy()",''),('has the silk',"G.MILL.state()===3",''),('she’s here',"G.TALK.talks()&&G.MILL.state()===3",''),('in the shadow',"!!G.SHADE.who&&G.MILL.state()===4",'')):
            await fresh(json.dumps({'tut':7,'know':['home'],'bound':[],'mill':0}));a=await play(stop,o);await pg.evaluate("()=>ME.tick(5)");await again();s=await state();b=await play(END);print(name,a,'->',s,'->',b,await state())
    if len(sys.argv)<3 or 'old' in sys.argv[2]:
        for name,s in (('nothing',None),('broken','{"bound":["imp"'),('nonsense','{"bound":7,"know":{"a":1},"tut":"x","free":"no","seen":[-3,"a",70],"mill":null}'),('old, two devils',json.dumps({'bound':['fire','imp'],'active':'imp','mill':2})),('old, tutorial done, nothing else',json.dumps({'bound':[],'mill':0,'tut':99})),('old, in the middle of the old tutorial',json.dumps({'bound':[],'mill':0,'tut':5})),('old, mill done',json.dumps({'bound':['spider'],'active':'spider','mill':4,'scarf':'silk','tut':99}))):
            await fresh(s);await pg.evaluate("()=>ME.tick(120)");print(name,'->',await state(),'tut',await pg.evaluate("()=>[G.sv.tut,Object.keys(G.berserk).length,G.pet&&G.pet.kind,!!G.room]"),await pg.evaluate("()=>G.TUTOR.oops"))
asyncio.run(shots2.session(sys.argv[1],f,390,844,.25,init="window.requestAnimationFrame=()=>0"))
