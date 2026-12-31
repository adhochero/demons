# the home screen: every game keeps its own place, going on, starting a new one, picking and deleting. python3 home_test.py page.html
import os
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
import sys,json;sys.path.insert(0,ROOT+'/tests')
import tl,shots2
page=sys.argv[1];bad=0
def ok(b,t):
    global bad
    bad+=not b;print(('  ok   ' if b else '  !!   ')+str(t),flush=True)
shots2.HOOK=shots2.HOOK.replace("window.G={","window.G={HOME,WARD,VIEW,SAVE,GAMES,keep,wear,gets,given,hero,",1)
A=dict(ch=6,tut=99,road=0,did=['people'],know=['stick'],bound=['imp'],active='imp',at=1000,time=3000,look={'hat':'none','hair':'bob','tone':5,'skin':4,'eyes':2},own=[])
B=dict(ch=3,tut=99,road=0,did=[],know=['stick'],bound=[],at=5000,time=60,look={'hat':'hood','coat':'robe'},own=['hat:hood','coat:robe'])
C=dict(ch=12,tut=99,road=0,did=[],know=['stick'],bound=['imp','fire','boss'],active='fire',at=3000,time=9000,look={},own=[])
async def fn(pg):
    ev=pg.evaluate
    async def ready():
        await pg.wait_for_function("()=>window.G&&G.HOME&&!window.__old");await ev("()=>{document.head.insertAdjacentHTML('beforeend','<style>#home,#hcover,#ward,#wbox{transition:none!important}</style>');window.t_=1000;window.over=0;window.fr=n=>{for(let i=0;i<n;i++)G.HOME.frame(t_+=16.7)}}")
    async def load(**k):
        await ev("s=>{localStorage.clear();sessionStorage.clear();for(const k in s)localStorage.setItem(k,JSON.stringify(s[k]));window.__old=1}",{n.replace('_','-'):v for n,v in k.items()});await pg.reload();await ready()
    first=lambda:ev("()=>{const v=G.HOME.first(t_,()=>{over++});if(G.HOME.on)fr(3);return v}")
    vis="()=>['hgo','hnew','hold','hlist','hbtn'].filter(i=>{const e=document.getElementById(i);return e.offsetParent!==null||e.getClientRects().length>0}).join(' ')"
    store=lambda:ev("()=>Object.fromEntries(Object.keys(localStorage).sort().map(k=>[k,JSON.parse(localStorage[k])]))")
    print('the very first time')
    await load();v=await first();ok(v and await ev(vis)=='hnew hbtn','only "New game": %s'%await ev(vis))
    await pg.click('#hnew');await pg.wait_for_timeout(520);await ev("()=>fr(5)")
    s=await ev("()=>[G.WARD.on,document.getElementById('wdone').getClientRects().length>0,document.getElementById('wshut').getClientRects().length>0,[...document.querySelectorAll('#wtabs [data-t]')].map(b=>b.dataset.t).join(' ')]");ok(s==[True,True,False,'face hair hat neck'],'she is made first: %s'%s)
    await pg.click('#wgrid [data-k=skin][data-v="4"]');await pg.click('#wgrid [data-k=eyes][data-v="2"]');await pg.click('#wtabs [data-t=hair]');await pg.click('#wgrid [data-v=curls]');await pg.click('#wgrid [data-k=tone][data-v="5"]');await pg.click('#wtabs [data-t=hat]');n=await ev("()=>document.querySelectorAll('#wgrid .wi').length");ok(n==2,'only what she owns by then: %d hats'%n)
    await ev("()=>fr(20)");ok(await ev("()=>Object.keys(localStorage).length")==0,'nothing is saved while you choose')
    await pg.click('#wdone');await pg.wait_for_timeout(520);s=await ev("()=>[G.HOME.on,over,G.sv.look,document.body.classList.contains('fresh'),document.body.classList.contains('title')]")
    ok(s[0]==False and s[1]==1 and s[3] and not s[4] and s[2]['skin']==4 and s[2]['eyes']==2 and s[2]['hair']=='curls' and s[2]['tone']==5,'then the boat: %s'%s)
    x0=await ev("()=>{G.TUTOR.boot();G.run(60);return G.P.position.toArray()}");await ev("()=>G.run(140)");s=await ev("()=>[G.TUTOR.holds,G.TUTOR.part,G.TUTOR.oops,G.hero.look.hair,G.VIEW.k,G.P.position.toArray()]");m=sum((a-b)**2 for a,b in zip(x0,s[5]))**.5;ok(m>4 and s[1]==0 and not s[2] and s[3]=='curls' and s[4]==0,'and it looks at you from where it always does: %s'%s)
    print('going on')
    await load(demons_save=A);await first();ok(await ev(vis)=='hgo hnew hbtn',await ev(vis));t=await ev("()=>document.getElementById('hgo').textContent");ok('People who need you' in t,t)
    await pg.click('#hgo');await pg.wait_for_timeout(520);s=await ev("()=>[G.HOME.on,over,G.hero.look.hair,G.sv.ch,G.SAVE,!!G.pet]");ok(s==[False,1,'bob',6,'demons-save',True],s)
    await ev("()=>{G.goHome();G.run(120)}");ok(not await ev("()=>G.TUTOR.oops.length+G.WILD.oops.length"),'and it runs')
    print('a second game next to it')
    await load(demons_save=A);await first();await ev("()=>{window.__old=1}")
    async with pg.expect_navigation():await pg.click('#hnew')
    # the page opens again first, then she's made, and from there it goes on to the boat without opening again
    await ready();v=await first();await pg.wait_for_timeout(520);await ev("()=>fr(3)");s=await ev("()=>[G.SAVE,G.HOME.on,G.WARD.on,Object.keys(localStorage).sort()]");ok(v is True and s==['demons-save-2',True,True,['demons-save']],'she is made on a fresh page: %s'%s)
    await pg.click('#wtabs [data-t=hair]');await pg.click('#wgrid [data-v=braids]');await pg.click('#wdone');await pg.wait_for_timeout(520);s=await ev("()=>[G.SAVE,G.HOME.on,G.sv.look.hair,G.sv.ch,G.sv.tut,G.hero.look.hair,document.body.classList.contains('fresh')]");ok(s==['demons-save-2',False,'braids',0,0,'braids',True],'straight to the boat: %s'%s);await ev("()=>G.keep()")
    await ev("()=>G.run(60)");o=await store();ok(o['demons-save']['ch']==6 and o['demons-save']['look']==A['look'] and o['demons-save']['time']==3000,'the first one is untouched')
    # closed on the boat already: then nothing has begun
    await ev("()=>{window.__old=1}");await pg.reload();await ready();await first();s=await ev("()=>[G.SAVE,document.getElementById('hgo').textContent]");ok('People who need you' in s[1] and await ev(vis)=='hgo hnew hbtn','closed on the boat: you can still go on with the other one: %s %s'%(s,await ev(vis)))
    await ev("()=>{window.__old=1}")
    async with pg.expect_navigation():await pg.click('#hgo')
    await ready();s=await ev("()=>[G.SAVE,G.sv.ch,G.HOME.first(t_,()=>{over++})]");ok(s==['demons-save',6,False],s)
    print('picking one')
    await load(demons_save=A,demons_save_2=B,demons_save_4=C);s=await ev("()=>G.SAVE");await first();ok(s=='demons-save-2' and await ev(vis)=='hgo hnew hold hbtn','the last one is the one that is running: %s, %s'%(s,await ev(vis)))
    await pg.click('#hold');await ev("()=>fr(5)");s=await ev("()=>[...document.querySelectorAll('.hg')].map(c=>[c.dataset.k,c.classList.contains('now'),c.querySelector('span').innerText.replace(/\\n+/g,' | ')])");print('      ',s);ok([q[0] for q in s]==['demons-save-2','demons-save-4','demons-save'],'the last one first')
    n=await ev("()=>[...document.querySelectorAll('.hg canvas')].map(c=>{const d=c.getContext('2d').getImageData(0,0,124,124).data,h=new Set();for(let i=0;i<d.length;i+=164)h.add(d[i]>>4<<8|d[i+1]>>4<<4|d[i+2]>>4);return h.size})");ok(min(n)>40,'everybody has a portrait: %s'%n);ok(await ev("()=>G.hero.look.hat")=='hood','and she looks as before')
    await pg.click('.hg[data-k=demons-save] .hx');await pg.click('.hq .call:not(.bad)');ok(await ev("()=>document.querySelectorAll('.hg').length+document.querySelectorAll('.hq').length")==3,'kept')
    await ev("()=>{window.__old=1}")
    async with pg.expect_navigation():await pg.click('.hg[data-k=demons-save-4]')
    await ready();s=await ev("()=>[G.SAVE,G.sv.ch,G.sv.bound.length,G.HOME.first(t_,()=>{over++})]");ok(s==['demons-save-4',12,3,False],s)
    print('deleting')
    await load(demons_save=A,demons_save_2=B,demons_save_4=C);await first();await pg.click('#hold');await pg.click('.hg[data-k=demons-save] .hx');await pg.click('.hq .bad');s=await ev("()=>[Object.keys(localStorage).sort(),document.querySelectorAll('.hg').length]");ok(s==[['demons-save-2','demons-save-4'],2],s)
    # the one that's running: the list stays, nothing opens and nothing starts, not even with a second tap on the same spot
    here="()=>[window.__old||0,G.HOME.on,over,Object.keys(localStorage).sort().join(' '),[...document.querySelectorAll('.hg')].map(c=>c.dataset.k).join(' '),G.hero.look.hair||'',G.pet?G.pet.kind:'',(%s)()]"%vis
    await load(demons_save=A,demons_save_2={**B,'bound':['imp'],'active':'imp'},demons_save_4=C);await first();ok(await ev("()=>G.SAVE+' '+G.pet.kind")=='demons-save-2 imp','the last one is running');await ev("()=>{window.__old=1}")
    await pg.click('#hold');await pg.click('.hg[data-k=demons-save-2] .hx');q=await pg.locator('.hq .bad').bounding_box();x,y=q['x']+q['width']/2,q['y']+q['height']/2;await pg.mouse.click(x,y)
    for i in range(3):await pg.mouse.click(x,y)
    await pg.wait_for_timeout(900);await ev("()=>fr(5)");s=await ev(here);ok(s==[1,True,0,'demons-save demons-save-4','demons-save-4 demons-save','long','fire','home hlist'.replace('home ','')],s)
    await ev("()=>{G.keep();dispatchEvent(new Event('pagehide'));document.dispatchEvent(new Event('visibilitychange'))}");ok(await ev("()=>Object.keys(localStorage).sort().join(' ')")=='demons-save demons-save-4','and it doesn’t come back')
    await pg.click('#hshut');s=await ev(here);t=await ev("()=>document.getElementById('hgo').textContent");ok(s[:3]==[1,True,0] and s[-1]=='hgo hnew hold hbtn' and 'After it all' in t,[s,t])
    await pg.click('#hold');await pg.click('.hg[data-k=demons-save] .hx');await pg.click('.hq .bad');await pg.wait_for_timeout(600);await pg.click('#hshut');s=await ev(here);ok(s[:4]==[1,True,0,'demons-save-4'] and s[-1]=='hgo hnew hbtn',s)
    async with pg.expect_navigation():await pg.click('#hgo')
    await ready();s=await ev("()=>[G.SAVE,G.sv.ch,G.sv.bound.length,G.HOME.first(t_,()=>{over++})]");ok(s==['demons-save-4',12,3,False],'only when you pick it: %s'%s)
    # a new game right after it: nothing of the old one is left
    await load(demons_save=A,demons_save_2=B);await first();await pg.click('#hold');await pg.click('.hg[data-k=demons-save-2] .hx');await pg.click('.hq .bad');await pg.wait_for_timeout(600);await pg.click('#hshut');s=await ev(here);ok(s[4:7]==['demons-save','bob',''],s);await ev("()=>{window.__old=1}")
    async with pg.expect_navigation():await pg.click('#hnew')
    await ready();v=await first();await pg.wait_for_timeout(520);await ev("()=>fr(3)");await pg.click('#wdone');await pg.wait_for_timeout(520);s=await ev("()=>[G.SAVE,G.HOME.on,G.sv.ch,G.sv.tut,G.sv.bound.length,G.sv.did.length,G.sv.own.length,!!G.pet,Object.keys(localStorage).sort().join(' ')]");ok(v is True and s==['demons-save-2',False,0,0,0,0,0,False,'demons-save demons-save-2'],s)
    # the only one there is
    await load(demons_save=A);await first();await pg.evaluate("()=>G.HOME.list()");await ev("()=>{window.__old=1}");await pg.click('.hg .hx');await pg.click('.hq .bad');await ev("()=>fr(3)");s=await ev(here);ok(s==[1,True,0,'','demons-save','long','','hnew hbtn'],s)
    async with pg.expect_navigation():await pg.click('#hnew')
    await ready();v=await first();await pg.wait_for_timeout(520);await ev("()=>fr(3)");s=await ev("()=>[G.SAVE,G.WARD.on,G.sv.ch,G.sv.bound.length,Object.keys(localStorage).length]");ok(s==['demons-save',True,0,0,0],s)
    print('no room left')
    await load(**{('demons_save' if i<2 else 'demons_save_%d'%i):{**A,'at':i} for i in range(1,7)});await first();await pg.click('#hnew');s=await ev("()=>[document.getElementById('hlist').hidden,document.getElementById('hfull').hidden,document.querySelectorAll('.hg').length]");ok(s==[False,False,6],s)
    print('things you get')
    await load(demons_save=A);await ev("()=>{G.gets('hat:pages');G.gets('dye:red')}");o=(await store())['demons-save'];ok(o['own']==['hat:pages','dye:red'] and o['fresh']==['hat:pages','dye:red'] and o['time']>=3000 and o['at']>1e12,[o['own'],o['fresh'],o['time'],o['at']])
    await pg.reload();await ready();ok(await ev("()=>[G.given('hat:pages'),G.given('dye:red'),G.sv.fresh.length]")==[True,True,2],'still there')
    print('all fine' if not bad else '%d not right'%bad)
tl.go(page,fn,390,780,.4,";")
