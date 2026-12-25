# the real game loop, from thumb to picture, at different frame rates: the page's own frame(), real pointer events, a clock that is set by hand
# python3 loop.py page
import os
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
import asyncio,sys,os,tempfile
sys.path.insert(0,ROOT+'/tests')
import shots2
H=shots2.HOOK.replace("window.G={","window.G={get dg(){return dg},",1).rstrip()
assert H.endswith('}');shots2.HOOK=H[:-1]+"requestAnimationFrame(frame);\n}"
INIT="""<script>(()=>{const real=performance.now.bind(performance);let V=null,q=[];performance.now=()=>V===null?real():V;
window.requestAnimationFrame=f=>{q.push(f);return q.length};
window.CLOCK={get t(){return V===null?real():V},set t(v){V=v},frame(t){V=t;const l=q;q=[];for(const f of l)f(t)}}})()</script>"""
s=open(sys.argv[1]).read();i=s.index('<script');page=os.path.join(tempfile.mkdtemp(),'page.html');open(page,'w').write(s[:i]+INIT+s[i:])
JS="""()=>{
 G.renderer.render=()=>{};const el=document.getElementById('game'),R=G.T.R,cx=30+R*1.35,cy=innerHeight-30-R*1.35;
 const ev=(type,x,y,t)=>{const e=new PointerEvent(type,{pointerId:7,clientX:x,clientY:y,bubbles:true,cancelable:true});Object.defineProperty(e,'timeStamp',{value:t});el.dispatchEvent(e)};
 let seed=7;const rnd=()=>(seed=seed*16807%2147483647)/2147483647;
 const gaps={120:()=>1000/120,60:()=>1000/60,30:()=>1000/30,20:()=>50,stutter:()=>rnd()<.25?34+rnd()*40:12+rnd()*12,12:()=>1000/12};
 const place=()=>{const[x,z]=G.at(118,68);G.goOut(x,z,.8);G.packs.splice(0);G.haunts.splice(0);for(const d of G.demons.slice())G.scene.remove(d.g);G.demons.length=0;G.st.v=100};
 /* let the loop run for so long */
 const go=(gap,ms)=>{const end=CLOCK.t+ms;while(CLOCK.t<end-1e-6)CLOCK.frame(Math.min(end,CLOCK.t+gap()))};
 const out={};
 for(const f in gaps){const gap=gaps[f],o=out[f]={};
   /* hold the stick for three seconds, then let go */
   for(const[name,far]of[['walk 3 s (m)',R*.99],['run 3 s (m)',R+G.T.pop+30]]){place();go(gap,300);const p=G.P.position,x=p.x,z=p.z;ev('pointerdown',cx,cy,CLOCK.t);ev('pointermove',cx+far*.6,cy-far*.8,CLOCK.t);go(gap,3000);o[name]=Math.hypot(p.x-x,p.z-z);ev('pointercancel',cx,cy,CLOCK.t);const a=p.x,b=p.z;go(gap,900);o[name.split(' ')[0]+', then slides (m)']=Math.hypot(p.x-a,p.z-b)}
   /* flicks: the finger rests, shoots off for 90 ms and lifts. The browser hands over moves once per picture, and the rest when the game is not busy */
   for(const rest of[1,0])for(const v of[1.1,1.25,1.35,1.5,1.8,2.6]){let n=0;const N=40;for(let k=0;k<N;k++){place();go(gap,700);let g=gap();const t0=CLOCK.t+rnd()*g,busy=.8;const touch=[];const D=90,A=rnd()*6.283,ca=Math.cos(A),sa=Math.sin(A);
       const S=rest?300:0;touch.push([t0,'pointerdown',cx,cy]);for(let t=1000/120*(.2+rnd());t<D;t+=1000/120)touch.push([t0+S+t,'pointermove',cx+ca*v*t,cy+sa*v*t]);touch.push([t0+S+D,'pointerup',cx+ca*v*D,cy+sa*v*D]);
       let i=0,rolled=false;while(i<touch.length||CLOCK.t<touch[touch.length-1][0]+80){const start=CLOCK.t,next=start+g,free=start+g*busy;
         /* while the game is busy nothing comes through; then lifts and landings at once, moves just before the next picture */
         let mv=null;while(i<touch.length&&touch[i][0]<=next){const q=touch[i++];if(q[1]==='pointermove'){mv=q;continue}CLOCK.t=Math.max(free,q[0],CLOCK.t);if(mv){ev(mv[1],mv[2],mv[3],mv[0]);mv=null}ev(q[1],q[2],q[3],q[0]);if(G.dg)rolled=true}
         if(mv){CLOCK.t=Math.max(next,CLOCK.t);ev(mv[1],mv[2],mv[3],mv[0])}
         CLOCK.frame(Math.max(next,CLOCK.t));if(G.dg)rolled=true;g=gap()}
       if(rolled)n++}
     o[(rest?'rest, ':'')+'flick '+v+' px/ms rolls (%)']=100*n/N}
 }return out}"""
async def f(pg):
    R=await pg.evaluate(JS);C=['120','60','30','20','stutter','12'];print('%-32s'%'',' '.join('%8s'%c for c in C))
    for k in R['60']:print('%-32s'%k,' '.join('%8.2f'%R[c][k] for c in C))
asyncio.run(shots2.session(page,f,390,844,.3))
