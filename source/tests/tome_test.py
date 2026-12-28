# the first one she dispels gets her the grimoire: it digs, brings it, she picks it up, opens it, and then she can keep it. python3 tome_test.py page [film out.jpg [WxH]]
import os
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
import os,sys,json,io;os.environ.setdefault('KNOWS_CH','6');sys.path.insert(0,ROOT+'/tests')
import tl,shots2
page=sys.argv[1];FILM=len(sys.argv)>3 and sys.argv[2]=='film';OUT=sys.argv[3] if FILM else None;W,H=(int(v) for v in (sys.argv[4] if len(sys.argv)>4 else '390x780').split('x'))
shots2.HOOK=shots2.HOOK.replace("window.G={","window.G={berserk,owns,SHADE,get pet(){return pet},harm,",1)
STATE="""()=>{const e=document.getElementById('tip'),o=G.demons.find(d=>d.offer),v=G.demons.find(d=>d.vow),n=G.BAG.round.find(n=>n.k==='tome'),P=G.P.position,b=document.getElementById('bookb');return{tip:e.classList.contains('gone')?'':e.textContent,offer:o?o.kind:'',vow:v?v.kind:'',book:n?+Math.hypot(n.x-P.x,n.z-P.z).toFixed(1):null,has:!G.TUTOR.no('book'),did:G.sv.did.join(' '),bound:G.sv.bound.join(),ch:G.sv.ch,holds:G.TUTOR.holds,open:!document.getElementById('book').hidden,due:b.classList.contains('due'),oops:G.TUTOR.oops.slice()}}"""
ok=lambda c,t:print('  ok  ' if c else '  !!  ',t,flush=True)
async def fn(pg):
    ev=pg.evaluate;await ev("("+open(ROOT+'/tests/story_bot.js').read()+")()");ims=[]
    from PIL import Image
    async def shot(n):
        if not FILM:return
        await ev("()=>G.draw()");await pg.wait_for_timeout(350);ims.append((n,Image.open(io.BytesIO(await pg.screenshot(type='png'))).convert('RGB')))
    async def steps(n,each=None):
        for i in range(n):
            await ev("()=>{G.bot.rest();G.run(6)}");s=await ev(STATE)
            if each and await each(i,s):return s
        return s
    async def dispelled():
        for i in range(260):
            await ev("()=>{G.bot.step();G.run(1);for(let i=0;i<11&&!(!G.TUTOR.no('smoke')&&!G.demons.some(d=>d.stun||d.mad&&!d.dead));i++){G.bot.step();G.run(1)}}");s=await ev(STATE)
            if not await ev("G.TUTOR.no('smoke')") and not await ev("G.demons.some(d=>d.stun)"):return s
    async def pick():
        await ev("()=>{const n=G.BAG.round.find(n=>n.k==='tome');if(!n)return;G.draw();const[x,y]=G.onScreen(n.x,n.y+n.top*.6,n.z);G.BAG.tap(x,y)}")
    # 1. on the way to the farmer
    await ev("()=>{G.sv.bound=[];G.sv.active=null;G.TUTOR.tale.jump(3);let n=0;G.sv.ch=0;while(G.sv.ch!==4&&n++<400)G.run(1)}")
    s=await dispelled();print('dispelled:',s['tip'],'|',s['did'],s['oops'][:1]);await shot('dispelled')
    seen=[];shots={}
    async def each(i,s):
        for k,c in (('digs','What is it doing' in s['tip']),('brings',bool(await ev("(()=>{const t=G.TUTOR.tale.tome;return !!t&&!!t.m&&t.m.parent!==G.scene})()"))),('lies',s['book'] is not None)):
            if c and k not in seen:
                seen.append(k);shots[k]=round(i/10,1)
            if c and k in ('digs','brings','lies') and shots.get(k) is not None and round(i/10,1)-shots[k]>={'digs':.7,'brings':.5,'lies':1.0}[k] and k+'_' not in seen:seen.append(k+'_');await shot(k)
        return 'lies_' in seen
    s=await steps(140,each);ok([k for k in seen if not k.endswith('_')]==['digs','brings','lies'],'it digs, brings it, and lays it down: %s'%shots);ok(not s['holds'],'she can walk again');ok(not s['offer'],'nobody asks before she has the book')
    if not FILM:
        # she walks off without it: it comes along
        await ev("()=>{for(let i=0;i<200;i++){G.bot.push(G.at(-1,0)[0]-G.at(0,0)[0],G.at(-1,0)[1]-G.at(0,0)[1],false);G.run(1)}G.bot.rest();G.run(260)}");s=await ev(STATE);ok(s['book'] is not None and s['book']<2,'she walks off without it, and it brings it again: %s m away'%s['book'])
    await pick();s=await steps(60,lambda i,s:_true(s['has']));ok(s['has'],'picked up');await steps(4);await shot('flies');s=await steps(12);await shot('corner');ok(not s['due'] and 'corner' in s['tip'],'in the corner: '+s['tip'])
    s=await steps(30);ok(not s['offer'],'it waits until she has had a look inside')
    await ev("document.getElementById('bookb').click()");await pg.wait_for_timeout(500);await ev("()=>G.run(20)");await pg.wait_for_timeout(300);await shot('open');s=await ev(STATE);ok(s['open'] and 'leaf' in s['did'],'open, and it knows');print('     ',await ev("document.getElementById('spread').innerText.replace(/\\n+/g,' | ')"))
    await ev("document.getElementById('dim').click()");await pg.wait_for_timeout(300);s=await steps(40,lambda i,s:_true(s['offer']));ok(s['offer']=='imp','now it asks');s=await steps(22);await shot('circle');print('     ',s['tip'])
    await ev("()=>G.choose(true)");s=await steps(120,lambda i,s:_true(s['bound']));ok(s['bound']=='imp','and it is hers: '+s['tip']);await steps(6);await shot('hers');ok(not s['oops'],'no mistakes %s'%s['oops'])
    if FILM:
        w,h=ims[0][1].size;w2,h2=300,round(300*h/w);n=len(ims);c=5 if n>5 else n;S=Image.new('RGB',(w2*c,h2*((n+c-1)//c)))
        for i,(k,m) in enumerate(ims):S.paste(m.resize((w2,h2),Image.LANCZOS),((i%c)*w2,(i//c)*h2))
        S.save(OUT,quality=88);print(S.size,[k for k,_ in ims]);return
    # 2. somebody who is further on and doesn't have the book yet: whoever she meets brings it
    for k in 'fire,brute,hexer,dark,snake,spider,knife,storm'.split(','):
        r=await ev("""k=>{G.sv.bound=[];G.sv.active=null;if(G.pet)G.summon(null);G.TUTOR.tale.jump(5);let n=0;G.sv.ch=0;while(G.sv.ch!==6&&n++<400)G.run(1);G.run(150);G.sv.know=G.sv.know.filter(q=>q!=='book'&&q!=='read');G.TUTOR.has.delete('book');G.TUTOR.has.delete('read');
          const b=Object.values(G.berserk).find(b=>b.kind===k),P=G.P.position;n=0;G.goOut(b.x+3,b.z+3,0);while(!b.h.d&&n++<400)G.run(1);const d=b.h.d;for(const e of G.demons)if(e!==d&&e.fear)e.fear=0;G.me.inv=99;G.harm(d,9999);G.run(60);P.x=d.g.position.x+1.6;P.z=d.g.position.z+1.6;G.run(5);if(d.stun)G.choose(false);
          let t=0,lies=null,has=null,off=null;for(;t<30;t+=1/60){G.run(1);const q=G.BAG.round.find(n=>n.k==='tome');if(q&&lies===null){lies=+t.toFixed(1)}if(lies!==null&&has===null&&t>lies+1&&q&&!G.BAG.going){G.draw();const[x,y]=G.onScreen(q.x,q.y+q.top*.6,q.z);G.BAG.tap(x,y)}if(has===null&&!G.TUTOR.no('book')){has=+t.toFixed(1)}if(d.offer){off=+t.toFixed(1);break}}return[lies,has,off,G.TUTOR.oops.splice(0)]}""",k)
        ok(r[0] and r[1] and r[2] and not r[3],'%s: lies there after %s s, hers after %s, asks after %s %s'%(k,*r))
    # 3. she goes on to the village without it, and the next one brings it
    await ev("()=>{G.sv.bound=[];G.sv.active=null;if(G.pet)G.summon(null);G.TUTOR.tale.jump(3);let n=0;G.sv.ch=0;while(G.sv.ch!==4&&n++<400)G.run(1)}");await dispelled()
    r=await ev('''()=>{const B=G.bot,T=G.TUTOR;let lies=0,was=0;/* she never looks at it */const w=G.BAG.wants;B.pick=1e9;B.take=false;let i=0;for(;i<60*200&&G.sv.ch<5;i++){B.pick=1e9;B.step();G.run(1);const n=G.BAG.round.find(n=>n.k==='tome');if(n&&!was)lies++;was=!!n}const left=[G.sv.ch,T.no('book'),!!T.tale.tome,lies,+(i/60).toFixed(0)];B.pick=0;G.bot.log.length=0;for(i=0;i<60*240&&!G.sv.bound.length;i++){B.step();G.run(1);if(!T.no('book')&&G.demons.some(d=>d.offer))G.choose(true)}return[left,G.sv.ch,!T.no('book'),G.sv.bound.join(),+(i/60).toFixed(0),T.oops.splice(0),G.WILD.oops.splice(0)]}''')
    ok(r[0][0]==5 and r[0][1] and not r[0][2],'on to the village without it: %s'%r[0]);ok(r[2] and r[3]=='imp' and not r[5] and not r[6],'and the one at the farmer\'s brings it: %s'%r[1:])
def _true(v):
    async def f():return bool(v)
    return f()
tl.go(page,fn,W,H,1)
