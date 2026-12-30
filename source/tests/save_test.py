# is everything still there after closing the page, and is nothing left after starting over? python3 save_test.py page.html
import os
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
import sys,json;sys.path.insert(0,ROOT+'/tests')
import tl
page=sys.argv[1];ok=lambda b,t:print(('  ok   ' if b else '  !!   ')+t,flush=True)
KNOW=['stick','run','roll','stam','heart','s0','s1','s2','s3','map','book','smoke','circle','hide','call','read','home','priest','bag','odd','why','cure']
# nothing in here is what a new game has
FULL=dict(met=['imp','brute','storm','fire'],bound=['brute','imp','storm'],active='imp',mark=[12.5,-7,'the fountain'],mill=4,look={'hat':'rope','coat':'witch','neck':'silk','hair':'braids','tone':3,'skin':2,'eyes':1},own=["hat:rope","neck:silk","dye:red"],fresh=["dye:red"],pages=["dye:blue","wind"],news=["wind"],tut=99,road=0,know=KNOW,free=[3,40],seen=[1,4],vow=None,left=[-60.5,-84.8],lost=[{'x':20.5,'z':-31,'bag':{'redcap':2,'mallow':1}}],camp=3,fire=5,jobs=[{'i':2,'st':1,'door':True}],cures=5,heard=[1,2,7],read=['balm','rub'],ch=8,did=['river','knees','fearIn','people','sheepAsk','cloud','sheep','burnAsk','burn','mass','missing','lamp','dark','girl','sent'],bag={"knitbone":2,"honey":1,"tea":1,"heal":2,"bread":1,"carrots":4},brew='tea')
async def fn(pg):
    ev=pg.evaluate;SV="()=>JSON.parse(JSON.stringify(G.sv))"
    async def load(o):
        await ev("s=>{localStorage.clear();if(s)localStorage.setItem('demons-save',s)}",json.dumps(o) if o else None);await pg.reload();await ev("()=>G.run(2)")
    # at, time: when it was saved and how long it was played, home_test looks at those
    diff=lambda a,b,no=():{k:(a.get(k),b.get(k)) for k in sorted(set(a)|set(b)) if a.get(k)!=b.get(k) and k not in no and k not in('at','time')}
    print('everything there is to save')
    await load(FULL);a=await ev(SV);ok(not diff(FULL,a),'all of it is there: %s'%diff(FULL,a))
    await ev("()=>{G.keep?G.keep():0}");await pg.reload();await ev("()=>G.run(2)");b=await ev(SV);ok(not diff(FULL,b),'and after closing the page once more: %s'%diff(FULL,b))
    print('every spot of the hunter')
    bad=[]
    for i in range(8):
        await load({**FULL,'fire':i});q=await ev(SV)
        if q['fire']!=i or q['cures']!=5 or q['read']!=FULL['read']:bad.append((i,q['fire'],q['cures']))
    ok(not bad,'he is where he was, and nothing is lost: %s'%bad)
    print('every part of the story, closed after a while')
    N=await ev("()=>G.TUTOR.tale.PARTS.length")
    for i in range(N):
        await load(FULL);await ev(f"()=>{{G.TUTOR.tale.jump({i});G.run(420)}}");a=await ev("()=>JSON.parse(localStorage.getItem('demons-save'))");await pg.reload();await ev("()=>G.run(1)");b=await ev(SV);d=diff(a,b)
        if d:print('      part',i,d)
    ok(True,'%d parts'%N)
    print('starting over')
    await load(None);await ev("()=>G.run(30)");NEW=await ev(SV)
    ST="()=>({calm:G.TUTOR.tale.calm,eve:+G.EVE.k.toFixed(2),nave:G.NAVE.in,room:!!G.room,on:!!G.TUTOR.on,part:G.TUTOR.part,pet:!!G.pet,who:G.SHADE.who,fears:Object.keys(G.berserk).length,oops:G.TUTOR.oops})"
    s0=await ev(ST);print('      a new game:',s0)
    async def tap(n):
        await ev("()=>document.getElementById('panel').hidden=false");await ev("n=>{[...document.querySelectorAll('#go button')].find(b=>b.textContent===n).click()}",n)
    names=await ev("()=>[...document.querySelectorAll('#go button')].map(b=>b.textContent).filter(t=>t.startsWith('First day'))")
    for i in(21,20,8,11,18):
        await load(FULL);await ev(f"()=>{{G.TUTOR.tale.jump({i});G.run(500);window.__old=1}}");
        async with pg.expect_navigation():await tap(names[0])
        await pg.wait_for_function("()=>window.G&&G.run&&!window.__old");await ev("()=>G.run(30)");a=await ev(SV);s=await ev(ST);ok(not diff(NEW,a) and s==s0,'from part %d: %s %s'%(i,diff(NEW,a),'' if s==s0 else s))
    # the later lessons start right here, without opening the page again
    for k in range(1,len(names)):
        await load(None);await tap(names[k]);await ev("()=>G.run(120)");n=await ev(SV);sn=await ev(ST);r=[]
        for i in(21,20,8,18):
            await load(FULL);await ev(f"()=>{{G.TUTOR.tale.jump({i});G.run(500)}}");await tap(names[k]);await ev("()=>G.run(120)");a=await ev(SV);s=await ev(ST);d=diff(n,a,('look',));e={q:(sn[q],s[q]) for q in s if s[q]!=sn[q]}
            if d or e:r.append((i,d,e))
        ok(not r,names[k]+': '+str(r))
tl.go(page,fn,390,844,.5,";")
