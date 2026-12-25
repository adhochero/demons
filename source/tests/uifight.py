# a whole little fight on the new page: weaken a devil, bind it, exorcise the next, and look at the screen in between
import os
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
import asyncio,sys
sys.path.insert(0,ROOT+'/tests')
import shots2
shots2.HOOK=shots2.HOOK.replace("window.G={","window.G={WISP:()=>wisps.length,",1)
from shots2 import session
P=sys.argv[1]
async def f(pg):
    e=pg.evaluate;s=lambda n:pg.screenshot(path=f'/tmp/y_{n}.jpg',type='jpeg',quality=90)
    await e("()=>{document.getElementById('tip').classList.add('gone');G.sv.bound=['imp'];G.summon('imp');G.go(-119-3.5,-8-4,30);const d=G.demons.find(d=>d.kind==='brute');G.P.position.x=d.g.position.x-3.4;G.P.position.z=d.g.position.z+2.6;G.target=d;d.mad=true;d.wait=0;G.me.hp=62;G.me.mp=40;G.st.v=55;for(let i=0;i<260&&!d.wind;i++)G.run(1);G.run(26);G.draw()}");await s('fight')
    await e("()=>{const d=G.demons.find(d=>d.kind==='brute');G.me.hp=80;G.harm(d,999);G.run(30);G.draw()}");await s('beaten')
    print(await e("()=>{G.choose(true);let w=0;while(!G.sv.bound.includes('brute')&&w++<900)G.run(1);G.run(10);G.draw();return [G.sv.bound,document.getElementById('tip').textContent]}"));await s('bound')
    await pg.click('#bookb');await pg.wait_for_timeout(500);print('opens on',await e("()=>document.querySelector('.page.r h2').textContent"));await s('book');await pg.click('#book .seal')
    print(await e("()=>{G.go(165-3,10-3,30);const p=G.P.position,q=d=>Math.hypot(d.g.position.x-p.x,d.g.position.z-p.z),d=G.demons.filter(d=>d.kind==='imp').sort((a,b)=>q(a)-q(b))[0];p.x=d.g.position.x+2.2;p.z=d.g.position.z+1.6;G.run(2);d.mad=true;G.harm(d,999);G.run(10);G.choose(false);const a=G.WISP();G.run(150);G.draw();return [a+' wisps',G.WISP()+' left']}"))
    # windows keep her safe, also the map
    print('hurt with the map open:',await e("()=>{document.getElementById('mapb').click();const d=G.demons.find(d=>!d.dead)||G.demons[0];G.go(130,32,30);const q=G.demons.find(d=>d.kind==='storm');q.mad=true;q.wait=0;G.me.hp=100;G.run(600);const h=G.me.hp;document.getElementById('mapb').click();q.mad=true;q.wait=0;G.run(500);return [h,G.me.hp]}"))
asyncio.run(session(P,f,390,844,2))
