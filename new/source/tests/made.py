# makes a witch by tapping, and looks at who steps off the boat: python3 made.py PAGE OUT.jpg WxH
import sys,asyncio,json,io;sys.path.insert(0,'/home/claude/work/new/t');sys.path.insert(0,'/home/claude/work/live')
import nl,shots2
from PIL import Image
from playwright.async_api import async_playwright
page,out=sys.argv[1:3];W,H=(int(v) for v in sys.argv[3].split('x'))
async def main():
    s=open(page).read();three=open('/tmp/t/node_modules/three/build/three.min.js').read();k="requestAnimationFrame(frame);\n}";assert s.count(k)==1
    s=s.replace(k,"window.Q={WARD,hero,VIEW,sv};requestAnimationFrame(frame);\n}");ims=[]
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
        c=await b.new_context(viewport={'width':W,'height':H},has_touch=True,is_mobile=True);pg=await c.new_page();pg.on('pageerror',lambda e:print('PAGE',e))
        async def hd(r):
            u=r.request.url
            if '/voices/' in u:await r.fulfill(**shots2.voice(u))
            elif 'three' in u:await r.fulfill(body=three,content_type='text/javascript')
            elif 'googleapis' in u:await r.fulfill(body=shots2.FONTS,content_type='text/css')
            elif u.startswith('http://x.test/'):await r.fulfill(body=s,content_type='text/html')
            else:await r.fulfill(body='',content_type='text/css')
        await pg.route('**/*',hd);await pg.goto('http://x.test/');await pg.wait_for_function("()=>window.Q",timeout=120000);await pg.wait_for_timeout(1500)
        await pg.tap('#hnew');await pg.wait_for_function("()=>window.Q&&Q.WARD.look&&!document.getElementById('ward').hidden",timeout=120000);await pg.wait_for_timeout(1500)
        async def snap():ims.append(Image.open(io.BytesIO(await pg.screenshot(type='png'))).convert('RGB'))
        async def tap(sel):
            await pg.evaluate("s=>document.querySelector(s).scrollIntoView({block:'center'})",sel);await pg.wait_for_timeout(150);await pg.tap(sel);await pg.wait_for_timeout(350)
        await tap('#wtabs [data-t=hat]');await tap('#wgrid [data-v=witch]')
        for t,l in(('face',['[data-k=skin][data-v="4"]','[data-k=cheek][data-v=freckles]']),('eyes',['[data-k=eyes][data-v="9"]','[data-k=eye][data-v=cat]','[data-k=brow][data-v=bold]','[data-k=pup][data-v=star]']),('hair',['[data-k=hair][data-v=tails]','[data-k=tone][data-v="18"]'])):
            await tap('#wtabs [data-t=%s]'%t)
            for q in l:await tap('#wgrid '+q)
            await pg.wait_for_timeout(900);await snap()
        L=await pg.evaluate("JSON.stringify(Q.WARD.look)");print('chosen',L);print('on her while choosing hair: hat',await pg.evaluate("Q.hero.look.hat"))
        await pg.tap('#wdone');await pg.wait_for_timeout(4500);await snap()
        print('saved == chosen',await pg.evaluate("JSON.stringify(Q.sv.look)")==L,'hat',await pg.evaluate("Q.hero.look.hat"))
        # and the page is opened again
        await pg.reload();await pg.wait_for_function("()=>window.Q",timeout=120000);await pg.wait_for_timeout(2500);await snap();print('after a reload',json.loads(await pg.evaluate("JSON.stringify(Q.hero.look)"))==json.loads(L));await b.close()
    S=Image.new('RGB',(sum(m.width+6 for m in ims),ims[0].height),'#222');x=0
    for m in ims:S.paste(m,(x,0));x+=m.width+6
    S.save(out,quality=87);print(S.size)
asyncio.run(main())
