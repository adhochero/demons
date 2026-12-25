# she wanders about with each devil at her side, and it is measured all the way: does it come too close, overlap with her on the screen, fall behind, stand inside her, hide her or vanish behind her?
# python3 beside_test.py page.html [seconds per place] [coven,village,...]
import os
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
import asyncio,sys
sys.path.insert(0,ROOT+'/tests')
import shots2
shots2.HOOK=shots2.HOOK.replace("window.G={","window.G={HUG,get emb(){return emb},get dg(){return dg},BESIDE,RT,F,berserk,",1)
if 'get pet()' not in shots2.HOOK:shots2.HOOK=shots2.HOOK.replace("window.G={","window.G={get pet(){return pet},",1)
K='imp,fire,hexer,brute,snake,spider,knife,dark,storm,boss'.split(',');SEC=float(sys.argv[2]) if len(sys.argv)>2 else 60
PLACES={'meadow':(120,62),'village':(0,-8),'forest':(-150,190),'mill and bridge':(-44,74),'church':(42,24),'far farm':(153,-26),'coven':None}
if len(sys.argv)>3:PLACES={k:v for k,v in PLACES.items() if k in sys.argv[3].split(',')}
JS="""([k,at,secs,seed])=>{let sd=seed;const rnd=()=>(sd=sd*16807%2147483647)/2147483647;
 for(const q in G.berserk){if(G.berserk[q]){G.berserk[q].g.fear=null;G.berserk[q]=null}}G.sv.bound=['imp','fire','snake','storm','hexer','dark','spider','knife','brute','boss'];G.sv.active=k;
 if(at){const[x,z]=G.at(at[0],at[1]);G.goOut(x,z,.8)}else G.goHome();G.summon(k);G.run(20);
 const o=G.pet,p=o.g.position,h=G.P.position,W=G.BESIDE.WIDE[k],H=o.k.h,R=o.k.r;
 let a=0,m=0,left=0,t=0,n=0,inside=0,close=0,over=0,hide=0,gone=0,hideMax=0,far=0,sum=0,top=0,jerk=0,px=p.x,pz=p.z,vx=0,vz=0,jump=0,walk=0,yw=o.yaw,spin=0,flips=0,lastTurn=0,stuck=0,worst=null,up=0;
 for(;t<secs;t+=1/60){for(const d of G.demons)d.fear=0;
   if((left-=1/60)<0){const r=rnd();m=r<.2?0:r<.75?1:2;left=m?.5+rnd()*2.2:.4+rnd()*1.6;a=rnd()*6.283;if(m===2&&rnd()<.4&&!G.climb&&!G.trip)G.startDodge(Math.cos(a),Math.sin(a))}
   if(m){G.pad.id=1;G.pad.mode=m===2?'sprint':'walk';G.pad.x=Math.cos(a)*G.T.R*(m===2?1.6:1);G.pad.y=Math.sin(a)*G.T.R*(m===2?1.6:1);G.pad.ten=0}else G.pad.id=null;
   G.st.v=100;G.run(1);if(at?G.room:!G.room){if(at){const[x,z]=G.at(at[0],at[1]);G.goOut(x,z,.8)}else G.goHome();px=p.x;pz=p.z;vx=vz=0;continue}
   if(G.up||G.climb){up++;px=p.x;pz=p.z;vx=vz=0;continue}
   n++;const dx=p.x-h.x,dz=p.z-h.z,d=Math.hypot(dx,dz);sum+=d;if(d>3.7)far++;if(d<W+.9)close++;if(d<R*.8+.22)inside++;
   const r=Math.abs(dx*G.RT.x+dz*G.RT.z),u=dx*G.F.x+dz*G.F.z,lap=Math.max(0,Math.min(1,(W+.42-r)/.5));const c=u<0?lap*Math.max(0,Math.min(1,(H+u*.745-.2)/1.5)):0;hide+=c>.3;gone+=u>0&&lap*Math.min(1,(1.9-u*.745)/H)>.6;hideMax=Math.max(hideMax,c);
   {const X=Math.min(r+W,.42)-Math.max(r-W,-.42),lo=u*.597,Y=Math.min(lo+H*.8,1.5)-Math.max(lo,0);if(X>.12&&Y>.12)over+=X*Y/Math.min(1.26,1.6*W*H)>.08}
   const v=Math.hypot(p.x-px,p.z-pz)*60;if(v>14)jump++;else{top=Math.max(top,v);const ax=(p.x-px)*60,az=(p.z-pz)*60;const j=Math.hypot(ax-vx,az-vz);if(j>1.6)jerk++;vx=ax;vz=az}
   if(v>.3&&Math.hypot(G.vel.x,G.vel.z)<.05)walk++;px=p.x;pz=p.z;
   let dy=Math.atan2(Math.sin(o.yaw-yw),Math.cos(o.yaw-yw));yw=o.yaw;if(Math.abs(dy)>.03){const s=Math.sign(dy);if(lastTurn&&s!==lastTurn.s&&t-lastTurn.t<.15)flips++;lastTurn={s,t}}}
 G.pad.id=null;const pc=q=>(q/n*100).toFixed(1)+'%';return{avg:+(sum/n).toFixed(2),'too close':pc(close),'overlaps':pc(over),'far behind':pc(far),'inside her':pc(inside),'hides her':pc(hide),'hidden':pc(gone),'jumps':jump,'jerks':pc(jerk),'top speed':+top.toFixed(1),'moves while she stands':pc(walk),'head shakes':flips,'upstairs':(up/60).toFixed(0)+' s'}}"""
async def f(pg):
    for n,at in PLACES.items():
        v=[(k,await pg.evaluate(JS,[k,at,SEC,777])) for k in K];g=lambda q,key:float(str(q[key]).rstrip('%'));l=[]
        for key in('too close','overlaps','far behind','inside her','hides her','hidden'):w=max(v,key=lambda q:g(q[1],key));l.append('%s %.1f%% (most: %s %.1f%%)'%({'hidden':'hidden behind her'}.get(key,key),sum(g(q,key) for _,q in v)/len(v),w[0],g(w[1],key)))
        print('%-16s about %.1f m away, %s, jumps %d'%(n,sum(q['avg'] for _,q in v)/len(v),', '.join(l),sum(q['jumps'] for _,q in v)),flush=True)
asyncio.run(shots2.session(sys.argv[1],f,390,844,.5))
