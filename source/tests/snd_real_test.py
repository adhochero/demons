# the page the way a phone opens it, with a real clock: taps, and what the sound does. snd_real_test.py page.html [WxH]
import os
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
import sys,asyncio,time;sys.path.insert(0,ROOT+'/tests')
import shots2
from playwright.async_api import async_playwright
page=sys.argv[1];W,H=(int(v) for v in (sys.argv[2] if len(sys.argv)>2 else '390x780').split('x'));bad=[]
def ok(c,t):print(('  ok   ' if c else '  BAD  ')+str(t)[:300],flush=True);c or bad.append(t)
async def main():
    s=open(page).read();three=open(ROOT+'/node_modules/three/build/three.min.js').read()
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
        c=await b.new_context(viewport={'width':W,'height':H},device_scale_factor=1,has_touch=True);pg=await c.new_page();errs=[]
        pg.on('pageerror',lambda e:errs.append(str(e)))
        async def h_(r):
            u=r.request.url
            if 'three' in u:await r.fulfill(body=three,content_type='text/javascript')
            elif u.startswith('http://x.test/'):await r.fulfill(body=s,content_type='text/html')
            elif 'googleapis' in u:await r.fulfill(body=shots2.FONTS,content_type='text/css')
            else:await r.fulfill(body='',content_type='text/css')
        await c.route('**/*',h_);await pg.goto('http://x.test/');ev=pg.evaluate;st=lambda:ev("SND.stats()")
        await pg.wait_for_timeout(2500);q=await st();ok(q['state'] is None and q['made']>5,'some of them are ready before the first touch: %s'%q)
        await pg.wait_for_selector('#hnew',state='visible');await pg.touchscreen.tap(W/2,H*.5);await pg.wait_for_timeout(1500);q=await st();ok(q['state']=='running','a touch wakes it up: %s'%q)
        m=await ev('SND.tunes');k='m' if m else 's'
        for i in range(12 if m else 2):
            await pg.wait_for_timeout(1500);q=await st()
            if q['cur']:break
        ok(q['cur']==('home' if m else None) and 'wind' in q['rounds'],'the home screen has its tune, if there are any: %s'%q)
        await pg.click('#home .bell');await pg.wait_for_timeout(400);v=await ev("[...document.querySelectorAll('#knobs')].map(e=>[e.hidden,e.className])");ok(v==[[False,'']],v);r=await ev("()=>{const r=document.querySelector('#knobs .rail[data-k=%s]').getBoundingClientRect();return[r.left,r.top,r.width,r.height]}"%k);v=await ev("document.querySelectorAll('#knobs .rail').length");ok(v==(2 if m else 1),'as many sliders as it needs: %s'%v);await pg.touchscreen.tap(r[0]+r[2]*.5,r[1]+r[3]/2);await pg.wait_for_timeout(200);v=await ev("SND.set."+k);ok(.4<v<.6,'a tap on the slider sets it: %s'%v);await pg.touchscreen.tap(20,H-20);await pg.wait_for_timeout(500);v=await ev("document.getElementById('knobs').hidden");ok(v,'a tap next to it closes it')
        await pg.reload();await pg.wait_for_timeout(2000);v=await ev("SND.set."+k);ok(.4<v<.6,'and it is still like that the next time: %s'%v)
        await pg.click('#hnew');await pg.wait_for_timeout(3000);q=await st();ok(q['state']=='running',q)
        d=await ev("document.getElementById('wdone')&&document.getElementById('wdone').offsetParent!==null")
        if d:
            await pg.click('#wdone');l=[]
            for i in range(26):await pg.wait_for_timeout(1000);l.append(await st())
            print('      ',l[4],l[14],l[-1]);ok(any('stream' in q['rounds'] or 'lake' in q['rounds'] for q in l),'there is water when the boat comes in')
        v=await ev("SND.oops");ok(v==[],v);ok(errs==[],errs)
        # another tab
        await ev("()=>{Object.defineProperty(document,'hidden',{configurable:true,get:()=>true});document.dispatchEvent(new Event('visibilitychange'))}");await pg.wait_for_timeout(500);q=await st();ok(q['state'] in(None,'suspended'),'quiet when the page is not there: %s'%q['state'])
        await ev("()=>{Object.defineProperty(document,'hidden',{configurable:true,get:()=>false});document.dispatchEvent(new Event('visibilitychange'))}");await pg.wait_for_timeout(500);q=await st();ok(q['state']=='running',q['state'])
        await b.close();print('all fine' if not bad else '%d BAD'%len(bad))
asyncio.run(main())
