# talking to everybody in the village with a real finger: does she get there, does it fit on small phones, and what if something gets in the way. python3 talk_test.py page.html
import os
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
import asyncio,sys,json
sys.path.insert(0,ROOT+'/tests')
import shots2
shots2.HOOK=shots2.HOOK.replace("window.G={","window.G={berserk,quiet,HUG,TALK,TOWN,LINES,MILL,onScreen,RT_:RT,F_:F,get told(){return told},",1)
if 'get pet()' not in shots2.HOOK:shots2.HOOK=shots2.HOOK.replace("window.G={","window.G={get pet(){return pet},",1)
JS=r"""()=>{const P=G.P.position;for(const k in G.KINDS){if(G.berserk[k]){G.berserk[k].g.fear=null;G.berserk[k]=null}G.quiet[k]=1e9}
 window.Q={P,who:k=>G.TOWN.folk.find(p=>p.kind===k),text:()=>document.getElementById('tsay').textContent,tip:()=>document.getElementById('tip').classList.contains('gone')?'':document.getElementById('tip').textContent,
 /* next to somebody, wherever they are right now */
 by(k,r=3){const p=Q.who(k);for(let i=0;i<40;i++){const a=.8+i*.4,x=p.x+Math.sin(a)*r,z=p.z+Math.cos(a)*r,c={x,z};G.art.bump(c,.35);if(Math.hypot(c.x-x,c.z-z)<.02){G.goOut(x,z,.8);break}}G.vel.set(0,0,0);G.run(20);return[+Math.hypot(P.x-p.x,P.z-p.z).toFixed(1),!!p.path]},
 at(k){G.draw();const p=Q.who(k);return G.onScreen(p.x,p.o.tall*.5,p.z)}}}"""
async def main(pg):
    e=pg.evaluate;await e(open(ROOT+'/tests/play.js').read());await e(JS);m=pg.mouse
    async def tap(k):
        x,y=await e("k=>Q.at(k)",k);await m.move(x,y);await m.down();await m.up();return[round(x),round(y)]
    async def through(k,n=9):
        i=await e("()=>{let i=0;while(!G.TALK.talks()&&G.TALK.on()&&i++<800)G.run(1);return G.TALK.talks()?+(i/60).toFixed(1):-1}");out=[];wide=True
        for _ in range(n):
            await e("()=>G.run(400)")
            if not await e("()=>G.TALK.talks()"):break
            out.append(await e("Q.text()"));q=await e("()=>{const r=document.getElementById('talk').getBoundingClientRect(),t=document.getElementById('tsay').getBoundingClientRect(),s=document.querySelector('#talk .seal').getBoundingClientRect();return r.left>=0&&r.right<=innerWidth&&r.top>0&&r.bottom<=innerHeight&&s.right<=innerWidth&&t.bottom<=r.bottom}");wide=wide and q
            b=await pg.locator('#tpick .call').all()
            if b:await b[-1].click()
            else:await pg.locator('#tpaper').click(position={'x':140,'y':50})
        return i,out,wide
    print('--- everybody, three times each')
    for k in('seamstress','baker','shepherd','farmer','girl','digger','woodcutter','innkeeper','priest'):
        for t in range(3):
            await e("([k,t])=>{G.sv.mill=k==='seamstress'?4:t?3:0;return Q.by(k)}",[k,t]);await tap(k);i,out,fits=await through(k);print('   ' if i>=0 and out and fits else '!! ',k,'after',i,'s','fits' if fits else 'too big',json.dumps(out,ensure_ascii=False))
    print('--- in the way of it')
    async def case(name,k,during,after="()=>[G.TALK.on(),!!Q.who('baker').talk,document.getElementById('talk').hidden,document.body.classList.contains('talks'),Q.tip()]",before='()=>0'):
        await e("k=>Q.by(k)",k);await e(before);await tap(k);r=await e(during);await pg.wait_for_timeout(350);print('%-40s'%name,json.dumps(r),json.dumps(await e(after),ensure_ascii=False))
    await case('the seal','baker',"()=>{let i=0;while(!G.TALK.talks()&&i++<800)G.run(1);G.run(30);document.querySelector('#talk .seal').click();G.run(60);return'closed'}")
    await case('walks away before it starts','baker',"()=>{G.run(8);for(let i=0;i<60;i++){PLAY.steer(Q.P.x+6,Q.P.z,false);G.run(1)}PLAY.stop();return G.TALK.on()}")
    await case('thumb held since before the tap','baker',"()=>{let i=0;while(!G.TALK.talks()&&i++<800){PLAY.steer(Q.P.x+6,Q.P.z,false);G.run(1)}PLAY.stop();const t=G.TALK.talks();G.TALK.stop();return[t,i]}","()=>G.TALK.on()","()=>{PLAY.steer(Q.P.x+6,Q.P.z,false);G.pad.id=77}")
    await case('rolls away before it starts','baker',"()=>{G.run(8);G.startDodge(1,0);G.run(40);return G.TALK.on()}")
    await case('a berserk one comes','baker',"()=>{let i=0;while(!G.TALK.talks()&&i++<800)G.run(1);G.spawn('imp',9,Q.P.x+5,Q.P.z);const d=G.demons[G.demons.length-1];d.mad=true;d.wait=9;G.run(20);const r=G.TALK.on();d.mad=false;return r}")
    await case('goes home in the middle of it','baker',"()=>{let i=0;while(!G.TALK.talks()&&i++<800)G.run(1);G.goHome();G.run(20);return[G.TALK.on(),G.room]}")
    await case('while somebody walks','girl',"()=>{let i=0;while(!G.TALK.talks()&&G.TALK.on()&&i++<900)G.run(1);const r=[G.TALK.talks(),+(i/60).toFixed(1)];G.TALK.stop();return r}",before="()=>{const p=Q.who('girl');G.TOWN.setOff(p,(p.n+2)%p.day.length);G.run(30);return!!p.path}")
    print('--- with a devil they are afraid of')
    for k,d in(('seamstress','spider'),('baker','fire'),('baker','imp'),('seamstress','brute')):
        await e("([k,d])=>{G.TALK.stop();G.sv.mill=0;G.sv.bound=[d];G.summon(d);for(const p of G.TOWN.folk){p.used=0;p.run=null;p.scare=0}Q.by(k,2.6);G.run(60)}",[k,d]);r=await e("k=>!!Q.who(k).run",k);await tap(k);await e("()=>G.run(200)");print(k,'and',d,'backs off:',r,'talks:',await e("()=>[G.TALK.talks(),Q.tip()]"))
        await e("()=>{G.TALK.stop();G.summon(null)}")
async def both():
    for w,h in((390,844),(320,568),(844,390)):
        print('=====',w,h);await shots2.session(sys.argv[1],main,w,h,.5)
        if len(sys.argv)<3:break
asyncio.run(both())
