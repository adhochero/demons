# the small quests: somebody had a fright, she has a look, and they hear about it. Every kind of it with a real finger, and with edge everything that can get in between. python3 ask_test.py page.html [pictures] [small] [edge] [around]
import os
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
import asyncio,sys,json
sys.path.insert(0,ROOT+'/tests')
import shots2
shots2.HOOK=shots2.HOOK.replace("window.G={","window.G={berserk,SHADE,HERD,TALK,TOWN,LINES,MILL,WORRY,onScreen,upd:update,RT_:RT,F_:F,get now(){return now2},",1)
if 'get pet()' not in shots2.HOOK:shots2.HOOK=shots2.HOOK.replace("window.G={","window.G={get pet(){return pet},",1)
PIC="pictures" in sys.argv;SMALL="small" in sys.argv
JS=r"""()=>{const P=G.P.position,W=G.WORRY;window.A={P,txt:()=>document.getElementById('tsay').textContent,tip:()=>document.getElementById('tip').classList.contains('gone')?'':document.getElementById('tip').textContent,
 smoke:()=>document.querySelectorAll('#fears svg').length,who:k=>G.TOWN.folk.find(p=>p.kind===k),fits:()=>{const b=document.getElementById('tsay');return b.scrollHeight<=b.clientHeight+1&&b.getBoundingClientRect().bottom<innerHeight},
 /* a fright of just this kind */
 make(what,who,door){for(const p of G.TOWN.folk)if(p.far)G.TOWN.back(p);G.TRAIL.clear();G.sv.mill=4;const o=W.NOT[what],b=G.rage[what];if(!o&&!b)return'none of these is berserk';if(door)G.goHome();G.sv.worry={who,what,i:o?-1:b.g.i,r:o?o.r:b.r,f:o?o.f:b.f,door:!!door,st:0};return true},
 by(p,r=2.4){for(let i=0;i<40;i++){const a=.8+i*.4,x=p.x+Math.sin(a)*r,z=p.z+Math.cos(a)*r,c={x,z};G.art.bump(c,.35);if(Math.hypot(c.x-x,c.z-z)<.02){G.goOut(x,z,.8);break}}G.vel.set(0,0,0);G.run(30)},
 near:p=>+Math.hypot(P.x-p.x,P.z-p.z).toFixed(1),at:k=>{G.draw();const p=A.who(k);return G.onScreen(p.x,p.o.tall*.5,p.z)},
 /* follows the lights */
 trail(s,stop,fast=true){let t=0;while(t<s){const g=G.TRAIL.goal;if(!g)return'there after '+t.toFixed(0)+' s';if(stop&&stop())return'stopped after '+t.toFixed(0)+' s';const b=G.TRAIL.dbg(),q=b.pieces(b.land,b.steps,b.NR,b.NF,b.cellOf,b.spot,P.x,P.z,12,g),e=q&&q.length>1?q[1]:g;PLAY.steer(e[0],e[1],fast);G.run(1);G.st.v=100;t+=1/60}PLAY.stop();return'not there'}}}"""
async def main(pg):
    e=pg.evaluate;await e(open(ROOT+'/tests/play.js').read());await e(JS);bad=[]
    async def talk(who,say=None,stop=99):
        """taps on somebody and goes through all of it"""
        await e("k=>{if(G.pet&&G.pet.kind===A.who(k).w.fear){G.summon(null);G.run(60)}}",who)
        for _ in range(4):
            await e("k=>{const p=A.who(k);let i=0;while(p.path&&i++<4000)G.run(1);if(A.near(p)>4)A.by(p)}",who);x,y=await e("k=>A.at(k)",who);await pg.mouse.move(x,y);await pg.mouse.down();await pg.mouse.up()
            if await e("()=>{let i=0;while(!G.TALK.talks()&&G.TALK.on()&&i++<900)G.run(1);return G.TALK.talks()}"):break
            await e("G.run(60)")
        else:return['did not answer',await e("A.tip()")]
        out=[]
        for _ in range(12):
            await e("G.run(400)")
            if not await e("G.TALK.talks()"):break
            out.append(await e("A.txt()"))
            if not await e("A.fits()"):bad.append('does not fit: '+out[-1])
            if len(out)>=stop:break
            b=await pg.locator('#tpick .call.in').all()
            if b:
                i=0
                if say is not None:
                    t=[await q.text_content() for q in b];i=t.index(say) if say in t else 0
                out.append('> '+await b[i].text_content());await b[i].click()
            else:await pg.locator('#tpaper').click(position={'x':150,'y':60})
        return out
    async def pic(n):
        if PIC:await e("G.draw()");await pg.screenshot(path=f'/tmp/ask_{n}.png')
    KIND=['imp','fire','hexer','brute','dark','snake','knife','storm','goose','crow','cat','wash'];WHO=['seamstress','baker','shepherd','woodcutter','farmer','girl','innkeeper','digger']
    FEAR=dict(baker='fire',seamstress='spider',shepherd='storm',farmer='imp',girl='dark',digger='boss',woodcutter='brute',innkeeper='hexer')
    await e("()=>{G.goOut(...G.at(0,-8),.8);G.run(60)}");n=0
    for j,k in enumerate(KIND):
        who=next(w for w in WHO[j%8:]+WHO if FEAR[w]!=k and not(k=='wash' and w=='seamstress') and not(k=='crow' and w=='farmer'));door=j%3==1 and k in KIND[:8]
        r=await e("([k,w,d])=>A.make(k,w,d)",[k,who,door])
        if r is not True:print(k,r);bad.append(k+': '+r);continue
        if door:await e("()=>{G.run(30);G.goOut();G.run(40);G.draw()}");await pic('door_'+k)
        else:await e("w=>{G.goOut(...G.at(0,-8),.8);const p=A.who(w);p.t=0;let i=0;G.run(30);while((p.path||p.run)&&i++<5000)G.run(1);A.by(p);G.draw()}",who);await pic('town_'+k) if j<2 else None
        s0=await e("A.smoke()");l=await talk(who);await pic('told_'+k) if j==0 else None
        s1=await e("A.smoke()");m=await e("()=>G.TRAIL.mark&&[G.TRAIL.mark.r,G.TRAIL.mark.f,G.TRAIL.mark.n]")
        print('=====',k,'|',who,'at her door' if door else 'in the village','\n  ',json.dumps(l,ensure_ascii=False),'\n   smoke on the map',s0,'->',s1,'mark',m)
        again=await talk(who);print('   asked again:',json.dumps(again,ensure_ascii=False)) if j<2 else None
        # there and back
        if k in('goose','crow','cat','wash'):
            t=await e("""()=>{const q=G.WORRY.now(),x=.7071*q.r-.7071*q.f,z=-.7071*q.r-.7071*q.f;for(let r=9;r<16;r+=.5){let ok=0;for(let i=0;i<24;i++){const a=i*.262,X=x+Math.sin(a)*r,Z=z+Math.cos(a)*r,c={x:X,z:Z};G.art.bump(c,.35);if(Math.hypot(c.x-X,c.z-Z)<.02){G.goOut(X,Z,.8);ok=1;break}}if(ok)break}const w=A.trail(40,()=>G.WORRY.now().st>1,false);PLAY.stop();G.run(10);return[w,G.WORRY.now().st,A.tip()]}""");await pic('found_'+k)
        else:
            t=await e("""k=>{const b=G.rage[k];G.goOut(...G.at(b.r+4,b.f-3),.8);G.run(20);const own=G.sv.bound.includes(k);let n=0,i=0;/* all of them that live there */for(const h of b.g.who){const d=h.d;if(!d||!d.fear)continue;n++;for(const m of G.demons)if(m!==d&&m.fear){m.mad=false;m.stun=0;m.mind&&(m.mind.rest=99)}G.harm(d,9999);G.run(40);A.P.x=d.g.position.x+1.6;A.P.z=d.g.position.z+.4;G.run(3);G.choose(false,d);if(!G.sv.bound.includes(k)){for(const m of G.demons)if(m!==d&&m.fear){m.mad=false;m.mind&&(m.mind.rest=99)}i=0;while(!d.offer&&i++<900)G.run(1);G.choose(true,d);i=0;while(!G.sv.bound.includes(k)&&i++<1500)G.run(1)}}i=0;while(G.WORRY.now()&&G.WORRY.now().st<2&&i++<2400)G.run(1);G.run(420);return[n+' of them',own?'slash':'slash, then circle',G.WORRY.now()&&G.WORRY.now().st,A.tip(),G.TRAIL.mark&&G.TRAIL.mark.n,'with '+(G.pet?G.pet.kind:G.SHADE.who?G.SHADE.who+' in her shadow':'nobody')]}""",k)
        print('   there:',json.dumps(t,ensure_ascii=False))
        await e("w=>{G.goOut(...G.at(0,-8),.8);G.run(60)}",who);l=await talk(who);print('   back:',json.dumps(l,ensure_ascii=False));w=await e("G.WORRY.now()")
        if w:bad.append(k+' does not end: '+json.dumps(w))
        n+=1
    print(n,'frights, mistakes',bad,await e("G.WILD.oops"))
SAVE=lambda w,bound=[],mill=4:"localStorage.setItem('demons-save',JSON.stringify(%s))"%json.dumps(dict(bound=bound,active=None,mill=mill,scarf='silk' if mill==4 else None,worry=w))
async def edge():
    async def one(name,js,w=None,**k):
        async def f(pg):
            e=pg.evaluate;await e(open(ROOT+'/tests/play.js').read());await e(JS);await e("()=>{window.until=(f,s=60)=>{let t=0;while(!f()&&t<s){G.run(1);t+=1/60}return+t.toFixed(1)};window.S=()=>{const q=G.WORRY.now();return q?q.who+' '+q.what+' st'+q.st+(q.door?' door':''):'none'};window.sv_=()=>JSON.parse(localStorage.getItem('demons-save')).worry}")
            print('%-44s'%name,json.dumps(await e(js),ensure_ascii=False),*[x for x in[await e("G.WILD.oops")] if x])
        await shots2.session(sys.argv[1],f,390,780,.5,init=SAVE(w,**k))
    D=dict(who='baker',what='snake',i=4,r=-144.8,f=-42.6)
    await one('nobody before the mill turns',"()=>{G.goOut(...G.at(0,-8),.8);G.run(3600);return S()}",mill=1)
    await one('the first one, in the village',"()=>{G.goOut(...G.at(0,-8),.8);const t=until(()=>G.WORRY.now());return[t,S(),A.smoke()]}")
    await one('the first one, while she is at home',"()=>{G.goHome();const t=until(()=>G.WORRY.now(),200);const q=G.WORRY.now(),p=A.who(q.who);G.goOut();G.run(60);return[t,S(),'out there: '+!!p.far,A.near(p)+' m',p.o.g.visible,G.LINES.about(p)]}")
    await one('saved: nobody has told her yet',"()=>{G.goOut(...G.at(0,-8),.8);G.run(60);const b=G.berserk[4];return[S(),'berserk in '+b.g.i,'smoke '+A.smoke(),G.LINES.about(A.who('baker'))]}",dict(D,door=False,st=0))
    await one('saved: somebody waits at the door',"()=>{G.run(30);const p=A.who('baker');G.goOut();G.run(60);return[S(),!!p.far,A.near(p)+' m',p.o.g.visible]}",dict(D,door=True,st=0))
    await one('saved: on her way there',"()=>{G.goOut();G.run(60);const b=G.berserk[4];return[S(),'berserk in '+b.g.i,'smoke '+A.smoke(),'at the door: '+!!A.who('baker').far]}",dict(D,door=True,st=1))
    await one('saved: on her way back',"()=>{G.goOut(...G.at(0,-8),.8);G.run(60);const p=A.who('baker');return[S(),G.LINES.about(p),A.near(p)+' m']}",dict(D,door=False,st=2))
    await one('saved: nonsense',"()=>[S()]",dict(who='santa',what='snake',i=4,r=1,f=2,st=1))
    await one('she finds it before anybody has told her',"()=>{const b=G.berserk[4];G.goOut(...G.at(b.r+4,b.f-3),.8);G.run(60);const s=A.smoke(),d=b.h.d;G.harm(d,9999);G.run(30);A.P.x=d.g.position.x+1.6;A.P.z=d.g.position.z+.4;G.run(3);G.choose(false,d);until(()=>d.offer,9);G.choose(true,d);const t=until(()=>!G.WORRY.now());const u=until(()=>G.WORRY.now());return['smoke once she has seen it '+s,S(),t,'the next after '+u]}",dict(D,door=False,st=0))
    await one('somebody at the door, and she runs past',"()=>{G.run(30);G.goOut();G.run(60);const p=A.who('baker');const[x,z]=G.at(0,-8);G.goOut(x,z,.8);G.run(600);const a=[S(),!!p.far];G.goHome();G.run(60);G.goOut();G.run(30);return[a,S(),!!p.far,A.near(p)+' m']}",dict(D,door=True,st=0))
    await one('the one at the door goes back to the village',"()=>{G.run(30);G.goOut();G.run(60);const p=A.who('baker');G.WORRY.yes();G.run(120);const a=!!p.far;G.goOut(...G.at(-60,-60),.8);G.run(30);return['still there '+a,'then '+!!p.far,p.day.length+' places']}",dict(D,door=True,st=0))
    await one('knocked out on the way',"()=>{G.goOut();G.run(30);G.me.hp=0;G.me.down=1.8;G.run(300);const b=G.berserk[4];return[G.room,S(),b&&b.g.i,A.smoke()]}",dict(D,door=False,st=1))
    await one('the marker is gone, asks again',"()=>{G.goOut(...G.at(0,-8),.8);G.TRAIL.clear();G.run(60);const l=G.LINES.of(A.who('baker'));return[l.map(q=>q[0]),!!G.TRAIL.mark]}",dict(D,door=False,st=1))
    await one('twenty-five in a row',"""()=>{const o={},c={};let door=0;G.sv.bound=['imp','fire','snake','spider','knife','storm','hexer','dark','brute'];let last='',same=0,stuck=0;for(let n=0;n<25;n++){if(n%2){G.goHome()}else G.goOut(...G.at(0,-8),.8);until(()=>G.WORRY.now(),240);const q=G.WORRY.now();if(!q){stuck++;continue}if(q.what===last)same++;last=q.what;o[q.who]=(o[q.who]||0)+1;c[q.what]=(c[q.what]||0)+1;if(q.door)door++;if(G.room)G.goOut();G.WORRY.yes();G.run(10);
       if(G.WORRY.NOT[q.what]){const x=.7071*q.r-.7071*q.f,z=-.7071*q.r-.7071*q.f;G.goOut(x+1.2,z+1.2,.8);until(()=>G.WORRY.now().st>1,20)}else{const b=G.berserk[q.i];if(!b){stuck++;continue}G.goOut(...G.at(b.r+4,b.f-3),.8);until(()=>b.h.d,5);for(const h of b.g.who){const d=h.d;if(!d||!d.fear)continue;for(const m of G.demons)if(m!==d&&m.fear){m.mad=false;m.stun=0;m.mind&&(m.mind.rest=99)}G.harm(d,9999);G.run(30);A.P.x=d.g.position.x+1.6;A.P.z=d.g.position.z+.4;G.run(3);G.choose(false,d);G.run(200)}until(()=>G.WORRY.now().st>1,20)}
       if(G.WORRY.now().st<2)stuck++;G.WORRY.done()}return{who:o,what:c,door,'twice in a row':same,stuck,away:G.TOWN.folk.filter(p=>p.far).length}}""")
# walks up to everything that wasn't a devil from twelve sides: where on the screen is it when she says what it is
async def around(pg):
    e=pg.evaluate;await e(open(ROOT+'/tests/play.js').read());await e(JS);print('the words start at',await e("Math.round(document.getElementById('tip').getBoundingClientRect().top)"))
    for k,w in(('goose','baker'),('crow','shepherd'),('cat','woodcutter'),('wash','farmer')):
        print('%-6s'%k,json.dumps(await e("""([k,w])=>{const o=[];for(let n=0;n<12;n++){G.goOut(...G.at(0,-8),.8);G.run(5);A.make(k,w,false);G.run(2);for(const p of G.TOWN.folk)p.t=60;const q=G.WORRY.now(),x=.7071*q.r-.7071*q.f,z=-.7071*q.r-.7071*q.f;let ok=0;for(let r=11;r<17&&!ok;r+=.7)for(const da of[0,.12,-.12]){const a=n*.5236+da,X=x+Math.sin(a)*r,Z=z+Math.cos(a)*r,c={x:X,z:Z};G.art.bump(c,.35);if(Math.hypot(c.x-X,c.z-Z)<.02){G.goOut(X,Z,.8);ok=1;break}}if(!ok){o.push('-');continue}
          G.WORRY.yes();G.run(3);const way=A.trail(40,()=>G.WORRY.now().st>1,n%2>0);PLAY.stop();let t=0;while(G.WORRY.now().st<2&&t<4){G.run(1);t+=1/60}let p=[x,z];if(k==='goose')for(const g of G.HERD.near)if(g.k==='goose'&&Math.hypot(g.x-A.P.x,g.z-A.P.z)<Math.hypot(p[0]-A.P.x,p[1]-A.P.z))p=[g.x,g.z];G.draw();o.push((G.WORRY.now().st>1?(t>.1?'after '+t.toFixed(1)+' s ':''):'NEVER ')+G.onScreen(p[0],G.WORRY.NOT[k].y,p[1]).map(v=>Math.round(v)).join(',')+(way.startsWith('not')?' '+way:''));G.WORRY.done()}return o}""",[k,w]),ensure_ascii=False))
if 'edge' in sys.argv:asyncio.run(edge())
else:asyncio.run(shots2.session(sys.argv[1],around if 'around' in sys.argv else main,320 if SMALL else 390,568 if SMALL else 780,1 if PIC else .5,init="localStorage.setItem('demons-save',JSON.stringify({bound:[],active:null,mill:4,scarf:'silk'}))"))
