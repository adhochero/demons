# the window where she's made, tab by tab, on a new game: python3 wardui.py PAGE OUT.jpg WxH [scroll in px] [js that gives a look]
import sys,asyncio,json,io;sys.path.insert(0,'/home/claude/work/new/t');sys.path.insert(0,'/home/claude/work/live')
import nl,shots2
from PIL import Image
from playwright.async_api import async_playwright
a=sys.argv[1:]+['']*3;page,out=a[:2];W,H=(int(v) for v in a[2].split('x'));scr=int(a[3] or 0);look=a[4]
async def main():
    s=open(page).read();three=open('/tmp/t/node_modules/three/build/three.min.js').read()if __import__('os').path.exists('/tmp/t/node_modules/three/build/three.min.js') else open(shots2.ROOT+'/node_modules/three/build/three.min.js').read();k="requestAnimationFrame(frame);\n}";assert s.count(k)==1
    s=s.replace(k,"window.Q={WARD,hero,VIEW,sv};requestAnimationFrame(frame);\n}");ims=[]
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
        c=await b.new_context(viewport={'width':W,'height':H},device_scale_factor=1.5,has_touch=True,is_mobile=True);pg=await c.new_page();pg.on('pageerror',lambda e:print('PAGE',e))
        async def hd(r):
            u=r.request.url
            if '/voices/' in u:await r.fulfill(**shots2.voice(u))
            elif 'three' in u:await r.fulfill(body=three,content_type='text/javascript')
            elif 'googleapis' in u:await r.fulfill(body=shots2.FONTS,content_type='text/css')
            elif u.startswith('http://x.test/'):await r.fulfill(body=s,content_type='text/html')
            else:await r.fulfill(body='',content_type='text/css')
        await pg.route('**/*',hd);await pg.goto('http://x.test/');await pg.wait_for_function("()=>window.Q",timeout=120000);await pg.wait_for_timeout(1500)
        await pg.tap('#hnew');await pg.wait_for_function("()=>window.Q&&Q.WARD.look&&!document.getElementById('ward').hidden",timeout=120000);await pg.wait_for_timeout(2500)
        for t in await pg.evaluate("[...document.querySelectorAll('#wtabs button')].map(b=>b.dataset.t)"):
            await pg.tap('#wtabs button[data-t=%s]'%t);await pg.wait_for_timeout(1700)
            if scr:await pg.evaluate("v=>{document.getElementById('wsheet').scrollTop=v}",scr);await pg.wait_for_timeout(200)
            m=Image.open(io.BytesIO(await pg.screenshot(type='png'))).convert('RGB');ims.append(m);print(t,await pg.evaluate("(()=>{const s=document.getElementById('wsheet');return[s.clientHeight,s.scrollHeight,JSON.stringify(Q.WARD.look)]})()"))
        await b.close()
    S=Image.new('RGB',(sum(m.width+6 for m in ims),ims[0].height),'#222');x=0
    for m in ims:S.paste(m,(x,0));x+=m.width+6
    S.save(out,quality=87);print(S.size)
asyncio.run(main())
