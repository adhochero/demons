# a new game when there is a saved one already: what the screen shows is what she gets, and it's another one every time. python3 newlook.py PAGE OUT.jpg WxH
import sys,asyncio,json,io;sys.path.insert(0,'/home/claude/work/new/t');sys.path.insert(0,'/home/claude/work/live')
import nl,shots2
from PIL import Image
from playwright.async_api import async_playwright
page,out=sys.argv[1:3];W,H=(int(v) for v in sys.argv[3].split('x'))
OLD={"ch":4,"tut":99,"know":["stick","run"],"did":[],"look":{"skin":5,"eyes":3,"tone":0,"hair":"short","hat":"none","coat":"witch","neck":"none"},"at":1e12,"bound":["imp"]}
async def main():
    s=open(page).read();three=open('/tmp/t/node_modules/three/build/three.min.js').read();k="requestAnimationFrame(frame);\n}";assert s.count(k)==1
    s=s.replace(k,"window.Q={get L(){return WARD.look},get h(){return hero.look},sv};requestAnimationFrame(frame);\n}");ims=[]
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
        for saved in(True,True,False):
            c=await b.new_context(viewport={'width':W,'height':H},has_touch=True,is_mobile=True);pg=await c.new_page();pg.on('pageerror',lambda e:print('PAGE',e))
            async def hd(r):
                u=r.request.url
                if '/voices/' in u:await r.fulfill(**shots2.voice(u))
                elif 'three' in u:await r.fulfill(body=three,content_type='text/javascript')
                elif 'googleapis' in u:await r.fulfill(body=shots2.FONTS,content_type='text/css')
                elif u.startswith('http://x.test/'):await r.fulfill(body=s,content_type='text/html')
                else:await r.fulfill(body='',content_type='text/css')
            await pg.route('**/*',hd)
            if saved:await pg.add_init_script("if(!sessionStorage.getItem('x')){sessionStorage.setItem('x','1');localStorage.setItem('demons2-save',"+json.dumps(json.dumps(OLD))+")}")
            await pg.goto('http://x.test/');await pg.wait_for_function("()=>window.Q",timeout=120000);await pg.wait_for_timeout(2500)
            shot=lambda:pg.screenshot(type='png')
            ims.append(Image.open(io.BytesIO(await shot())).convert('RGB'));print('home:',await pg.evaluate("JSON.stringify(Q.h)"))
            await pg.tap('#hnew');await pg.wait_for_timeout(1500);await pg.wait_for_function("()=>window.Q&&Q.L&&!document.getElementById('ward').hidden",timeout=120000);await pg.wait_for_timeout(3500)
            L,h=await pg.evaluate("[JSON.stringify(Q.L),JSON.stringify(Q.h)]");print(' chosen:',L,'\n shown :',h,'\n same:',json.loads(L)=={**json.loads(h)});ims.append(Image.open(io.BytesIO(await shot())).convert('RGB'))
            await pg.tap('#wdone');await pg.wait_for_timeout(4000);print(' saved :',await pg.evaluate("JSON.stringify(Q.sv.look)"),' same as shown:',await pg.evaluate("h=>JSON.stringify(Q.sv.look)===h",L),await pg.evaluate("Object.keys(localStorage)"))
            ims.append(Image.open(io.BytesIO(await shot())).convert('RGB'));await c.close()
        await b.close()
    S=Image.new('RGB',((W+6)*len(ims),H),'#222')
    for i,m in enumerate(ims):S.paste(m,(i*(W+6),0))
    S.save(out,quality=85);print(S.size)
asyncio.run(main())
