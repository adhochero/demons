# a circle for the ones she hasn't got yet, a slash for the others: drawn with a real finger, all ten kinds, and everything that can get in the way. python3 circle_test.py page.html
# python3 circle_test.py page.html film spider,imp out.jpg   takes pictures of it instead
import os
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
import asyncio,sys,json,math
sys.path.insert(0,ROOT+'/tests')
import shots2
shots2.HOOK=shots2.HOOK.replace("window.G={","window.G={WISP:()=>wisps.length,",1)
shots2.HOOK=shots2.HOOK.replace("window.G={","window.G={berserk,quiet,HUG,get emb(){return emb},PERK,eased,darken,wisps,stunned,riteSpot,rune,owns,get now(){return now2},onScreen,",1)
if 'get pet()' not in shots2.HOOK:shots2.HOOK=shots2.HOOK.replace("window.G={","window.G={get pet(){return pet},",1)
shots2.HOOK=shots2.HOOK.replace("window.G={","window.G={tick(n){for(let i=0;i<n;i++){update(1/60);drawPad(1/60);drawCombat(1/60)}},",1)
K=['fire','imp','brute','hexer','dark','snake','spider','knife','storm','boss']
JS=r"""()=>{const P=G.P.position,D=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z),R=n=>{for(let i=0;i<n;i++)G.run(1)};window.said=[];const o=document.getElementById('say')||document.querySelector('#toast,#tip');
 window.V={R,D,
 /* everything as on the first day, and one of this kind is worn out right beside her */
 fresh(k,own=[],pet=null,m=2.1,turn=.8){G.goHome();G.sv.worry=null;G.sv.mill=4;/* the one at the mill has a test of its own */if(k==='spider'&&G.berserk.spider){G.berserk.spider.g.fear=null;G.berserk.spider=null}G.sv.bound=own.slice();G.summon(pet);G.me.hp=G.me.mp=100;for(const q in G.quiet)delete G.quiet[q];R(2);if(!G.berserk[k])G.darken(k);const b=G.berserk[k];let a=turn;
   const free=(x,z)=>{const c={x,z};G.art.bump(c,.4);return Math.hypot(c.x-x,c.z-z)<.01};for(let i=0;i<24&&!(free(b.x+Math.sin(a)*m,b.z+Math.cos(a)*m)&&free(b.x+Math.sin(a)*m*.6,b.z+Math.cos(a)*m*.6));i++)a+=.26;
   G.goOut(b.x+Math.sin(a)*m,b.z+Math.cos(a)*m,a+Math.PI);R(1);let i=0;while(!b.h.d&&i++<400)R(1);const d=b.h.d;for(const e of G.demons)if(e!==d&&e.fear)e.fear=0;G.harm(d,9999);G.tick(100);for(const e of G.demons)if(e!==d&&(e.mad||e.stun)){e.mad=false;e.stun=false;e.g.position.x+=40;}
   d.g.position.x=b.x;d.g.position.z=b.z;P.x=b.x+Math.sin(a)*m;P.z=b.z+Math.cos(a)*m;R(3);window.O=d;G.draw();return[k,!!d.stun,+D(d.g.position,P).toFixed(2)]},
 spot(){G.draw();const q=G.riteSpot(O);return[q.x,q.y,q.R]},
 /* plays on until it's hers, and writes down when what happened */
 watch(max=14,each){const r={},d=O,k=d.kind,was=!!G.pet,at=d.g.position;let t=0,most=0,gap=0,hug=0,far=0;while(t<max){R(1);t+=1/60;each&&each(t);most=Math.max(most,G.WISP());if(!r.wisps&&most>=G.PERK[k].soot&&!G.WISP())r.wisps='all '+most+' after '+t.toFixed(1)+' s';if(G.emb&&G.emb.ph==='hug'){if(!r.hug)r.hug=+t.toFixed(2);hug+=1/60;gap=D(at,P)}else if(r.hug&&!d.bye&&!r.ring)far=Math.max(far,D(at,P)-gap);if(d.bye>0&&!r.ring){r.ring=+t.toFixed(2);r.clean=!d.fog&&d.dark.value<.06;r.size=+d.g.scale.x.toFixed(2)}if(G.sv.bound.includes(k)){r.done=+t.toFixed(2);break}}
   r.hugs=+hug.toFixed(1);r.stepBack=+far.toFixed(2);R(30);r.with=G.pet&&G.pet.kind;r.ring_off=!G.rune.visible;r.eased=!G.berserk[k];r.gone=!d.g.visible||!d.mind;return r}}}"""
async def main(pg):
    e=pg.evaluate;await e(open(ROOT+'/tests/play.js').read());await e(JS);m=pg.mouse
    async def draw(pts):
        await m.move(*pts[0]);await m.down()
        for q in pts[1:]:await m.move(*q)
        await m.up()
    async def circle():
        x,y,R=await e("V.spot()");await draw([(x+math.cos(i/22*6.6)*R*1.05,y+math.sin(i/22*6.6)*R*.95) for i in range(23)])
    async def slash():
        x,y,R=await e("V.spot()");await draw([(x+(i/10-.5)*2.6*R,y-(i/10-.5)*1.6*R) for i in range(11)])
    say="()=>document.getElementById('tip').textContent"
    if len(sys.argv)>2 and sys.argv[2]=='film':
        from PIL import Image
        rows=[]
        for k in sys.argv[3].split(','):
            print(await e("k=>V.fresh(k)",k));sh=[];
            async def snap():
                await e("()=>G.draw()");await pg.screenshot(path='/tmp/c.png');sh.append(Image.open('/tmp/c.png').convert('RGB'))
            await snap();await circle();t=0;await e("()=>{window.T0=0}")
            for a in(.25,.8,1.4,1.8,2.4,3.0,4.0,4.6,4.85,5.1,5.35,5.6,6.4):
                await e("n=>G.tick(n)",round((a-t)*60));t=a;await snap()
            rows.append(sh);print(await e("()=>[G.pet&&G.pet.kind,G.sv.bound]"))
        w,h=rows[0][0].size;c=(int(w*.16),int(h*.27),int(w*.84),int(h*.63));W=(c[2]-c[0])*4//5;H=(c[3]-c[1])*4//5;I=Image.new('RGB',(W*7,H*2*len(rows)))
        for j,sh in enumerate(rows):
            for i,im in enumerate(sh):I.paste(im.crop(c).resize((W,H)),(i%7*W,(j*2+i//7)*H))
        I.save(sys.argv[4],quality=88);print(I.size);return
    print('--- a circle around one she has none of, alone and with somebody at her side')
    for k in K if len(sys.argv)<3 else []:
        for pet in(None,'fire' if k!='fire' else 'imp'):
            f=await e("([k,p])=>V.fresh(k,p?[p]:[],p)",[k,pet]);await circle();r=await e("()=>V.watch()");want=k if pet is None else pet
            bad=[n for n in('wisps','hug','ring','done','clean','ring_off','eased','gone') if not r.get(n)]+([] if r['with']==want else ['with'])+([] if r['stepBack']>.6 else ['step'])+([] if f[1] else ['stun'])
            print('!! ' if bad else '   ',json.dumps(f),json.dumps(r),bad or '')
    print('--- the wrong stroke does nothing, and says why')
    await e("()=>V.fresh('spider')");await slash();print('slash, not hers yet:',await e("()=>[O.stun,!O.vow,G.sv.bound.length===0]"),await e(say))
    await e("()=>V.fresh('spider',['spider'])");await circle();print('circle, hers already:',await e("()=>[O.stun,!O.vow]"),await e(say))
    await slash();n=await e("()=>G.WISP()");print('slash, hers already:',await e("()=>[!O.stun,!O.fear,O.mind.h.friend]"),'wisps',n,'and',await e("()=>{V.R(200);return G.WISP()}"),'left')
    print('--- in the way of it')
    async def case(name,setup,each='',after='()=>null',own='[]',pet='null'):
        await e("()=>V.fresh('imp',%s,%s)"%(own,pet));await e("()=>{%s}"%setup);await circle();r=await e("()=>V.watch(14,%s)"%(each or 'null'));print('%-34s'%name,json.dumps(r),await e(after))
    await case('thumb held the whole time',"PLAY.steer(O.g.position.x+9,O.g.position.z+2,false);G.pad.id=77","t=>PLAY.steer(O.g.position.x+9,O.g.position.z+2,false)","()=>{PLAY.stop();return[G.sv.bound]}")
    await case('walks off during the hug',"","t=>{if(t>1.5&&t<4)PLAY.steer(G.P.position.x+5,G.P.position.z,true);else PLAY.stop()}","()=>{PLAY.stop();return[G.sv.bound]}")
    await case('rolls away during the hug',"","t=>{if(t>1.5&&!window.rl){window.rl=1;G.startDodge(1,0)}}","()=>{window.rl=0;return[G.sv.bound]}")
    await case('casts a shield while it begins',"","t=>{if(t<.1)G.cast(2)}")
    await case('another one attacks meanwhile',"","t=>{if(t>1.6&&!window.at){window.at=1;const P=G.P.position;G.spawn('fire',99,P.x+5,P.z+1);const e=G.demons[G.demons.length-1];e.mad=true;e.wait=9}}","()=>{window.at=0;const e=G.demons[G.demons.length-1];e.mad=false;return[G.sv.bound]}")
    print('goes home in the middle:',await e("()=>{V.fresh('imp');G.choose(true,O);V.R(100);const a=!!O.vow;G.goHome();V.R(5);return[a,G.sv.bound,G.guests.map(o=>o.kind),G.demons.length,G.rune.visible]}"))
    print('goes home during the binding:',await e("()=>{V.fresh('imp');G.choose(true,O);let i=0;while(!(O.bye>0)&&i++<900)V.R(1);V.R(20);const a=O.bye>0;G.goHome();V.R(5);return[a,G.sv.bound,G.guests.map(o=>o.kind),G.rune.visible]}"))
    print('knocked out in the middle:',await e("()=>{V.fresh('imp');G.choose(true,O);V.R(60);G.me.hp=0;G.me.down=1.8;V.R(400);return[G.sv.bound,G.room,G.me.hp]}"))
    print('--- several at once')
    print(await e("""()=>{V.fresh('imp');const P=G.P.position,out=[];G.spawn('imp',7,P.x+4,P.z);const e=G.demons[G.demons.length-1];e.mad=true;e.wait=99;V.R(2);out.push(['while one is still fighting, a sign:',!!G.stunned()&&(G.owns('imp')||!G.demons.some(d=>d.mad&&!d.stun&&!d.dead))]);G.harm(e,9999);V.R(3);out.push(['after that, a sign:',!!G.stunned()]);G.choose(true,O);V.R(3);out.push(['a sign on the other one during the hug:',!!G.stunned()]);let i=0;while(!G.sv.bound.length&&i++<900)V.R(1);V.R(3);const s=G.stunned();out.push(['then the other one gets a slash:',!!s&&G.owns(s.kind)]);return out}"""))
    print('mistakes',await e("G.WILD.oops"))
film=len(sys.argv)>3
asyncio.run(shots2.session(sys.argv[1],main,390,844,1.4 if film else .5))
