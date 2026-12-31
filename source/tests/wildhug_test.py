# the calm ones out there: tap one and hug it. Is there none like it with her yet, it asks to come along after that, and the circle takes it home without a second hug. python3 wildhug_test.py page [film out.jpg]
import os
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
import os,sys,json,io;os.environ.setdefault('KNOWS_CH','6');sys.path.insert(0,ROOT+'/tests')
import tl,shots2
page=sys.argv[1];FILM=len(sys.argv)>3 and sys.argv[2]=='film'
shots2.HOOK=shots2.HOOK.replace("window.G={","window.G={HUG,owns,get emb_(){return emb},get rune_(){return rune},get pet(){return pet},SHADE,get floats(){return floats},",1)
ok=lambda c,t:print('  ok  ' if c else '  !!  ',t,flush=True)
ONE="""([k,own,book])=>{G.HUG.stop();G.sv.bound=own?[k]:[];G.sv.active=null;if(G.pet)G.summon(null);for(const h of G.haunts){if(h.kind!==k||h.used_||h.g.pal)continue;/* she has helped everybody there */for(const o of h.g.who)o.free=o.friend=true;G.goOut(h.x+2.5,h.z+2.5,0);let n=0;while(!h.d&&n++<200)G.run(1);if(!h.d||h.d.fear||G.demons.some(d=>d.mad&&!d.dead))continue;h.used_=1;const d=h.d;window.d_=d;G.P.position.x=d.g.position.x+2.2;G.P.position.z=d.g.position.z+2.2;G.run(8);G.draw();const q=d.g.position;return G.onScreen(q.x,q.y+d.k.h*.5,q.z)}return null}"""
WATCH="""([sec,circle])=>{const d=d_,l=[];let on=false,hugs=0,offer=null,bye=null,bound=null,t=0,drew=null,fight=null;const own0=G.sv.bound.length;for(;t<sec;t+=1/60){G.run(1);const h=!!G.emb_&&G.emb_.o===d&&G.emb_.ph==='hug';if(h&&!on)hugs++;on=h;if(fight===null&&G.demons.some(q=>q.mad&&!q.dead))fight=[+t.toFixed(1),G.demons.filter(q=>q.mad&&!q.dead).map(q=>q.kind).join(' ')];if(offer===null&&d.offer)offer=+t.toFixed(1);if(circle&&drew===null&&offer!==null&&t>offer+.8){G.choose(true);drew=hugs}if(bye===null&&d.bye>0)bye=+t.toFixed(1);if(bound===null&&G.sv.bound.length>own0){bound=+t.toFixed(1);break}}return{hugs,offer,drew,bye,bound,fight,pet:G.pet&&G.pet.kind,tip:document.getElementById('tip').classList.contains('gone')?'':document.getElementById('tip').textContent.slice(0,60),oops:[G.TUTOR.oops.splice(0),G.WILD.oops.splice(0)]}}"""
async def fn(pg):
    ev=pg.evaluate;await ev("("+open(ROOT+'/tests/story_bot.js').read()+")()")
    await ev("()=>{G.TUTOR.tale.jump(5);let n=0;G.sv.ch=0;while(G.sv.ch!==6&&n++<400)G.run(1);G.sv.met=['imp','fire','hexer','brute','snake','spider','knife','dark','storm','boss'];G.run(200)}")
    if not FILM:
        for k in 'imp,fire,hexer,brute,snake,spider,knife,dark,storm'.split(','):
            for go in range(4):# a berserk one that comes along spoils it, then somebody else gets a hug
                xy=await ev(ONE,[k,False,True])
                if not xy:break
                await pg.mouse.click(*xy);r=await ev(WATCH,[16,True])
                if r['fight'] and not r['bound']:print('       %s: a fight broke out %s'%(k,r['fight']),flush=True);continue
                break
            if not xy:ok(False,k+': nobody there');continue
            ok(r['hugs']==1 and r['offer'] and r['drew']==1 and r['bye'] and r['bound'] and r['pet']==k and r['oops']==[[],[]],'%s: one hug, asks after %s s, the ring closes at %s, hers at %s. %s'%(k,r['offer'],r['bye'],r['bound'],r['tip'] if r['oops']==[[],[]] else r['oops']))
        xy=await ev(ONE,['fire',True,True]);await pg.mouse.click(*xy);r=await ev(WATCH,[9,False]);ok(r['hugs']==1 and r['offer'] is None,'she already has one: just the hug')
        await ev("()=>{G.sv.know=G.sv.know.filter(q=>q!=='book');G.TUTOR.has.delete('book')}");xy=await ev(ONE,['hexer',False,False]);await pg.mouse.click(*xy);r=await ev(WATCH,[9,False]);ok(r['hugs']==1 and r['offer'] is None,'without the grimoire: just the hug')
    # the way he did it: by the river, take the book, don't draw the circle, go away, come back
    await ev("()=>{G.sv.bound=[];G.sv.active=null;G.sv.free=[];if(G.pet)G.summon(null);G.TUTOR.tale.jump(1);let n=0;G.sv.ch=0;while(G.sv.ch!==2&&n++<400)G.run(1);G.run(60);G.sv.bag={knitbone:3,bark:1};{const[x,z]=G.at(-58,-85);G.P.position.x=x;G.P.position.z=z}let i=0;for(;i<60*60;i++){if(!G.TUTOR.no('smoke')&&!G.demons.some(d=>d.stun||d.mad&&!d.dead))break;G.bot.step();G.run(1)}G.bot.rest();for(let t=0;t<60*30&&G.TUTOR.no('book');t++){G.run(1);const q=G.BAG.round.find(n=>n.k==='tome');if(q&&!G.BAG.going){G.draw();const[x,y]=G.onScreen(q.x,q.y+q.top*.6,q.z);G.BAG.tap(x,y)}}G.run(60*13)}")
    a=await ev("()=>{const d=G.demons.find(d=>d.mind&&d.mind.h.friend&&!d.fear&&d.kind==='imp');window.d_=d;return!!(d&&d.offer)}")
    b=await ev("()=>{const[a,b]=G.at(-1,0),[c,e]=G.at(0,0),go=(n,s)=>{for(let i=0;i<n;i++){G.bot.push((a-c)*s,(b-e)*s,true);G.run(1)}G.bot.rest();G.run(30)};go(60*7,1);const far=Math.hypot(d_.g.position.x-G.P.position.x,d_.g.position.z-G.P.position.z);go(60*6,-1);const d=G.demons.filter(d=>d.mind&&d.mind.h.friend&&!d.fear&&d.kind==='imp').sort((a,b)=>Math.hypot(a.g.position.x-G.P.position.x,a.g.position.z-G.P.position.z)-Math.hypot(b.g.position.x-G.P.position.x,b.g.position.z-G.P.position.z))[0];if(!d)return[+far.toFixed(0),'gone'];window.d_=d;return[+far.toFixed(0),!!d.offer,+Math.hypot(d.g.position.x-G.P.position.x,d.g.position.z-G.P.position.z).toFixed(1)]}")
    ok(a and b[1] is False,'it asked, she left (%s m away), and it has stopped asking'%b[0])
    if FILM:
        from PIL import Image
        ims=[]
        async def shot(wait=350):
            await ev("()=>{G.floats.length=0;G.draw()}");await pg.wait_for_timeout(wait);ims.append(Image.open(io.BytesIO(await pg.screenshot(type='png'))).convert('RGB'))
        await ev("()=>{const d=d_;G.P.position.x=d.g.position.x+1.9;G.P.position.z=d.g.position.z+1.2;G.run(20)}");await shot()
    xy=await ev("()=>{const d=d_,q=d.g.position;let[x,y]=(G.draw(),G.onScreen(q.x,q.y+d.k.h*.5,q.z));if(x<50||x>340||y<140||y>640){G.P.position.x=q.x+2.2;G.P.position.z=q.z+2.2;G.run(8);G.draw();[x,y]=G.onScreen(q.x,q.y+d.k.h*.5,q.z)}return[x,y]}");await pg.mouse.click(*xy)
    if FILM:
        async def until(c,n=1500):return await ev("n=>{for(let i=0;i<n;i++){G.run(1);const d=d_;if(%s)return i}return-1}"%c,n)
        await until("G.emb_&&G.emb_.ph==='hug'&&G.emb_.t>1.3");await shot();await until("d.offer");await ev("()=>G.run(75)");await shot();await ev("()=>G.choose(true)");await until("d.bye>0&&d.bye<.42");await shot();await until("G.pet");await ev("()=>G.run(50)");await shot()
        w,h=ims[0].size;k=w/390;W2=400;H2=round(W2*430/390);g=12;S=Image.new('RGB',(W2*5+g*4,H2),(251,246,236))
        for i,m in enumerate(ims):S.paste(m.crop((0,int(k*130),w,int(k*560))).resize((W2,H2),Image.LANCZOS),(i*(W2+g),0))
        S.save(sys.argv[3],quality=90);print(S.size);return
    r=await ev(WATCH,[16,True]);ok(r['hugs']==1 and r['offer'] and r['drew']==1 and r['bound'] and r['oops']==[[],[]],'she hugs it, and it asks again after %s s. Hers at %s, one hug'%(r['offer'],r['bound']))
    # and the other way round it stays as it was: dispel, circle, hug
    r=await ev("()=>{G.sv.bound=[];G.sv.active=null;G.sv.free=[];if(G.pet)G.summon(null);G.TUTOR.tale.jump(1);let n=0;G.sv.ch=0;while(G.sv.ch!==2&&n++<400)G.run(1);G.run(60);G.sv.bag={knitbone:3,bark:1};{const[x,z]=G.at(-58,-85);G.P.position.x=x;G.P.position.z=z}if(G.TUTOR.no('book')){G.sv.know.push('book');G.TUTOR.has.add('book')}let i=0;for(;i<60*60;i++){if(!G.TUTOR.no('smoke')&&!G.demons.some(d=>d.stun||d.mad&&!d.dead))break;G.bot.step();G.run(1)}G.bot.rest();window.d_=G.demons.filter(d=>d.mind&&d.mind.h.friend&&!d.fear&&d.kind==='imp').sort((a,b)=>Math.hypot(a.g.position.x-G.P.position.x,a.g.position.z-G.P.position.z)-Math.hypot(b.g.position.x-G.P.position.x,b.g.position.z-G.P.position.z))[0];return!!d_}")
    r=await ev(WATCH,[22,True]);ok(r['drew']==0 and r['hugs']==1 and r['bound'],'after the slash it is still the circle, then the hug. Hers at %s %s'%(r['bound'],'' if r['hugs']==1 and r['drew']==0 else r))
    # or she hugs it while it's asking: it goes on asking after that, and the circle is enough
    r=await ev("()=>{G.sv.bound=[];G.sv.active=null;G.sv.free=[];G.sv.know=G.sv.know.filter(k=>k!=='circle');G.TUTOR.has.delete('circle');if(G.pet)G.summon(null);G.TUTOR.tale.jump(1);let n=0;G.sv.ch=0;while(G.sv.ch!==2&&n++<400)G.run(1);G.run(60);G.sv.bag={knitbone:3,bark:1};{const[x,z]=G.at(-58,-85);G.P.position.x=x;G.P.position.z=z}G.TUTOR.has.delete('circle');if(G.TUTOR.no('book')){G.sv.know.push('book');G.TUTOR.has.add('book')}let i=0;for(;i<60*60;i++){if(!G.TUTOR.no('smoke')&&!G.demons.some(d=>d.stun||d.mad&&!d.dead))break;G.bot.step();G.run(1)}G.bot.rest();const d=window.d_=G.demons.filter(d=>d.mind&&d.mind.h.friend&&!d.fear&&d.kind==='imp').sort((a,b)=>Math.hypot(a.g.position.x-G.P.position.x,a.g.position.z-G.P.position.z)-Math.hypot(b.g.position.x-G.P.position.x,b.g.position.z-G.P.position.z))[0];for(let i=0;i<60*8&&!d.offer;i++)G.run(1);G.run(60*4);G.draw();const q=d.g.position;return[!!d.offer,document.getElementById('tip').textContent,...G.onScreen(q.x,q.y+d.k.h*.5,q.z)]}")
    ok(r[0] and 'circle' in r[1],'it is asking: '+r[1])
    await pg.mouse.click(r[2],r[3]);r=await ev("()=>{const d=d_,l=[];let n=0;const st=()=>[!!G.emb_&&G.emb_.o===d&&G.emb_.ph,!!d.offer];for(;n<60*9;n++){G.run(1);const e=G.emb_;if(e&&e.o===d&&e.ph==='hug'&&!l.length){l.push('hug after '+(n/60).toFixed(1));G.choose(true);l.push(d.vow?'circle in the middle of it!':'no circle meanwhile')}if(l.length&&!e){l.push('over after '+(n/60).toFixed(1));break}}G.run(40);l.push(d.offer?'still asking':'has stopped asking');return l}")
    ok(len(r)==4 and r[1]=='no circle meanwhile' and r[3]=='still asking','she taps it: '+', '.join(r))
    r=await ev("()=>{const d=d_;let hugs=0,on=false,bye=null,b=null;G.choose(true);for(let i=0;i<60*8;i++){G.run(1);const h=!!G.emb_&&G.emb_.o===d;if(h&&!on)hugs++;on=h;if(bye===null&&d.bye>0)bye=+(i/60).toFixed(1);if(G.sv.bound.includes('imp')){b=+(i/60).toFixed(1);break}}return{hugs,bye,b,oops:[G.TUTOR.oops.splice(0),G.WILD.oops.splice(0)]}}")
    ok(r['hugs']==0 and r['b'] and r['oops']==[[],[]],'then the circle: no second hug, the ring closes after %s s, hers after %s s %s'%(r['bye'],r['b'],r['oops'] if r['oops']!=[[],[]] else ''))
tl.go(page,fn,390,780,2 if FILM else 1)
