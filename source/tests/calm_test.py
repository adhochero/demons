# magic only in a fight, with a real finger: nothing happens in the village, the compass comes when something is after her or she locks on, and goes again. And the list in the tuning window scrolls. python3 calm_test.py page.html [WxH]
import os
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
import sys;sys.path.insert(0,ROOT+'/tests')
import tl,shots2
from PIL import Image
if 'DUEL' not in shots2.HOOK:shots2.HOOK=shots2.HOOK.replace("window.G={","window.G={get DUEL(){return DUEL},drawC:dt=>{drawPad(dt);drawCombat(dt)},",1)
page=sys.argv[1];W,H=(int(v) for v in (sys.argv[2] if len(sys.argv)>2 else '390x844').split('x'));P=[]
async def fn(pg):
    ev=pg.evaluate;c=await pg.context.new_cdp_session(pg)
    async def touch(pts,wait=0):
        await c.send('Input.dispatchTouchEvent',{'type':'touchStart','touchPoints':[{'x':pts[0][0],'y':pts[0][1]}]})
        for x,y in pts[1:]:
            await c.send('Input.dispatchTouchEvent',{'type':'touchMove','touchPoints':[{'x':x,'y':y}]})
            if wait:await pg.wait_for_timeout(wait)
        await c.send('Input.dispatchTouchEvent',{'type':'touchEnd','touchPoints':[]});await pg.wait_for_timeout(60)
    S="[+G.DUEL.k.toFixed(2),G.DUEL.on,+G.me.mp.toFixed(0),+G.me.ward.toFixed(1),G.shots.length,document.getElementById('tip').classList.contains('gone')?'':document.getElementById('tip').textContent]"
    run=lambda n:ev(f"(()=>{{for(let i=0;i<{n};i++){{G.run(1);G.drawC(1/60)}}}})()")
    async def pic():
        await ev("G.renderer.render(G.scene,G.cam)");await pg.wait_for_timeout(120);await pg.screenshot(path='/tmp/ct.png');P.append(Image.open('/tmp/ct.png').convert('RGB'))
    x,y=await ev("G.wh_||[0,0]")
    if not x:x,y=W-84,H-92
    await ev("G.go(3,-9,60)");await run(80);print('village',await ev(S));await pic()
    for n,(dx,dy) in dict(up=(0,-60),right=(60,0),down=(0,60),left=(-60,0)).items():
        await touch([(x,y),(x+dx*.5,y+dy*.5),(x+dx,y+dy)]);await run(4);print('  swipe',n,await ev(S))
    # a berserk one, further away than it notices her
    await ev("(()=>{for(let i=G.demons.length;i--;){G.scene.remove(G.demons[i].g);G.demons.splice(i,1)}G.go(84,82,40);for(let i=G.demons.length;i--;){G.scene.remove(G.demons[i].g);G.demons.splice(i,1)}const q=G.at(84+1.5,82+9.3);G.spawn('imp',99,q[0],q[1]);const d=G.demons[G.demons.length-1];d.home={x:q[0],z:q[1]};d.fear=1;d.hold=1;G.foe_=d;G.run(1);d.wait=9})()")
    f="(()=>{const d=G.foe_,p=d.g.position;return[+Math.hypot(p.x-G.P.position.x,p.z-G.P.position.z).toFixed(1),!!d.mad]})()"
    print('one that hasn’t seen her',await ev(f),await ev(S))
    q=await ev("(()=>{const p=G.foe_.g.position;return G.onScreen(p.x,p.y+.8,p.z)})()");print('  on screen',[round(v) for v in q])
    await ev("G.foe_.mad=false");await touch([q]);await run(1);print('  tapped',await ev("G.target===G.foe_"),await ev(S));await run(12);print('  .2 s later',await ev(S));await pic()
    await touch([q]);await run(2);print('  tapped again',await ev("G.target===null"),await ev(S));await ev("G.foe_.mad=false");
    for t in range(8):
        await ev("G.foe_.mad=false");await run(10);print('   ',round((t+1)/6,1),'s',await ev(S))
    await ev("G.foe_.mad=true");await run(6);print('it comes for her',await ev(S));await run(20);await pic()
    await touch([(x,y),(x,y+30),(x,y+60)]);await run(2);print('  swipe down',await ev(S))
    await ev("(()=>{const d=G.foe_;d.mad=true;G.target=d;d.g.position.x=G.P.position.x+5;d.g.position.z=G.P.position.z;d.hp=1;G.me.mp=100})()");await touch([(x,y),(x,y-30),(x,y-60)]);await run(40);print('beaten',await ev("G.foe_.stun>0||!!G.foe_.stun"),await ev(S));await run(50);print('  a moment later',await ev(S));await pic()
    # the list
    await ev("document.getElementById('gear').hidden=false;document.getElementById('gear').click()");await pg.wait_for_timeout(200)
    b=await pg.locator('#tunes').bounding_box();m=await ev("(()=>{const t=document.getElementById('tunes');return[t.scrollTop,t.clientHeight,t.scrollHeight]})()");print('list',b,m);await pic()
    want="[...document.querySelectorAll('#go button')].find(b=>b.textContent.includes('After the end'))"
    for k in range(30):
        r=await ev(f"(()=>{{const q={want}.getBoundingClientRect(),t=document.getElementById('tunes').getBoundingClientRect();return[q.left+q.width/2,q.top+q.height/2,q.bottom<t.bottom-30&&q.top>t.top]}})()")
        if r[2]:break
        X=b['x']+b['width']*.3;await touch([(X,b['y']+b['height']*(.8-.6*i/12)) for i in range(13)],12);await pg.wait_for_timeout(500)
    print('  after',k,'swipes at',await ev("document.getElementById('tunes').scrollTop"),r);await pg.wait_for_timeout(300);await pic();await touch([(r[0],r[1])]);await pg.wait_for_timeout(300);await ev("G.run(120)");print('  tapped "After the end": chapter',await ev("G.sv.ch"),'window closed',await ev("document.getElementById('panel').hidden"))
    # all the way down, and a slider
    await ev("document.getElementById('gear').click()");await pg.wait_for_timeout(200)
    for k in range(60):
        a=await ev("document.getElementById('tunes').scrollTop");await touch([(b['x']+b['width']*.3,b['y']+b['height']*(.85-.7*i/8)) for i in range(9)],8);await pg.wait_for_timeout(350)
        if k>2 and await ev("document.getElementById('tunes').scrollTop")==a:break
    print('  the bottom after',k,await ev("(()=>{const t=document.getElementById('tunes');return[t.scrollTop+t.clientHeight,t.scrollHeight]})()"));await pic()
    s=await ev("(()=>{const q=document.getElementById('t-k2').getBoundingClientRect(),v=+document.getElementById('t-k2').value;return[q.left,q.top+q.height/2,q.width,v]})()");await touch([(s[0]+s[2]*.45,s[1])]+[(s[0]+s[2]*(.45+.04*i),s[1]) for i in range(1,8)],12);print('  a slider still slides',s[3],'->',await ev("document.getElementById('t-k2').value"))
    print('oops',await ev("G.TUTOR.oops"))
    O=Image.new('RGB',(W*len(P),H))
    for i,p in enumerate(P):O.paste(p,(i*W,0))
    O.save(f'/tmp/calm_{W}x{H}.jpg',quality=86)
tl.go(page,fn,W,H)
