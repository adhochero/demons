# the beginning exactly as published, with a real finger, in real time: nothing in the page is changed, and nothing in it is known here but what's on the screen.
# python3 begin_real.py page.html [out.jpg] [w h]
import os
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
import asyncio,sys,time,json
from playwright.async_api import async_playwright
sys.path.insert(0,ROOT+'/tests')
import shots2,cv2,numpy as np
W,H=(int(sys.argv[3]),int(sys.argv[4])) if len(sys.argv)>4 else (390,780)
async def main():
    s=open(sys.argv[1]).read();three=open(ROOT+'/node_modules/three/build/three.min.js').read();pics=[]
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);c=await b.new_context(viewport={'width':W,'height':H},device_scale_factor=.3,has_touch=True,is_mobile=True);pg=await c.new_page();errs=[]
        pg.on('pageerror',lambda e:errs.append('PAGE '+str(e)));pg.on('console',lambda m:errs.append(m.type+' '+m.text[:300]) if m.type in('error','warning') and 'GL Driver' not in m.text else None)
        async def hd(r):
            u=r.request.url
            if 'three' in u:await r.fulfill(body=three,content_type='text/javascript')
            elif u.startswith('http://x.test/'):await r.fulfill(body=s,content_type='text/html')
            elif 'googleapis' in u:await r.fulfill(body=shots2.FONTS,content_type='text/css')
            else:await r.fulfill(body='',content_type='text/css')
        await pg.route('**/*',hd);e=pg.evaluate;cd=await c.new_cdp_session(pg)
        tip=lambda:e("()=>{const t=document.getElementById('tip');return t.classList.contains('gone')?'':t.textContent}");talk=lambda:e("()=>{const t=document.getElementById('talk');return t.hidden?null:[document.getElementById('tsay').textContent,document.querySelectorAll('#tpick button').length]}")
        SAVE='demons-new' if 'new' in ''.join(sys.argv[5:]) else 'demons-save'
        save=lambda k=SAVE:e("k=>JSON.parse(localStorage.getItem(k)||'null')",k)
        async def pic(n):await pg.screenshot(path=f'/tmp/r_{n}.png');pics.append(cv2.imread(f'/tmp/r_{n}.png'))
        t0=time.time();say=lambda *a:print('%6.1f'%(time.time()-t0),*a,flush=True)
        async def until(ok,sec=90,each=None):
            t=time.time()
            while time.time()-t<sec:
                v=await tip();k=await talk()
                if ok(v,k):return v or k
                if each:await each()
                await pg.wait_for_timeout(60)
            say('GAVE UP',repr(await tip()),await talk());await pic('gave_up');raise SystemExit(1)
        touch=lambda t,pts:cd.send('Input.dispatchTouchEvent',{'type':t,'touchPoints':[{'x':x,'y':y,'id':1} for x,y in pts]})
        R=await e("()=>0")
        await pg.goto('http://x.test/'+(sys.argv[5] if len(sys.argv)>5 else ''));await pg.wait_for_function("()=>document.body.classList.contains('no-map')&&!document.body.classList.contains('fresh')",timeout=90000);say('it starts on the boat, saved:',await save());await pg.wait_for_timeout(1500);await pic('boat')
        R=min(64,.35*min(W,H)*.6);R=64;cx,cy=30+R*1.35 if W>330 else 30+R*1.35,H-30-R*1.35
        async def thumb(dx,dy):
            """puts it down and pulls it there, and leaves it there"""
            await touch('touchStart',[(cx,cy)])
            for i in range(1,6):await touch('touchMove',[(max(2,cx+dx*i/5),cy+dy*i/5)]);await pg.wait_for_timeout(16)
        lift=lambda:touch('touchEnd',[])
        async def slow_lift():
            await touch('touchMove',[(cx,cy)]);await pg.wait_for_timeout(260);await lift()
        async def tap(x,y):await touch('touchStart',[(x,y)]);await pg.wait_for_timeout(40);await lift()
        async def swipe(x,y,dx,dy):
            # a quick one. Drawing takes a lot longer here than on any phone, so the events carry the time a finger would have made them
            t=time.time();ev=lambda k,p,s:cd.send('Input.dispatchTouchEvent',{'type':k,'touchPoints':[{'x':q[0],'y':q[1],'id':1} for q in p],'timestamp':t+s})
            await asyncio.gather(ev('touchStart',[(x,y)],0),ev('touchMove',[(x+dx*.5,y+dy*.5)],.025),ev('touchMove',[(x+dx,y+dy)],.05),ev('touchEnd',[],.055))
        async def listen(n=30):
            """taps on until they're done"""
            l=[]
            for _ in range(n*8):
                q=await talk()
                if not q:break
                if not l or l[-1]!=q[0]:l.append(q[0])
                b=await e("()=>{const b=document.querySelector('#tpick button.in');if(!b)return null;const r=b.getBoundingClientRect();return[r.left+r.width/2,r.top+r.height/2]}")
                await tap(*(b or (W/2,H-60)));await pg.wait_for_timeout(240)
            return l
        # where she is, and the others: read from outside with the browser's own tools, the page itself doesn't know about it
        g=(await cd.send('Runtime.evaluate',{'expression':"document.getElementById('game')",'objectGroup':'me'}))['result']['objectId'];l=(await cd.send('DOMDebugger.getEventListeners',{'objectId':g}))['listeners']
        i=(await cd.send('Runtime.getProperties',{'objectId':l[0]['handler']['objectId'],'ownProperties':True}))['internalProperties'];sc=next(q for q in i if q['name']=='[[Scopes]]')['value']['objectId'];V={}
        for q in (await cd.send('Runtime.getProperties',{'objectId':sc}))['result']:
            if 'value' in q and 'objectId' in q['value']:
                for v in (await cd.send('Runtime.getProperties',{'objectId':q['value']['objectId']}))['result']:
                    if v['name'] in('TUTOR','P','PORCH','HALL') and v['name'] not in V and 'objectId' in v.get('value',{}):V[v['name']]=v['value']['objectId']
        async def way(who):
            r=await cd.send('Runtime.callFunctionOn',{'objectId':V['TUTOR'],'functionDeclaration':"function(P,w){const o=w==='devil'?this.mine[0]&&this.mine[0].d.g.position:this.crew[w];if(!o)return null;const x=o.x-P.position.x,z=o.z-P.position.z,r=.7071*(x-z),f=-.7071*(x+z),l=Math.hypot(r,f)||1;return[r/l,f/l,l]}",'arguments':[{'objectId':V['P']},{'value':who}],'returnByValue':True});return r['result'].get('value')
        async def door(o,dx,dz):
            """up to a door, and on through it. dx, dz: which way that is"""
            r=await cd.send('Runtime.callFunctionOn',{'objectId':V['P'],'functionDeclaration':"function(o,dx,dz){let x=o.x-this.position.x,z=o.z-this.position.z;if(Math.hypot(x,z)<.45){x=dx;z=dz}const r=.7071*(x-z),f=-.7071*(x+z),l=Math.hypot(r,f)||1;return[r/l,f/l]}",'arguments':[{'objectId':V[o]},{'value':dx},{'value':dz}],'returnByValue':True});q=r['result'].get('value')
            if q:await touch('touchMove',[(max(2,cx+q[0]*50),cy-q[1]*50)])
        async def follow(who,d,near=1.6):
            """the thumb is down already: towards them"""
            q=await way(who)
            if q:await touch('touchMove',[(max(2,cx+q[0]*d),cy-q[1]*d)] if q[2]>near else [(cx,cy)])
        say('hint:',await until(lambda v,k:v=='Drag to walk'));await pic('walk');await thumb(0,-56);say('hint:',await until(lambda v,k:v=='Tap her to talk'));await slow_lift();await pic('tap')
        async def tapher():await tap(W*.47,H*.31);await pg.wait_for_timeout(900)
        await until(lambda v,k:k,60,tapher);await pic('talk');
        # out of it with a tap next to the paper, and back in
        await tap(W*.5,H*.12);await pg.wait_for_timeout(700);say('a tap next to it, she is gone:',await talk() is None or (await e("()=>document.getElementById('talk').classList.contains('off')")));say('hint:',await until(lambda v,k:v=='Tap her to talk'));await until(lambda v,k:k,60,tapher);say('and she goes on:',await listen());say('saved:',(await save())['tut'])
        await thumb(-12,-54);v=await until(lambda v,k:v.startswith('Pull it'),200,lambda:follow('farmer',54));say('hint:',v);await slow_lift();await pg.wait_for_timeout(1500);await pic('run');await thumb(-46,-112);v=await until(lambda v,k:v.startswith('Flick'),90,lambda:follow('farmer',138,.1));say('hint:',v);await pic('roll');await slow_lift();await pg.wait_for_timeout(500)
        async def flick():await swipe(cx,cy,95,-40);await pg.wait_for_timeout(700)
        v=await until(lambda v,k:v.startswith('Tap it'),60,flick);say('hint:',v);await pg.wait_for_timeout(1200);await pic('lock')
        P=[(W*x,H*y) for y in(.40,.33,.47,.27,.54) for x in(.35,.60,.18,.80,.48)];n=[0]
        async def tapit():await tap(*P[n[0]%len(P)]);n[0]+=1;await pg.wait_for_timeout(350)
        v=await until(lambda v,k:v.startswith('Swipe up'),60,tapit);say('hint:',v,'after',n[0],'taps');await pg.wait_for_timeout(600);await pic('attack')
        k=[0]
        async def fight():
            k[0]+=1;await swipe(W-84,H-110,0,-62);await pg.wait_for_timeout(420)
            if k[0]%7==0:await flick()
            if k[0]%5==0 and (await tip()).startswith('Tap it'):await tapit()
        await until(lambda v,k:k,240,fight);say('the hunter is there after',k[0],'swipes');await pg.wait_for_timeout(900);await pic('hunter');say('he says:',await listen())
        # home with the farmer
        say('hint:',await until(lambda v,k:v.startswith('Follow the farmer')));await pic('home');await thumb(0,-56);await until(lambda v,k:k,240,lambda:follow('farmer',138,2.2));await slow_lift();await pic('here');say('she says:',await listen())
        say('hint:',await until(lambda v,k:v.startswith('Go in')));await thumb(-30,-40);await until(lambda v,k:v.startswith('Your new place'),60,lambda:door('PORCH',-1,0));await slow_lift();await pg.wait_for_timeout(1500);await pic('inside');say('saved:',(await save())['tut'])
        say('hint:',await until(lambda v,k:v.startswith('The farmer is waiting')));await thumb(0,56);await until(lambda v,k:k,60,lambda:door('HALL',0,-1));await slow_lift();await pic('and');say('she says:',await listen())
        say('hint:',await until(lambda v,k:v.startswith('Follow the lights')));await pg.wait_for_timeout(1500);await pic('lights');q=await save();say('saved:',q['tut'],q['know'],q.get('mark'))
        await pg.reload();await pg.wait_for_function("()=>!document.body.classList.contains('fresh')",timeout=90000);await pg.wait_for_timeout(4000);say('after a reload:',repr(await tip()),await e("()=>document.body.className"));await pic('again')
        print('errors',errs[:5]);h=max(i.shape[0] for i in pics)
        if len(sys.argv)>2 and sys.argv[2]!='-':cv2.imwrite(sys.argv[2],np.hstack(pics),[cv2.IMWRITE_JPEG_QUALITY,86])
        await b.close()
asyncio.run(main())
