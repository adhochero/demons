# does her face follow what happens to her? python3 face_test.py page.html
import os
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
import asyncio,sys
sys.path.insert(0,ROOT+'/tests')
import shots2
shots2.HOOK=shots2.HOOK.replace("window.G={","window.G={hero,HUG,berserk,quiet,",1)
if 'get pet()' not in shots2.HOOK:shots2.HOOK=shots2.HOOK.replace("window.G={","window.G={get pet(){return pet},",1)
async def f(pg):
    r=await pg.evaluate("""()=>{const N=['calm','blink','focus','hurt','happy'],now=()=>N[G.hero.faces.findIndex(f=>f.visible)],one=()=>G.hero.faces.filter(f=>f.visible).length;const out=[],ok=(t,want,got)=>out.push((got===want?'ok   ':'!!   ')+t+': '+got);
      /* the face she has most of the time, blinks left out */
      const most=(n,f)=>{const c={};for(let i=0;i<n;i++){f&&f(i);G.run(1);if(one()!==1)c.bad=(c.bad||0)+1;const q=now();if(q!=='blink')c[q]=(c[q]||0)+1}return Object.entries(c).sort((a,b)=>b[1]-a[1])[0][0]};
      for(const q in G.KINDS){if(G.berserk[q]){G.berserk[q].g.fear=null;G.berserk[q]=null}G.quiet[q]=1e9}for(const h of G.haunts)h.back=1e12;const clear=()=>{for(let i=G.demons.length;i--;){G.scene.remove(G.demons[i].g);G.demons.splice(i,1)}G.target=null};
      const[x,z]=G.at(113,83);G.goOut(x,z,.8);G.run(4);clear();ok('just standing','calm',most(120,clear));
      ok('walking','calm',most(90,()=>{clear();G.pad.id=1;G.pad.mode='walk';G.pad.x=20;G.pad.y=10}));G.pad.id=null;
      let b=0;for(let i=0;i<900;i++){clear();G.run(1);b+=now()==='blink'}ok('blinks now and then','yes',b>10&&b<200?'yes':'no, '+b);
      const p=G.P.position;G.spawn('imp',99,p.x+2,p.z+1);const d=G.demons[G.demons.length-1];d.home={x:p.x,z:p.z};d.fear=1;d.mad=true;d.wait=99;d.cd=99;G.target=d;ok('locked on to a devil','focus',most(40));
      G.me.hit=1;ok('right after a hit','hurt',most(12));ok('a moment later, still in the fight','focus',most(40,()=>{G.me.hit=0}));
      G.me.hp=1;G.me.hp=0;G.me.down=1.8;ok('knocked down','hurt',most(40));let t=0;while(!G.room&&t++<400)G.run(1);ok('back home','calm',most(60));
      G.goOut(x,z,.8);G.run(3);clear();G.sv.bound=['fire'];G.sv.active='fire';G.summon('fire');for(let i=0;i<60;i++){G.run(1);clear()}G.HUG.ask(G.pet,'pet');for(let i=0;i<70;i++){G.run(1);clear()}ok('hugging','happy',most(40,clear));for(let i=0;i<200;i++){G.run(1);clear()}ok('after the hug','calm',most(60,clear));
      for(let i=0;i<50;i++){G.st.v=0;G.st.red=true;clear();G.pad.id=1;G.pad.mode='sprint';G.pad.x=60;G.pad.y=10;G.run(1)}ok('out of breath','hurt',most(20,()=>{G.st.v=0;clear()}));G.pad.id=null;return out}""")
    print('\n'.join(r))
asyncio.run(shots2.session(sys.argv[1],f,390,800,.5))
