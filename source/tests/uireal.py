# the new screen with real fingers, exactly as published
import os
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
import asyncio,sys,time
from playwright.async_api import async_playwright
sys.path.insert(0,ROOT+'/tests')
import shots
async def go(p,w,h,q=''):
    s=open(sys.argv[1]).read();three=open(ROOT+'/node_modules/three/build/three.min.js').read()
    b=await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);c=await b.new_context(viewport={'width':w,'height':h},device_scale_factor=1,has_touch=True,is_mobile=True);pg=await c.new_page();errs=[]
    pg.on('pageerror',lambda e:errs.append('PAGE '+str(e)));pg.on('console',lambda m:errs.append(m.type+' '+m.text[:300]) if m.type in('error','warning') and 'GL Driver' not in m.text else None)
    async def hd(r):
        u=r.request.url
        if 'three' in u:await r.fulfill(body=three,content_type='text/javascript')
        elif u.startswith('http://x.test/'):await r.fulfill(body=s,content_type='text/html')
        elif 'googleapis' in u:await r.fulfill(body=shots.FONTS,content_type='text/css')
        else:await r.fulfill(body='',content_type='text/css')
    await pg.route('**/*',hd);t=time.time()
    await pg.add_init_script("if(!localStorage.getItem('demons-save'))localStorage.setItem('demons-save',JSON.stringify({soot:7,bound:['imp','fire','brute'],active:'imp'}))")
    await pg.goto('http://x.test/'+q);print(w,h,q,'loaded %.1f s'%(time.time()-t));await pg.wait_for_timeout(2500)
    return b,c,pg,errs
async def main():
    async with async_playwright() as p:
        b,c,pg,errs=await go(p,390,780);cd=await c.new_cdp_session(pg);sh=lambda n:pg.screenshot(path=f'/tmp/q_{n}.png')
        async def drag(x0,y0,x1,y1,ms=0,steps=6):
            await cd.send('Input.dispatchTouchEvent',{'type':'touchStart','touchPoints':[{'x':x0,'y':y0,'id':1}]})
            for i in range(steps):await cd.send('Input.dispatchTouchEvent',{'type':'touchMove','touchPoints':[{'x':x0+(x1-x0)*(i+1)/steps,'y':y0+(y1-y0)*(i+1)/steps,'id':1}]});await pg.wait_for_timeout(25)
            await pg.wait_for_timeout(ms);await cd.send('Input.dispatchTouchEvent',{'type':'touchEnd','touchPoints':[]});await pg.wait_for_timeout(200)
        st=lambda:pg.evaluate("()=>({book:!book_(),map:!map_(),gear:document.getElementById('gear').hidden})".replace('book_()',"document.getElementById('book').hidden").replace('map_()',"document.getElementById('chart').hidden"))
        name=lambda:pg.evaluate("()=>{const h=document.querySelector('.page.r h2');return h&&h.textContent}")
        print('start',await st(),await pg.inner_text('#soot') if False else await pg.evaluate("()=>[document.getElementById('soot').textContent,document.getElementById('where').textContent]"));await sh('start')
        await pg.tap('#mapb');await pg.wait_for_timeout(600);print('tap map',await st());await sh('map')
        await pg.tap('#bookb');await pg.wait_for_timeout(500);print('tap book',await st(),await name())
        r=await pg.evaluate("()=>{const r=document.getElementById('spread').getBoundingClientRect();return[r.x,r.y,r.width,r.height]}");cx,cy=r[0]+r[2]/2,r[1]+r[3]/2
        await drag(cx+90,cy,cx-70,cy);await pg.wait_for_timeout(900);print('swipe left',await name());await drag(cx+90,cy,cx-70,cy);await pg.wait_for_timeout(900);print('swipe left',await name());await drag(cx+90,cy,cx-70,cy);await pg.wait_for_timeout(700);print('swipe past the end',await name());await drag(cx-90,cy,cx+70,cy);await pg.wait_for_timeout(900);print('swipe right',await name())
        await pg.tap('.call');await pg.wait_for_timeout(500);print('summon',await pg.evaluate("()=>[document.getElementById('soot').textContent,document.querySelector('.call').textContent,document.getElementById('pet').getAttribute('aria-label')]"));await sh('book')
        await pg.tap('.tab[data-k=imp]');await pg.wait_for_timeout(900);print('and the other one, for free',await pg.evaluate("()=>[document.querySelector('.call').disabled,document.querySelector('.call').textContent]"),await name())
        await pg.tap('#book .seal');await pg.wait_for_timeout(300);print('seal',await st());await pg.tap('#mapb');await pg.wait_for_timeout(500);await pg.touchscreen.tap(200,755);await pg.wait_for_timeout(300);print('tap outside',await st());await pg.tap('#mapb');await pg.wait_for_timeout(500);await pg.tap('#chart .seal');await pg.wait_for_timeout(300);print('X on the map',await st())
        X,Y=30+64*1.35,780-30-64*1.35;a=await pg.evaluate("()=>document.getElementById('where').textContent");await drag(X,Y,X+50,Y,1500);await sh('walk')
        print('errors',errs[:5]);await b.close()
        b,c,pg,errs=await go(p,780,390,'?tune');cd=await c.new_cdp_session(pg);await pg.screenshot(path='/tmp/q_tune.png');print('tune button hidden:',await pg.evaluate("()=>document.getElementById('gear').hidden"))
        await pg.tap('#mapb');await pg.wait_for_timeout(600);t0=await pg.evaluate("()=>document.getElementById('sheet').scrollTop");await cd.send('Input.synthesizeScrollGesture',{'x':300,'y':200,'yDistance':140,'gestureSourceType':'touch'});await pg.wait_for_timeout(300);print('slides',t0,await pg.evaluate("()=>document.getElementById('sheet').scrollTop"));await pg.screenshot(path='/tmp/q_lmap.png');print('errors',errs[:5]);await b.close()
asyncio.run(main())
