# the same fight in base.html and in the new game, step by step, with the two sliders that make them harder at 0: every devil, same dice, same moves by the player, and as much health in both
import os
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
import asyncio,sys,json,importlib.util
def load(p,n):
    s=importlib.util.spec_from_file_location(n,p);m=importlib.util.module_from_spec(s);s.loader.exec_module(m);return m
A=load(ROOT+'/tests/shots.py','s1');B=load(ROOT+'/tests/shots2.py','s2')
B.HOOK=B.HOOK.replace('window.G={','window.G={quiet,',1)
JS="""([kind,cx,cz,isNew])=>{let s=12345;Math.random=()=>(s=(s*16807)%2147483647)/2147483647;
 if(isNew){/* without the two things that make them harder: aiming ahead, and going wild */G.T.aim=G.T.rage=0;/* nobody else goes berserk meanwhile */for(const k of['imp','brute','hexer','fire','dark','snake','spider','knife','storm','boss'])G.quiet[k]=1e9;G.haunts.length=0;G.goOut(cx,cz,.8);G.run(1);G.demons.length=0;G.spawn(kind,99,cx+6,cz);window.D=G.demons[0]}
 else{G.art.cols.length=0;window.ALL=window.ALL||[...G.demons];window.D=ALL.find(d=>d.kind===kind);G.demons.length=0;G.demons.push(D)}
 const d=D,P=G.P.position,T=G.T;d.home.x=cx+6;d.home.z=cz;G.hits.length=0;G.teles.length=0;G.shots.length=0;P.set(cx,0,cz);G.vel.set(0,0,0);
 d.max={imp:60,brute:120,hexer:50,fire:130,dark:140,snake:110,spider:120,knife:90,storm:110}[kind];d.hp=d.max;d.mad=false;d.dead=0;d.run=null;d.wait=.5;d.wind=0;d.dash=d.rush=null;d.held=d.venom=d.zap=0;d.slow=0;d.sx=d.sz=0;d.stun=false;d.bye=0;d.last=-1;d.later.length=0;d.yaw=.8;d.burn=0;d.g.position.set(cx+6,0,cz);d.g.visible=true;d.sq=0;d.b.position.y=0;
 const m=G.me;Object.assign(m,{hp:100,mp:100,inv:0,ward:0,cast:0,face:0,down:0,hit:0,web:0,sting:0});m.cd.fill(0);G.st.v=100;G.st.wait=0;d.mad=true;G.target=d;s=777;
 const log=[],R=T.R;let hurt=0,was=100;
 for(let i=0;i<1500;i++){const t=i/60;G.pad.id=1;const a=t*.9;const w=Math.sin(t*.7)>-.2;G.pad.mode='walk';G.pad.x=w?Math.cos(a)*R:0;G.pad.y=w?Math.sin(a)*R:0;if(i%97===50){const e=new Event('x');}
  if(i%60===30)G.cast(0);if(i%400===200)G.cast(3);if(i%500===350)G.cast(1);
  s=(12345+i*7919)%2147483647;G.run(1);if(m.hp<was)hurt+=was-m.hp;was=m.hp;if(m.hp<35)m.hp=was=100;if(d.stun||d.dead){d.stun=false;d.dead=0;d.hp=d.max;d.mad=true;d.wait=.4;d.g.visible=true}
  if(i%30===0)log.push([+(P.x-cx).toFixed(3),+(P.z-cz).toFixed(3),+(d.g.position.x-cx).toFixed(3),+(d.g.position.z-cz).toFixed(3),+d.hp.toFixed(1),+m.hp.toFixed(1),G.hits.length,G.teles.length])}
 G.pad.id=null;return{hurt:+hurt.toFixed(1),log}}"""
KS=['imp','brute','hexer','fire','dark','snake','spider','knife','storm']
async def main():
    out={}
    async def f(pg):
        for k in KS:out[k]=[await pg.evaluate(JS,[k,0,0,False])]
    async def g(pg):
        x,z=await pg.evaluate("()=>G.at(84,82)")
        for k in KS:out[k].append(await pg.evaluate(JS,[k,x,z,True]))
    await A.session(ROOT+'/base.html',f,300,600,1);await B.session(sys.argv[1],g,300,600,1)
    for k,(a,b) in out.items():
        n=next((i for i,(p,q) in enumerate(zip(a['log'],b['log'])) if max(abs(u-v) for u,v in zip(p,q))>.02),None);print('%-7s hurt old %.0f new %.0f  '%(k,a['hurt'],b['hurt']),'the same all the way' if n is None else 'first difference at %.1f s: %s | %s'%(n*.5,a['log'][n],b['log'][n]))
asyncio.run(main())
