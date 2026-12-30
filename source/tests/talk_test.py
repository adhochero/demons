# talking to everybody in the village with a real finger: does she get there, does it fit on small phones, does it go on where she left off, and what if something gets in the way. python3 talk_test.py page.html
import os
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
import asyncio,sys,json
sys.path.insert(0,ROOT+'/tests')
import shots2
shots2.HOOK=shots2.HOOK.replace("window.G={","window.G={berserk,HUG,SHADE,TALK,TOWN,LINES,MILL,onScreen,RT_:RT,F_:F,get told(){return told},",1)
if 'get pet()' not in shots2.HOOK:shots2.HOOK=shots2.HOOK.replace("window.G={","window.G={get pet(){return pet},",1)
JS=r"""()=>{const P=G.P.position;G.calm();
 window.Q={P,who:k=>G.TOWN.folk.find(p=>p.kind===k),text:()=>document.getElementById('tsay').textContent,tip:()=>document.getElementById('tip').classList.contains('gone')?'':document.getElementById('tip').textContent,
 /* next to somebody, wherever they are right now */
 by(k,r=3,again=2){const p=Q.who(k);for(let i=0;i<40;i++){const a=.8+i*.4,x=p.x+Math.sin(a)*r,z=p.z+Math.cos(a)*r,c={x,z};G.art.bump(c,.35);if(Math.hypot(c.x-x,c.z-z)<.02){G.goOut(x,z,.8);break}}G.vel.set(0,0,0);G.run(20);/* when she turns up somebody may go and wait somewhere else */if(again&&Math.hypot(P.x-p.x,P.z-p.z)>r+2)return Q.by(k,r,again-1);return[+Math.hypot(P.x-p.x,P.z-p.z).toFixed(1),!!p.path]},
 at(k){G.draw();const p=Q.who(k);return G.onScreen(p.x,p.o.tall*.5,p.z)}}}"""
async def main(pg):
    e=pg.evaluate;await e(open(ROOT+'/tests/play.js').read());await e(JS);await e("()=>{G.goOut();G.run(5)}");m=pg.mouse
    async def tap(k):
        x,y=await e("k=>Q.at(k)",k);await m.move(x,y);await m.down();await m.up();return[round(x),round(y)]
    async def through(k,n=9):
        i=await e("()=>{let i=0;while(!G.TALK.talks()&&G.TALK.on()&&i++<800)G.run(1);return G.TALK.talks()?+(i/60).toFixed(1):-1}");out=[];wide=True
        for _ in range(n):
            await e("()=>G.run(400)");await pg.wait_for_timeout(460)
            if not await e("()=>G.TALK.talks()"):break
            out.append(await e("Q.text()"));q=await e("()=>{const r=document.getElementById('talk').getBoundingClientRect(),t=document.getElementById('tsay').getBoundingClientRect(),l=[...document.querySelectorAll('#tpick .call')].map(o=>o.getBoundingClientRect());return r.left>=0&&r.right<=innerWidth&&r.top>17&&r.bottom<=innerHeight&&t.bottom<=r.bottom&&l.every(q=>q.bottom<=r.bottom+1&&q.top>=t.bottom)}");wide=wide and q
            b=await pg.locator('#tpick .call').all()
            if b:await b[-1].click()
            else:await pg.locator('#tpaper').click(position={'x':140,'y':50})
        return i,out,wide
    print('--- everybody, three times each')
    for k in('seamstress','baker','shepherd','farmer','girl','digger','woodcutter','innkeeper','priest','hunter'):
        for t in range(1 if k=='hunter' else 0,3):
            await e("([k,t])=>{G.sv.mill=k==='seamstress'?4:t?3:0;return Q.by(k)}",[k,t]);await tap(k);i,out,fits=await through(k);print('   ' if i>=0 and out and fits else '!! ',k,'after',i,'s','fits' if fits else 'too big',json.dumps(out,ensure_ascii=False))
    print('--- leaves in the middle of it, at every line, with the X, and comes back')
    async def shut_():
        await e("()=>G.run(3)");x,y=await e("()=>{const r=document.getElementById('tshut').getBoundingClientRect();return[r.left+r.width/2,r.top+r.height/2]}");await pg.wait_for_timeout(260);await m.move(x,y);await m.down();await m.up();await e("()=>G.run(4)")
    async def out_():
        """a tap well away from the paper and from both of them"""
        x,y=await e("()=>{const r=document.getElementById('tpaper').getBoundingClientRect();return r.left>80?[r.left-50,r.top+30]:[innerWidth-24,Math.min(r.top-70,innerHeight*.5)]}");await m.move(x,y);await m.down();await m.up();await e("()=>G.run(4)")
    for k,mill in(('priest',0),('priest',3),('seamstress',3),('baker',0),('shepherd',0),('farmer',0)):
        for deep in range(7):
            await e("([k,s])=>{G.TALK.stop();G.sv.mill=s;for(const p of G.TOWN.folk)G.TALK.forget(p);if(k==='seamstress')G.sv.scarf=null;return Q.by(k)}",[k,mill]);await tap(k)
            if not await e("()=>{let i=0;while(!G.TALK.talks()&&G.TALK.on()&&i++<800)G.run(1);return G.TALK.talks()}"):print('!! no answer from',k);break
            for _ in range(deep):
                await e("()=>G.run(400)")
                if not await e("()=>G.TALK.talks()"):break
                b=await pg.locator('#tpick .call.in').all()
                if b:await b[0].click()
                else:await pg.locator('#tpaper').click(position={'x':140,'y':50})
                await e("()=>G.run(3)")
            if not await e("()=>G.TALK.talks()"):break
            await e("()=>G.run(40)");was=await e("Q.text()");all_=await e("()=>!document.getElementById('tmore').hasAttribute('hidden')&&G.TALK.last()");await out_();stay=await e("()=>G.TALK.talks()");await shut_();off=not await e("()=>G.TALK.on()");await e("()=>G.run(90)")
            await tap(k);await e("()=>{let i=0;while(!G.TALK.talks()&&G.TALK.on()&&i++<900)G.run(1);G.run(30)}");now=await e("()=>G.TALK.talks()?Q.text():null");print('   ' if off and stay and (now==was or all_) else '!! ',k,mill,'line',deep+1,'left' if off else 'STILL TALKING',repr(was),'' if now==was else 'that was the last one' if all_ else 'then '+repr(now))
    print('--- where she taps')
    await e("()=>{G.TALK.stop();G.sv.mill=0;for(const p of G.TOWN.folk)G.TALK.forget(p);return Q.by('priest')}");await tap('priest');await e("()=>{let i=0;while(!G.TALK.talks()&&i++<800)G.run(1);G.run(3)}");await out_();print('right after it has begun, next to the paper: still talks',await e("()=>G.TALK.talks()"))
    await e("()=>G.run(200)");a=await e("Q.text()");await tap('priest');await e("()=>G.run(60)");print('on whoever is talking: goes on',await e("()=>G.TALK.talks()"),a!=await e("Q.text()"))
    r=await e("()=>{const r=document.getElementById('tpaper').getBoundingClientRect();return[r.left+80,r.bottom+9]}");await e("()=>G.run(200)");a=await e("Q.text()");await m.move(*r);await m.down();await m.up();await e("()=>G.run(60)");print('just under the paper: goes on',await e("()=>G.TALK.talks()"),a!=await e("Q.text()"))
    await e("()=>G.run(400)");await m.move(60,innerH:=await e('innerHeight*.4'));await m.down();await m.move(130,innerH+10,steps=4);await m.up();await e("()=>G.run(4)");print('a swipe next to it: still talks',await e("()=>G.TALK.talks()"))
    await e("()=>{G.run(10);G.cast(0);G.startDodge(1,0);G.run(20)}");print('a spell and a roll: still talks',await e("()=>G.TALK.talks()"));await out_();print('next to the paper: stays',await e("()=>G.TALK.talks()"));await shut_();print('the X: leaves',not await e("()=>G.TALK.on()"))
    print('--- in the way of it')
    async def case(name,k,during,after="()=>[G.TALK.on(),!!Q.who('baker').talk,document.getElementById('talk').hidden,document.body.classList.contains('talks'),Q.tip()]",before='()=>0'):
        await e("k=>Q.by(k)",k);await e(before);await tap(k);r=await e(during);await pg.wait_for_timeout(350);print('%-40s'%name,json.dumps(r),json.dumps(await e(after),ensure_ascii=False))
    await case('walks away before it starts','baker',"()=>{G.run(8);for(let i=0;i<60;i++){PLAY.steer(Q.P.x+6,Q.P.z,false);G.run(1)}PLAY.stop();return G.TALK.on()}")
    await case('thumb held since before the tap','baker',"()=>{let i=0;while(!G.TALK.talks()&&i++<800){PLAY.steer(Q.P.x+6,Q.P.z,false);G.run(1)}PLAY.stop();const t=G.TALK.talks();G.TALK.stop();return[t,i]}","()=>G.TALK.on()","()=>{PLAY.steer(Q.P.x+6,Q.P.z,false);G.pad.id=77}")
    await case('rolls away before it starts','baker',"()=>{G.run(8);G.startDodge(1,0);G.run(40);return G.TALK.on()}")
    await case('a berserk one comes','baker',"()=>{let i=0;while(!G.TALK.talks()&&i++<800)G.run(1);G.spawn('imp',9,Q.P.x+5,Q.P.z);const d=G.demons[G.demons.length-1];d.mad=true;d.wait=9;G.run(20);const r=G.TALK.on();d.mad=false;return r}")
    await case('goes home in the middle of it','baker',"()=>{let i=0;while(!G.TALK.talks()&&i++<800)G.run(1);G.goHome();G.run(20);return[G.TALK.on(),G.room]}")
    await case('while somebody walks','girl',"()=>{let i=0;while(!G.TALK.talks()&&G.TALK.on()&&i++<900)G.run(1);const r=[G.TALK.talks(),+(i/60).toFixed(1)];G.TALK.stop();return r}",before="()=>{const p=Q.who('girl');G.TOWN.setOff(p,(p.n+2)%p.day.length);G.run(30);return!!p.path}")
    print('--- with a familiar at her side: it is gone before anybody sees it, and comes back when she calls')
    for k,d in(('seamstress','spider'),('baker','imp')):
        r=await e("([k,d])=>{G.TALK.stop();G.sv.mill=4;G.sv.bound=[d];const[x,z]=G.at(-60,-40);G.goOut(x,z,.8);G.summon(d);G.run(60);const a=G.pet&&G.pet.kind;Q.by(k,2.6);return[a,G.pet&&G.pet.kind,G.SHADE.who]}",[k,d]);await tap(k);await e("()=>G.run(200)");print(k,'with',r[0],'at her side, then',r[1],'and in her shadow',r[2],'| talks:',await e("()=>[G.TALK.talks(),Q.tip()]"))
        await e("()=>{G.TALK.stop();G.summon(null)}")
async def both():
    for w,h in((390,844),(320,568),(844,390)):
        print('=====',w,h);await shots2.session(sys.argv[1],main,w,h,.5)
        if len(sys.argv)>2:break
asyncio.run(both())
