# the new story with real fingers, in real time: everything goes through touches on the screen, like on a phone. What to do next comes from the same player as in play.py, but it only points, and the fingers do it.
# python3 real.py PAGE WxH SECONDS FROM [TO] [reload-at-seconds]. FROM: title (from the start screen on), r0…r4 or a part
import asyncio,sys,time,json,math,os;sys.path.insert(0,'/home/claude/work/new/t');sys.path.insert(0,'/home/claude/work/live')
import nl,shots2
from playwright.async_api import async_playwright
a=sys.argv[1:]+['']*4;page=a[0];W,H=(int(v) for v in a[1].split('x'));SEC=float(a[2]);frm=a[3];to=a[4];again=float(a[5] or 1e9);DPR=.34
BOT=open('/home/claude/work/new/t/bot1.js').read()
for x,y,n in(("else T.next();","else B.X.next();",1),("o[i||0].click()","B.X.click(o[i||0])",1),("$('dim').click()","B.X.click($('dim'))",1),("g.click();B.wait=.6}return}\n   const q=G.BAG.cooking","B.X.click(g);B.wait=.6}return}\n   const q=G.BAG.cooking",1),("if(e)e.click();B.wait=.4","if(e)B.X.click(e);B.wait=.4",1),("if(l.length)l[0][1]();","if(l.length)B.X.who(l[0][0]);",1),("G.BAG.tap(x,y);return","B.X.tap(x,y);return",1),("if(!G.BAG.use.hidden)G.BAG.use.click()","if(!G.BAG.use.hidden)B.X.click(G.BAG.use)",1),("T.ask(p)}return}}","B.X.who(p.o)}return}}",2),("if(!U.tap(a[0],a[1]))B.note('cannot tap '+k+' at '+a.map(v=>v|0))","B.X.tap(a[0],a[1])",1)):
    assert BOT.count(x)==n,(BOT.count(x),x);BOT=BOT.replace(x,y)
i=BOT.index("B.a=(B.a||0)+.35;");j=BOT.index("else B.dn=0;return}",i);BOT=BOT[:i]+"B.X.stir(q.c[0],q.c[1],q.R)}"+BOT[j:]
BOT=BOT.replace("G.cast(","B.X.cast(").replace("G.startDodge(","B.X.dodge(").replace("G.choose(","B.X.choose(").replace("G.target=d;const hot","B.X.lock(d);const hot").replace("for(let i=0;i<sec*60;i++){B.step();G.run(1)","for(let i=0;i<sec*60;i++){B.step()")
X="""()=>{const B=G.bot,q=B.X={l:[],walk:null,mid:e=>{const r=e.getBoundingClientRect();return[r.left+r.width/2,r.top+r.height/2]},tap(x,y){q.l.push(['tap',x,y])},click(e){if(e&&!e.hidden){const[x,y]=e.id==='dim'?[innerWidth/2,innerHeight-14]:q.mid(e);q.tap(x,y)}},next(){q.tap(...q.mid(document.getElementById('tsay')))},
  who(o){const p=o.g.position,h=o.tall||o.k&&o.k.h||1;q.tap(...G.onScreen(p.x,p.y+h*.5,p.z))},cast(i){q.l.push(['swipe',i])},dodge(x,y){q.l.push(['flick',x,y])},stir(x,y,R){q.l.push(['stir',x,y,R])},
  lock(d){if(G.target!==d&&!(q.w>0)){q.w=.5;const p=d.g.position;q.tap(...G.onScreen(p.x,p.y+d.k.h*.5,p.z))}},
  choose(bind,d){const p=d.g.position,a=G.onScreen(p.x,d.k.h*.45,p.z),b=G.onScreen(p.x+G.at(1,0)[0]*(d.r+.75),d.k.h*.45,p.z+G.at(1,0)[1]*(d.r+.75));q.l.push([bind?'circle':'slash',a[0],a[1],Math.hypot(b[0]-a[0],b[1]-a[1])])}};
  B.push=(x,z,run=true)=>{const R=G.at(1,0),F=G.at(0,1),l=Math.hypot(x,z)||1,r=(x*R[0]+z*R[1])/l,f=(x*F[0]+z*F[1])/l,k=run&&G.st.v>2&&!G.TUTOR.no('run')?G.T.R+G.T.pop+16:G.T.R*.96;q.walk=[r*k,-f*k]};B.rest=()=>{q.walk=null};B.god=true;
  q.go=dt=>{q.l=[];q.w=(q.w||0)-dt;const n=Math.max(1,Math.round(dt*60));for(let i=0;i<n;i++){B.step();if(q.l.length)break}return{l:q.l.slice(0,1),walk:q.walk,c:[G.cx,G.cy],wheel:G.wheel(),say:B.log.splice(0),ch:G.sv.ch,did:G.sv.did.length,fps:q.f,oops:G.TUTOR.oops.splice(0)}};let n=0,t=performance.now();const f=()=>{n++;const u=performance.now();if(u-t>1000){q.f=n;n=0;t=u}requestAnimationFrame(f)};f();return 1}"""
async def main():
    s=open(page).read();three=open('/tmp/t/node_modules/three/build/three.min.js').read();k="goHome();requestAnimationFrame(frame);\n}";assert k in s;h=shots2.HOOK;e=h.rindex("G.run(1);");s=s.replace(k,"goHome();"+h[:e]+"requestAnimationFrame(frame);"+h[e+9:])
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);c=await b.new_context(viewport={'width':W,'height':H},device_scale_factor=DPR,has_touch=True,is_mobile=True);pg=await c.new_page();errs=[]
        pg.on('pageerror',lambda e:errs.append('PAGE '+str(e)));pg.on('console',lambda m:errs.append(m.type+' '+m.text[:300]) if m.type in('error','warning') and 'GL Driver' not in m.text and 'Cannot set' not in m.text else None)
        async def hd(r):
            u=r.request.url
            if 'three' in u:await r.fulfill(body=three,content_type='text/javascript')
            elif u.startswith('http://x.test/') and '/voices/' not in u:await r.fulfill(body=s,content_type='text/html')
            elif '/voices/' in u:await r.fulfill(**shots2.voice(u))
            elif 'googleapis' in u:await r.fulfill(body=shots2.FONTS,content_type='text/css')
            else:await r.fulfill(body='',content_type='text/css')
        await pg.route('**/*',hd);ev=pg.evaluate;cd=await c.new_cdp_session(pg);t0=time.time();say=lambda *a:print('%6.1f'%(time.time()-t0),*a,flush=True)
        pts={}
        async def out(o):
            # one finger lifts and the other stays: for this browser that is a move without the one that is gone
            if o['type']=='touchEnd' and o['touchPoints']:o['type']='touchMove'
            try:await asyncio.wait_for(cd.send('Input.dispatchTouchEvent',o),4)
            except asyncio.TimeoutError:say('   (the browser lost a touch)',o['type'],len(o['touchPoints']))
            except Exception as e:say('   (',str(e)[:90],')')
        async def send(t,ts=None):
            o={'type':t,'touchPoints':[{'x':x,'y':y,'id':i} for i,(x,y) in pts.items()]}
            if ts:o['timestamp']=ts
            await out(o)
        cl=lambda x,y:(min(W-1,max(1,x)),min(H-1,max(1,y)))
        async def tap(x,y):
            pts[2]=cl(x,y);await send('touchStart');await pg.wait_for_timeout(30);del pts[2];await send('touchEnd')
        async def quick(f,l,dur):
            # a quick one, with finger f, whatever this computer needs to draw a picture: it is sent all at once, and the events carry the time a finger would have made them
            t=time.time()-dur;L=[]
            for i,q in enumerate(l):pts[f]=cl(*q);L.append({'type':'touchMove' if i else 'touchStart','touchPoints':[{'x':x,'y':y,'id':k} for k,(x,y) in pts.items()],'timestamp':t+dur*i/(len(l)-1)})
            del pts[f];L.append({'type':'touchEnd','touchPoints':[{'x':x,'y':y,'id':k} for k,(x,y) in pts.items()],'timestamp':t+dur+.004})
            await asyncio.gather(*[out(o) for o in L])
        path=lambda l,dur:quick(2,l,dur)
        async def boot(first):
            await pg.goto('http://x.test/') if first else await pg.reload()
            await pg.wait_for_function("()=>window.G&&G.TUTOR",timeout=120000);await ev("("+BOT+")()");await ev("("+X+")()");await ev("()=>{window.EV=[];for(const k of['pointerdown','pointermove','pointerup','pointercancel'])addEventListener(k,e=>{EV.push([k.slice(7),e.timeStamp|0,performance.now()|0,e.clientX|0,e.clientY|0,e.pointerId]);if(EV.length>14)EV.shift()},true)}")
        await boot(True)
        mid=lambda q:ev("q=>{const e=document.querySelector(q);if(!e||!e.offsetParent&&getComputedStyle(e).position!=='fixed')return null;const r=e.getBoundingClientRect();return r.width?[r.left+r.width/2,r.top+r.height/2]:null}",q)
        if 1:
            await pg.wait_for_timeout(2500);q=await mid('#hnew');say('new game at',q);await tap(*q);await pg.wait_for_timeout(2500);say('the wardrobe:',await ev("[...document.querySelectorAll('button')].filter(b=>b.offsetParent).map(b=>b.textContent.trim()||b.getAttribute('aria-label')).slice(0,24)"))
            for _ in range(8):
                q=await ev("()=>{const b=[...document.querySelectorAll('button')].filter(b=>b.offsetParent&&/^(Done|Ready|Start|That.s me|Go)/.test(b.textContent.trim()))[0];if(!b)return null;const r=b.getBoundingClientRect();return[b.textContent,r.left+r.width/2,r.top+r.height/2]}")
                if q:say('tap',q);await tap(q[1],q[2])
                await pg.wait_for_timeout(1500)
                if await ev("G.TUTOR.on"):break
        if frm[0]=='r':await ev("n=>G.TUTOR.begin(n)",int(frm[1:]));await pg.wait_for_timeout(1500)
        elif frm!='title':
            for _ in range(12):
                await pg.wait_for_timeout(700)
                if not await ev("!!G.trip"):break
            await ev("n=>{G.sv.bound=[];G.TUTOR.tale.jump(n)}",int(frm));await pg.wait_for_timeout(3000);say('part',frm,await ev("[G.sv.ch,G.TUTOR.on,G.sv.did.slice(-2)]"))
        last=time.time();down=False;n=0;T0=time.time();w_=None
        while time.time()-T0<SEC:
            if time.time()-T0>again:
                again_=await ev("()=>[G.sv.ch,G.sv.did.slice(-3),G.sv.tut,G.sv.road]");say('RELOAD at',again_);globals()['again']=1e9;pts.clear();down=False;await boot(False);await pg.wait_for_timeout(1500);q=await mid('#hgo');say('title:',q and 'Continue',await ev("()=>document.getElementById('hgo').textContent"))
                if q:await tap(*q)
                await pg.wait_for_timeout(2500);say('after the reload:',await ev("()=>[G.sv.ch,G.sv.did.slice(-3),G.sv.tut,G.sv.road,G.room]"));last=time.time()
            u=time.time();dt=min(.5,u-last);last=u;r=await ev("dt=>G.bot.X.go(dt)",dt);n+=1
            for t,x in r['say']:say(x)
            if r['oops']:say('OOPS',r['oops'])
            if r['l'] and os.environ.get('SHOW'):say('   does',r['l'],w_,'down',down,await ev('()=>[G.pad.id,...EV.slice(-3).map(e=>e[0]+e[5]+":"+e[3]+","+e[4])]'))
            if n%150==0:say('   --',r['fps'],'pictures a second, part',r['ch'],r['did'],'walk',r['walk'],'down',down,await ev("()=>[G.pad.id,G.pad.mode,+G.pad.x.toFixed(0),+G.pad.y.toFixed(0),G.P.position.x.toFixed(1),G.P.position.z.toFixed(1),document.getElementById('tip').textContent,G.TUTOR.holds,G.TALK.on(),(f=>f&&[f.road,f.waits,f.s,f.x.toFixed(1),f.z.toFixed(1),f.v,f.to,f.stuck,f.talk,f.off,G.TUTOR.me.s,G.TUTOR.me.d])(G.TUTOR.crew.farmer)]"))
            w=w_=r['walk'];c_=r['c']
            if w:
                if not down:pts[1]=tuple(c_);await send('touchStart');down=True
                pts[1]=cl(c_[0]+w[0],c_[1]+w[1]);await send('touchMove')
            elif down:
                pts[1]=tuple(c_);await send('touchMove');await pg.wait_for_timeout(90);del pts[1];await send('touchEnd');down=False
            for q in r['l']:
                k=q[0]
                if k=='tap':await tap(q[1],q[2])
                elif k=='swipe':x,y=r['wheel'];d={0:(0,-1),1:(1,0),2:(0,1),3:(-1,0)}[q[1]];await path([(x+d[0]*i*11,y+d[1]*i*11) for i in range(6)],.09)
                elif k=='flick':
                    if down:del pts[1];await send('touchEnd');down=False
                    x,y=c_;l=math.hypot(q[1],q[2]) or 1;await quick(1,[(x+q[1]/l*i*22,y+q[2]/l*i*22) for i in range(5)],.07)
                    if globals().get('fl',0)<2:globals()['fl']=globals().get('fl',0)+1;say('flick',c_,await ev("()=>[G.dg,G.pad.id,G.TUTOR.slow,G.pad.f|0,...EV.slice(-7)]"))
                elif k=='slash':
                    x,y,R=q[1:];R=max(R*1.5,62);globals()['sl']=globals().get('sl',0)+1
                    if globals()['sl']<3:await pg.screenshot(path='/tmp/slash.png');say('slash at',q,await ev("([x,y])=>(e=>e?.outerHTML.slice(0,200))(document.elementFromPoint(x,y))",[x-R,y+R*.7]))
                    await path([(x+(i/4-1)*R,y-(i/4-1)*R*.7) for i in range(9)],.14)
                    if globals()['sl']<4:say('  got',await ev("()=>[EV.slice(-3),G.TUTOR.mute,G.unrest(),!!G.target,G.demons.map(d=>[d.kind,d.stun,d.offer,d.bye,d.odd,d.cry,d.vow,d.mad])]"))
                elif k=='circle':
                    # this one the way it comes on a phone that doesn't tell what was between two pictures: point by point
                    x,y,R=q[1:];R=max(R*1.15,44);at=lambda i:cl(x+math.cos(i*.42-1.5)*R,y+math.sin(i*.42-1.5)*R*.86);pts[2]=at(0);await send('touchStart')
                    for i in range(1,17):pts[2]=at(i);await send('touchMove');await pg.wait_for_timeout(12)
                    del pts[2];await send('touchEnd')
                elif k=='stir':
                    x,y,R=q[1:];t=time.time();pts[2]=(x+R,y);await send('touchStart')
                    for i in range(46):pts[2]=(x+math.cos(i*.42)*R,y+math.sin(i*.42)*R);await send('touchMove');await pg.wait_for_timeout(8)
                    del pts[2];await send('touchEnd')
            if to and await ev("t=>G.sv.did.includes(t)||t==='ch'+G.sv.ch",to):say('there');break
            await pg.wait_for_timeout(25)
        await pg.screenshot(path='/tmp/real.png');say('errors',errs[:5]);await b.close()
asyncio.run(main())
