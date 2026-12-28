# the three spells she learns in her first real fight: in which order, is there always enough mana, and does time go on if she doesn't do it. python3 lesson_test.py page.html
import os
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
import os,sys,json;os.environ.setdefault('KNOWS_CH','2');sys.path.insert(0,ROOT+'/tests')
import tl
page=sys.argv[1];ok=lambda b,t:print(('  ok   ' if b else '  !!   ')+t,flush=True)
START="()=>{G.TUTOR.tale.jump(1);G.run(60);G.sv.bag={knitbone:3,bark:1};const[x,z]=G.at(-58,-85);G.P.position.x=x;G.P.position.z=z;let n=0;while(n++<600&&!G.demons.some(d=>d.mad))G.run(1);return n}"
FIGHT="""([idle])=>{const T=G.T,me=G.me,tip=()=>{const t=document.getElementById('tip');return t.classList.contains('gone')?'':t.textContent},L=[];let f=0,free=0;const run=n=>{for(let i=0;i<n;i++){G.run(1);f++;me.hp=100;const d=G.demons.find(d=>d.mad);if(d)d.hp=Math.max(d.hp,60)}};
 for(let k=0;k<4000&&L.length<3;k++){run(1);const t=tip(),i=t.startsWith('Swipe down')?2:t.startsWith('Swipe left')?3:t.startsWith('Swipe right')?1:0;if(!i)continue;const o={i,t,at:f,low:[],pace:+G.TUTOR.pace.toFixed(2)};me.mp=0;run(2);o.low.push(+me.mp.toFixed(0));
   /* something else first, as often as it goes */for(let j=0;j<8;j++){G.cast(0);run(4);o.low.push(+me.mp.toFixed(0))}
   if(idle){const p=[];for(let j=0;j<24;j++){run(60);p.push(+G.TUTOR.pace.toFixed(2))}o.idle=p;o.still=tip()===t}
   const c=T['c'+i];o.cost=c;G.cast(i);o.did=i===2?me.ward>0:i===3?me.cd[3]>0:me.cast>0;o.mp=+me.mp.toFixed(0);run(20);o.after=+G.TUTOR.pace.toFixed(2);run(40);o.gone=tip()!==t;L.push(o)}
 return{L,oops:G.TUTOR.oops}}"""
async def fn(pg):
    ev=pg.evaluate
    for idle in(0,1):
        print('she tries something else first' if not idle else 'she does nothing for a long time');await ev(START);r=await ev(FIGHT,[idle]);L=r['L']
        for o in L:print('      ',json.dumps(o,ensure_ascii=False))
        ok([o['i'] for o in L]==[2,3,1],'shield, frost, blast');ok(all(min(o['low'])>=o['cost'] for o in L),'always enough mana');ok(all(o['did'] for o in L),'and it can be cast right away');ok(all(o['gone'] and o['after']>.2 for o in L),'then time goes on')
        if idle:ok(all(o['idle'][8]<.1 and o['idle'][-1]>.9 and o['still'] for o in L),'time goes on by itself after a while, and the hint stays')
        ok(not r['oops'],'no mistakes %s'%r['oops'])
tl.go(page,fn,390,844,.5)
