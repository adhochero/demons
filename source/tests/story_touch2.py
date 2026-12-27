# more things the story wants a finger on: the bones, the grave, a leaf on the map, the people with something on their mind, the way into the church. python3 story_touch2.py page.html [WxH]
import os
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
import sys,math;sys.path.insert(0,ROOT+'/tests')
import tl
page=sys.argv[1];W,H=(int(v) for v in (sys.argv[2] if len(sys.argv)>2 else '390x844').split('x'))
async def fn(pg):
    c=await pg.context.new_cdp_session(pg);ev=pg.evaluate
    async def tap(x,y):
        await c.send('Input.dispatchTouchEvent',{'type':'touchStart','touchPoints':[{'x':x,'y':y}]});await c.send('Input.dispatchTouchEvent',{'type':'touchEnd','touchPoints':[]});await pg.wait_for_timeout(120);await ev("G.run(4)")
    TIP="(document.getElementById('tip').classList.contains('gone')?'':document.getElementById('tip').textContent)"
    async def hinted(part,word,sec=8):
        await ev(f"G.TUTOR.tale.jump({part});G.run(60)")
        t=await ev(f"(()=>{{let t=0;while(t<{sec*60}&&!{TIP}.includes({word!r})){{G.run(1);t++}}G.run(30);G.draw();return t/60}})()")
        q=await ev("(()=>{const g=G.TUTOR.tip&&G.TUTOR.tip.g;if(!g||!g.who)return null;const o=g.who()[0][0],p=o.g.position;return G.onScreen(p.x,(p.y||0)+(o.k?o.k.h:1)*.5,p.z)})()")
        print(f'{word!r} after {t:.1f} s, at',q and [round(v) for v in q],'of',W,H)
        if q:
            await tap(*q);await ev("G.run(60)");print('   then',await ev(f"[{TIP},G.TUTOR.holds,document.body.className]"))
    await hinted(16,'Have a closer look');await hinted(18,'Bury him')
    # the map: a leaf
    await ev("G.TUTOR.tale.jump(7);G.run(120);G.sv.brew='burn';document.getElementById('mapb').click();G.run(20)");await pg.wait_for_timeout(500)
    b=await pg.locator('svg.grows').first.bounding_box();await tap(b['x']+b['width']/2,b['y']+b['height']/2);print('leaf:',b,await ev("JSON.stringify(G.TRAIL.mark)"))
    await pg.locator('#chart .seal').click();await ev("G.run(20)")
    # people with something on their mind
    for part,kind in((4,'farmer'),(5,'seamstress'),(7,'baker')):
        await ev(f"G.TUTOR.tale.jump({part});G.run(150)")
        r=await ev("""k=>{const p=G.TOWN.folk.find(p=>p.kind===k);if(!p||!p.o)return 'nobody';const a=Math.atan2(G.P.position.x-p.x,G.P.position.z-p.z);G.P.position.set(p.x+Math.sin(a)*2.2,0,p.z+Math.cos(a)*2.2);G.run(30);G.draw();return[...G.onScreen(p.x,p.o.g.position.y+p.o.tall*.5,p.z),!!G.LINES.about(p)]}""",kind)
        if r=='nobody':print(kind,r);continue
        await tap(r[0],r[1]);print(kind,[round(v) if not isinstance(v,bool) else v for v in r],'talks after',await ev("(()=>{let t=0;while(t<240&&!G.TALK.talks()){G.run(1);t++}return[t/60,G.TALK.talks()&&document.getElementById('tsay').textContent.slice(0,40)]})()"))
        await ev("G.run(30)")
    # the church, on foot, with the thumb
    await ev("G.TUTOR.tale.jump(13);G.run(100);(()=>{const D=G.NAVE.DOOR,[x,z]=G.at(D.or,D.of);G.P.position.set(x,0,z);G.run(20);G.draw()})()")
    x,y=await ev("[G.cx,G.cy]");d=await ev("(()=>{const D=G.NAVE.DOOR;return[D.ur,-D.uf]})()")
    await c.send('Input.dispatchTouchEvent',{'type':'touchStart','touchPoints':[{'x':x,'y':y}]});await c.send('Input.dispatchTouchEvent',{'type':'touchMove','touchPoints':[{'x':x+d[0]*46,'y':y+d[1]*46}]})
    print('church door:',await ev("(()=>{let t=0;while(t<300&&!G.NAVE.in){G.run(1);t++}return[t/60,G.NAVE.in]})()"));await c.send('Input.dispatchTouchEvent',{'type':'touchEnd','touchPoints':[]})
    await ev("G.run(120)");print('inside',await ev("(()=>{let t=0;while(t<600&&!G.TALK.talks()){G.run(1);t++}return[t/60,document.getElementById('tsay').textContent]})()"))
    print('oops',await ev("G.TUTOR.oops"))
tl.go(page,fn,W,H)
