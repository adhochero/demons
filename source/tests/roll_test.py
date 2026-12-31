# "Flick to roll!" on the first day, with a thumb like a real one: a light flick, a short one, one that rests before it lets go. Without letting go she doesn't roll. And from where the thumb is anyway: way out, still running. python3 roll_test.py page.html
import os
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
import sys,asyncio;sys.path.insert(0,ROOT+'/tests')
import tl,begin_test as B,shots2
page=sys.argv[1];bad=0
def ok(b,t):
    global bad
    bad+=not b;print(('  ok   ' if b else '  !!   ')+str(t),flush=True)
# parts: [how long, across, down]; from: where the thumb is already
JS=r"""([from,parts,up])=>{const[cx,cy]=[G.cx,G.cy],el=document.getElementById('game'),jerk=u=>u<=0?0:u>=1?1:u*u*u*(10-15*u+6*u*u),real=performance.now;let c=performance.now()+500;const at=q=>{let[X,Y]=from,t=0;for(const[d,dx,dy]of parts){const u=(q-t)/d;X+=dx*jerk(u);Y+=dy*jerk(u);t+=d}return[X,Y]},end=parts.reduce((a,p)=>a+p[0],0);
  const e=(type,x,y)=>{const p=new PointerEvent(type,{pointerId:3,pointerType:'touch',isPrimary:true,clientX:cx+x,clientY:cy+y,bubbles:true,cancelable:true});Object.defineProperty(p,'timeStamp',{value:c});el.dispatchEvent(p)};
  performance.now=()=>c;const was=G.sv.know.length,tip=()=>document.getElementById('tip').textContent,T0=c;let last=from,rolled=0;if(!ME.down)e('pointerdown',...from);
  for(let t=0;t<end;t+=16.667){c=T0+t;const p=at(t);if(Math.hypot(p[0]-last[0],p[1]-last[1])>.8){e('pointermove',...p);last=p}ME.tick();if(G.dg&&!rolled)rolled=t}
  c=T0+end;if(up){e('pointerup',...at(end));ME.down=false}for(let i=0;i<14;i++){c+=16.667;ME.tick();if(G.dg&&!rolled)rolled=c-T0}const tp=document.getElementById('tip').classList.contains('gone')?'':tip();if(!up){e('pointerup',...at(end));ME.down=false}performance.now=real;return{rolled:Math.round(rolled),tip:tp}}"""
KIND={'a light one':([0,0],[[60,0,0],[100,58,-38]],1,1),'a short one':([0,0],[[30,0,0],[60,-46,14]],1,1),'rests before it lets go':([0,0],[[60,0,0],[90,70,42],[60,0,0]],1,1),'a quick push, lets go':([0,0],[[60,0,0],[200,-60,-100],[40,0,0]],1,0),'the thumb stays on the screen':([0,0],[[90,0,0],[80,-100,85],[500,0,0]],0,0)}
async def fn(pg):
    ev=pg.evaluate
    for name,(a,parts,up,want) in KIND.items():
        await B.start(pg,0);r=await ev("()=>ME.auto({max:120,stop:()=>!document.getElementById('tip').classList.contains('gone')&&document.getElementById('tip').textContent.startsWith('Flick')})");await ev("()=>{ME.off();ME.tick(30)}")
        q=await ev(JS,[a,parts,up]);ok(r and (q['rolled']>0)==bool(want) and q['tip'].startswith('Flick')==(not want),f'{name}: {q}')
    # still running, the thumb way out. Back to the middle, and it lets go: she only stopped. To the side: a roll
    for name,want in(('back to the middle',0),('to the side',1)):
        await B.start(pg,0);r=await ev("()=>ME.auto({max:120,stop:()=>!document.getElementById('tip').classList.contains('gone')&&document.getElementById('tip').textContent.startsWith('Flick')})");d=await ev("()=>[!!ME.down,G.pad.x,G.pad.y]");l=(d[1]**2+d[2]**2)**.5;a,b=d[1]/l,d[2]/l
        q=await ev(JS,[[d[1],d[2]],[[300,0,0],[80,-b*105,a*105] if want else [260,-d[1]*.95,-d[2]*.95],[60 if want else 200,0,0]],1]);ok(r and d[0] and (q['rolled']>300)==bool(want) and q['tip'].startswith('Flick')==(not want),f'from way out ({d[1]:.0f}, {d[2]:.0f}), {name}, lets go: {q}')
    # and on from there to the end of the day
    r=await ev("()=>ME.auto({max:500,stop:()=>!G.TUTOR.on})");s=await ev("()=>[G.sv.ch,G.TUTOR.on,G.TUTOR.oops.length]");ok(s==[1,False,0],f'and on to the end of the day: {s}')
    print('bad:',bad)
asyncio.run(shots2.session(page,fn,390,844,.5,True,"localStorage.clear()"))
