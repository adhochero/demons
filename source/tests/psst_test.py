# the square, after the talk with the priest: he walks over to the fountain, and the baker takes you aside. How long does that take, and what if somebody stands in the way, runs around, leaves, or asks the baker first? python3 psst_test.py page.html [w h]
import os
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
exec(open(ROOT+'/tests/begin_test.py').read())
P0=PLAYER.replace("G.TUTOR.begin(+(new URLSearchParams(location.search).get('part')||0));return 1","G.renderer.render=()=>{};return 1")
W_,H_=(int(sys.argv[2]),int(sys.argv[3])) if len(sys.argv)>3 else (390,844)
JS="""(how)=>{const T=G.TUTOR,by=k=>G.TOWN.folk.find(p=>p.kind===k),rf=p=>[p.x*G.RT_.x+p.z*G.RT_.z,p.x*G.F_.x+p.z*G.F_.z].map(v=>+v.toFixed(1)),shout=()=>{const t=document.getElementById('shout');return t.hidden||t.classList.contains('off')?'':t.textContent},say=()=>document.getElementById('tsay').textContent,out=[];
  T.stop();T.quit();T.forget();G.sv.bound=[];G.sv.tut=99;G.summon(null);G.MILL.again();G.TRAIL.clear();ME.off();G.calm();for(const p of G.TOWN.folk)G.TALK.forget(p);G.go(4.8,-1.2,2);const a=by('baker'),b=by('priest'),d=(p,q)=>Math.hypot(p.x-q.x,p.z-q.z),you=G.P.position;
  ME.tick(20);out.push('baker '+rf(a)+', priest '+rf(b)+', bubbles '+[LINES_.about(a),LINES_.about(b)]);
  const talk=p=>{ME.until(()=>!G.TALK.on(),9);G.TALK.ask(p);ME.until(()=>G.TALK.talks(),9);const l=[];let n=0;while(G.TALK.on()&&n++<30){ME.until(()=>ME.said()||!G.TALK.on(),12);if(!G.TALK.on())break;l.push(say());const k=document.querySelector('#tpick .in');if(k)k.click();else G.TALK.next();ME.tick(4)}return l.join(' | ')};
  if(how==='baker first'){out.push('the baker: '+talk(a));ME.tick(60);out.push('again: '+talk(a))}
  out.push('the priest: '+talk(b));const t0=ME.t;let psst=null,far=0;
  for(let i=0;i<60*60&&psst===null;i++){const t=ME.t-t0;
    if(how==='in his way'&&t<12){ME.thumb({x:b.x+(0-b.x)*.12-you.x>0?b.x:b.x,z:b.z},50)}
    else if(how==='runs around'&&t<9){ME.thumb({x:you.x+Math.sin(t*2)*9,z:you.z+Math.cos(t*2)*9},135)}
    else if(how==='leaves'){if(t<14)ME.thumb({x:you.x-9*G.RT_.x-9*G.F_.x,z:you.z-9*G.RT_.z-9*G.F_.z},135);else if(t<32)ME.thumb({x:a.x,z:a.z},d(you,a)>3?135:0)}
    else ME.off();ME.tick();if(/^Psst/.test(shout()))psst=ME.t-t0}
  out.push('Psst after '+(psst===null?'NEVER':psst.toFixed(1)+' s')+', baker '+rf(a)+', priest '+rf(b)+', apart '+d(a,b).toFixed(1)+', you '+rf(you)+', '+d(you,a).toFixed(1)+' m from him, bubble '+LINES_.about(a));ME.off();ME.tick(60*9);
  out.push('later: priest '+rf(b)+' '+b.act+' path '+!!b.path+', mill '+G.MILL.state());out.push('the baker: '+talk(a));for(let i=0;i<60*30&&b.path;i++)ME.tick();G.go(-4.4,-2.6,1);out.push('mill '+G.MILL.state()+', the priest again: '+talk(b));
  const l=ME.L.splice(0).filter(q=>/GAVE|STUCK|LONG|DOWN/.test(q)),o=T.oops.splice(0);if(l.length||o.length)out.push('BAD '+l+o);return out}"""
async def f(pg):
    await pg.evaluate(P0)
    for how in('stands still','in his way','runs around','leaves','baker first'):
        print('--',how)
        for l in await pg.evaluate(JS,how):print('  ',l)
if 'LINES_:' not in shots2.HOOK:shots2.HOOK=shots2.HOOK.replace("window.G={","window.G={LINES_:LINES,",1)
JS=JS.replace('LINES_.','G.LINES_.')
if 'RT_:' not in shots2.HOOK:shots2.HOOK=shots2.HOOK.replace("window.G={","window.G={RT_:RT,F_:F,",1)
asyncio.run(shots2.session(sys.argv[1],f,W_,H_,.25,init=shots2.KNOWS+"window.requestAnimationFrame=()=>0"))
