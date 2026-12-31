# the dodge: thumbs of all kinds (from flick_sim.js) through the page's own handlers, with a clock of our own. How often does she roll, and which way? And flicks that come too early. Compares two pages. python3 dash_test.py new.html | old.html new.html
import os
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
import os,sys,json;os.environ.setdefault('KNOWS_CH','6');sys.path.insert(0,ROOT+'/tests')
import tl,shots2
shots2.HOOK=shots2.HOOK.replace("window.G={","window.G={pad,st,stag,startDodge,wake,T_:T,DUEL,get mid(){return[cx,cy]},get dg(){return dg},set dg(v){dg=v},get cool(){return cool},set cool(v){cool=v},",1)
s=open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'flick_sim.js'),encoding='utf8').read();THUMBS=s[s.index('/* >>>'):s.index('/* <<< */')]
bad=0
def ok(b,t):
    global bad
    bad+=not b;print(('  ok   ' if b else '  !!   ')+str(t),flush=True)
JS="()=>{"+THUMBS+r"""
 let seed=11,clock=1e6;performance.now=()=>clock;const rnd=()=>{seed|=0;seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296},el=document.getElementById('game'),K=thumbs(rnd,11);
 const ev=(type,x,y,t)=>{const e=new PointerEvent(type,{pointerId:7,pointerType:'touch',isPrimary:true,clientX:x,clientY:y,bubbles:true,cancelable:true});Object.defineProperty(e,'timeStamp',{value:t});el.dispatchEvent(e)};
 /* fps: how many pictures a second. Which way she rolled, how often, and whether she did while the thumb was still down */
 function go([x,y,parts],fps){const[cx,cy]=G.mid,f=1000/fps;if('f' in G.pad)G.pad.f=f;const T0=clock,end=parts.reduce((a,p)=>a+p[0],0);let up=false,last=[x,y],got=null,n=0,next=rnd()*f,seen=G.dg,held=false;
   ev('pointerdown',cx+x,cy+y,T0);
   for(let t=0;t<end+200;t+=16.667){clock=T0+t;if(t>=next&&!up){next+=f;if(t>=end){const p=where(x,y,parts,end);clock=T0+end+4;ev('pointerup',cx+p[0],cy+p[1],clock);up=true}else{const p=where(x,y,parts,t);if(Math.hypot(p[0]-last[0],p[1]-last[1])>.8){ev('pointermove',cx+p[0],cy+p[1],T0+t);last=p}}}
     G.run(1);if(G.dg&&G.dg!==seen){seen=G.dg;n++;if(!up)held=true;if(!got)got=[G.dg.x*G.RT_[0]+G.dg.z*G.RT_[1],-(G.dg.x*G.F_[0]+G.dg.z*G.F_[1])]}}
   if(!up){const p=where(x,y,parts,end);clock=T0+end+204;ev('pointerup',cx+p[0],cy+p[1],clock)}clock+=700;G.run(36);return{got,n,held}}
 G.RT_=G.at(1,0);G.F_=G.at(0,1);
 const rest=()=>{G.dg=null;G.cool=0;G.stag.clear();G.st.v=100;G.st.wait=0;G.me.hp=100;G.me.cast=0;const[x,z]=G.at(-108,-60);G.P.position.set(x,0,z)};
 /* a devil that stands there and does nothing, so she's in a fight */
 const fight=on=>{for(const d of G.demons)if(d.test){d.dead=1e9;d.mad=false;d.g.visible=false}G.target=null;if(on){const[x,z]=G.at(-103,-58);G.spawn('imp',9999,x,z);const d=G.demons[G.demons.length-1];d.test=1;d.mad=true;d.fear=1;G.target=d}else G.run(60)};
 const still=()=>{for(const d of G.demons)if(d.test&&d.mad){const[x,z]=G.at(-103,-58);d.g.position.set(x,0,z);d.cd=9;d.wait=9;d.tele=null}G.me.inv=9};
 window.D_={rest,fight,go,still,names:[Object.keys(K.not),Object.keys(K.flick)],each(k,on,fps,n){let r=0,wrong=0,twice=0,held=0;const make=K.not[k]||K.flick[k];fight(on);for(let i=0;i<n;i++){rest();still();const p=make(),o=go(p,fps);if(o.got){r++;if(p[3]!==undefined&&o.got[0]*Math.cos(p[3])+o.got[1]*Math.sin(p[3])<.8)wrong++;if(o.n>1)twice++;if(o.held)held++}}return{r:Math.round(r/n*100),wrong,twice,held}}};return D_.names}"""
async def fn(pg):
    ev=pg.evaluate
    await ev("()=>{G.TUTOR.tale.jump(6);let n=0;G.sv.ch=0;while(G.sv.ch!==6&&n++<400)G.run(1);G.run(30);const[x,z]=G.at(-108,-60);G.goOut(x,z,0);G.run(20);for(const d of G.demons){d.dead=1e9;d.g.visible=false}G.run(5)}");no,yes=await ev(JS)
    new='f' in await ev("()=>Object.keys(G.pad)")
    for k in no+yes:
        R=[[await ev("a=>D_.each(...a)",[k,on,f,40]) for f in(60,30)] for on in(1,0)]
        t='  '.join(('in a fight ' if i==0 else 'walking ')+' / '.join('%3d%%%s%s%s'%(q['r'],' WRONG WAY %d'%q['wrong'] if q['wrong'] else '',' TWICE %d'%q['twice'] if q['twice'] else '',' BEFORE LETTING GO %d'%q['held'] if q['held'] else '') for q in r) for i,r in enumerate(R));t=(('FLICK ' if k in yes else 'no    ')+k).ljust(44)+t
        if not new:print('       '+t,flush=True);continue
        a,b=[max(q['r'] for q in r) for r in R] if k in no else [min(q['r'] for q in r) for r in R];w=sum(q['wrong']+q['twice'] for r in R for q in r);h=sum(q['held'] for r in R for q in r)
        ok(not h and w<4 and (a<=20 and b<=8 if k in no else True if k in('a small one','out, back, lets go') else a>=75 and b>=60),t)
    if not new:return
    # a flick that comes while she can't: how many rolls, and when the second one starts. stam: 0 is out of breath, so the roll is short and she stumbles after it
    TWO=r"""([gap,stam])=>{const D=D_,[cx,cy]=G.mid,el=document.getElementById('game');D.rest();D.fight(1);D.still();G.st.v=stam;G.st.wait=stam?0:3;G.pad.f=17;let c=performance.now()+2000;performance.now=()=>c;
      const e=(type,x,y)=>{const p=new PointerEvent(type,{pointerId:7,pointerType:'touch',isPrimary:true,clientX:cx+x,clientY:cy+y,bubbles:true,cancelable:true});Object.defineProperty(p,'timeStamp',{value:c});el.dispatchEvent(p)};
      const flick=s=>{e('pointerdown',0,0);for(let i=1;i<=3;i++){c+=16;e('pointermove',s*i*22,0)}c+=4;e('pointerup',s*70,0)};
      const rolls=[];let seen=null;const T0=c;const step=()=>{c+=16.667;G.run(1);if(G.dg&&G.dg!==seen){seen=G.dg;rolls.push(Math.round((c-T0)/10)/100)}};
      flick(1);const at=c;while(!seen)step();while(c-at<gap)step();flick(-1);for(let i=0;i<90;i++)step();return rolls}"""
    for gap in(150,250,350,450,600):
        q=await ev(TWO,[gap,100]);ok(len(q)==2,f'a second flick {gap} ms after the first: rolls at {q}')
    for gap in(420,550,700):
        q=await ev(TWO,[gap,0]);ok(len(q)==2,f'out of breath, a second flick {gap} ms after the first (she stumbles): rolls at {q}')
    # the phone takes the thumb away in the middle of it
    q=await ev(r"""()=>{const D=D_,[cx,cy]=G.mid,el=document.getElementById('game');D.rest();D.fight(1);let c=performance.now()+2000;performance.now=()=>c;const e=(type,x,y)=>{const p=new PointerEvent(type,{pointerId:7,pointerType:'touch',isPrimary:true,clientX:x,clientY:y,bubbles:true,cancelable:true});Object.defineProperty(p,'timeStamp',{value:c});el.dispatchEvent(p)};e('pointerdown',cx,cy);for(let i=1;i<=3;i++){c+=16;e('pointermove',cx+i*22,cy)}c+=6;e('pointercancel',0,0);const x=G.dg&&[G.dg.x*G.RT_[0]+G.dg.z*G.RT_[1]].map(v=>+v.toFixed(2));return{x,id:G.pad.id}}""")
    ok(q['x'] and q['x'][0]>.95 and q['id'] is None,f'the phone takes the thumb away in the middle: still to the right {q}')
for p in sys.argv[1:]:print(p);tl.go(p,fn,390,780,.5)
# an older saved speed meant something else, so it doesn't count any more. A newer one does
for v,want in(('{"pop60":1,"rest23":1,"cool":1,"flick":1.3,"walk":3.4}',1),('{"pop60":1,"rest23":1,"cool":1,"easy":1,"flick":0.6,"walk":3.4}',1),('{"pop60":1,"rest23":1,"cool":1,"snap":1,"flick":0.8,"far":50,"walk":3.4}',.8)):
    async def s_(pg):
        q=await pg.evaluate("()=>[G.T_.flick,G.T_.walk,G.T_.far]");ok(q[:2]==[want,3.4] and q[2]==(50 if want==.8 else 40),f'saved {v}: {q}')
    tl.go(sys.argv[-1],s_,390,780,.5,init=shots2.KNOWS+";localStorage.setItem('wm-tune2','"+v+"')")
print('bad:',bad)
