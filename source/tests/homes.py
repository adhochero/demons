# real homes: she walks up to the one that rages, and whoever goes for her has to be worn out. How long it takes, how many there are at once, how often she goes down.
# python3 homes.py page.html [rounds] [companion,companion|-] [how often a mark is missed, 0 to 1] [imp,fire] [only homes with that many]
import os
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
import asyncio,sys
sys.path.insert(0,ROOT+'/tests')
import shots2
shots2.HOOK=shots2.HOOK.replace('window.G={','window.G={berserk,SP_:SP,solid_:solid,get dg(){return dg},RT_:RT,F_:F,',1)
if 'get pet()' not in shots2.HOOK:shots2.HOOK=shots2.HOOK.replace("window.G={","window.G={get pet(){return pet},",1)
N=int(sys.argv[2]) if len(sys.argv)>2 else 6;PETS=sys.argv[3].split(',') if len(sys.argv)>3 else ['-'];MISS=float(sys.argv[4]) if len(sys.argv)>4 else .2;HX=1
JS="""([k,pet,N,MISS,HX,FOES])=>{let sd=9001+k.length*77;const rnd=()=>(sd=sd*16807%2147483647)/2147483647;Math.random=rnd;const S=Math.sin,C=Math.cos,h=G.P.position,m=G.me,T=G.T;
 const out={t:[],lost:[],down:0,hits:0,moves:0,marks:0,most:0,beaten:0,there:0,none:0,seq:[]};
 for(let n=0;n<N;n++){G.goHome();G.run(2);G.sv.bound=pet==='-'?['imp','fire','snake','storm','hexer','dark','spider','knife','brute','boss'].filter(q=>q!==k):[pet];G.sv.free=[];for(const h of G.haunts){h.free=h.friend=false;h.back=0}G.run(40);
  const L=G.packs.filter(g=>g.kinds[0]===k&&G.berserk[g.i]&&(!FOES||g.who.length===FOES));if(!L.length){out.none=1;break}const g=L[n%L.length],B=G.berserk[g.i];const a0=rnd()*6.283;let x0=B.x+S(a0)*13,z0=B.z+C(a0)*13;{const c={x:x0,z:z0};G.solid_(c,.4);x0=c.x;z0=c.z}
  G.goOut(x0,z0,.8);G.vel.set(0,0,0);Object.assign(m,{hp:100,mp:100,inv:0,ward:0,cast:0,face:0,down:0,hit:0,web:0,sting:0,mend:0});m.cd.fill(0);G.st.v=100;if(pet!=='-')G.summon(pet);G.run(30);
  const mad=()=>G.demons.filter(o=>o.mad&&!o.stun&&!o.dead);out.there+=G.demons.filter(o=>o.fear&&o.mind&&o.mind.g===g).length;
  /* she walks up to it */let w=0;while(!mad().length&&w++<900){const p=(B.h.d||G.demons.find(o=>o.fear&&!o.stun)||{g:{position:B}}).g.position,x=p.x-h.x,z=p.z-h.z,l=Math.hypot(x,z)||1;G.pad.id=1;G.pad.mode='walk';G.pad.x=(x*G.RT_.x+z*G.RT_.z)/l*T.R;G.pad.y=-(x*G.F_.x+z*G.F_.z)/l*T.R;G.pad.ten=0;G.run(1)}
  let d=mad()[0];if(!d){out.none++;continue}G.target=d;let quietT=0;
  let way=rnd()<.5?1:-1,flip=1.5+rnd()*2,next=.3+rnd()*.3,lost=0,was=100,t=0,run=null,moves=0,roll=0,hp_=d.hp;const seen=new Map(),miss=Math.max(0,MISS);
  for(;t<240;t+=1/60){const M=mad();out.most=Math.max(out.most,M.length);
   /* the smoke comes off whoever lies there, as soon as she has a hand free */
   for(const o of G.demons)if(o.stun&&!o.bye&&o.fear){o.lay=(o.lay||0)+1/60;if(o.lay>(M.length?2.2:.7)&&Math.hypot(o.g.position.x-h.x,o.g.position.z-h.z)<9){G.choose(false,o);out.beaten++;o.lay=0}}
   if(!M.length){quietT+=1/60;if(quietT>2.5||m.down>0)break;G.pad.id=null;G.run(1);was=m.hp;continue}quietT=0;
   if(d.stun||d.dead||!d.mad){d=M.sort((a,b)=>Math.hypot(a.g.position.x-h.x,a.g.position.z-h.z)-Math.hypot(b.g.position.x-h.x,b.g.position.z-h.z))[0];G.target=d;hp_=d.hp}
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
   const r0=d.run;G.run(1);if(d.run&&d.run!==r0)moves++;if(m.hp<was-.01){lost+=was-m.hp;out.hits++}was=m.hp;if(m.hp<=0||m.down>0){out.down++;break}}
  G.pad.id=null;out.t.push(t);out.lost.push(lost);out.moves+=moves;G.me.down=0;G.me.hp=100;G.target=null}
 if(pet!=='-')G.summon(null);const av=l=>l.reduce((a,b)=>a+b,0)/l.length;if(!out.t.length)return null;return{most:out.most,beaten:out.beaten/N,there:out.there/N,none:out.none,off:0,t:av(out.t),lo:Math.min(...out.t),hi:Math.max(...out.t),lost:av(out.lost),down:out.down/N,hits:out.hits/N,moves:out.moves/N}}"""
ONLY=sys.argv[5].split(',') if len(sys.argv)>5 else None;FOES=int(sys.argv[6]) if len(sys.argv)>6 else 0
KS=[k for k in 'imp,storm,hexer,fire,snake,knife,dark,brute,spider,boss'.split(',') if not ONLY or k in ONLY]
async def f(pg):
    for pet in PETS:
        print({'-':'alone'}.get(pet,'with '+pet),'misses',MISS)
        for k in KS:
            r=await pg.evaluate(JS,[k,pet,N,MISS,HX,FOES])
            if not r:print('  %-7s no such home'%k);continue
            print(f"  {k:7s} {r['there']:.1f} berserk there, most at once {r['most']}, {r['beaten']:.1f} worn out in {r['t']:5.1f} s ({r['lo']:.0f} to {r['hi']:.0f}), {r['hits']:4.1f} hits land, she loses {r['lost']:4.0f}, goes down {r['down']*100:.0f}%"+(f", nobody came {r['none']}x" if r['none'] else ''),flush=True)
asyncio.run(shots2.session(sys.argv[1],f,390,844,.25))
