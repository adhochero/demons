# her familiar goes and comes by itself: she walks from place to place, through the village and around it. How often does it hide, is it ever seen, does it come out just to hide again, and how long does it take until it's back? python3 shade_test.py page.html [chapter]
import os
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
import os;os.environ.setdefault('KNOWS_CH','6')
import sys;sys.path.insert(0,ROOT+'/tests')
import shots2
if 'startDodge' not in shots2.HOOK:shots2.HOOK=shots2.HOOK.replace('window.G={','window.G={startDodge,',1)
if 'travel' not in shots2.HOOK:shots2.HOOK=shots2.HOOK.replace('window.G={','window.G={travel,',1)
import tl
page=sys.argv[1];ok=lambda b,t:print(('  ok   ' if b else '  !!   ')+t,flush=True)
JS="""()=>{const P=G.P.position,R=G.at(1,0),F=G.at(0,1),D=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z);window.V={L:[],t:0,seen:0,close:99,alone:0,worst:0,
 near:()=>{let b=1e9;for(const p of G.TOWN.folk){const q=D(p,P);if(q<b)b=q}return b},
 tick(n=1){for(let i=0;i<n;i++){G.run(1);V.t+=1/60;const s=G.SHADE.who?'in':G.pet?'out':'gone',q=V.near();if(s!==V.was){V.L.push([+V.t.toFixed(2),s,+(P.x*R[0]+P.z*R[1]).toFixed(0),+(P.x*F[0]+P.z*F[1]).toFixed(0),+q.toFixed(1)]);V.was=s}if(s==='out'&&!G.room&&!G.SHADE.slips&&q<V.close)V.close=q;
   if(s==='in'&&q>18&&!G.trip&&!G.TUTOR.tale.acts&&!G.TALK.on()&&!G.room){V.alone+=1/60;V.worst=Math.max(V.worst,V.alone)}else V.alone=0}},
 /* to a place, the way the lights go */
 go(r,f,run,max=90){let w=G.TRAIL.way(P.x,P.z,r,f)||[{x:G.at(r,f)[0],z:G.at(r,f)[1]}],t=0,due=0;for(;t<max;t+=1/60){while(w.length>1&&D(w[0],P)<1.3)w.shift();const e=w[0];if(w.length===1&&D(e,P)<1)break;const x=e.x-P.x,z=e.z-P.z,l=Math.hypot(x,z)||1,a=(x*R[0]+z*R[1])/l,b=(x*F[0]+z*F[1])/l,k=run&&G.st.v>4?G.T.R+G.T.pop+14:G.T.R*.98;G.pad.id=9;G.pad.x=a*k;G.pad.y=-b*k;G.pad.ang=Math.atan2(G.pad.y,G.pad.x);G.pad.mode=run&&G.st.v>4?'sprint':'walk';if(G.TALK.on())G.TALK.stop();V.tick()}G.pad.id=null;G.pad.mode='walk';G.pad.x=G.pad.y=0;return+t.toFixed(0)}}}"""
async def fn(pg):
    ev=pg.evaluate;await ev(JS);await ev("()=>{G.calm();G.sv.bound=['brute','imp'];G.goOut(...G.at(-60,-60),.8);G.run(60);G.summon('brute');V.tick(120)}")
    ROUND=[('to the village',(2,-7)),('around the square',(-8,4)),('',(6,6)),('',(9,-6)),('to the church',(30,8)),('back',(3,-2)),('out to the mill',(-40,72)),('back again',(-3,8)),('to the farm',(120,-20)),('along the edge of the village',(30,-30)),('',(-10,-28)),('',(-34,-4)),('',(-24,24)),('',(14,32)),('',(40,10)),('home',(-88,-86))]
    tot=[0,0];short=[];n=0
    for run in(0,1):
        await ev("()=>{V.L.length=0;V.t=0;V.worst=0;V.close=99}")
        for name,(r,f) in ROUND:
            t=await ev(f"V.go({r},{f},{'true' if run else 'false'})");print('   ',name or '',(r,f),t,'s',await ev("[Math.round(G.P.position.x*G.at(1,0)[0]+G.P.position.z*G.at(1,0)[1]),Math.round(G.P.position.x*G.at(0,1)[0]+G.P.position.z*G.at(0,1)[1]),G.TUTOR.tale.acts,G.room]")) if len(sys.argv)>3 else None;await ev("V.tick(180)")
        q=await ev("()=>({L:V.L,t:V.t,close:V.close,worst:V.worst,oops:G.TUTOR.oops})");L=q['L'];d=[(b[0]-a[0],a[1],a[2],a[3],a[4]) for a,b in zip(L,L[1:])]
        o=[x for x in d if x[1]=='out'];h=[x for x in d if x[1]=='in']
        print(L) if len(sys.argv)>3 else None;print(('running' if run else 'walking')+': %.0f s, it hides %d times (%.1f a minute)'%(q['t'],len(h),len(h)/q['t']*60));print('      out for',sorted(round(x[0],1) for x in o)[:14],'s');print('      in for ',sorted(round(x[0],1) for x in h)[:14],'s')
        ok(q['close']>10,'nobody ever gets closer than %.1f m while it is out'%q['close']);ok(min([x[0] for x in o]+[99])>2.5,'never out for less than %.1f s'%min([x[0] for x in o]+[99]));ok(q['worst']<4.2,'back at most %.1f s after the last one is more than 18 m away'%q['worst']);ok(not q['oops'],'no mistakes '+str(q['oops'])[:200])
        for x in o:
            if x[0]<4:print('      only %.1f s at %d, %d'%(x[0],x[2],x[3]))
    print('people come and go all the time')
    r=await ev("""()=>{let sd=7;const rnd=()=>(sd=sd*16807%2147483647)/2147483647,P=G.P.position,f=G.TOWN.folk.find(p=>p.kind==='woodcutter');G.goOut(...G.at(100,60),.8);G.summon('brute');G.run(60);const was=f.led;let far=true,bad=[],n=0,out=0,low=9;f.led=()=>{};const here=()=>{f.x=P.x+(far?40:5);f.z=P.z;f.v=0};
      for(let k=0;k<160;k++){far=!far;const m=4+Math.floor(rnd()*70);if(rnd()<.2)G.startDodge&&G.startDodge(rnd()*2-1,rnd()*2-1);const v=rnd();G.pad.id=9;G.pad.x=G.T.R*(v<.5?0:1.9)*(rnd()<.5?-1:1);G.pad.y=G.T.R*(v<.5?0:.6);G.pad.mode=v<.5?'walk':'sprint';for(let i=0;i<m;i++){here();G.run(1);const o=G.pet;if(o){out++;if(!G.SHADE.slips){const y=o.g.position.y;if(Math.abs(y-G.ground(o.g.position.x,o.g.position.z))>.02||!o.g.visible)bad.push([k,i,+y.toFixed(2),o.g.visible])}}else if(!G.SHADE.who)bad.push([k,i,'nobody'])}n++}
      G.pad.id=null;G.pad.x=G.pad.y=0;far=true;for(let i=0;i<200;i++){here();G.run(1)}const o=G.pet;const e=[!!o&&o.g.visible,!!o&&+o.g.position.y.toFixed(2),!!o&&+o.g.scale.x.toFixed(2),G.SHADE.who];f.led=was;return{n,out:+(out/60).toFixed(0),bad:bad.length,first:bad.slice(0,3),end:e,oops:G.TUTOR.oops}}""")
    ok(r['bad']==0 and r['end'][0] and r['end'][1]==0 and r['end'][2]==1 and not r['oops'],str(r))
    print('sent away')
    r=await ev("()=>{const f=G.TOWN.folk.find(p=>p.kind==='woodcutter'),was=f.led,P=G.P.position;let far=false;f.led=()=>{};const go=n=>{for(let i=0;i<n;i++){f.x=P.x+(far?40:5);f.z=P.z;f.v=0;G.run(1)}};go(120);const a=G.SHADE.who;G.summon(null);far=true;go(900);const b=[!!G.pet,G.SHADE.who];G.summon('imp');G.run(10);const c=G.pet&&G.pet.kind;f.led=was;return[a,b,c,G.TUTOR.oops]}")
    ok(r[0]=='brute' and r[1]==[False,None] and r[2]=='imp','in her shadow: %s, sent away: %s, called again: %s'%tuple(r[:3]))
    print('coming home')
    r=await ev("()=>{G.goOut(...G.at(2,-7),.8);G.run(120);const a=G.SHADE.who;G.travel(()=>G.goHome());let dark=true,l=[];for(let i=0;i<60;i++){G.run(1);const t=G.trip;l.push([i,G.room,!!G.pet&&G.pet.g.visible,t?+t.t.toFixed(2):null])}return[a,l.find(q=>q[1]),l.find(q=>q[2])]}") if await ev("typeof G.travel==='function'") else None
    if r:ok(r[2] and r[2][3] is not None and r[2][3]<.40,'it was %s, home at %s, there at %s'%(r[0],r[1],r[2]))
tl.go(page,fn,390,844,.5)
