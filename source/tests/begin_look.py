# pictures while the beginning is being played. python3 begin_look.py page.html folder [w h dpr] [from part]
import os
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
import os
exec(open(ROOT+'/tests/begin_test.py').read())
OUT=sys.argv[2] if len(sys.argv)>2 else '/tmp/bl';os.makedirs(OUT,exist_ok=True)
W_,H_,DP=(int(sys.argv[3]),int(sys.argv[4]),float(sys.argv[5])) if len(sys.argv)>5 else (390,844,1)
WHICH=set(sys.argv[6].split(',')) if len(sys.argv)>6 and sys.argv[6] else None
N=[0]
async def snap(pg,name):
    N[0]+=1
    if WHICH and name not in WHICH:return
    await pg.evaluate("()=>{G.drawPad(1/60);G.drawCombat(1/60);G.renderer.render(G.scene,G.cam)}");await pg.wait_for_timeout(420);await pg.screenshot(path=f'{OUT}/{N[0]:02d}-{name}.png')
D="G.TUTOR.mine[0].d";E="G.TUTOR.crew.farmer"
async def f(pg):
    e=pg.evaluate;await start(pg,0)
    try:
        await e("()=>ME.tick(200)");await snap(pg,'boat')
        await e("()=>{ME.until(()=>ME.part()===1,14);ME.tick(110)}");await snap(pg,'walk')
        await e(f"()=>{{ME.to({E},3.4);ME.tick(50)}}");await snap(pg,'tap')
        await e(f"()=>{{ME.tapOn({E}.o);ME.until(()=>G.TALK.talks(),8);ME.tick(150)}}");await snap(pg,'talk')
        await e("()=>{G.TALK.next();ME.tick(4);G.TALK.next();ME.tick(40);ME.leave();ME.tick(90)}");await snap(pg,'left-her')
        await e(f"()=>{{ME.tapOn({E}.o);ME.until(()=>G.TALK.talks(),8);ME.tick(120)}}");await snap(pg,'goes-on')
        await e("()=>{ME.talk();ME.until(()=>ME.part()===2,5);ME.tick(30)}")
        await e(f"()=>{{ME.until(()=>G.TUTOR.me.s>12,12,()=>ME.thumb({E},50));const q=G.at(47.0,-117.5);ME.until(()=>G.TUTOR.me.d>4.6,8,()=>ME.thumb({{x:q[0]-6*G.RT_.x*1.0,z:q[1]-6*G.RT_.z}},50));ME.off();ME.tick(24)}}");await snap(pg,'stray')
        await e(f"()=>{{ME.until(()=>G.TUTOR.me.s>14.5&&G.TUTOR.me.d<2,14,()=>ME.thumb({E},50));ME.tick(4)}}");await snap(pg,'plays')
        await e(f"()=>{{ME.until(()=>{E}.fear>.2,20,()=>ME.thumb({E},50));ME.tick(20)}}");await snap(pg,'dont-look')
        await e(f"()=>{{ME.until(()=>{E}.fear===1,8,()=>ME.thumb({E},30));ME.off();ME.tick(8)}}");await snap(pg,'devil')
        await e("()=>ME.tick(42)");await snap(pg,'gather')
        await e("()=>ME.tick(40)");await snap(pg,'berserk')
        await e(f"()=>{{ME.until(()=>G.TUTOR.slow,8);ME.tick(74)}}");await snap(pg,'run-hint')
        await e(f"()=>{{for(let i=0;i<14;i++){{ME.thumb({E},104);ME.tick()}}}}");await snap(pg,'run-thumb')
        await e(f"()=>{{for(let i=0;i<70;i++){{ME.thumb({E},135);ME.tick()}}}}");await snap(pg,'runs')
        await e(f"()=>{{ME.until(()=>G.TUTOR.slow,12,()=>ME.thumb({E},135));for(let i=0;i<46;i++){{ME.thumb({E},135);ME.tick()}}ME.off();ME.tick(20)}}");await e("()=>ME.until(()=>G.TUTOR.tip&&G.TUTOR.tip.t%1.5>.50&&G.TUTOR.tip.t%1.5<.56,4)");await snap(pg,'roll-hint')
        await e("()=>{ME.flick(.3);ME.tick(16)}");await snap(pg,'rolls')
        await e("()=>{ME.until(()=>G.TUTOR.slow,8);ME.tick(50)}");await snap(pg,'lock-hint')
        await e(f"()=>{{ME.tapOn({D});ME.tick(44)}}");await snap(pg,'swipe-hint')
        await e("()=>{ME.swipe(0);ME.tick(26)}");await snap(pg,'bolt')
        await e("()=>{ME.fight(4.2)}");await snap(pg,'fight')
        await e("()=>{ME.fight(60,()=>ME.part()===4);const H=()=>G.TUTOR.crew.hunter;ME.until(()=>H()&&H().stab&&Math.hypot(H().x-H().stab.at.x,H().z-H().stab.at.z)<3.4,8)}");await snap(pg,'stay-back')
        await e(f"()=>{{ME.until(()=>!{'G.TUTOR.crew.hunter'}.to,5);ME.tick(33)}}");await snap(pg,'lifts')
        await e("()=>{ME.until(()=>G.TUTOR.crew.hunter.stab.pin,3);ME.tick(9)}");await snap(pg,'stabs')
        await e(f"()=>{{ME.until(()=>{D}.ash>.34,5)}}");await snap(pg,'burn1')
        await e(f"()=>{{ME.until(()=>{D}.ash>.68,5)}}");await snap(pg,'burn2')
        await e("()=>{ME.until(()=>ME.part()===5,9);ME.tick(48)}");await snap(pg,'is-it-gone')
        await e("()=>{ME.until(()=>G.TALK.talks(),14);ME.tick(150)}");await snap(pg,'that-was')
        await e("()=>{let n=0;while(!G.TUTOR.crew.hunter.hand.visible&&n++<20){ME.until(()=>ME.said(),16);const b=[...document.getElementById('tpick').children].filter(o=>!/map/.test(o.textContent));if(b.length)b[b.length-1].click();else G.TALK.next();ME.tick(3)}ME.tick(170)}");await snap(pg,'map')
        await e("()=>{ME.talk();ME.until(()=>ME.part()===6,8);ME.auto({max:20,stop:()=>G.TUTOR.me.s>47})}");await snap(pg,'way-home')
        await e("()=>{ME.auto({max:90,stop:()=>ME.part()===7});ME.auto({max:9,stop:()=>G.TUTOR.crew.farmer.to===null});ME.tick(10)}");await snap(pg,'there-it-is')
        await e("()=>{ME.auto({max:20,stop:()=>G.TALK.talks()});ME.tick(130)}");await snap(pg,'here-we-are')
        await e("()=>{ME.auto({max:40,read:1,stop:()=>/^Go in/.test((G.TUTOR.tip||{}).text)});ME.tick(60)}");await snap(pg,'go-in')
        await e("()=>{ME.auto({max:20,stop:()=>G.room&&!G.trip});ME.tick(50)}");await snap(pg,'inside')
        await e("()=>{ME.auto({max:40,read:1,stop:()=>!G.room&&!G.trip&&G.TALK.talks()&&/priest/.test(document.getElementById('tsay').textContent)&&ME.said()})}");await snap(pg,'one-more-thing')
        await e("()=>{ME.auto({max:40,read:1,stop:()=>!G.TUTOR.on});ME.tick(150)}");await snap(pg,'lights')
    except Exception as x:print('EXC',str(x)[:900])
    await flush(pg)
if __name__=='__main__':asyncio.run(shots2.session(sys.argv[1],f,W_,H_,DP,init="localStorage.clear()"))
