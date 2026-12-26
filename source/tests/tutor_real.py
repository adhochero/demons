# the first five minutes exactly as published, with a real finger, in real time. python3 tutor_real.py page.html out.jpg
import os
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
import asyncio,sys,time,json
from playwright.async_api import async_playwright
sys.path.insert(0,ROOT+'/tests');sys.path.insert(0,ROOT+'/tests')
import shots,cv2,numpy as np
W,H=390,780
async def main():
    s=open(sys.argv[1]).read();three=open(ROOT+'/node_modules/three/build/three.min.js').read();pics=[]
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);c=await b.new_context(viewport={'width':W,'height':H},device_scale_factor=.6,has_touch=True,is_mobile=True);pg=await c.new_page();errs=[]
        pg.on('pageerror',lambda e:errs.append('PAGE '+str(e)));pg.on('console',lambda m:errs.append(m.type+' '+m.text[:300]) if m.type in('error','warning') and 'GL Driver' not in m.text else None)
        async def hd(r):
            u=r.request.url
            if 'three' in u:await r.fulfill(body=three,content_type='text/javascript')
            elif u.startswith('http://x.test/'):await r.fulfill(body=s,content_type='text/html')
            elif 'googleapis' in u:await r.fulfill(body=shots.FONTS,content_type='text/css')
            else:await r.fulfill(body='',content_type='text/css')
        await pg.route('**/*',hd);e=pg.evaluate;cd=await c.new_cdp_session(pg)
        tip=lambda:e("()=>{const t=document.getElementById('tip');return t.classList.contains('gone')?'':t.textContent}");talk=lambda:e("()=>{const t=document.getElementById('talk');return t.hidden?null:[document.getElementById('tsay').textContent,document.querySelectorAll('#tpick button').length]}")
        save=lambda k='demons-save':e("k=>JSON.parse(localStorage.getItem(k)||'null')",k)
        async def pic(n):await pg.screenshot(path=f'/tmp/r_{n}.png');pics.append(cv2.imread(f'/tmp/r_{n}.png'))
        async def until(f,ok,sec=60):
            t=time.time()
            while time.time()-t<sec:
                v=await f()
                if ok(v):return v
                await pg.wait_for_timeout(120)
            print('   GAVE UP',await tip(),await talk());return None
        touch=lambda t,pts:cd.send('Input.dispatchTouchEvent',{'type':t,'touchPoints':[{'x':x,'y':y,'id':1} for x,y in pts]})
        cx,cy=30+64*1.35,H-30-64*1.35
        async def drag(dx,dy,ms):
            await touch('touchStart',[(cx,cy)])
            for i in range(1,6):await touch('touchMove',[(cx+dx*i/5,cy+dy*i/5)]);await pg.wait_for_timeout(30)
            await pg.wait_for_timeout(ms)
        lift=lambda:touch('touchEnd',[])
        t0=time.time();await pg.goto('http://x.test/');say=lambda *a:print('%5.1f'%(time.time()-t0),*a)
        await pg.wait_for_function("()=>document.body.classList.contains('no-map')",timeout=60000);say('the first picture is the boat. saved:',await save());await pg.wait_for_timeout(2500);await pic('boat')
        say('hint:',await until(tip,lambda v:v=='Drag to walk',90));await pic('walk');await drag(-4,-62,0)
        say('talk:',await until(talk,lambda v:v,60));await lift();await pic('talk')
        n=0
        while(q:=await talk()) and n<40:
            n+=1;btn=await e("()=>{const b=document.querySelector('#tpick button');if(!b)return null;const r=b.getBoundingClientRect();return[r.left+r.width/2,r.top+r.height/2]}")
            if btn:await pg.touchscreen.tap(*btn)
            else:await pg.touchscreen.tap(200,300)
            await pg.wait_for_timeout(260)
        say('taps for the first talk:',n,'saved:',(await save())['tut']);await pic('map')
        # a reload in the middle of it
        await pg.reload();await pg.wait_for_function("()=>document.body.classList.contains('no-book')",timeout=60000);await pg.wait_for_timeout(1500);say('after a reload:',(await save())['tut'],await e("()=>document.body.className"));await pic('again')
        # along the road, always towards her, then past the edge
        await drag(-20,-58,0);say('hint:',await until(tip,lambda v:v.startswith('Push'),90));await pic('run');
        for i in range(1,8):await touch('touchMove',[(cx-20-34*i/7,cy-58-98*i/7)]);await pg.wait_for_timeout(40)
        r=await until(tip,lambda v:v=='',40);await pic('running');say('ran');await lift()
        print('errors',errs[:6])
        # the second drawer
        await pg.goto('http://x.test/?new');await pg.wait_for_function("()=>document.body.classList.contains('no-map')",timeout=60000);await pg.wait_for_timeout(1500);say('?new: own game',(await save())['tut'],'new game',(await save('demons-new'))['tut'])
        await e("()=>{const o=JSON.parse(localStorage.getItem('demons-new'));o.tut=9;o.bound=['fire'];localStorage.setItem('demons-new',JSON.stringify(o))}");await pg.reload();await pg.wait_for_timeout(9000);say('reloaded there: new game',(await save('demons-new'))['tut'],await e("()=>document.getElementById('where').textContent"));await pic('new')
        await pg.goto('http://x.test/?new');await pg.wait_for_function("()=>document.body.classList.contains('no-map')",timeout=60000);say('opened again: new game',(await save('demons-new'))['tut'])
        # somebody who has played before
        await e("()=>localStorage.setItem('demons-save',JSON.stringify({bound:['imp'],active:'imp',mill:4}))");await pg.goto('http://x.test/');await pg.wait_for_timeout(9000);say('an older game:',await e("()=>[document.body.className,document.getElementById('where').textContent]"),(await save()).get('tut'));await pic('old')
        print('errors',errs[:6]);await b.close()
    cv2.imwrite(sys.argv[2],np.hstack(pics),[cv2.IMWRITE_JPEG_QUALITY,88])
asyncio.run(main())
