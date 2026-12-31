# another app and back again, on an iPhone that behaves like the bad ones: the sound that was there never wakes up again, or it says it's playing and isn't. Only a new one works, and only when it's made or woken while somebody touches the glass. snd_back_test.py page.html
import os
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
import sys;sys.path.insert(0,ROOT+'/tests')
import asyncio,shots2
from playwright.async_api import async_playwright
page=sys.argv[1];bad=[]
def ok(c,t):print(('  ok   ' if c else '  BAD  ')+str(t)[:260],flush=True);c or bad.append(t)
FAKE="""(()=>{const Real=window.AudioContext,P=Real.prototype,G=n=>Object.getOwnPropertyDescriptor(n in P?(()=>{let o=P;while(!Object.getOwnPropertyDescriptor(o,n))o=Object.getPrototypeOf(o);return o})():P,n).get;const st=G('state'),de=G('destination'),ct=G('currentTime');let touch=false;for(const e of['pointerup','touchend','click','keydown'])window.addEventListener(e,()=>{touch=true;setTimeout(()=>touch=false,0)},true);window.MADE=[];window.PHONE=%s;
 window.AudioContext=class extends Real{constructor(o){super(o);this.ill=null;this.free=!PHONE;this.an=new AnalyserNode(this,{fftSize:32768});this.an.connect(de.call(this));if(PHONE)super.suspend();MADE.push(this)}
  get destination(){return this.an}
  get state(){const s=st.call(this);return s==='closed'?s:this.ill==='interrupted'?'interrupted':this.ill?'running':this.free?s:'suspended'}
  get currentTime(){return this.ill==='stuck'?this.at:ct.call(this)}
  resume(){if(this.ill)return new Promise(()=>{});if(!this.free&&!touch)return new Promise(()=>{});this.free=true;return super.resume()}
  loud(){if(this.ill||st.call(this)!=='running')return 0;const a=new Float32Array(32768);this.an.getFloatTimeDomainData(a);let m=0;for(const v of a)m=Math.max(m,Math.abs(v));return m}};
 window.LOUD=()=>Math.max(0,...MADE.map(c=>c.loud()));window.OPEN=()=>MADE.filter(c=>c.state!=='closed').length;
 window.AWAY=how=>{if(PHONE)for(const c of MADE)if(st.call(c)!=='closed'){c.at=ct.call(c);c.ill=how}Object.defineProperty(document,'hidden',{configurable:true,get:()=>true});document.dispatchEvent(new Event('visibilitychange'))};
 window.HERE=()=>{Object.defineProperty(document,'hidden',{configurable:true,get:()=>false});document.dispatchEvent(new Event('visibilitychange'))};
 window.ILL=how=>{for(const c of MADE)if(st.call(c)!=='closed'){c.at=ct.call(c);c.ill=how}}})()"""
async def run(p,s,three,phone):
    print('an iPhone' if phone else 'anything else')
    b=await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']);k={'user_agent':'Mozilla/5.0 (iPhone; CPU iPhone OS 18_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.5 Mobile/15E148 Safari/604.1'} if phone else {}
    c=await b.new_context(viewport={'width':390,'height':780},device_scale_factor=1,has_touch=True,**k);await c.add_init_script(FAKE%('true' if phone else 'false'));pg=await c.new_page();errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    async def h_(r):
        u=r.request.url
        if 'three' in u:await r.fulfill(body=three,content_type='text/javascript')
        elif u.startswith('http://x.test/'):await r.fulfill(body=s,content_type='text/html')
        elif 'googleapis' in u:await r.fulfill(body=shots2.FONTS,content_type='text/css')
        else:await r.fulfill(body='',content_type='text/css')
    await c.route('**/*',h_);await pg.goto('http://x.test/');ev=pg.evaluate
    async def loud(sec):
        """the loudest it gets within so many seconds, and what's playing"""
        m=0
        for i in range(int(sec/.5)):await pg.wait_for_timeout(500);m=max(m,await ev('LOUD()'))
        return round(m,3)
    tap=lambda:pg.touchscreen.tap(195,390)
    await pg.wait_for_selector('#hnew',state='visible');await pg.wait_for_timeout(3000);ok(await loud(1)==0,'nothing before the first touch');await tap();m=await loud(9);q=await ev('SND.stats()');ok(m>.004,'the first touch wakes it up: %s %s'%(m,[q['state'],q['cur']]))
    for how in ['interrupted','liar','stuck']:
        await ev("h=>AWAY(h)",how);await pg.wait_for_timeout(1500);ok(await ev('LOUD()')==0,'quiet while it is away')
        await ev("HERE()");m=await loud(2.5)
        if phone:
            print('       back, before anybody touches it:',m);await tap()
        m=await loud(4);q=await ev('SND.stats()');ok(m>.004 and q['state']=='running' and 'wind' in q['rounds'],'%s: %s, and it is there again: %s %s'%(how,'one touch' if phone else 'without a touch',m,[q['state'],q['cur'],q['rounds'],await ev('OPEN()')]))
    if phone:
        for how in ['interrupted','stuck']:
            await ev("h=>ILL(h)",how);await pg.wait_for_timeout(1600);await tap();m=await loud(4);ok(m>.004,'%s in the middle of it, by a call or an alarm: one touch, %s'%(how,m))
        await ev("ILL('liar')");await pg.wait_for_timeout(900);await pg.touchscreen.tap(*(await ev("(()=>{const r=document.querySelector('#home .bell').getBoundingClientRect();return[r.left+r.width/2,r.top+r.height/2]})()")));m=await loud(4);ok(m>.004,'it only says it plays: the little bell repairs it, %s'%m)
    for i in range(8):await ev("AWAY('interrupted')");await pg.wait_for_timeout(120);await ev("HERE()");await pg.wait_for_timeout(160)
    await pg.wait_for_timeout(900);await tap();m=await loud(5);n=await ev('[OPEN(),MADE.length,SND.oops,SND.stats().cur]');ok(m>.004 and n[0]==1,'back and forth eight times: %s %s'%(m,n));ok(n[2]==[] and errs==[],[n[2],errs]);await b.close()
async def main():
    s=open(page).read();three=open(ROOT+'/node_modules/three/build/three.min.js').read()
    async with async_playwright() as p:
        for phone in(True,False):await run(p,s,three,phone)
    print('all fine' if not bad else '%d BAD'%len(bad))
asyncio.run(main())
