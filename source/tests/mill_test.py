# the first quest from the first word to the scarf, played with a real finger and thumb. python3 mill_test.py page.html [film out.jpg]
import os
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
import asyncio,sys,json,math
sys.path.insert(0,ROOT+'/tests')
import shots2
shots2.HOOK=shots2.HOOK.replace("window.G={","window.G={berserk,quiet,HUG,get emb(){return emb},TALK,TOWN,LINES,MILL,hero,stunned,riteSpot,onScreen,WEAR:k=>hero.wear(k),RT_:RT,F_:F,get now(){return now2},tick(n){for(let i=0;i<n;i++){update(1/60);drawPad(1/60);drawCombat(1/60)}},",1)
if 'get pet()' not in shots2.HOOK:shots2.HOOK=shots2.HOOK.replace("window.G={","window.G={get pet(){return pet},",1)
JS=r"""()=>{const P=G.P.position,D=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z);window.Q={P,D,rf:p=>[+(p.x*G.RT_.x+p.z*G.RT_.z).toFixed(1),+(p.x*G.F_.x+p.z*G.F_.z).toFixed(1)],
 who:k=>G.TOWN.folk.find(p=>p.kind===k),say:()=>document.getElementById('tip').classList.contains('gone')?'':document.getElementById('tip').textContent,
 /* walks along the lights to wherever they lead, up to s seconds */
 trail(s,stop,fast=true){const g=G.TRAIL.goal;if(!g)return'no mark';const d=G.TRAIL.dbg();let t=0;while(t<s){const g=G.TRAIL.goal;if(!g)return'there after '+t.toFixed(0)+' s';if(stop&&stop())return'stopped after '+t.toFixed(0)+' s';const b=G.TRAIL.dbg(),q=b.pieces(b.land,b.steps,b.NR,b.NF,b.cellOf,b.spot,P.x,P.z,12,g),e=q&&q.length>1?q[1]:g;PLAY.steer(e[0],e[1],fast);G.run(1);G.st.v=100;t+=1/60}PLAY.stop();return'not there, '+D(P,{x:g[0],z:g[1]}).toFixed(0)+' m left'}}}"""
async def main(pg):
    e=pg.evaluate;await e(open(ROOT+'/tests/play.js').read());await e(JS);m=pg.mouse
    async def draw(pts):
        pts=[(min(385,max(5,x)),y) for x,y in pts]  # a finger can't start next to the screen
        await m.move(*pts[0]);await m.down()
        for q in pts[1:]:await m.move(*q)
        await m.up()
    async def spot():return await e("()=>{G.draw();const q=G.riteSpot(G.stunned());return[q.x,q.y,q.R]}")
    async def circle():
        x,y,R=await spot();await draw([(x+math.cos(i/22*6.6)*R*1.05,y+math.sin(i/22*6.6)*R*.95) for i in range(23)])
    async def slash():
        x,y,R=await spot();await draw([(x+(i/10-.5)*2.6*R,y-(i/10-.5)*1.6*R) for i in range(11)])
    async def talk(answers,who='seamstress'):
        # taps on her, and on through everything she says
        x,y=await e("k=>{G.draw();const p=Q.who(k),[x,y]=G.onScreen(p.x,p.o.tall*.5,p.z);return[x,y]}",who);await m.move(x,y);await m.down();await m.up()
        out=[];n=await e("()=>{let i=0;while(!G.TALK.talks()&&i++<700)G.run(1);return i}")
        if n>=700:return'she does not talk',await e("()=>[Q.say(),G.TALK.on()]")
        for _ in range(24):
            await e("()=>G.run(420)");await pg.wait_for_timeout(30)
            if not await e("()=>G.TALK.talks()"):break
            out.append(await e("()=>document.getElementById('tsay').textContent"));b=await pg.locator('#tpick .call').all()
            if b:
                a=answers.pop(0) if answers else 0;out.append('> '+await b[a].text_content());await b[a].click()
            else:await pg.locator('#tpaper').click(position={'x':150,'y':60})
        return out
    async def ready(r=2.6):await e("r=>{const p=Q.who('seamstress');let i=0;while((p.path||p.run)&&i++<4000)G.run(1);for(let k=0;k<12;k++){const a=k*.52,x=p.x+Math.sin(a)*r,z=p.z+Math.cos(a)*r,c={x,z};G.art.bump(c,.35);if(Math.hypot(c.x-x,c.z-z)<.02){Q.P.x=x;Q.P.z=z;break}}G.vel.set(0,0,0);PLAY.stop();G.run(40)}",r)
    for way in('circle','slash'):
        print('=====',way)
        await e("w=>{localStorage.clear();G.goHome();G.MILL.again();G.sv.bound=w==='slash'?['spider']:[];G.summon(null);G.goOut(...G.at(.4,-13.5),.8);G.run(60)}",way)
        print('berserk Spider at',await e("()=>[Q.rf(G.berserk.spider),G.sv.mill,Q.say()]"));await ready()
        print('says no:',json.dumps(await talk([1]),ensure_ascii=False),await e("()=>[G.sv.mill,!!G.TRAIL.mark]"));await ready()
        print('says yes:',json.dumps(await talk([0]),ensure_ascii=False),await e("()=>[G.sv.mill,G.TRAIL.mark&&G.TRAIL.mark.n]"));await ready()
        print('asks again:',json.dumps(await talk([]),ensure_ascii=False))
        print('the way:',await e("()=>Q.trail(60,()=>G.demons.some(d=>d.mad))"),await e("()=>[Q.rf(Q.P),'webs '+G.MILL.wheel.parent.children.filter(o=>o.userData.at&&o.visible).length,'wheel '+G.MILL.wheel.rotation.z.toFixed(2)]"))
        print('worn out:',await e("()=>{PLAY.stop();const d=G.demons.find(d=>d.kind==='spider'&&d.fear);window.O=d;G.me.hp=100;if(!d)return'no Spider';G.harm(d,9999);G.run(60);const a=Math.atan2(Q.P.x-d.g.position.x,Q.P.z-d.g.position.z);G.vel.set(0,0,0);G.run(30);return[d.stun,Q.rf(d.g.position),Q.D(Q.P,d.g.position).toFixed(1)]}"))
        await e("()=>{let i=0;while(Q.D(Q.P,O.g.position)>2.6&&i++<400){PLAY.steer(O.g.position.x,O.g.position.z,false);G.run(1)}PLAY.stop();G.run(20)}")
        await(circle() if way=='circle' else slash())
        print('after the '+way+':',json.dumps(await e("""()=>{const log=[];let t=0,last='';const note=s=>{if(s!==last){last=s;log.push(t.toFixed(1)+' '+s)}};const W=G.MILL.wheel.parent.children.filter(o=>o.userData.at),K=G.MILL.wheel.parent.children.filter(o=>o.userData.to);
          while(t<40){G.run(1);t+=1/60;note([G.emb&&G.emb.ph==='hug'?'hug':'',O.bye>0?'binding':'','webs '+W.filter(o=>o.visible).length,'sacks '+K.filter(o=>o.visible).length,'state '+G.sv.mill,G.MILL.s.k>.5?'camera':'',Q.say()].filter(Boolean).join(', '));if(G.sv.mill===3&&G.TRAIL.mark&&!O.vow&&t>20)break}
          return{log,wheel:G.MILL.wheel.rotation.z.toFixed(2),with:G.pet&&G.pet.kind,bound:G.sv.bound,mark:G.TRAIL.mark&&G.TRAIL.mark.n,berserk:!!G.berserk.spider}}"""),ensure_ascii=False,indent=1))
        print('the way back:',await e("()=>Q.trail(70)"),await e("()=>[Q.rf(Q.P),'seamstress at',Q.rf(Q.who('seamstress')),'runs: '+!!Q.who('seamstress').run]"));await ready()
        n=await e('G.sv.soot');print('the silk:',json.dumps(await talk([]),ensure_ascii=False),await e("()=>[G.sv.mill,G.sv.scarf,JSON.parse(localStorage.getItem('demons-save')).mill]"))
        print('her fear:',await e('G.run(200)') or await e('G.sv.soot')-n,'wisps,',await e('Q.say()'));await ready()
        print('later:',json.dumps(await talk([]),ensure_ascii=False))
# everything that can get in the way while the Spider cleans up, loading a saved game at every stage, and the same scene at different frame rates
async def edge(pg):
    e=pg.evaluate;await e(open(ROOT+'/tests/play.js').read());await e(JS)
    await e("""()=>{window.begin=(own,at=[-43,79])=>{G.goHome();G.MILL.again();G.sv.bound=own?['spider']:[];G.summon(null);G.me.hp=100;G.goOut(...G.at(...at),.8);G.run(30);const d=window.O=G.demons.find(d=>d.kind==='spider'&&d.fear);G.harm(d,9999);G.run(40);const p=d.g.position;Q.P.x=p.x+1.9;Q.P.z=p.z+.6;G.run(3);G.choose(!own,d);return d};
      window.until=(f,s=30)=>{let t=0;while(!f()&&t<s){G.run(1);t+=1/60}return+t.toFixed(1)};
      window.after=()=>{G.run(420);return JSON.stringify({state:G.sv.mill,webs:G.MILL.wheel.parent.children.filter(o=>o.userData.at&&o.visible).length,wheel:G.MILL.wheel.parent.visible,bound:G.sv.bound,mark:G.TRAIL.mark&&G.TRAIL.mark.n,said:Q.say(),spiders:G.demons.filter(d=>d.kind==='spider').length,berserk:!!G.berserk.spider,camera:+G.MILL.s.k.toFixed(2)})}}""")
    for name,js in(('all the way, slash',"()=>{begin(1);until(()=>G.sv.mill===3);return after()}"),
        ('all the way, circle',"()=>{begin(0);until(()=>G.sv.bound.length);return after()}"),
        ('walks off right away, slash',"()=>{begin(1);G.run(60);let t=0;while(t++<900){PLAY.steer(Q.P.x+8,Q.P.z-8,true);G.st.v=100;G.run(1)}PLAY.stop();return[Q.rf(Q.P),after()]}"),
        ('walks off right away, circle',"()=>{begin(0);G.run(60);let t=0;while(t++<900){PLAY.steer(Q.P.x+8,Q.P.z-8,true);G.st.v=100;G.run(1)}PLAY.stop();return[Q.rf(Q.P),after()]}"),
        ('goes home while it cleans up',"()=>{begin(1);until(()=>G.sv.mill===2&&G.MILL.busy());G.goHome();G.run(60);const a=[G.sv.mill,G.room];G.goOut(...G.at(-43,79),.8);return[a,after()]}"),
        ('goes home after the circle',"()=>{begin(0);until(()=>G.MILL.busy());G.goHome();G.run(60);return[G.sv.mill,G.sv.bound,G.guests.map(o=>o.kind)]}"),
        ('knocked out while it cleans up',"()=>{begin(0);until(()=>G.MILL.busy());G.me.hp=0;G.me.down=1.8;G.run(300);return[G.sv.mill,G.sv.bound,G.room]}"),
        ('another one attacks meanwhile',"()=>{begin(1);until(()=>G.MILL.busy());G.spawn('imp',9,Q.P.x+4,Q.P.z);const d=G.demons[G.demons.length-1];d.mad=true;d.wait=99;G.run(500);d.mad=false;return after()}"),
        ('she jumps far away',"()=>{begin(1);until(()=>G.MILL.busy());G.goOut(...G.at(.4,-13),.8);return after()}"),
        ('left lying there, it gets up again',"()=>{G.goHome();G.MILL.again();G.sv.bound=[];G.goOut(...G.at(-43,79),.8);G.run(30);const d=G.demons.find(d=>d.kind==='spider'&&d.fear);G.harm(d,9999);G.run(20);const[x,z]=G.at(-20,79);Q.P.x=x;Q.P.z=z;G.run(200);return[G.sv.mill,!!d.fear,!!G.berserk.spider,!!d.stun]}")):
        print('%-36s'%name,await e(js))
    print('--- frame rates')
    for fps in(20,30,60,120):print(fps,await e("""fps=>{begin(1);const n=Math.max(1,Math.ceil(60/fps-1e-6)),log=[];let t=0,w=3;const M=G.MILL.wheel.parent.children.filter(o=>o.userData.at);while(t<30&&G.sv.mill<3){for(let i=0;i<n;i++)G.upd(1/fps/n);t+=1/fps;const k=M.filter(o=>o.visible).length;if(k!==w){w=k;log.push(k+' webs at '+t.toFixed(1))}}log.push('silk at '+t.toFixed(1),'wheel '+G.MILL.wheel.rotation.z.toFixed(2));return log.join(', ')}""",fps))
    # wisps are fear, and hers comes off her at the end. Nothing may keep it from getting into the jar, and it only comes once
    for name,js in(('to the end',"9"),('closed right after the scarf',"1"),('goes home right after the scarf',"-1"),('knocked out right after the scarf',"-2")):
        print('her fear, %-34s'%name,await e("""n=>{G.goHome();G.MILL.set(3);G.sv.scarf=null;G.goOut(...G.at(0,-12),.8);G.run(60);const p=Q.who('seamstress');let i=0;while((p.path||p.run)&&i++<4000)G.run(1);for(let k=0;k<12;k++){const a=k*.52,x=p.x+Math.sin(a)*2.4,z=p.z+Math.cos(a)*2.4,c={x,z};G.art.bump(c,.35);if(Math.hypot(c.x-x,c.z-z)<.02){Q.P.x=x;Q.P.z=z;break}}G.run(30);
          const s0=G.sv.soot;G.TALK.ask(p);i=0;while(!G.TALK.talks()&&i++<900)G.run(1);const T=()=>document.getElementById('tsay').textContent,B=()=>document.querySelector('#tpick button');let k=0;while(G.TALK.on()&&k++<30){G.run(400);const b=B();if(b)b.click();else document.getElementById('tpaper').click();G.run(2);if(G.sv.scarf){if(n<0||!--n)break}}
          if(n===-1){G.goHome();G.run(200)}else if(n===-2){G.me.hp=0;G.me.down=1.8;G.run(400)}else if(G.TALK.on()){document.querySelector('#talk .seal').click();G.run(260)}else G.run(260);
          return JSON.stringify([G.sv.soot-s0+' wisps',Q.say(),G.sv.mill,G.sv.scarf])}""",int(js)))
    print('mistakes',await e("G.WILD.oops"))
async def saved():
    for m in(None,0,1,2,3,4):
        async def f(pg):
            e=pg.evaluate;await e(JS);print('saved at',m,await e("()=>{G.goOut(...G.at(.4,-12.5),.8);G.run(200);const s=Q.who('seamstress');return JSON.stringify({state:G.MILL.state(),scarf:G.sv.scarf,bubble:G.LINES.about(s),seamstress:Q.rf(s),berserkAtMill:!!G.berserk.spider&&G.berserk.spider.r===-48.2,mark:G.TRAIL.mark&&G.TRAIL.mark.n})}"))
        o=shots2.HOOK
        await shots2.session(sys.argv[1],f,390,844,.5,init=None if m is None else "localStorage.setItem('demons-save',JSON.stringify({soot:3,bound:['imp'],active:null,mill:%d,scarf:%s}))"%(m,"'silk'" if m==4 else 'null'))
if len(sys.argv)>2 and sys.argv[2]=='edge':
    shots2.HOOK=shots2.HOOK.replace("window.G={","window.G={upd:update,",1);asyncio.run(shots2.session(sys.argv[1],edge,390,844,.5));asyncio.run(saved())
else:asyncio.run(shots2.session(sys.argv[1],main,390,844,.5))
