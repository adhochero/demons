# the page exactly as it is online, with its own clock: open it, make a witch, land, come back later, go on. python3 real_test.py page.html OUT.jpg
import os
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
import sys,json,asyncio,io,time;sys.path.insert(0,ROOT+'/tests')
import shots2
from PIL import Image
from playwright.async_api import async_playwright
page,out=sys.argv[1:3];W,H=(int(v) for v in (sys.argv[3] if len(sys.argv)>3 else '320x568').split('x'));ims=[]
async def main():
    s=open(page).read();three=open(ROOT+'/node_modules/three/build/three.min.js').read();bad=[]
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
        c=await b.new_context(viewport={'width':W,'height':H},device_scale_factor=.6,has_touch=True);pg=await c.new_page()
        pg.on('pageerror',lambda e:bad.append(str(e)[:300]))
        async def h_(r):
            u=r.request.url
            if 'three' in u: await r.fulfill(body=three,content_type='text/javascript')
            elif u.startswith('http://x.test/'): await r.fulfill(body=s,content_type='text/html')
            elif 'googleapis' in u: await r.fulfill(body=shots2.FONTS,content_type='text/css')
            else: await r.fulfill(body='',content_type='text/css')
        await pg.route('**/*',h_)
        async def shot(n):ims.append(Image.open(io.BytesIO(await pg.screenshot(type='png'))).convert('RGB'));print('%5.1f s'%(time.time()-T),n,await pg.evaluate("()=>[document.body.className,Object.fromEntries(Object.keys(localStorage).map(k=>{const o=JSON.parse(localStorage[k]);return[k,[o.ch,o.tut,o.look&&o.look.hair,Math.round(o.time||0)]]}))]"),flush=True)
        T=time.time();await pg.goto('http://x.test/');await pg.wait_for_selector('#hnew',state='visible',timeout=90000);await pg.wait_for_timeout(1500);await shot('home')
        await pg.click('#hnew',timeout=60000);await pg.wait_for_selector('#wdone',state='visible',timeout=60000);await pg.wait_for_timeout(2500);await shot('make')
        await pg.click('#wtabs [data-t=hair]');await pg.click('#wgrid [data-v=braids]');await pg.wait_for_timeout(2500);await shot('braids')
        await pg.click('#wdone');await pg.wait_for_timeout(6000);await shot('boat');await pg.wait_for_timeout(30000);await shot('later')
        await pg.reload();await pg.wait_for_selector('#hnew',state='visible',timeout=90000);await pg.wait_for_timeout(2000);await shot('again')
        await pg.evaluate("()=>{const o=JSON.parse(localStorage['demons-save']);Object.assign(o,{ch:6,tut:99,did:['people'],know:['stick','run','roll','map','bag','book','home']});localStorage.setItem('demons-save-3',JSON.stringify({...o,at:Date.now()+5000,look:{...o.look,hair:'bob',tone:4}}))}")
        await pg.reload();await pg.wait_for_selector('#hgo',state='visible',timeout=90000);await pg.wait_for_timeout(2000);await shot('two')
        await pg.click('#hgo');await pg.wait_for_timeout(5000);await shot('on')
        await b.close()
    print('errors:',bad)
asyncio.run(main())
S=Image.new('RGB',(sum(i.width+6 for i in ims),ims[0].height));x=0
for i in ims:S.paste(i,(x,0));x+=i.width+6
S.save(out,quality=88);print(S.size)
