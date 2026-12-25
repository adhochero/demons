# drawing the slash and the circle at different frame rates: the same thousand drawings, handed over once per picture. python3 runes.py page
import os
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
import asyncio,sys
sys.path.insert(0,ROOT+'/tests')
import shots2
shots2.HOOK=shots2.HOOK.replace("window.G={","window.G={read:typeof readShape==='undefined'?readRite:readShape,riteSpot,stunned,",1)
JS="""()=>{const[x,z]=G.at(118,68);G.goOut(x,z,.8);G.packs.splice(0);G.haunts.splice(0);for(const d of G.demons.slice())G.scene.remove(d.g);G.demons.length=0;G.run(60);
 const p=G.P.position;G.spawn('fire',99,p.x+3,p.z);const d=G.demons[G.demons.length-1];d.home={x:p.x+3,z:p.z};G.run(20);d.hp=1;G.target=d;G.harm(d,50);G.run(20);const q=G.riteSpot(d);
 let seed=12345;const R=()=>(seed=seed*16807%2147483647)/2147483647,N=()=>(R()+R()+R()-1.5)*1.15;
 /* one drawing as a path over time */
 const circle=()=>{const r=q.R*(1.15+R()*1.1),ax=1+N()*.18,ox=N()*r*.18,oy=N()*r*.18,a0=R()*6.283,tot=(6.283*(1+N()*.07+.02))*(R()<.5?-1:1),dur=200+R()*600,w=N()*.16,ph=R()*6.283,drift=N()*.18;return{dur,at:u=>{const e=u+Math.sin(u*6.283)*-.03,a=a0+tot*e,k=r*(1+w*Math.sin(2*a+ph)*.5+drift*(u-.5));return[q.x+ox+Math.cos(a)*k*ax,q.y+oy+Math.sin(a)*k/ax]}}};
 const slash=()=>{const L=q.R*(1.2+R()*1.6),a=R()*6.283,off=N()*q.B*1.1,bend=N()*.10*L,dur=60+R()*240,c=Math.cos(a),s=Math.sin(a);return{dur,at:u=>{const t=(u*u*(3-2*u)-.5)*L*2*.5,b=off+bend*4*u*(1-u);return[q.x+c*t-s*b,q.y+s*t+c*b]}}};
 const gaps={120:()=>1000/120,60:()=>1000/60,30:()=>1000/30,20:()=>50,stutter:()=>R()<.25?34+R()*40:12+R()*12,12:()=>1000/12};
 /* landing and lifting come through exactly, moves once per picture; points closer than 3 px are left out, as in the game */
 const draw=(g,gap)=>{const pts=[g.at(0)];let t=R()*gap();while(t<g.dur){const[x,y]=g.at(Math.floor(t/8.33)*8.33/g.dur),l=pts[pts.length-1];if(Math.hypot(x-l[0],y-l[1])>=3)pts.push([x,y]);t+=gap()}const[x,y]=g.at(1),l=pts[pts.length-1];if(Math.hypot(x-l[0],y-l[1])>=3)pts.push([x,y]);return pts};
 const out={};for(const[name,make]of[['circle',circle],['slash',slash]]){const all=Array.from({length:1500},make),truth=all.map(g=>G.read(draw(g,()=>4),d)),good=all.filter((g,i)=>truth[i]===name);
  out[name+'s that count, slowly sampled']=[good.length,all.length];
  for(const f in gaps){const bins=name==='circle'?[[200,300],[300,450],[450,800]]:[[60,150],[150,300]];for(const[a,b]of bins){const l=good.filter(g=>g.dur>=a&&g.dur<b);(out[name+' in '+a/1000+'-'+b/1000+' s']||(out[name+' in '+a/1000+'-'+b/1000+' s']={}))[f]=100*l.filter(g=>G.read(draw(g,gaps[f]),d)===name).length/l.length}
   const bad=all.filter((g,i)=>truth[i]!==name);(out['  '+name+'s that should not count']||(out['  '+name+'s that should not count']={}))[f]=100*bad.filter(g=>G.read(draw(g,gaps[f]),d)===name).length/bad.length}}
 return out}"""
async def f(pg):
    R=await pg.evaluate(JS);C=['120','60','30','20','stutter','12'];print('%-36s'%'% that count',' '.join('%8s'%c for c in C))
    for k in R:print('%-36s'%k,R[k] if isinstance(R[k],list) else ' '.join('%8.1f'%R[k][c] for c in C))
asyncio.run(shots2.session(sys.argv[1],f,390,844,.3))
