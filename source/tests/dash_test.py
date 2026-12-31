# the dodge: flicks of all kinds through the page's own handlers, with a clock of our own. How often does she roll, and which way? Compares two pages. python3 dash_test.py new.html [old.html]
import os
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
import os,sys,json;os.environ.setdefault('KNOWS_CH','6');sys.path.insert(0,ROOT+'/tests')
import tl,shots2
shots2.HOOK=shots2.HOOK.replace("window.G={","window.G={pad,st,stag,startDodge,wake,T_:T,DUEL,get mid(){return[cx,cy]},get dg(){return dg},set dg(v){dg=v},get cool(){return cool},set cool(v){cool=v},",1)
bad=0
def ok(b,t):
    global bad
    bad+=not b;print(('  ok   ' if b else '  !!   ')+str(t),flush=True)
JS=r"""()=>{
 let seed=11,clock=1e6;const real=performance.now.bind(performance);performance.now=()=>clock;
 const rnd=()=>{seed|=0;seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296},U=(a,b)=>a+(b-a)*rnd(),jerk=u=>u<=0?0:u>=1?1:u*u*u*(10-15*u+6*u*u),dir=()=>{const a=U(0,6.283);return[Math.cos(a),Math.sin(a)]},spot=()=>{const[a,b]=dir(),r=U(0,64);return[a*r,b*r]},el=document.getElementById('game');
 const ev=(type,x,y,t)=>{const e=new PointerEvent(type,{pointerId:7,pointerType:'touch',isPrimary:true,clientX:x,clientY:y,bubbles:true,cancelable:true});Object.defineProperty(e,'timeStamp',{value:t});el.dispatchEvent(e)};
 /* parts: [how long, across, down, how much of it], fps: how many pictures a second. Gives when she started to roll after the thumb started to flick, and which way */
 function go(x,y,parts,fps,mark){const[cx,cy]=G.mid,P=G.P.position,f=1000/fps;if('f' in G.pad)G.pad.f=f;const at=q=>{let X=x,Y=y,t=0;for(const[d,dx,dy,c=1]of parts){const u=q>=t+d?c:q>t?(q-t)/d*c:0;X+=dx*jerk(u);Y+=dy*jerk(u);t+=d}return[X,Y]},T0=clock,end=parts.reduce((a,p)=>a+p[0],0);let up=false,down=false,last=null,got=null,n=0,next=U(0,f);const was=G.dg;let seen=was;
   ev('pointerdown',cx+x,cy+y,T0);last=[x,y];
   for(let t=0;t<end+260;t+=16.667){clock=T0+t;if(t>=next&&!up){next+=f;const q=Math.min(t,end),[X,Y]=at(q);if(t>=end){clock=T0+end+4;ev('pointerup',cx+at(end)[0],cy+at(end)[1],clock);up=true}else if(Math.hypot(X-last[0],Y-last[1])>.8){ev('pointermove',cx+X,cy+Y,T0+q);last=[X,Y]}}
     G.run(1);if(G.dg&&G.dg!==seen){seen=G.dg;n++;if(!got)got=[t-mark,G.dg.x*G.RT_[0]+G.dg.z*G.RT_[1],-(G.dg.x*G.F_[0]+G.dg.z*G.F_[1])]}}
   if(!up){clock=T0+end+300;ev('pointerup',cx+at(end)[0],cy+at(end)[1],clock)}clock+=700;G.run(40);return{got,n}}
 const a=G.at(1,0),b=G.at(0,1);G.RT_=a;G.F_=b;
 const rest=()=>{G.dg=null;G.cool=0;G.stag.clear();G.st.v=100;G.st.wait=0;G.me.hp=100;G.me.cast=0;const[x,z]=G.at(-108,-60);G.P.position.set(x,0,z)};
 /* a devil that stands there and does nothing, so she's in a fight */
 const fight=on=>{for(const d of G.demons)if(d.test){d.dead=1e9;d.mad=false;d.g.visible=false}G.target=null;if(on){const[x,z]=G.at(-103,-58);G.spawn('imp',9999,x,z);const d=G.demons[G.demons.length-1];d.test=1;d.mad=true;d.fear=1;d.hold_=1;G.target=d}else G.run(60)};
 const still=()=>{for(const d of G.demons)if(d.test&&d.mad){const[x,z]=G.at(-103,-58);d.g.position.set(x,0,z);d.cd=9;d.wait=9;d.tele=null}G.me.inv=9};
 const KIND={
  rest(){const[x,y]=spot(),[a,b]=dir(),D=U(45,130),t=U(60,170),w=U(80,500);return[x,y,[[w,0,0],[t,a*D,b*D]],w,[a,b]]},
  pause(){const[x,y]=spot(),[a,b]=dir(),D=U(45,130),t=U(60,170),w=U(80,500);return[x,y,[[w,0,0],[t,a*D,b*D],[U(20,170),0,0]],w,[a,b]]},
  fresh(){const[x,y]=spot(),[a,b]=dir(),D=U(45,130),t=U(60,170),w=U(1,50);return[x,y,[[w,0,0],[t,a*D,b*D]],w,[a,b]]},
  held(){const[x,y]=spot(),[a,b]=dir(),D=U(80,150),t=U(60,120),w=U(80,400);return[x,y,[[w,0,0],[t,a*D,b*D],[600,0,0]],w,[a,b]]},
  snap(){const[a,b]=dir(),r=U(0,20),D=U(70,150),w=U(80,400);return[-a*r,-b*r,[[w,0,0],[U(60,130),a*D,b*D],[U(20,300),0,0],[U(90,220),-a*D*.9,-b*D*.9],[U(0,400),0,0]],w,[a,b]]},
  other(){const[a,b]=dir(),r=U(0,15),D=U(40,70),E=U(45,130),w=U(150,350),h=U(30,500);return[-a*r,-b*r,[[w,a*D,b*D],[h,0,0],[U(60,170),-a*E,-b*E]],w+h,[-a,-b]]},
  lift(){const[x,y]=spot(),[a,b]=dir(),D=U(0,11);return[x,y,[[U(200,700),0,0],[U(30,70),a*D,b*D]],0]},
  walk(){const[a,b]=dir(),D=U(40,64);return[0,0,[[U(0,60),0,0],[U(140,300),a*D,b*D],[U(300,700),0,0]],0]},
  sprint(){const[a,b]=dir(),D=U(125,160);return[0,0,[[U(0,60),0,0],[U(200,380),a*D,b*D],[U(400,700),0,0]],0]},
  tap(){const[x,y]=spot(),[a,b]=dir(),D=U(0,8);return[x,y,[[U(40,150),a*D,b*D]],0]}};
 window.D_={rest,fight,go,KIND,still,each(k,on,fps,n){let r=0,wrong=0,twice=0,late=[];fight(on);for(let i=0;i<n;i++){rest();still();const[x,y,p,w,d]=KIND[k](),o=go(x,y,p,fps,w);if(o.got){r++;late.push(o.got[0]);if(d&&o.got[1]*d[0]+o.got[2]*d[1]<.86)wrong++;if(o.n>1)twice++}}late.sort((a,b)=>a-b);return{r:Math.round(r/n*100),wrong,twice,after:Math.round(late[late.length>>1]||0)}}};return 1}"""
async def fn(pg):
    ev=pg.evaluate
    await ev("()=>{G.TUTOR.tale.jump(6);let n=0;G.sv.ch=0;while(G.sv.ch!==6&&n++<400)G.run(1);G.run(30);const[x,z]=G.at(-108,-60);G.goOut(x,z,0);G.run(20);G.WILD.off&&0;for(const d of G.demons){d.dead=1e9;d.g.visible=false}G.run(5)}");await ev(JS)
    R={}
    for k,on in(('rest',1),('rest',0),('pause',1),('fresh',1),('held',1),('held',0),('snap',1),('other',1),('lift',1),('lift',0),('walk',1),('walk',0),('sprint',1),('sprint',0),('tap',1)):
        R[k,on]=[await ev("a=>D_.each(...a)",[k,on,f,60]) for f in(60,30,20)];print('   ',k.ljust(7),'in a fight' if on else 'walking   ','  '.join('%3d%% after %3d ms%s%s'%(q['r'],q['after'],' WRONG %d'%q['wrong'] if q['wrong'] else '',' TWICE %d'%q['twice'] if q['twice'] else '') for q in R[k,on]),flush=True)
    if 'f' not in await ev("()=>Object.keys(G.pad)"):return
    # with the setting as it is (0.6): softer ones aren't meant to count
    for (k,on),q in R.items():
        if k in('rest','pause','fresh','held','snap','other') and (on or k!='held'):ok(min(x['r'] for x in q)>=(35 if k=='held' else 75),f"{k}: comes ({'in a fight' if on else 'walking'})")
        elif k!='sprint':ok(max(x['r'] for x in q)==0,f"{k}: doesn't roll")
    # a flick that comes while she can't: how many rolls, and when the second one starts. stam: 0 is out of breath, so the roll is short and she stumbles after it
    TWO=r"""([gap,stam])=>{const D=D_,[cx,cy]=G.mid,el=document.getElementById('game');D.rest();D.fight(1);D.still();G.st.v=stam;G.st.wait=stam?0:3;G.pad.f=17;let c=performance.now()+2000;performance.now=()=>c;
      const e=(type,x,y)=>{const p=new PointerEvent(type,{pointerId:7,pointerType:'touch',isPrimary:true,clientX:cx+x,clientY:cy+y,bubbles:true,cancelable:true});Object.defineProperty(p,'timeStamp',{value:c});el.dispatchEvent(p)};
      const flick=s=>{e('pointerdown',0,0);for(let i=1;i<=3;i++){c+=16;e('pointermove',s*i*12,0)}c+=4;e('pointerup',s*38,0)};
      const rolls=[];let seen=null;const T0=c;const step=()=>{c+=16.667;G.run(1);if(G.dg&&G.dg!==seen){seen=G.dg;rolls.push(Math.round((c-T0)/10)/100)}};
      flick(1);const at=c;while(!seen)step();while(c-at<gap)step();flick(-1);for(let i=0;i<90;i++)step();return rolls}"""
    for gap in(150,250,350,450,600):
        q=await ev(TWO,[gap,100]);ok(len(q)==2,f'a second flick {gap} ms after the first: rolls at {q}')
    for gap in(420,550,700):
        q=await ev(TWO,[gap,0]);ok(len(q)==2,f'out of breath, a second flick {gap} ms after the first (she stumbles): rolls at {q}')
    # the phone takes the thumb away in the middle of it
    q=await ev(r"""()=>{const D=D_,[cx,cy]=G.mid,el=document.getElementById('game');D.rest();D.fight(1);let c=performance.now()+2000;performance.now=()=>c;const e=(type,x,y)=>{const p=new PointerEvent(type,{pointerId:7,pointerType:'touch',isPrimary:true,clientX:x,clientY:y,bubbles:true,cancelable:true});Object.defineProperty(p,'timeStamp',{value:c});el.dispatchEvent(p)};e('pointerdown',cx,cy);for(let i=1;i<=3;i++){c+=16;e('pointermove',cx+i*12,cy)}c+=6;e('pointercancel',0,0);const x=G.dg&&[G.dg.x*G.RT_[0]+G.dg.z*G.RT_[1]].map(v=>+v.toFixed(2));return{x,id:G.pad.id}}""")
    ok(q['x'] and q['x'][0]>.95 and q['id'] is None,f'the phone takes the thumb away in the middle: still to the right {q}')
    return R
res=[]
async def both(pg):res.append(await fn(pg))
for p in sys.argv[1:]:print(p);tl.go(p,both,390,780,.5)

# an older saved speed doesn't count any more, a newer one does
if '--saved' in sys.argv or True:
    for v,want in(('{"pop60":1,"rest23":1,"cool":1,"flick":1.3,"walk":3.4}',.6),('{"pop60":1,"rest23":1,"cool":1,"easy":1,"flick":0.9,"walk":3.4}',.9)):
        async def s_(pg):
            q=await pg.evaluate("()=>[G.T_.flick,G.T_.walk]");ok(q==[want,3.4],f'saved {v}: {q}')
        tl.go(sys.argv[-1],s_,390,780,.5,init=shots2.KNOWS+";localStorage.setItem('wm-tune2','"+v+"')")
print('bad:',bad)
