# the second devil she takes home: the grimoire flashes until it's opened, opens on whoever isn't with her, and points at Summon until she has switched once. python3 swap_test.py page [film out.jpg [WxH]]
import os
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
import os,sys,json,io;os.environ.setdefault('KNOWS_CH','6');sys.path.insert(0,ROOT+'/tests')
import tl,shots2
page=sys.argv[1];FILM=len(sys.argv)>3 and sys.argv[2]=='film';W,H=(int(v) for v in (sys.argv[4] if len(sys.argv)>4 else '390x780').split('x'))
shots2.HOOK=shots2.HOOK.replace("window.G={","window.G={HUG,owns,SHADE,get emb_(){return emb},get pet(){return pet},get floats(){return floats},get trails(){return trails},",1)
ok=lambda c,t:print('  ok  ' if c else '  !!  ',t,flush=True)
INIT="""()=>{window.FL=0;if(!window.AN){window.AN=Element.prototype.animate;Element.prototype.animate=function(...a){if(this.classList&&this.classList.contains('ring')&&this.parentNode.id==='bookb')FL++;return AN.apply(this,a)}}
 window.has_=(b,a)=>{if(!document.getElementById('book').hidden)document.getElementById('dim').click();G.HUG.stop();G.sv.bound=b;G.summon(a);G.sv.did=G.sv.did.filter(k=>!/^(two|two2|swap)$/.test(k));G.run(30)};
 /* a calm one of this kind that she can hug: next to it, and nobody's fighting */
 window.next_=k=>{for(const h of G.haunts){if(h.kind!==k||h.fear)continue;G.goOut(h.x+2.5,h.z+2.5,0);let n=0;while(!h.d&&n++<200)G.run(1);if(!h.d||h.d.fear||G.demons.some(d=>d.mad&&!d.dead))continue;const d=h.d;window.d_=d;G.P.position.x=d.g.position.x+2.2;G.P.position.z=d.g.position.z+2.2;G.run(8);return true}return false};
 window.tip_=()=>{const t=document.getElementById('tip');return t.classList.contains('gone')?'':t.textContent};
 /* hugs it, draws the circle, and it's hers */
 window.take_=k=>{for(let go=0;go<4;go++){if(!next_(k))return'nobody';G.draw();const d=d_,q=d.g.position;G.HUG.tap(...G.onScreen(q.x,q.y+d.k.h*.5,q.z));for(let i=0;i<60*14;i++){G.run(1);if(d.offer&&!d.vow){G.run(20);G.choose(true)}if(G.sv.bound.includes(k)){G.run(2);return tip_()}}}return'never'};
 window.page_=()=>{const b=document.querySelector('.page.r .call'),n=document.querySelector('.page.r .one');return[document.querySelector('.page.r h2').textContent,b.textContent.trim(),b.classList.contains('want'),n&&n.textContent]}}"""
async def fn(pg):
    ev=pg.evaluate
    book=lambda:pg.click('#bookb')
    await ev("()=>{G.TUTOR.tale.jump(5);let n=0;G.sv.ch=0;while(G.sv.ch!==6&&n++<400)G.run(1);G.sv.met=['imp','fire','hexer','brute','snake','spider','knife','dark','storm','boss'];G.run(200)}");await ev(INIT)
    if FILM:
        from PIL import Image
        ims=[]
        async def shot(wait=350):
            await ev("()=>{G.floats.length=0;G.trails.length=0;if(G.WILD.marks)G.WILD.marks.length=0;G.draw()}");await pg.wait_for_timeout(wait);ims.append(Image.open(io.BytesIO(await pg.screenshot(type='png'))).convert('RGB'))
        await ev("()=>has_(['imp'],'imp')");print(await ev("()=>take_('brute')"));await ev("()=>{for(let i=0;i<400;i++){const a=FL;G.run(1);if(FL>a&&i>30)break}}");await shot(330)
        await book();await pg.wait_for_timeout(700);await shot(500);await pg.click('.page.r .call');await pg.wait_for_timeout(300);await ev("()=>G.run(40)");await shot(300);await ev("()=>G.run(50)");await shot(700)
        w,h=ims[0].size;k=min(1,560/w);S=Image.new('RGB',(round(w*k)*len(ims)+12*(len(ims)-1),round(h*k)),(251,246,236))
        for i,m in enumerate(ims):S.paste(m.resize((round(w*k),round(h*k)),Image.LANCZOS),(i*(round(w*k)+12),0))
        S.save(sys.argv[3],quality=90);print(S.size);return
    # the first one: nothing of that
    await ev("()=>has_([],null)");t=await ev("()=>take_('fire')");f=await ev("()=>{const a=FL;G.run(600);return FL-a}");ok('your familiar now' in t and f==0,'the first one just comes along: '+t)
    # the second one
    await ev("()=>has_(['fire'],'fire')");t=await ev("()=>take_('hexer')");ok(t=='The Clown is waiting at the apothecary. Tap your grimoire to switch.',t)
    f=await ev("()=>{const l=[];for(let i=0;i<5;i++){const a=FL;G.run(300);l.push(FL-a)}return l}");ok(f[0]>=2 and f[-1]>=1,'the grimoire flashes, how often in 5 seconds each: %s'%f)
    await book();await pg.wait_for_timeout(300);p=await ev("()=>{G.run(10);return page_()}");ok(p==['The Clown','Summon',True,'Summon it, and Fire goes home.'],str(p))
    await pg.click('#dim',position={'x':14,'y':H-14});f=await ev("()=>{const a=FL;G.run(900);return FL-a}");await book();await pg.wait_for_timeout(300);await pg.click('.tab[data-k=hexer]');await pg.wait_for_timeout(700);q=await ev("()=>page_()");ok(f==0 and q==p,'closed without switching: it stops flashing, and the page still points at it: %s'%q)
    await pg.click('.tab[data-k=fire]');await pg.wait_for_timeout(700);q=await ev("()=>page_()");ok(q==['Fire','Send away',False,None],'nothing on the page of the one that is with her: %s'%q)
    await pg.click('.tab[data-k=hexer]');await pg.wait_for_timeout(700);await pg.click('.page.r .call');await pg.wait_for_timeout(300);q=await ev("()=>{const o=document.getElementById('dim').classList.contains('open')||!document.getElementById('book').hidden&&document.getElementById('book').classList.contains('open');G.run(80);return[o,G.sv.active,G.pet&&G.pet.kind]}");ok(q[1:]==['hexer','hexer'],'the book closes, and it is there: %s'%q)
    t=await ev("()=>{G.run(5);const t=tip_();const a=FL;G.run(600);return[t,FL-a]}");ok(t==['You can switch them any time.',0],str(t))
    await book();await pg.wait_for_timeout(300);await pg.click('.tab[data-k=fire]');await pg.wait_for_timeout(700);q=await ev("()=>page_()");ok(q==['Fire','Summon',False,None],'after that the book is as it always was: %s'%q);await pg.click('#dim',position={'x':14,'y':H-14})
    t=await ev("()=>take_('snake')");f=await ev("()=>{const a=FL;G.run(600);return FL-a}");ok(t=='The Snake is waiting for you at the apothecary.' and f==0,'the third one: '+t)
    # nobody with her: the new one comes along, and the book opens on the one at home
    await ev("()=>has_(['fire'],null)");t=await ev("()=>take_('hexer')");await book();await pg.wait_for_timeout(300);p=await ev("()=>{G.run(10);return[...page_(),G.sv.active]}");ok('your familiar now' in t and p==['Fire','Summon',True,'Summon it, and The Clown goes home.','hexer'],'the first one was at home: %s'%p);await pg.click('#dim',position={'x':14,'y':H-14})
    # somebody who has two already knows
    await ev("()=>has_(['fire','imp'],'imp')");t=await ev("()=>take_('hexer')");f=await ev("()=>{const a=FL;G.run(600);return FL-a}");ok(t=='The Clown is waiting for you at the apothecary.' and f==0,'a game with two in it already: nothing')
    # closed before she has opened it
    await ev("()=>has_(['fire'],'fire')");await ev("()=>take_('hexer')");await pg.reload();await ev(INIT);r=await ev("()=>{const a=FL;G.run(500);return[FL-a,G.sv.bound]}");await book();await pg.wait_for_timeout(300);p=await ev("()=>{G.run(10);return page_()}");ok(r[0]>0 and p[2] is True or p[0]=='Fire','after a reload it goes on: %s %s'%(r,p))
    print('   ',await ev("()=>[G.TUTOR.oops,G.WILD.oops]"))
tl.go(page,fn,W,H,2 if FILM else 1)
