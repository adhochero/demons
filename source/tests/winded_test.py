# the roll when she's out of breath: how far, how long until she's back, at different frame rates, and that nothing gets stuck. python3 winded_test.py page.html
import os
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
import asyncio,sys;import shots2
shots2.HOOK=shots2.HOOK.replace("window.G={","window.G={stag,startDodge,T_:T,update,shots,get dg(){return dg},get vel(){return vel},get cool(){return cool},set cool(v){cool=v},pad,evalPad,get mood(){return hero.mood},",1)
JS=r"""([fps,full,push,share,sum])=>{const P=G.P.position,T=G.T_,dt=1/fps;T.wroll=share;T.wstag=sum;G.stag.clear();G.cool=0;const[x,z]=G.at(-108,-60);P.set(x,0,z);for(let i=0;i<20;i++)G.update(1/60);P.x=x;P.z=z;G.vel.set(0,0,0);G.st.v=full;G.st.wait=full?0:2;G.me.hp=100;
  /* the thumb: nowhere, or all the way to the right */
  if(push){G.pad.id=5;G.pad.mode=push>1?'sprint':'walk';G.pad.x=70;G.pad.y=0}else{G.pad.id=null;G.pad.x=G.pad.y=0}
  G.startDodge(1,0);let t=0,roll=0,free=0,rolled=0;const go=!!G.dg;const at=()=>Math.hypot(P.x-x,P.z-z);
  while(t<1.6){G.update(dt);t+=dt;if(G.dg)roll=at();if(!G.dg&&!rolled)rolled=t;if(!free&&!G.dg&&G.stag.t<=0)free=t}
  G.pad.id=null;G.pad.x=G.pad.y=0;return{go,roll:+roll.toFixed(2),rollT:+rolled.toFixed(2),freeAt:+free.toFixed(2),after16:+at().toFixed(2)}}"""
async def f(pg):
    e=pg.evaluate;await e("()=>{G.goOut();G.run(5);for(const d of G.demons){d.dead=1e9;d.g.visible=false}}")
    for name,a in (('fresh, thumb still',[100,0,50,.5]),('winded, thumb still',[0,0,50,.5]),('fresh, thumb out',[100,2,50,.5]),('winded, thumb out',[0,2,50,.5]),('winded, no dodge',[0,0,0,.5]),('winded, no stumble',[0,0,50,0])):
        print(name.ljust(22),[ (q['go'],q['roll'],q['freeAt'],q['after16']) for q in [await e(JS,[fps,*a]) for fps in (20,30,60,120)]])
    # flicking all the time: how far do you get in six seconds?
    print('flicking for 6 s from full:',await e(r"""()=>{const P=G.P.position,T=G.T_;T.wroll=50;T.wstag=.5;const out=[];for(const w of[100,0]){G.stag.clear();G.cool=0;const[x,z]=G.at(-108,-60);P.set(x,0,z);G.st.v=w;G.st.wait=0;let n=0,s=1;const p0=[x,z];let far=0,last=[x,z];for(let i=0;i<360;i++){const c=!G.dg&&G.stag.t<=0&&G.cool<=0;if(c){G.startDodge(s,0);if(G.dg){n++;s=-s}}G.update(1/60);far+=Math.hypot(P.x-last[0],P.z-last[1]);last=[P.x,P.z]}out.push([w,n+' rolls',far.toFixed(1)+' m'])}return JSON.stringify(out)}"""))
    # a spell swiped in the middle of the stumble comes after it, and a hit lands
    print('spell in the stumble:',await e(r"""()=>{const P=G.P.position,T=G.T_;const[x,z]=G.at(-108,-60);P.set(x,0,z);G.stag.clear();G.cool=0;const[a,b]=G.at(-104,-58);G.spawn('imp',99,a,b);const d=G.demons[G.demons.length-1];d.mad=true;d.fear=1;G.target=d;G.st.v=0;G.me.mp=100;G.me.cd.fill(0);G.startDodge(-1,0);const L=[];let t=0,sent=false;while(t<1.4){G.update(1/60);t+=1/60;if(!G.dg&&G.stag.t>0&&G.stag.t<.25&&!sent){sent=true;G.cast(0);L.push(['swiped at',+t.toFixed(2),'shots',G.shots.length])}if(sent&&G.me.cd[0]>0){L.push(['cast at',+t.toFixed(2)]);break}}d.dead=1e9;d.g.visible=false;return JSON.stringify(L)}"""))
asyncio.run(shots2.session(ROOT+'/page/'+sys.argv[1],f,390,780,.5,init=shots2.KNOWS))
