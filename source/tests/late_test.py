# the farmer stays at your door to catch her breath, so she can't be at her stall before you are. When does she turn up in the village, from where, and does anybody see her appear? python3 late_test.py page.html [w h]
import os
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
exec(open(ROOT+'/tests/begin_test.py').read())
P0=PLAYER.replace("G.TUTOR.begin(+(new URLSearchParams(location.search).get('part')||0));return 1","G.renderer.render=()=>{};return 1")
W_,H_=(int(sys.argv[2]),int(sys.argv[3])) if len(sys.argv)>3 else (390,844)
for k in('RT_:RT','F_:F','onScreen'):
    if k not in shots2.HOOK:shots2.HOOK=shots2.HOOK.replace("window.G={","window.G={"+k+",",1)
JS="""(how)=>{const T=G.TUTOR,rf=p=>[p.x*G.RT_.x+p.z*G.RT_.z,p.x*G.F_.x+p.z*G.F_.z].map(v=>+v.toFixed(1)),out=[],you=G.P.position,E=G.TOWN.folk.find(p=>p.kind==='farmer'),seen=()=>{if(!E.o||!E.o.g.visible)return false;const[a,b]=G.onScreen(E.x,.8,E.z);return a>-20&&a<innerWidth+20&&b>-20&&b<innerHeight+20};
  T.stop();T.quit();T.forget();G.sv.bound=[];G.summon(null);G.MILL.again();G.TRAIL.clear();ME.off();for(const p of G.TOWN.folk)G.TALK.forget(p);T.begin(7);
  let was=null,pop=[],n=0;const watch=()=>{const s=seen();if(was&&s&&!was.s&&Math.hypot(was.x-E.x,was.z-E.z)>.6)pop.push([+(ME.t-t0).toFixed(1),rf(E)]);if(was&&!s&&was.s&&Math.hypot(was.x-E.x,was.z-E.z)>.6)pop.push(['gone',+(ME.t-t0).toFixed(1),rf(E)]);was={s,x:E.x,z:E.z}};
  const t0=ME.t,tick=ME.tick;ME.tick=(k=1)=>{for(let i=0;i<k;i++){tick(1);watch()}};
  ME.auto({max:90,stop:()=>!T.on});out.push('on her own after '+(ME.t-t0).toFixed(0)+' s, the farmer at '+rf(E));const t1=ME.t;
  if(how==='turns around'){for(let i=0;i<60*6;i++){ME.thumb({x:you.x+9*G.RT_.x+9*G.F_.x,z:you.z+9*G.RT_.z+9*G.F_.z},135);ME.tick()}for(let i=0;i<60*6;i++){ME.thumb({x:G.PORCH.x,z:G.PORCH.z},135);ME.tick()}ME.off();out.push('back at the door: the farmer '+(E.x>9e3?'is gone':'at '+rf(E))+', you '+rf(you))}
  if(how==='stays at home')for(let i=0;i<60*100;i++){ME.off();ME.tick()}
  if(how==='waits at the south road'){G.go(.4,-15.2,1)}
  let first=null,stall=null;for(let i=0;i<60*170;i++){if(how==='goes to the square'||how==='turns around'||how==='stays at home'){const q=G.at(1.6,-3.6);if(Math.hypot(you.x-q[0],you.z-q[1])>.6&&!G.TALK.on()&&!G.trip){const p=G.TRAIL.mark?null:1;if(Math.hypot(you.x-q[0],you.z-q[1])>30){if(!ME.JUMP){ME.JUMP=1}G.go(1.6,-3.6,1);ME.JUMP=0}else ME.thumb({x:q[0],z:q[1]},50)}else ME.off()}else ME.off();ME.tick();
    if(!first&&E.x<9e3&&Math.hypot(E.x-you.x,E.z-you.z)<60)first=[+(ME.t-t1).toFixed(0)+' s after she was on her own, at',...rf(E),'on the screen',seen()];if(first&&!stall&&!E.path&&E.act==='sell')stall='at her stall after '+(ME.t-t1).toFixed(0)+' s'}
  ME.tick=tick;ME.off();out.push('back in the village '+(first||'NEVER')+', '+stall+', appears out of nowhere: '+(pop.length?JSON.stringify(pop):'no'));const o=T.oops.splice(0);if(o.length)out.push('BAD '+o);return out}"""
async def f(pg):
    await pg.evaluate(P0)
    for how in('goes to the square','turns around','stays at home','waits at the south road'):
        print('--',how)
        for l in await pg.evaluate(JS,how):print('  ',l)
asyncio.run(shots2.session(sys.argv[1],f,W_,H_,.25,init="localStorage.clear();window.requestAnimationFrame=()=>0"))
