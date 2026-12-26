# the townsfolk: does everybody get where they're going, is nobody ever in a wall, is it the same at any frame rate, do they make way,
# do they run from a berserk devil and come back, and does her familiar hide from them. python3 town_test.py page.html [minutes]
import os
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
import asyncio,sys
sys.path.insert(0,ROOT+'/tests')
import shots2
if '{TOWN,SHADE' not in shots2.HOOK:shots2.HOOK=shots2.HOOK.replace("window.G={","window.G={TOWN,SHADE,TUTOR,RT_:RT,F_:F,run_(dt){update(dt)},",1)
if 'get pet()' not in shots2.HOOK:shots2.HOOK=shots2.HOOK.replace("window.G={","window.G={get pet(){return pet},",1)
MIN=float(sys.argv[2]) if len(sys.argv)>2 else 6
DAY="""async([MIN,fps])=>{const T={x:0,z:0},inWall=(x,z)=>{T.x=x;T.z=z;G.art.bump(T,.15);return Math.hypot(T.x-x,T.z-z)>.04};G.sv.active=null;
  const[x,z]=G.at(-8,-2);G.goOut(x,z,.8);const F=G.TOWN.folk,st=F.map(p=>({k:p.kind,trips:0,wall:0,late:0,walk:0,run:0,was:p.path,px:p.x,pz:p.z,jump:0,way:0}));
  const n=Math.round(MIN*60*fps);for(let i=0;i<n;i++){G.run_(1/fps);F.forEach((p,j)=>{const s=st[j];if(p.path&&!s.was)s.trips++;if(p.path&&p.since>100)s.late++;s.was=p.path;if(p.run)s.run++;else if(p.path)s.walk++;if(i%3===0&&inWall(p.x,p.z))s.wall++;const m=Math.hypot(p.x-s.px,p.z-s.pz);if(i>fps){s.way+=m;s.jump=Math.max(s.jump,m*fps)}s.px=p.x;s.pz=p.z});if(i%900===0)await new Promise(r=>setTimeout(r))}
  return st.map(s=>({...s,was:0,walk:s.walk/n*100}))}"""
# she walks or runs straight at everybody and through to the other side: how close does she get, how long do they stand inside her
WAY="""([v])=>{const o={};for(const p of G.TOWN.folk){let near=9,over=0,n=0;const s=p.day[p.kind==='baker'?1:0];for(let a=0;a<8;a++){Object.assign(p,{x:s.x,z:s.z,yaw:s.at,path:null,run:null,n:0,act:s.act,t:60,since:0,v:0,hi:99,wave:0,used:0,look:0});const h=G.P.position,A=a*.785;h.set(p.x-Math.sin(A)*3,0,p.z-Math.cos(A)*3);G.vel.set(0,0,0);
   for(let t=0;t<6/v;t+=1/60){const r=Math.sin(A)*G.RT_.x+Math.cos(A)*G.RT_.z,f=Math.sin(A)*G.F_.x+Math.cos(A)*G.F_.z;G.pad.id=1;G.pad.mode=v>4?'sprint':'walk';G.pad.x=r*G.T.R*(v>4?1.6:1);G.pad.y=-f*G.T.R*(v>4?1.6:1);G.pad.ten=0;G.st.v=100;G.run(1);const q=Math.hypot(p.x-h.x,p.z-h.z);near=Math.min(near,q);n++;if(q<.45)over++}}G.pad.id=null;o[p.kind]=[near.toFixed(2),(over/n*100).toFixed(1)]}return o}"""
SCARE="""()=>{const o=[];G.sv.active=null;G.spawn('imp',97,0,0);const D=G.demons[G.demons.length-1];for(const p of G.TOWN.folk){const l=[];for(const mad of[true,false]){const s=p.day[p.kind==='baker'?1:0],x=s.x+G.RT_.x*6,z=s.z+G.RT_.z*6;G.goOut(x,z,.8);
   Object.assign(p,{x:s.x,z:s.z,yaw:s.at,path:null,run:null,n:p.kind==='baker'?1:0,act:s.act,t:200,since:0,v:0,hi:99,wave:0,used:0,look:0});let far=0,ran=0,back=-1,t=0;const h=G.P.position,q=D.g.position;
   for(;t<90;t+=1/30){/* it stands 1.6 m off for 6 seconds, then it's gone */const L=t<6?1.6:40;D.dead=false;D.stun=0;D.mad=mad;D.run=null;D.wind=0;q.set(s.x+G.RT_.x*L,0,s.z+G.RT_.z*L);h.set(s.x+G.RT_.x*(L+3),0,s.z+G.RT_.z*(L+3));G.me.hp=100;G.TOWN.step(1/30);if(t<6){far=Math.max(far,Math.hypot(p.x-q.x,p.z-q.z));if(p.run)ran++}else if(back<0&&!p.run&&!p.path&&Math.hypot(p.x-s.x,p.z-s.z)<.3)back=t-6}
   l.push(`${mad?'a berserk one':'a calm one'}: ${ran?'runs, '+far.toFixed(1)+' m away':'stays'}, back at it after ${back<0?'NEVER':back.toFixed(0)+' s'}`)}o.push(p.kind.padEnd(11)+l.join('   |   '))}D.g.visible=false;G.demons.splice(G.demons.indexOf(D),1);return o}"""
HIDES="""()=>{const o=[];G.sv.bound=['imp','boss'];for(const k of['imp','boss']){const s=G.TOWN.folk[1],q=G.at(s.x*G.RT_.x+s.z*G.RT_.z+18,s.x*G.F_.x+s.z*G.F_.z-60);G.goOut(q[0],q[1],.8);G.summon(k);G.run(30);const a=!!G.pet;const x=s.x+1,z=s.z+1;G.P.position.x=x;G.P.position.z=z;G.run(60);const b=G.SHADE.who,c=G.SHADE.open;G.SHADE.btn.click();const d=!!G.pet;G.P.position.x=q[0];G.P.position.z=q[1];G.run(120);const e=G.SHADE.open;G.SHADE.btn.click();G.run(2);o.push([k,'with her '+a,'near people: in her shadow '+(b===k),'can be called there '+(c||d),'far away: can be called '+e,'back '+(G.pet&&G.pet.kind===k)].join(', '))}G.summon(null);return o}"""
async def f(pg):
    er=[];pg.on('pageerror',lambda e:er.append(str(e)[:300]))
    for fps in(20,60,120)if MIN else():
        r=await pg.evaluate(DAY,[MIN if fps==60 else MIN/2,fps]);n=len(r);bad=[s['k'] for s in r if s['wall'] or s['late']]
        print(f"{fps:3d} fps: sets off {sum(s['trips'] for s in r)/n/(MIN if fps==60 else MIN/2):.2f} times a minute, walks {sum(s['walk'] for s in r)/n:.0f}% of the time, fastest {max(s['jump'] for s in r):.1f} m/s, in a wall or late: {bad or 'nobody'}")
        if fps==60:print('   '+', '.join(f"{s['k']} {s['trips']}x {s['walk']:.0f}%" for s in r))
    for n,v in(('walks',3),('runs',6))if MIN else():
        r=await pg.evaluate(WAY,[v]);print(f"she {n} at them: "+', '.join(f"{k} {a} m, {b}% inside" for k,(a,b) in r.items()))
    print('\n'.join(await pg.evaluate(SCARE)));print('\n'.join(await pg.evaluate(HIDES)));print('errors',er[:3])
# after the mill, so the hunter is in the village, too
asyncio.run(shots2.session(sys.argv[1],f,390,800,.5,init=shots2.KNOWS.replace('mill:0','mill:4')))
