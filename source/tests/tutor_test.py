# the first five minutes from start to finish. python3 tutor_test.py page.html [play|small|wide|edge|rates ...]
#   play: everything a new player does, once with each of the three fears, and what's on the screen at every step
#   small, wide: the same on a small phone, and on one held sideways
#   edge: the things nobody is supposed to do
#   rates: the same on phones that manage 20, 30, 60 and 120 pictures a second
import os
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
import asyncio,sys,json,time
sys.path.insert(0,ROOT+'/tests')
import shots2
src=open(ROOT+'/tests/tutor_look.py').read();exec(src[src.index("shots2.HOOK="):src.index("async def main")])
shots2.HOOK=shots2.HOOK.replace("get emb(){return emb}","get emb(){return emb},get running(){return running},get zoom(){return zoom},update,okSave,get dg(){return dg}",1)
PLAY=r"""async o=>{const $=i=>document.getElementById(i),T=()=>G.TUTOR,log=[],t0=performance.now();let clock=0;const run=G.run;G.run=(n,f)=>{for(let i=0;i<n;i++){const d=ME.dt||1/60;G.update(d);clock+=d;f&&f(i)}};
  const note=(...a)=>log.push([+clock.toFixed(1),...a]),shown=()=>['heart','mana','stam','map','book'].filter(k=>!document.body.classList.contains('no-'+k)).join(' '),bad=[];
  /* everything has to stay on the screen: call-outs, and whoever is talking */
  const look=()=>{G.draw();const b=$('shout'),r=b.getBoundingClientRect();if(!b.hidden&&!b.classList.contains('off')&&r.width&&(r.left<-1||r.right>innerWidth+1||r.top<-1||r.bottom>innerHeight+1))bad.push(['call-out off the screen',b.textContent,r.left|0,r.top|0,r.right|0,r.bottom|0]);const t=$('tip'),q=t.getBoundingClientRect();if(!t.classList.contains('gone')&&!b.hidden&&!b.classList.contains('off')&&r.bottom>q.top&&r.top<q.bottom)bad.push(['call-out over the hint',b.textContent,t.textContent])};
  const until=(f,max=30,each)=>{let t=0,n=0;while(t<max){if(f())return+t.toFixed(1);if(each)each(t);G.run(1);t+=ME.dt||1/60;if(n++%20===0)look()}bad.push(['gave up waiting',String(f).slice(0,90),T().part,$('tip').textContent]);return-1};
  const E=()=>T().old,follow=fast=>()=>{const e=E();const q=Math.hypot(e.x-G.P.position.x,e.z-G.P.position.z);if(q>2.2)PLAY.steer(e.x,e.z,fast&&G.st.v>4);else PLAY.stop()},tip=()=>$('tip').classList.contains('gone')?'':$('tip').textContent;
  const talk=pick=>{const l=[];until(()=>G.TALK.talks(),25);let n=0;while(G.TALK.on()&&n++<60){until(()=>$('tpick').children.length||!$('tmore').hasAttribute('hidden'),14);const r=$('talk').getBoundingClientRect();if(r.top<innerHeight*.25||r.bottom>innerHeight+1||r.left<0)bad.push(['talk box too big',$('tsay').textContent,r.top|0,r.bottom|0]);l.push($('tsay').textContent);const b=[...$('tpick').children];if(b.length)(pick&&b.find(q=>q.textContent.startsWith(pick))||b[0]).click();else G.TALK.next();G.run(2)}return l};
  const seen=(o,h=1)=>{const p=o.g?o.g.position:o,[x,y]=G.onScreen(p.x,(p.y||0)+h,p.z);return x>8&&x<innerWidth-8&&y>8&&y<innerHeight-8};
  let broke=null;try{
  T().begin(0);note('boat',shown(),T().no('stick')?'no stick':'stick');until(()=>T().part===1,14);until(()=>tip()==='Drag to walk',6);note('walk',shown());until(()=>tip()==='',9,follow());until(()=>G.TALK.talks(),12,follow());PLAY.stop();const l1=talk();note('map',shown(),l1.length+' lines');
  until(()=>tip().startsWith('Push'),30,follow());note('run',shown());until(()=>T().part===3,20,follow(1));until(()=>tip().startsWith('Tap it for'),40,follow(1));PLAY.stop();G.run(20);const h=T().mine[0];note('Fangs',shown(),'on screen '+seen(h.d));
  until(()=>seen(h.d),6);ME.tapOn(h.d);until(()=>G.HUG.on(),9);until(()=>!G.emb,9);until(()=>tip().startsWith('Red'),12);let n=0;while(T().part===3&&n++<12&&tip().startsWith('Red')){until(()=>G.teles.some(q=>q.d===h.d&&q.dur-q.t<.3),9);if(n>1||!o.slow)G.startDodge(1,0);until(()=>!G.teles.length,5);G.run(20)}note('rolled after',n,'pounces');
  until(()=>T().part===4,12);until(()=>tip().startsWith('Tap a pumpkin'),40,()=>E().to?PLAY.stop():follow(1)());PLAY.stop();note('pumpkins',shown(),[0,1,2,3].filter(i=>!T().no('s'+i)).join(''));G.run(110);const v=T().aims.map(d=>seen(d,.3));if(v.includes(false))bad.push(['a pumpkin is off the screen',v]);
  const sw=(i,w,max=14)=>{let k=0;until(()=>{if(w())return true;if(k<=0&&G.me.cd[i]<=0){ME.swipe(i);k=50*(1/60)/(ME.dt||1/60)}k--;return w()},max)};
  /* nothing to cast yet, and later on nothing without a pumpkin to cast it at */
  const left=()=>T().aims.filter(d=>!d.dead),lock=()=>{let k=0;until(()=>{if(G.target&&G.target.prop)return true;if(k--<=0){const q=left().pop();if(q)ME.tapAt(q.at.x,q.at.y+.27*q.s,q.at.z);k=40}return!!(G.target&&G.target.prop)},10)},spells=()=>[0,1,2,3].filter(i=>!T().no('s'+i)).join('');
  if(spells())bad.push(['spells before locking on',spells()]);ME.swipe(0);G.run(40);if(left().length!==2)bad.push(['cast at nothing']);lock();if(spells()!=='0')bad.push(['no Bolt after locking on',spells()]);sw(0,()=>tip().startsWith('Tap the other'));
  ME.swipe(0);G.run(40);if(left().length!==1)bad.push(['cast without locking on',left().length]);lock();sw(0,()=>tip().startsWith('Tap one of'));{const v=left().map(d=>seen(d,.3));if(v.length!==3||v.includes(false))bad.push(['three in a row',v])}
  lock();if(spells()!=='01')bad.push(['no Blast',spells()]);sw(1,()=>tip().startsWith('Tap it to lock'));if(T().aims.filter(d=>d.dead).length!==5)bad.push(['not all of them at once',T().aims.length,left().length]);if(!seen(E(),1.2))bad.push(['she is off the screen at the fence']);
  lock();sw(3,()=>tip().startsWith('Now a Bolt'));sw(0,()=>tip().startsWith('Swipe down'));sw(2,()=>T().part>4||tip()==='',24);note('spells done',shown(),[0,1,2,3].filter(i=>!T().no('s'+i)).join(''));
  until(()=>T().part===5,8);talk(o.fear);note('afraid of',G.sv.first);until(()=>T().holds,30,follow());PLAY.stop();until(()=>!T().holds,9);talk();const d=()=>T().mine[0]&&T().mine[0].d;until(()=>tip().startsWith('Tap it to lock'),16);note('it comes',shown(),d().kind,'hp '+d().max);ME.tapOn(d());if(!G.target)bad.push(['not locked on']);const r=ME.fight(d());note('fight',...r);
  until(()=>tip().startsWith('Draw'),4);G.run(40);if(!seen(d(),.5))bad.push(['the worn-out one is off the screen']);ME.circle(d());until(()=>G.sv.bound.length,14);until(()=>T().part===7,9);note('first devil',G.sv.bound.join(),!!G.pet);
  until(()=>G.TALK.talks(),40,follow());PLAY.stop();talk();until(()=>G.room&&!G.trip,6);talk();until(()=>tip().startsWith('Open your'),5);note('coven',shown(),'asleep '+!G.pet);if($('poke').hasAttribute('hidden')&&(look(),$('poke').hasAttribute('hidden')))bad.push(['no hand on the book']);$('bookb').click();G.run(60);if(!document.querySelector('.page.r h2'))bad.push(['no page']);document.querySelector('#book .seal').click();until(()=>tip().startsWith('Open the map'),14);
  $('mapb').click();G.run(10);for(let i=0;i<30&&$('sheet').getBoundingClientRect().height<Math.min(300,innerHeight*.5);i++)await new Promise(r=>setTimeout(r,100));look();const m=$('poke').style.transform.match(/-?[\d.]+/g).map(Number);const at=document.elementFromPoint(m[0]+24,m[1]+6);if(!at||!at.closest('#land'))bad.push(['the hand is not on the map',m,at&&at.id]);$('land').dispatchEvent(new MouseEvent('click',{clientX:m[0]+24,clientY:m[1]+6,bubbles:true}));G.run(5);document.querySelector('#chart .seal').click();until(()=>tip().startsWith('Follow'),6);note('village marked',G.TRAIL.mark.r,G.TRAIL.mark.f);
  const w=PLAY.go([[1.6,2.2],[3.55,.9],[4.35,.95],[4.35,2.0],[3.6,3.2],[2.4,4.0],[1.0,4.55],[-1.9,4.6],[-2.55,2.5]]);until(()=>!G.room&&!G.trip,6);note('outside',w.every(q=>q[2]));
  until(()=>Math.hypot(G.P.position.x-E().x,G.P.position.z-E().z)<7,70,()=>{const q=G.TRAIL.dbg(),p=G.P.position,l=q.steps?q.pieces(q.land,q.steps,q.NR,q.NF,q.cellOf,q.spot,p.x,p.z,40,null):null,t=l&&l[1]||[E().x,E().z];PLAY.steer(t[0],t[1],G.st.v>4)});until(()=>G.TALK.talks(),12,follow());PLAY.stop();talk();note('introduced');
  until(()=>tip().startsWith('Tap somebody'),14);const who=G.TOWN.folk.filter(p=>p!==E()&&p.o&&seen(p,.9)&&Math.hypot(p.x-G.P.position.x,p.z-G.P.position.z)<8);note('in the picture',who.map(p=>p.kind).join());{const[x,y]=G.onScreen(who[0].x,.8,who[0].z);ME.tap(x,y)}talk();note('talked to',who[0].kind);
  until(()=>T().part===10,6);talk();until(()=>T().part===11,6);note('goodbye');until(()=>!T().on,24);until(()=>!G.trip,4);G.run(60);note('over',shown(),'tut '+G.sv.tut,G.placeAt(),'people '+G.TOWN.folk.length,'berserk '+Object.values(G.berserk).filter(Boolean).length,tip());
  const s=G.TOWN.folk.find(p=>p.kind==='seamstress');if(!G.LINES.about(s))bad.push(['no quest']);}catch(e){broke=String(e.stack||e).slice(0,300);bad.push(['broke off',T().part,tip(),broke])}G.run=run;return{log,bad:bad.filter((b,i)=>bad.findIndex(c=>c[0]===b[0]&&c[1]===b[1])===i),oops:T().oops,wild:G.WILD.oops,ms:performance.now()-t0|0}}"""
async def boot(pg):
    await pg.evaluate(open(ROOT+'/tests/play.js').read());await pg.evaluate(JS)
def show(name,r):
    print('==',name,'%.0f s of playing'%r['log'][-1][0])
    for l in r['log']:print('  ',*l)
    print('   wrong:',r['bad'] or 'nothing',r['oops'],r['wild'])
async def play(w,h,opts):
    async def f(pg):
        await boot(pg)
        for name,o in opts:
            await pg.evaluate("o=>{ME.dt=o.dt||0}",o);show(name,await pg.evaluate(PLAY,o));await pg.evaluate("()=>{G.sv.bound=[];G.summon(null);G.sv.first=null}")
    await shots2.session(sys.argv[1],f,w,h,.5)
async def edge(which):
    async def f(pg):
        await boot(pg);e=pg.evaluate
        async def run(name,js):
            t=time.time();r=await e("async()=>{const T=G.TUTOR,$=i=>document.getElementById(i),fresh=(b=[])=>{T.stop();if(G.TALK.on())G.TALK.stop();PLAY.stop();G.sv.bound=b.slice();G.summon(null);G.sv.first=null;G.sv.mill=0;G.sv.worry=null;ME.fk=undefined;G.run(5)};"+js+"}")
            print(('ok  ' if not(isinstance(r,list) and r and r[0]==-1) else 'BAD ')+name,'->',json.dumps(r)[:420],'(%.0f s)'%(time.time()-t));o=await e("()=>[G.TUTOR.oops.splice(0),G.WILD.oops.splice(0)]")
            if o[0] or o[1]:print('   OOPS',o)
        if 'resume' in which:
            for k in range(12):await run(f'picks up at part {k}',f"fresh({k}>6?['dark']:[]);G.sv.first={k}>5?'dark':null;T.begin({k});return await ME.auto()")
        if 'x' in which:
            await run('closes every talk with the X',"fresh();T.begin(0);let n=0;const r=await ME.auto({mess:async()=>{if(G.TALK.talks()&&n<40){n++;document.querySelector('#talk .seal').click();return true}return false}});return[...r,n,G.sv.first,G.sv.bound]")
        if 'skip' in which:
            await run('knows the way around already',"fresh();T.begin(0);const r=await ME.auto({pick:/^I know|^Have a good/});G.run(90);return[...r,G.room,document.body.className,G.TOWN.folk.length,$('tip').textContent]")
            for k in(2,4,8,9):await run(f'tells her in part {k} that she knows the rest',f"fresh({k}>6?['dark']:[]);T.begin({k});for(let i=0;i<240&&T.on;i++)G.run(1);let n=0;const r=await ME.auto({{pick:/^I know|^Have a good/,mess:async t=>{{if(n<1&&!G.TALK.on()&&!G.trip&&!T.holds&&!G.emb&&T.old&&Math.hypot(T.old.x-G.P.position.x,T.old.z-G.P.position.z)<4){{n++;G.TALK.ask(T.old);return true}}return false}}}});G.run(90);return[...r,G.room,n]")
        if 'down' in which:
            await run('goes down in the first fight, twice',"fresh();G.sv.first='fire';T.begin(6);let n=0,was=[];const r=await ME.auto({mess:async()=>{const d=T.mine[0]&&T.mine[0].d;if(d&&d.mad&&n<2&&!G.me.down&&G.me.hp>60&&!G.TALK.on()){n++;G.me.hp=1;G.me.inv=0;let k=0;while(!G.me.down&&k++<1500){PLAY.stop();G.run(1)}was.push([G.me.down>0,G.room]);while(G.me.down>0)G.run(1);was.push([Math.round(G.me.hp),G.room,$('shout').textContent]);return true}return false}});return[...r,was]")
        if 'leave' in which:
            await run('walks away from the worn-out one',"fresh();G.sv.first='imp';T.begin(6);let n=0;const r=await ME.auto({mess:async()=>{const d=T.mine[0]&&T.mine[0].d;if(d&&d.stun&&n<1&&!d.bye){n++;for(let i=0;i<360;i++){PLAY.steer(G.P.position.x+3,G.P.position.z-3,true);G.run(1)}PLAY.stop();return true}return false}});return[...r,n]")
            await run('runs from the fight, all the way back',"fresh();G.sv.first='fire';T.begin(6);let n=0;const r=await ME.auto({mess:async()=>{const d=T.mine[0]&&T.mine[0].d;if(d&&d.mad&&n<1){n++;for(let i=0;i<60*14;i++){PLAY.steer(G.P.position.x+3,G.P.position.z-3,true);G.run(1)}PLAY.stop();return true}return false}});return[...r,n]")
        if 'early' in which:
            for k in('imp','fire'):await run(f'goes for the one on the bridge before she can explain, {k}',f"fresh();G.sv.first='{k}';T.begin(6);let n=0;const r=await ME.auto({{mess:async()=>{{const d=T.mine[0]&&T.mine[0].d;if(d&&!d.mad&&!d.stun&&n<1){{n++;const q=d.g.position;ME.until(()=>PLAY.steer(q.x,q.z,true)<9,20);PLAY.stop();G.cast(0);G.run(50);return true}}return false}}}});return[...r,n]")
            await run('Bolts for everything, never locks on by hand first',"fresh();T.begin(4);let n=0,m=0;const r=await ME.auto({mess:async()=>{const h=document.getElementById('tip').textContent,q=T.aims.filter(d=>!d.dead);if(/^Swipe right/.test(h)&&T.aims.length<8&&q.length){n++;ME.swipe(0);G.run(50);return true}if(/^Swipe left/.test(h)&&m<2&&q.length){m++;ME.swipe(0);G.run(50);return true}if(/^Tap /.test(h)&&!G.target&&n+m<3){ME.swipe(0);G.run(30)}return false}});return[...r,n,m,'pumpkins '+T.aims.length]")
            await run('locks on and walks far away',"fresh();T.begin(4);let n=0;const r=await ME.auto({mess:async()=>{if(G.target&&G.target.prop&&n<3){n++;for(let i=0;i<60*4;i++){PLAY.steer(G.P.position.x+3,G.P.position.z-3,true);G.run(1)}PLAY.stop();G.run(20);return true}return false}});return[...r,n]")
            await run('walks off when she wants to throw one',"fresh();T.begin(4);let n=0;const r=await ME.auto({mess:async()=>{if(/^Swipe down/.test(document.getElementById('tip').textContent)&&n<2){n++;for(let i=0;i<60*4;i++){PLAY.steer(G.P.position.x-3,G.P.position.z+3,true);G.run(1)}PLAY.stop();return true}return false}});return[...r,n]")
            await run('walks off in the middle of the pumpkins',"fresh();T.begin(4);let n=0,was=0;const r=await ME.auto({mess:async()=>{if(T.has.has('s1')&&n<1){n++;for(let i=0;i<60*8;i++){PLAY.steer(G.P.position.x+3,G.P.position.z-3,true);G.run(1);const[x,y]=G.onScreen(G.P.position.x,.8,G.P.position.z);if(x<20||x>innerWidth-20||y<20||y>innerHeight-20)was++}PLAY.stop();return true}return false}});return[...r,n,'off the screen '+was]")
            await run('fights it on the other side of the river',"fresh();G.sv.first='fire';T.begin(6);let n=0;const r=await ME.auto({mess:async()=>{const d=T.mine[0]&&T.mine[0].d;if(d&&d.mad&&n<1){n++;const w=[[-46.3,-88.2],[-50,-89.7],[-53.7,-91.2],[-59.2,-93.6]];for(const q of w){const[x,z]=G.at(...q);ME.until(()=>PLAY.steer(x,z,true)<.8,12)}PLAY.stop();return true}return false}});return[...r,n]")
        if 'wander' in which:
            for k,a in((2,'up'),(4,'down'),(7,'up')):await run(f'wanders off in part {k}, {a}',f"fresh({k}>6?['dark']:[]);T.begin({k});let n=0;const r=await ME.auto({{mess:async t=>{{if(t>4&&n<1&&!G.TALK.on()&&!T.holds&&!G.trip){{n++;const s={-1 if a=='up' else 1};for(let i=0;i<60*22;i++){{PLAY.steer(G.P.position.x+3*s,G.P.position.z+3*s,true);G.run(1)}}PLAY.stop();return true}}return false}}}});return[...r,n]")
        if 'door' in which:
            await run('tries the door before she has the key',"fresh();T.begin(3);G.goOut(1.2,125.52,-1.57);G.run(5);for(let i=0;i<150;i++){PLAY.steer(G.P.position.x-2,125.52);G.run(1)}PLAY.stop();const a=[G.room,$('tip').textContent];const r=await ME.auto();return[...r,a]")
            await run('leaves the coven without marking the village',"fresh(['fire']);T.begin(8);const r=await ME.auto({nomap:true,stuck:140,mess:async()=>{if(!G.room&&T.part===8&&!G.trip){const p=G.P.position,q=G.at(0,-11);if(Math.hypot(p.x-q[0],p.z-q[1])>12){const c=G.TRAIL.dbg();if(!c.land)G.TRAIL.set(0,-11,'x'),G.TRAIL.clear();const l=c.land&&c.pieces(c.land,ME.field(q[0],q[1]),c.NR,c.NF,c.cellOf,c.spot,p.x,p.z,60,q);if(l&&l[1])PLAY.steer(l[1][0],l[1][1],G.st.v>4);G.run(1);return true}}return false}});return r")
            await run('takes the devil along to the village',"fresh(['imp']);T.begin(9);G.summon('imp');const r=await ME.auto({mess:async t=>{if(!G.pet&&T.part===9&&t<3)G.summon('imp');return false}});return[...r,G.pet&&G.pet.kind]")
        if 'jump' in which:
            await run('jumps somewhere else while it is on',"fresh();T.begin(4);G.run(200);document.querySelector('#go button[data-i=\"2\"]').click();G.run(120);return[T.on,G.placeAt(),document.body.className,G.sv.tut,Object.keys(T.props).length,T.aims.length,G.haunts.filter(h=>h.back>1e11).length]")
        if 'fidget' in which:
            for s in range(3):await run(f'never sits still, {s}',f"fresh();T.begin(0);let k={s}*7919+13;const R=()=>(k=k*16807%2147483647)/2147483647;const r=await ME.auto({{stuck:120,mess:async t=>{{const u=R();if(u<.004&&!G.TALK.on())G.startDodge(R()*2-1,R()*2-1);else if(u<.007&&!G.TALK.on())ME.tap(R()*innerWidth,120+R()*(innerHeight-300));else if(u<.009&&!T.holds&&!G.TALK.on()&&!G.trip){{const a=R()*6.3;for(let i=0;i<50;i++){{PLAY.steer(G.P.position.x+Math.cos(a)*3,G.P.position.z+Math.sin(a)*3,R()<.5);G.run(1)}}}}else if(u<.0095&&!G.TALK.on()){{ME.swipe(Math.floor(R()*4))}}return false}}}});return[...r,G.sv.first]")
    await shots2.session(sys.argv[1],f,390,780,.5)
if __name__=='__main__':
    for m in sys.argv[2:] or ['play']:
        if m=='play':asyncio.run(play(390,780,[(k,{'fear':k,'slow':k=='Fire'}) for k in('Sharp','Fire','The dark')]))
        if m.startswith('edge'):asyncio.run(edge(m.split(':')[1].split(',') if ':' in m else ['resume','x','skip','down','leave','early','wander','door','jump','fidget']))
        if m=='small':asyncio.run(play(320,568,[('small phone',{'fear':'Fire'})]))
        if m=='wide':asyncio.run(play(780,360,[('sideways',{'fear':'The dark'})]))
        if m=='rates':asyncio.run(play(390,780,[(f'steps of 1/{n} s',{'fear':'Fire','dt':1/n}) for n in(60,75,120)]))
