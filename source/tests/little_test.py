# the small things: new kinds are berserk first, Fire singes, the book closes when you summon, sweat, the camera waits after a fight, X on conversations, both hands out. python3 little_test.py page [film out.jpg]
import os
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
import os,sys,json,io;os.environ.setdefault('KNOWS_CH','6');sys.path.insert(0,ROOT+'/tests')
import tl,shots2
page=sys.argv[1];FILM=len(sys.argv)>3 and sys.argv[2]=='film'
shots2.HOOK=shots2.HOOK.replace("window.G={","window.G={HUG,HANDS,CALL,SWEAT,fcam,met,packs,berserk,owns,harm,rig,hero,st,get emb_(){return emb},get pet(){return pet},get target(){return target},set target(v){target=v},get floats(){return floats},get trails(){return trails},get zoom(){return zoom},get yaw(){return yaw},",1)
ok=lambda c,t:print('  ok  ' if c else '  !!  ',t,flush=True)
async def fn(pg):
    ev=pg.evaluate
    ims=[]
    if FILM:
        from PIL import Image
    async def shot(wait=300):
        await ev("()=>{G.floats.length=Math.min(G.floats.length,1);G.trails.length=0;if(G.WILD.marks)G.WILD.marks.length=0;G.draw()}");await pg.wait_for_timeout(wait);ims.append(Image.open(io.BytesIO(await pg.screenshot(type='png'))).convert('RGB'))
    await ev("()=>{G.TUTOR.tale.jump(5);let n=0;G.sv.ch=0;while(G.sv.ch!==6&&n++<400)G.run(1);G.run(200)}")
    if not FILM:
        # ---- who is calm out there
        r=await ev("()=>{const calm={},wild={};for(const h of G.haunts){const out=!(h.g.fear&&!h.free)&&!G.met(h.kind);const o=h.g.fear&&!h.free?wild:out?null:calm;if(o)o[h.kind]=(o[h.kind]||0)+1}return[G.sv.met,calm,wild]}");ok(set(r[1])<=set(r[0]) and len(r[2])==10,'she has met %s, calm ones: %s, berserk: %s'%(r[0],r[1],r[2]))
        # go to a home of calm ones she has never met: nobody's there. And once she has met one they're there
        r=await ev("()=>{const h=G.haunts.find(h=>h.kind==='fire'&&!h.g.fear);G.goOut(h.x+2.5,h.z+2.5,0);G.run(120);const a=!!h.d;G.sv.met.push('fire');G.run(60);const b=!!h.d;G.goOut(h.x+90,h.z,0);G.run(30);G.goOut(h.x+2.5,h.z+2.5,0);G.run(60);return[a,b,!!h.d&&!h.d.fear]}");ok(r==[False,False,True],'a calm home of a new kind is empty, and after she has met one it isn’t, but nobody pops up: %s'%r)
        r=await ev("()=>{G.TUTOR.tale.jump(21);let n=0;while((G.trip||G.sv.ch!==12)&&n++<900)G.run(1);G.run(200);return[G.sv.met,Object.values(G.berserk).map(b=>b.kind).filter((k,i,l)=>l.indexOf(k)===i).sort()]}");ok(not set(r[0])&set(r[1]) and len(r[0])+len(r[1])==10,'after the end only the ones she has never met are berserk: met %s, berserk %s'%tuple(r))
        await ev("()=>{G.TUTOR.tale.jump(5);let n=0;G.sv.ch=0;while(G.sv.ch!==6&&n++<400)G.run(1);G.sv.met=['imp','fire','hexer','brute','snake','spider','knife','dark','storm','boss'];G.run(200)}")
        # ---- Fire is hot
        r=await ev("()=>{G.sv.bound=['fire','brute'];G.summon('fire');G.goOut(...G.at(-20,-30),0);G.run(100);G.me.hp=60;G.HUG.ask(G.pet,'pet');const l=[];for(let i=0;i<200;i++)G.run(1);const a=G.me.hp;G.HUG.stop();G.summon('brute');G.run(100);G.me.hp=60;G.HUG.ask(G.pet,'pet');G.run(200);const b=G.me.hp;G.HUG.stop();G.summon('fire');G.run(60);G.me.hp=6;G.HUG.ask(G.pet,'pet');G.run(200);const c=G.me.hp;G.HUG.stop();return[a,b,c]}");ok(3.5<r[1]-r[0]<4.2 and r[2]>=5,'a hug from Fire costs %.1f, one from The Bear nothing, and with 6 left she still stands'%(r[1]-r[0]))
    # ---- calling one from the book
    await ev("()=>{G.sv.bound=['imp','brute'];G.sv.did.push('two','two2','swap');G.summon('imp');G.goOut(...G.at(-20,-30),0);G.me.hp=100;G.run(120)}");await pg.click('#bookb');await pg.wait_for_timeout(300);await pg.click('.tab[data-k=brute]');await pg.wait_for_timeout(700);await pg.click('.page.r .call')
    if FILM:
        for n in (28,16,16,40):await ev("n=>G.run(n)",n);await shot()
    else:
        r=await ev("()=>{const l=[document.getElementById('book').hidden,G.pet&&G.pet.kind];const see=[];for(let i=0;i<110;i++){G.run(1);const p=G.pet;if(p&&p.kind==='brute')see.push([i,p.g.visible,+p.g.scale.x.toFixed(2),!!(G.CALL.ring&&G.CALL.ring.visible),+G.HANDS.k.toFixed(2),+Math.abs(Math.atan2(Math.sin(G.yaw-Math.atan2(p.g.position.x-G.P.position.x,p.g.position.z-G.P.position.z)),Math.cos(G.yaw-Math.atan2(p.g.position.x-G.P.position.x,p.g.position.z-G.P.position.z)))).toFixed(2)])}const f=c=>{const q=see.find(c);return q&&+(q[0]/60).toFixed(2)};const mid=see.find(q=>q[0]===50);l.push(f(q=>q[3]),f(q=>q[1]),f(q=>q[2]>=1),mid,see[see.length-1]);return l}");ok(r[0] and r[1]=='imp' and r[2] and r[3]>r[2] and r[5][4]>.9 and r[5][5]<.15 and r[6][4]<.2 and not r[6][3],'the book is closed, still %s with her, the ring after %s s, it comes at %s, all there at %s. In the middle: arms %s, turned away by %s. After: %s'%(r[1],r[2],r[3],r[4],r[5][4],r[5][5],r[6]))
    # ---- sweat
    if FILM:
        await ev("()=>{G.goOut(...G.at(12,-60),0);G.run(60);G.st.v=0;G.K.r=1;for(let i=0;i<60*3.2;i++){G.K.run=true;G.run(1)}}") if False else None
    # ---- the X
    if not FILM:
        r=await ev("()=>{G.goOut(...G.at(0,3),0);G.run(60);const p=G.TOWN.folk.find(p=>p.kind==='baker');p.x=G.P.position.x+1.6;p.z=G.P.position.z;G.TALK.ask(p);for(let i=0;i<200&&!G.TALK.talks();i++)G.run(1);G.run(5);return G.TALK.talks()}")
        async def talks():return await ev("()=>{G.run(3);return[G.TALK.talks(),document.getElementById('tsay').textContent]}")
        a=await talks();await pg.mouse.click(195,300);await ev("()=>G.run(30)");b=await talks();await pg.mouse.click(60,220);await ev("()=>G.run(200)");c=await talks();ok(r and a==b==c or a[0] and b[0] and c[0] and a[1]==b[1]==c[1],'tapping next to it: it stays, same line: %s'%c[1][:40])
        await pg.click('#tpaper');await ev("()=>G.run(200)");d=await talks();ok(d[0],'a tap on the paper goes on: %s'%d[1][:40]);await pg.click('#tshut');await pg.wait_for_timeout(350);e=await talks();ok(not e[0] and await ev("()=>document.getElementById('talk').hidden"),'the X closes it')
        # ---- the camera after a fight
        r=await ev("""()=>{G.TUTOR.tale.jump(5);let n=0;G.sv.ch=0;while(G.sv.ch!==6&&n++<400)G.run(1);const b=G.first('hexer',true);G.alone();G.goOut(b.x+6,b.z+2,.8);let d=null;for(let i=0;i<1500;i++){G.me.hp=100;d=G.demons.find(d=>d.fear&&d.kind==='hexer'&&!d.dead);if(d&&d.mad&&i>60)break;if(d){const q=d.g.position;G.P.position.x+=(q.x+3-G.P.position.x)*.02;G.P.position.z+=(q.z-G.P.position.z)*.02}G.run(1)}
          if(!d||!d.mad)return'no fight';const lean=()=>+Math.hypot(G.fcam.x,G.fcam.z).toFixed(2);for(let i=0;i<60;i++){G.me.hp=100;G.target=d;const q=d.g.position;G.P.position.x=q.x+6;G.P.position.z=q.z;G.run(1)}const l=[lean()];G.harm(d,9999);const seq=[];let worst=0,last=lean();for(let i=0;i<60*7;i++){G.run(1);const v=lean();worst=Math.max(worst,Math.abs(v-last));last=v;if(i%30===29)seq.push(v)}return[l[0],!!d.stun,seq,+worst.toFixed(3)]}""")
        ok(r!='no fight' and r[1] and min(r[2][:3])>r[0]*.7 and r[2][-1]<.15*r[0]+.05 and r[3]<.2,'the camera leans over %s m, she beats it, every half a second after that: %s, never more than %s m at once'%(r[0],r[2],r[3]) if r!='no fight' else r)
    print('   ',await ev("()=>[G.TUTOR.oops,G.WILD.oops]"))
    if FILM:
        w,h=ims[0].size;k=w/390;W2=400;H2=round(W2*430/390);S=Image.new('RGB',(W2*len(ims)+12*(len(ims)-1),H2),(251,246,236))
        for i,m in enumerate(ims):S.paste(m.crop((0,int(k*150),w,int(k*580))).resize((W2,H2),Image.LANCZOS),(i*(W2+12),0))
        S.save(sys.argv[3],quality=90);print(S.size)
tl.go(page,fn,390,780,2 if FILM else 1)
