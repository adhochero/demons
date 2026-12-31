# an iPhone with a game on it already: a new one is started, she's made, and on the boat you hear the lake and the oars without touching anything. And another game waits for one tap. snd_boat_test.py page.html
import os
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
import sys,json;sys.path.insert(0,ROOT+'/tests')
import asyncio,shots2,re
from playwright.async_api import async_playwright
t=open(ROOT+'/page/snd_back_test.py').read();FAKE=re.search(r'FAKE="""(.*?)"""',t,re.S).group(1)
page=sys.argv[1];bad=[]
def ok(c,t):print(('  ok   ' if c else '  BAD  ')+str(t)[:300],flush=True);c or bad.append(t)
SAVE=dict(ch=6,tut=99,road=0,did=['people'],know=['stick'],bound=['imp'],active='imp',at=1000,time=3000,look={'hat':'none','hair':'bob'},own=[])
async def main():
    s=open(page).read();three=open(ROOT+'/node_modules/three/build/three.min.js').read()
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
        for games in(0,1,2):
            print(['the very first game','a new game next to another one','another game'][games])
            c=await b.new_context(viewport={'width':390,'height':780},device_scale_factor=1,has_touch=True,user_agent='Mozilla/5.0 (iPhone; CPU iPhone OS 18_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.5 Mobile/15E148 Safari/604.1');await c.add_init_script(FAKE%'true')
            await c.add_init_script("if(!localStorage.seen){localStorage.seen=1;const S=%s;S.forEach((o,i)=>localStorage.setItem('demons-save'+(i?'-'+(i+1):''),JSON.stringify(o)))}"%json.dumps([{**SAVE,'at':3000-i} for i in range(games)]))
            pg=await c.new_page();errs=[];pg.on('pageerror',lambda e:errs.append(str(e)));loads=[0]
            async def h_(r):
                u=r.request.url
                if 'three' in u:await r.fulfill(body=three,content_type='text/javascript')
                elif u.startswith('http://x.test/'):loads[0]+=1;await r.fulfill(body=s,content_type='text/html')
                elif 'googleapis' in u:await r.fulfill(body=shots2.FONTS,content_type='text/css')
                else:await r.fulfill(body='',content_type='text/css')
            await c.route('**/*',h_);await pg.goto('http://x.test/');ev=pg.evaluate
            async def loud(sec):
                m=0
                for i in range(int(sec/.5)):await pg.wait_for_timeout(500);m=max(m,await ev('LOUD()'))
                return round(m,4)
            tap=lambda q:pg.tap(q)
            if games<2:
                await pg.wait_for_selector('#hnew',state='visible');await pg.wait_for_timeout(1200);n=loads[0];await tap('#hnew')
                await pg.wait_for_selector('#wdone',state='visible',timeout=60000);ok(loads[0]==n+games,'the page has opened again %d times before she is made'%(loads[0]-n));await pg.wait_for_timeout(1200)
                if games:ok(await ev('LOUD()')==0,'after that it is silent')
                await tap('#wtabs [data-t=hair]');await pg.wait_for_timeout(500);await tap('#wgrid [data-v=braids]');await pg.wait_for_timeout(700);n=loads[0];await tap('#wdone')
                await pg.wait_for_function("()=>document.getElementById('hcover').hidden",timeout=60000);m=await loud(6);q=await ev("[SND.stats().state,SND.stats().rounds,SND.levels()]")
                ok(loads[0]==n,'and not again after that');ok(m>.004 and q[0]=='running' and 'lake' in q[1],'on the boat, nothing touched: %s %s'%(m,q));g=await ev("Object.keys(localStorage).filter(k=>/save/.test(k)).map(k=>[k,JSON.parse(localStorage[k]).ch,JSON.parse(localStorage[k]).look.hair])");ok(sorted(g)==[['demons-save',6,'bob'],['demons-save-2',0,'braids']][:1+games] if games else sorted(g)==[['demons-save',0,'braids']],'saved: %s'%g)
                if '--pic' in sys.argv:await pg.screenshot(path='/tmp/boat%d.png'%games)
            else:
                await pg.wait_for_selector('#hold',state='visible');await pg.wait_for_timeout(1200);await tap('#hold');await pg.wait_for_timeout(700);await tap('.hg[data-k=demons-save-2]')
                await pg.wait_for_function("()=>document.getElementById('hcover').classList.contains('tap')",timeout=60000);await pg.wait_for_timeout(1500);ok(await ev('LOUD()')==0 and await ev("document.querySelector('#hcover p').textContent")=='Tap to go on','it waits for a tap');await pg.screenshot(path='/tmp/taptogo.png')
                await pg.touchscreen.tap(195,500);await pg.wait_for_function("()=>document.getElementById('hcover').hidden",timeout=60000);m=await loud(6);q=await ev("[SND.stats().state,SND.stats().rounds]");ok(m>.002 and q[0]=='running' and len(q[1])>0,'and then you hear the place: %s %s'%(m,q));await pg.screenshot(path='/tmp/afterto.png')
            ok(not errs and not await ev('SND.oops.length'),'no mistakes %s'%errs[:2]);await c.close()
    print('all fine' if not bad else '%d BAD'%len(bad))
asyncio.run(main())
