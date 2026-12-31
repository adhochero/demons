# the ones who come to see her: they walk there, wait at the door, and walk back, and she can run into them anywhere on the way. python3 calls_test.py page.html [part ...]
import os
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
import os,sys,json;os.environ.setdefault('KNOWS_CH','6');sys.path.insert(0,ROOT+'/tests')
import tl,shots2
page=sys.argv[1];parts=sys.argv[2:] or['lane','home','out','leaves','away','road','town','fright','pick','takes'];bad=0
def ok(b,t):
    global bad
    bad+=not b;print(('  ok   ' if b else '  !!   ')+str(t),flush=True)
shots2.HOOK=shots2.HOOK.replace("window.G={","window.G={TOWN,WORRY,JOBS,LINES,PORCH,HALL,SHUN,",1)
JS=r"""()=>{const H=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z),P=G.P.position;window.V={
 rf(o){const[a,b]=G.at(1,0),[c,d]=G.at(0,1);return[+(o.x*a+o.z*b).toFixed(1),+(o.x*c+o.z*d).toFixed(1)]},
 get c(){return G.TUTOR.tale.coming},
 st(){return V.c.map(c=>c.w+' '+c.st+' '+Math.round(c.s)+'/'+Math.round(c.L)+(c.asked?' asked':'')+(c.p?' '+V.rf(c.p)+' '+(G.room?'':H(c.p,P).toFixed(1)+' m'):''))},
 shout(){const t=document.getElementById('shout');return t.hidden||t.classList.contains('off')?'':t.textContent},tip(){const t=document.getElementById('tip');return t.classList.contains('gone')?'':t.textContent},
 say(){return document.getElementById('tsay').textContent},
 /* a fresh day on which people need things */
 fresh(ch=7,wild=false){G.TUTOR.tale.jump(ch);G.run(150);/* nothing rages out there today */if(!wild)G.calm();const s=G.sv;/* she's on her way to the big one in the woods, so the story doesn't want anybody in the village */for(const k of['people','sheepAsk','cloud','sheep','bakerTold','burnAsk','burn','mass','hand','wish','woodAsk'])if(!s.did.includes(k))s.did.push(k);G.TUTOR.tale.halt();G.run(30)},
 until(f,secs){let i=0;for(;i<secs*60;i++){G.me.hp=100;G.run(1);if(f())return+(i/60).toFixed(1)}return-1},
 /* reads what they say and answers. pick: which answer */
 talk(pick=0,secs=30){const said=[];let i=0;for(;i<secs*60&&G.TALK.on();i++){G.run(1);if(G.TALK.talks()&&i%25===0){const t=V.say();if(said[said.length-1]!==t)said.push(t);const b=[...document.querySelectorAll('#tpick button')].filter(b=>b.offsetParent!==null&&!b.disabled);if(b.length&&!document.getElementById('tpick').hidden)b[Math.min(pick,b.length-1)].click();else document.getElementById('tpaper').click()}}return said}}}"""
BOT="("+open(ROOT+'/tests/story_bot.js').read()+")()"
async def fn(pg):
    ev=pg.evaluate;await ev(BOT);await ev(JS);await ev("()=>{G.sv.jobs=[];G.JOBS.s.rest=1e6}")
    async def oops():
        r=await ev("()=>{const o=[...G.TUTOR.oops,...G.WILD.oops];G.TUTOR.oops.length=0;return o}");ok(not r,'no mistakes %s'%r)
    if 'home' in parts:
        print('she is at home, somebody comes')
        await ev("()=>{V.fresh();G.goHome();G.run(60);G.JOBS.s.rest=.5}")
        r=await ev("()=>[V.until(()=>V.c.length>0,20),(G.JOBS.s.rest=1e6,V.st()),V.until(()=>V.c.some(c=>c.st==='waits'),150),V.st(),V.until(()=>V.shout().startsWith('Knock'),10)]");ok(r[0]>=0 and r[2]>=0 and r[4]>=0,r)
        r=await ev("()=>[V.until(()=>G.TALK.talks(),30),V.talk(0),V.st(),G.sv.jobs.map(j=>({...j}))]");ok(r[0]>0 and len(r[1])>1 and len(r[3])==1 and r[3][0]['st']==1,r)
        r=await ev("()=>{G.JOBS.s.rest=1e6;return[V.until(()=>V.c.some(c=>c.st==='goes'),30),V.st(),V.until(()=>!V.c.length,150),G.TOWN.folk.filter(p=>p.led).length]}");ok(r[0]>=0 and r[2]>30 and r[3]==0,r);await oops()
    if 'out' in parts:
        print('she walks out right when they knock')
        await ev("()=>{V.fresh();G.goHome();G.run(60);G.JOBS.s.rest=.5}")
        r=await ev("()=>[V.until(()=>V.shout().startsWith('Knock'),150),V.st()]");ok(r[0]>=0,r)
        r=await ev("()=>{G.JOBS.s.rest=1e6;G.run(50);G.goOut();G.run(2);const a=V.st(),b=G.TOWN.folk.filter(p=>p.led&&p.o.g.visible).length;return[a,b]}");ok(r[1]==1 and 'waits' in r[0][0],'there: %s'%r)
        r=await ev("()=>[V.until(()=>G.TALK.talks(),12),V.shout(),V.talk(0),V.st()]");ok(0<=r[0]<5 and len(r[2])>1,r)
        r=await ev("()=>{const c=V.c[0],a=[c.p.x,c.p.z];G.run(60*8);return[V.st(),+Math.hypot(c.p.x-a[0],c.p.z-a[1]).toFixed(1)]}");ok('goes' in r[0][0] and r[1]>8,'and off they go: %s'%r)
        print('she comes out, sees them, and goes in again');await ev("()=>{V.fresh();G.goHome();G.run(60);G.JOBS.s.rest=.5}")
        r=await ev("()=>{const a=V.until(()=>V.shout().startsWith('Knock'),150);G.JOBS.s.rest=1e6;G.goOut();G.run(20);const b=V.st();G.goHome();G.run(5);return[a,b,V.until(()=>V.shout().startsWith('Knock'),30),V.until(()=>G.TALK.talks(),30),V.st()]}");ok(r[2]>=0 and r[3]>=0,'they knock again: %s'%r);await ev("()=>V.talk(0)");await oops()
    if 'leaves' in parts:
        print('she leaves while they are in her house')
        await ev("()=>{V.fresh();G.goHome();G.run(60);G.JOBS.s.rest=.5}")
        r=await ev("()=>{const a=V.until(()=>!!G.JOBS.s.guest,150);G.JOBS.s.rest=1e6;G.run(30);const w=G.JOBS.s.guest.kind;G.goOut();G.run(3);return[a,w,V.st(),!!G.JOBS.s.guest,V.until(()=>G.TALK.talks(),12),V.talk(0),V.st()]}");ok(r[2] and not r[3] and r[4]>=0 and len(r[5])>1,r);await oops()
    if 'away' in parts:
        print('she is away when they come')
        await ev("()=>{V.fresh();const[x,z]=G.at(-150,60);G.goOut(x,z,.8);G.run(60);G.sv.jobs=[];const f=G.TUTOR.tale;}")
        r=await ev("()=>{let n=0;while(!V.c.length&&n++<40){G.JOBS.s.rest=.1;G.run(20)}G.JOBS.s.rest=1e6;const c=V.c[0];return[V.st(),V.until(()=>c.st==='waits',120),V.st(),V.until(()=>c.st==='goes',200),V.st(),V.until(()=>!V.c.length,120),G.sv.jobs.length]}");ok(r[1]>=0 and 50<=r[3]<=100 and r[5]>20 and r[6]==0,'they wait, then they go home: %s'%r)
        r=await ev("""()=>{let n=0;while(!V.c.length&&n++<40){G.JOBS.s.rest=.1;G.run(20)}G.JOBS.s.rest=1e6;const c=V.c[0];const a=V.until(()=>c.st==='waits',120);G.run(60*20);/* she comes home meanwhile */const[x,z]=G.at(-84,-93.5);G.goOut(x,z,2.4);G.run(3);const b=V.st(),s=[G.LINES.about(c.p),c.p.act];/* up to the door */let t=0;for(;t<60*8&&!V.shout();t++){const q=G.PORCH;G.bot.push(q.x-G.P.position.x,q.z-G.P.position.z,false);G.run(1)}G.bot.rest();return[a,b,s,+(t/60).toFixed(1),V.shout(),V.until(()=>G.TALK.talks(),14),V.talk(0),V.st()]}""");ok(r[0]>=0 and r[2][0]=='talk' and r[5]>=0 and len(r[6])>1 and r[3]<8,'she comes home, somebody is standing there: %s'%r)
        await oops()
    if 'road' in parts:
        print('she meets them on the road')
        for how in('they come','they go home'):
            await ev("()=>{V.fresh();const[x,z]=G.at(-150,60);G.goOut(x,z,.8);G.run(60);G.sv.jobs=[]}")
            r=await ev("""how=>{let n=0;while(!V.c.length&&n++<60){G.JOBS.s.rest=.1;G.run(20)}G.JOBS.s.rest=1e6;const c=V.c[0];if(how==='they come'){c.st='comes';c.s=40;c.loose=true;G.run(1)}else{V.until(()=>c.st==='goes',300);G.run(60*6)}
              const w=c.way,i=w.findIndex(q=>q.s>c.s+16),q=w[Math.min(w.length-1,i)];G.goOut(q.x+.6,q.z+.4,.8);G.run(2);const a=V.st();return[a,V.until(()=>/on my way|good, there|just at your/.test(V.shout()),20),V.shout(),V.until(()=>G.TALK.talks(),12),V.talk(0),(G.run(60*3),V.st()),V.rf(c.p)]}""",how);ok(r[1]>=0 and r[3]>=0 and len(r[4])>1 and 'goes' in r[5][0],'%s: %s'%(how,r))
        r=await ev("""()=>{V.fresh();const[x,z]=G.at(-150,60);G.goOut(x,z,.8);G.run(60);G.sv.jobs=[];let n=0;while(!V.c.length&&n++<60){G.JOBS.s.rest=.1;G.run(20)}G.JOBS.s.rest=1e6;const c=V.c[0];c.st='comes';c.s=30;c.loose=true;G.run(1);const w=c.way,q=w[w.findIndex(q=>q.s>c.s+8)];G.goOut(q.x,q.z,.8);G.run(4);/* she runs past them and on */for(let i=0;i<60*9;i++){const t=c.way[c.way.findIndex(q=>q.s>c.s+60)]||c.way[c.way.length-1];G.bot.push(t.x-G.P.position.x,t.z-G.P.position.z,true);G.st.v=100;G.run(1);if(G.TALK.on())return['talks anyway',V.st()]}G.bot.rest();const o=V.st();{const[x,z]=G.at(-150,60);G.goOut(x,z,.8)}return[o,V.until(()=>c.st==='waits',140),V.st()]}""");ok(r[0]!='talks anyway' and r[1]>=0,'she runs past them, they go on to her door: %s'%r);await oops()
    if 'lane' in parts:
        print('all the way on foot, with her close enough to see it')
        for k in('farmer','shepherd','woodcutter','hunter','digger','girl'):
            r=await ev("""k=>{V.fresh();G.sv.jobs=[];const[x,z]=G.at(1,-6);G.goOut(x,z,.8);G.run(120);const p=G.TOWN.folk.find(p=>p.kind===k);G.TOWN.late(p,0);G.run(30);if(p.x>9e3)return['not there'];G.WORRY.stop();const i=G.JOBS.ALL.findIndex(j=>j.w===k),j={i,st:0,door:true};G.sv.jobs.push(j);V.c.length=0;
              const c=G.TUTOR.tale.come_(k,j);if(!c)return['nobody'];c.s=0;c.st='comes';c.cool=1e9;let worst=0,back=0,t=0,max=c.s,far=0,slow=0,lx=p.x,lz=p.z;for(;t<60*200&&c.st==='comes';t++){/* she goes along, off to the side */const q=c.p||p;if(t%5===0){const[a,b]=G.at(1,0);G.P.position.x=q.x+a*14;G.P.position.z=q.z+b*14}G.JOBS.s.rest=1e6;G.me.hp=100;G.run(1);max=Math.max(max,c.s);back=Math.max(back,max-c.s);const w=c.way;let d=1e9;for(let i=1;i<w.length;i++){const a=w[i-1],b=w[i],X=b.x-a.x,Z=b.z-a.z,u=Math.max(0,Math.min(1,((q.x-a.x)*X+(q.z-a.z)*Z)/(X*X+Z*Z||1)));d=Math.min(d,Math.hypot(q.x-a.x-X*u,q.z-a.z-Z*u))}far=Math.max(far,d);if(t%60===59){const m=Math.hypot(q.x-lx,q.z-lz);if(m<.5)slow++;lx=q.x;lz=q.z}}
              const a=[+(t/60).toFixed(0),Math.round(c.L),c.st,+far.toFixed(1),slow];c.t=1e9;G.P.position.x+=0;G.run(1);const L=c.L;let u=0;for(;u<60*200&&V.c.includes(c);u++){const q=c.p;if(u%5===0){const[a,b]=G.at(1,0);G.P.position.x=q.x+a*14;G.P.position.z=q.z+b*14}G.me.hp=100;c.cool=1e9;G.JOBS.s.rest=1e6;c.t=1e9;G.run(1)}return[...a,'back',+(u/60).toFixed(0),V.rf(p),!!p.led,p.o.g.visible]}""",k)
            ok(len(r)>5 and r[2]=='waits' and r[3]<2.6 and r[4]<3 and not r[8],'%-10s %s'%(k,r))
        await oops()
    if 'town' in parts:
        print('in the village')
        r=await ev("""()=>{const o={};for(let n=0;n<14;n++){V.fresh();G.sv.jobs=[];G.sv.heard=[];const[x,z]=G.at(1,-4);G.goOut(x,z,.8);G.JOBS.s.rest=1e6;G.run(200);G.JOBS.s.rest=.1;let i=0;for(;i<60*12&&!G.sv.jobs.length;i++){if(i%60===0)G.JOBS.s.rest=Math.min(G.JOBS.s.rest,.1);G.run(1)}const j=G.sv.jobs[0];if(!j){o.none=(o.none||0)+1;continue}const w=G.JOBS.job(j).w,p=G.TOWN.folk.find(p=>p.kind===w);G.JOBS.s.rest=1e6;
           if(/baker|seamstress|innkeeper/.test(w)){const a={x:p.x,z:p.z},sg=G.LINES.about(p);{const n=G.TOWN.N[G.TOWN.tools.nearest(p)]||p;G.goOut(n.x,n.z,.8)}const t=j.hi?0:V.until(()=>V.shout()!=='',8),s=V.shout();G.run(60*30);const m=Math.hypot(p.x-a.x,p.z-a.z);G.TALK.ask(p);V.until(()=>G.TALK.talks(),10);const said=V.talk(0);(o[w]=o[w]||[]).push([sg,t,s,+m.toFixed(1),said.length,j.st])}
           else{const t=V.until(()=>G.TALK.talks(),20);const said=V.talk(0);(o[w]=o[w]||[]).push([t,said.length,j.st])}}return o}""")
        ok(not r.get('none') and any(k in r for k in('baker','seamstress','innkeeper')),'%s'%json.dumps(r));bad_=[(k,q) for k,l in r.items() if k in('baker','seamstress','innkeeper') for q in l if q[0]!='talk' or q[1]<0 or q[3]>1.2 or q[5]!=1];ok(not bad_,'the ones who can’t leave stay where they are and call her over %s'%bad_);await oops()
    if 'fright' in parts:
        print('somebody who has had a fright')
        await ev("()=>{V.fresh(7,true);G.goHome();G.run(60);G.JOBS.s.rest=1e6;G.WORRY.again()}")
        r=await ev("()=>{let t=0;for(;t<60*120&&!(G.WORRY.now()&&V.c.length);t++){G.JOBS.s.rest=1e6;G.run(1)}return[+(t/60).toFixed(1),G.WORRY.now(),V.st()]}");ok(r[1] and r[1]['door'] and r[2],r)
        r=await ev("()=>{G.JOBS.s.rest=1e6;return[V.until(()=>V.shout().startsWith('Knock'),150),V.shout(),V.until(()=>G.TALK.talks(),30),V.talk(0),V.st(),G.WORRY.now()&&G.WORRY.now().st]}");ok(r[0]>=0 and r[2]>=0 and r[5]==1,r)
        r=await ev("()=>{G.JOBS.s.rest=1e6;return[V.until(()=>!V.c.length,150),G.TOWN.folk.filter(p=>p.led).length]}");ok(r[0]>0 and not r[1],'and back home: %s'%r);await oops()
    if 'pick' in parts:
        print('they come back for it')
        await ev("()=>{V.fresh();G.WORRY.stop();G.goHome();G.run(60);G.BAG.add('balm',1);G.sv.jobs=[{i:0,st:1,door:true}];G.JOBS.s.rest=.5}")
        r=await ev("()=>{const a=V.until(()=>V.c.length>0,20);G.JOBS.s.rest=1e6;return[a,V.st(),V.until(()=>G.TALK.talks(),130),V.talk(0),G.sv.jobs.length,G.sv.cures]}");ok(r[0]>=0 and r[2]>=0 and r[4]==0 and r[5]>0,'at home: %s'%r)
        r=await ev("""()=>{G.JOBS.s.rest=1e6;V.until(()=>!V.c.length,150);G.sv.jobs=[{i:2,st:1,door:true}];G.BAG.add('plaster',1);G.JOBS.s.rest=.5;V.until(()=>V.c.length>0,20);G.JOBS.s.rest=1e6;const a=V.until(()=>V.c.some(c=>c.st==='waits'||c.L-c.s<3),130);G.goOut();return[a,V.st(),V.until(()=>G.TALK.talks(),20),V.talk(0),G.sv.jobs.length]}""");ok(r[2]>=0 and r[4]==0,'in front of the door: %s'%r);await oops()
    if 'takes' in parts:
        print('the story needs somebody, or she jumps somewhere else')
        for st in('comes','waits','in','talks','goes'):
            r=await ev("""st=>{V.fresh();if(st==='in'||st==='waits'){G.goHome();G.run(60)}else{const[x,z]=G.at(-85,-93);G.goOut(x,z,.8);G.run(30)}G.sv.jobs=[];const j={i:0,st:0,door:true};G.sv.jobs.push(j);G.JOBS.s.rest=1e6;const c=G.TUTOR.tale.come_('farmer',j);if(!c)return['nobody'];if(st==='comes'){c.s=Math.min(c.s,c.L-22);c.st='comes';c.cool=1e9}if(st==='goes'){const[x,z]=G.at(-150,60);G.goOut(x,z,.8);c.t=1e9}const a=V.until(()=>c.st===st,150);const b=V.st();G.TUTOR.tale.jump(18);G.run(400);const w=G.TOWN.folk.find(p=>p.kind==='farmer');return[a,b,V.c.length,!!G.JOBS.s.guest,G.sv.jobs.filter(j=>!j.st).length,V.rf(w),!!w.idle]}""",st);ok(r[0]>=0 and r[2]==0 and not r[3] and r[4]==0 and not r[6],'%-6s %s'%(st,r))
        r=await ev("""()=>{V.fresh();const[x,z]=G.at(-150,60);G.goOut(x,z,.8);G.run(60);G.sv.jobs=[];const j={i:0,st:0,door:true};G.sv.jobs.push(j);const c=G.TUTOR.tale.come_('farmer',j);c.s=60;const w=c.way,q=w[w.findIndex(q=>q.s>70)];G.goOut(q.x+12,q.z+12,.8);c.cool=1e9;G.run(30);const a=V.st();G.sv.did.push('mass');/* nobody comes any more */G.TUTOR.tale.halt&&0;const p=c.p;G.TUTOR.tale.taken('farmer');G.run(60);return[a,V.c.length,G.sv.jobs.length,!!p.idle,!!p.to]}""");ok(r[1]==0 and r[2]==0 and not r[3],'taken from the road: %s'%r);await oops()
    print('all fine' if not bad else '%d not right'%bad)
tl.go(page,fn,390,780,.4)
