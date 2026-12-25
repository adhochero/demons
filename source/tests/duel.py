# how long a fight lasts and what it costs her: somebody plays who circles, swipes, sees the marks a moment late and misses one now and then.
# python3 duel.py page.html [rounds] [companion,companion|-] [how often a mark is missed, 0 to 1] [health x] [imp,fire] [how many at once]
import os
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
import asyncio,sys
sys.path.insert(0,ROOT+'/tests')
import shots2
shots2.HOOK=shots2.HOOK.replace('window.G={','window.G={berserk,quiet,SP_:SP,get dg(){return dg},',1)
if 'get pet()' not in shots2.HOOK:shots2.HOOK=shots2.HOOK.replace("window.G={","window.G={get pet(){return pet},",1)
N=int(sys.argv[2]) if len(sys.argv)>2 else 12;PETS=sys.argv[3].split(',') if len(sys.argv)>3 else ['-','imp','boss'];MISS=float(sys.argv[4]) if len(sys.argv)>4 else .2;HX=float(sys.argv[5]) if len(sys.argv)>5 else 1
JS="""([k,pet,N,MISS,HX,FOES])=>{let sd=9001+k.length*77;const rnd=()=>(sd=sd*16807%2147483647)/2147483647;Math.random=rnd;const S=Math.sin,C=Math.cos,h=G.P.position,m=G.me,T=G.T;
 G.sv.bound=pet==='-'?[]:[pet];G.sv.active=pet==='-'?null:pet;const[x0,z0]=G.at(84,82);for(const q in G.KINDS){if(G.berserk[q]){G.berserk[q].g.fear=null;G.berserk[q]=null}G.quiet[q]=1e9}for(const q of G.haunts)q.back=1e12;G.goOut(x0,z0,.8);G.run(2);
 const out={t:[],lost:[],down:0,hits:0,moves:0,marks:0};
 for(let n=0;n<N;n++){for(let i=G.demons.length;i--;){G.scene.remove(G.demons[i].g);G.demons.splice(i,1)}G.teles.length=G.hits.length=G.shots.length=0;h.set(x0,0,z0);G.vel.set(0,0,0);Object.assign(m,{hp:100,mp:100,inv:0,ward:0,cast:0,face:0,down:0,hit:0,web:0,sting:0,mend:0});m.cd.fill(0);G.st.v=100;if(pet!=='-'){G.summon(pet);G.run(20)}
  G.spawn(k,99,x0+5.5,z0-2);const d0=G.demons[G.demons.length-1];d0.home={x:x0,z:z0};d0.max=d0.hp=d0.max*HX;d0.mad=true;d0.fear=1;d0.wait=.6;G.target=d0;for(let i=1;i<FOES;i++){G.spawn(k,99,x0+4+i*1.6,z0+2+i);const o=G.demons[G.demons.length-1];o.home={x:x0,z:z0};o.max=o.hp=o.max*HX*.5;o.caught=true;o.mad=true;o.fear=.8;o.wait=1+i*.5}let d=G.demons[0];
  let way=rnd()<.5?1:-1,flip=1.5+rnd()*2,next=.3+rnd()*.3,lost=0,was=100,t=0,run=null,moves=0,roll=0,hp_=d.hp;const seen=new Map(),miss=Math.max(0,MISS);
  for(;t<200&&G.demons.some(o=>!o.stun&&!o.dead);t+=1/60){if(d.stun||d.dead){d=G.demons.find(o=>!o.stun&&!o.dead);G.target=d;hp_=d.hp}if(!d.mad){d.mad=true;d.hp=Math.min(d.hp,hp_);d.wait=.4;out.lost_=(out.lost_||0)+1}hp_=d.hp;if(Math.hypot(h.x-x0,h.z-z0)>11){const k=11/Math.hypot(h.x-x0,h.z-z0);h.x=x0+(h.x-x0)*k;h.z=z0+(h.z-z0)*k}
   /* what she sees of the marks, a moment after they show up */
   /* a charge follows her anyway, that one is a matter of timing */let danger=[];for(const q of G.teles){if(q.kind==='open')continue;let s=seen.get(q);if(!s){s={at:t+.22+rnd()*.16,no:rnd()<miss,h:[]};seen.set(q,s);out.marks++}/* a mark that moves: she sees it where it was a moment ago */s.h.push([q.o.position.x,q.o.position.z,q.o.rotation.y]);if(s.h.length>13)s.h.shift();q.see=s.h[0];if(s.no||t<s.at)continue;const left=q.dur-q.t+.06;if(left<-.05)continue;danger.push([q,left])}
   const p=d.g.position,ux=p.x-h.x,uz=p.z-h.z,gap=Math.hypot(ux,uz)||1;
   const inside=(X,Z,q,e)=>{const[ox,oz,a]=q.see,dx=X-ox,dz=Z-oz;if(q.kind==='c')return Math.hypot(dx,dz)<q.w+e;if(q.kind==='o'){const l=Math.hypot(dx,dz);return l<q.w+e&&l>q.l-e}const f=dx*S(a)+dz*C(a),s=Math.abs(dx*C(a)-dz*S(a));return f>-e&&f<q.l+e&&s<q.w/2+.13+e};
   if((flip-=1/60)<0){way=-way;flip=1.4+rnd()*2.4}
   const base=Math.atan2(ux,uz),want=4.6+(d.k.near>4?.6:0);let a=base+way*(1.571+Math.max(-.9,Math.min(.9,(want-gap)*.55)));let mode='walk';
   /* where will she be when it lands? */
   const bad=(ang,v)=>{let b=0;for(const[q,left]of danger){const s=Math.max(0,left),X=h.x+S(ang)*v*s,Z=h.z+C(ang)*v*s;if(inside(X,Z,q,.28))b+=1/(.3+left)}return b};
   let now=danger.length?bad(a,m.cast>0?0:3):0;if(now>0&&!G.dg){let best=a,bb=now;for(let i=0;i<16;i++){const g=a+i*.3927,b=bad(g,3);if(b<bb-1e-6){bb=b;best=g}}a=best;
     if(bb>0&&roll<=0){const soon=Math.min(...danger.filter(([q])=>inside(h.x,h.z,q,.3)).map(q=>q[1]),9);if(soon<.32){let r=a,rb=1e9;for(let i=0;i<16;i++){const g=i*.3927;let b=0;for(const[q,left]of danger)if(inside(h.x+S(g)*3.2,h.z+C(g)*3.2,q,.2))b+=1;if(b<rb){rb=b;r=g}}const R=S(r)*G.RT_.x+C(r)*G.RT_.z,F_=S(r)*G.F_.x+C(r)*G.F_.z;G.startDodge(R,-F_);roll=.62}}}
   /* a charge: sideways, late */
   if(d.rush&&d.rush.v>2&&gap<3.4&&roll<=0&&!G.dg&&rnd()>miss*.35){const g=base+1.571*way,R=S(g)*G.RT_.x+C(g)*G.RT_.z,F_=S(g)*G.F_.x+C(g)*G.F_.z;G.startDodge(R,-F_);roll=.62}
   roll-=1/60;const R=S(a)*G.RT_.x+C(a)*G.RT_.z,F_=S(a)*G.F_.x+C(a)*G.F_.z;G.pad.id=1;G.pad.mode='walk';G.pad.x=R*T.R;G.pad.y=-F_*T.R;G.pad.ten=0;
   if((next-=1/60)<0&&!m.cast&&!G.dg&&m.down<=0){next=.62+rnd()*.28;G.target=d;if(m.cd[1]<=0&&m.mp>=T.c1&&!now)G.cast(1);else if(now&&m.cd[2]<=0&&m.mp>=T.c2+15&&rnd()<.35)G.cast(2);else if(m.cd[0]<=0&&m.mp>=T.c0)G.cast(0)}
   const r0=d.run;G.run(1);if(d.run&&d.run!==r0)moves++;if(m.hp<was-.01){lost+=was-m.hp;out.hits++}was=m.hp;if(m.hp<=0||m.down>0){out.down++;m.down=0;m.hp=was=100}}
  G.pad.id=null;out.t.push(t);out.lost.push(lost);out.moves+=moves;for(const o of G.demons)G.scene.remove(o.g);G.demons.length=0;G.target=null}
 if(pet!=='-')G.summon(null);const av=l=>l.reduce((a,b)=>a+b,0)/l.length;return{off:out.lost_||0,t:av(out.t),lo:Math.min(...out.t),hi:Math.max(...out.t),lost:av(out.lost),down:out.down/N,hits:out.hits/N,moves:out.moves/N}}"""
ONLY=sys.argv[6].split(',') if len(sys.argv)>6 else None
KS='imp,hexer,knife,brute,fire,dark,snake,spider,storm,boss'.split(',')
KS=[k for k in KS if not ONLY or k in ONLY]
FOES=int(sys.argv[7]) if len(sys.argv)>7 else 1
async def f(pg):
    for pet in PETS:
        R={k:await pg.evaluate(JS,[k,pet,N,MISS,HX,FOES]) for k in KS}
        print({'-':'alone'}.get(pet,'with '+pet));tot=0
        for k,r in R.items():
            print(f"  {k:7s} {r['t']:5.1f} s  ({r['lo']:.0f} to {r['hi']:.0f})   it attacks {r['moves']:4.1f} times, {r['hits']:4.1f} hits land, she loses {r['lost']:4.0f}"+(f", goes down {r['down']*100:.0f}%" if r['down'] else '')+(f"  (it gave up {r['off']}x)" if r['off'] else ''))
        print(f"  all     {sum(r['t'] for r in R.values())/len(R):5.1f} s")
if 'RT_' not in shots2.HOOK:shots2.HOOK=shots2.HOOK.replace(" run(n,f){"," RT_:RT,F_:F,\n run(n,f){",1)
asyncio.run(shots2.session(sys.argv[1],f,390,844,.5))
