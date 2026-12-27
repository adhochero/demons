# the page exactly as published, with its own loop: does it start, and does every part of the story start from the list without an error? python3 story_real.py page.html [seconds in each]
import os
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
import asyncio,sys,time
from playwright.async_api import async_playwright
import shots2
S=open(sys.argv[1]).read();three=open(ROOT+'/node_modules/three/build/three.min.js').read();SEC=float(sys.argv[2]) if len(sys.argv)>2 else 2
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);c=await b.new_context(viewport={'width':320,'height':568},device_scale_factor=.5,has_touch=True);pg=await c.new_page();errs=[]
        pg.on('pageerror',lambda e:errs.append(str(e)[:300]));pg.on('console',lambda m:errs.append(m.text[:300]) if m.type=='error' else None)
        async def h(r):
            u=r.request.url
            if 'three' in u:await r.fulfill(body=three,content_type='text/javascript')
            elif u.startswith('http://x.test/'):await r.fulfill(body=S,content_type='text/html')
            else:await r.fulfill(body='',content_type='text/css')
        await pg.route('**/*',h);t=time.time();await pg.goto('http://x.test/?tune');await pg.wait_for_function("document.querySelectorAll('#go button').length>20",timeout=90000);print('up after %.1f s'%(time.time()-t))
        await pg.wait_for_timeout(5000);n=await pg.evaluate("[...document.querySelectorAll('#go button')].map(b=>b.textContent)")
        for i,q in enumerate(n):
            if not(q.startswith('Story') or q.startswith('First')):continue
            e0=len(errs);await pg.evaluate(f"document.querySelectorAll('#go button')[{i}].click()");await pg.wait_for_timeout(int(SEC*1000))
            r=await pg.evaluate("[JSON.parse(localStorage.getItem('demons-save')||'{}').ch,document.body.className,document.getElementById('tip').classList.contains('gone')?'':document.getElementById('tip').textContent]");print(q,'|',r,'|',errs[e0:])
        await pg.reload();await pg.wait_for_timeout(9000);print('after closing it',await pg.evaluate("JSON.parse(localStorage.getItem('demons-save')||'{}').ch"),errs[-3:]);await b.close()
asyncio.run(main())
