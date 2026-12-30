# the first day for somebody who does what they're told, and for somebody who doesn't: walks off at the dock, closes every talk, goes the other way on the way home. python3 start_test.py page.html [normal walk shut home]
import os
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
import sys,asyncio,json;sys.path.insert(0,ROOT+'/tests')
import tl,begin_test as B,shots2
page=sys.argv[1];what=sys.argv[2:] or ['normal','walk','shut','home'];bad=0
def ok(b,t):
    global bad
    bad+=not b;print(('  ok   ' if b else '  !!   ')+str(t),flush=True)
SPELLS=['Pull it','Flick','Tap it to lock','Swipe up','Swipe down','Swipe left','Swipe right']
async def finish(ev,part=99,n=40):
    for k in range(n):
        if not await ev("p=>{ME.auto({max:20,stop:()=>!G.TUTOR.on||G.TUTOR.part>=p});return G.TUTOR.on&&G.TUTOR.part<p}",part):return True
    return False
async def log(ev,show=True):
    l=await ev("()=>ME.L.splice(0)");o=await ev("()=>G.TUTOR.oops.splice(0)")
    if show:
        for q in l:print('       ',q)
    for q in o:print('   OOPS',q[:700])
    return l,o
def order(l):
    t=[q.split(' TIP: ')[1] for q in l if ' TIP: ' in q];o=[]
    for q in t:
        for s in SPELLS:
            if q.startswith(s) and s not in o:o.append(s)
    return o
async def fn(pg):
    ev=pg.evaluate
    if 'normal' in what:
        print('does what the hints say');await B.start(pg,0);r=await finish(ev);l,o=await log(ev);e=await ev("[G.sv.ch,G.sv.know,ME.t,G.sv.bound]");ok(r and not o and e[0]==1,'to the end of the first day in %.0f s: %s'%(e[2],e[1]));ok(order(l)==SPELLS,'run, roll, lock on, and all four spells in order: %s'%order(l));ok(not any('GAVE UP' in q or 'STUCK' in q for q in l),'nowhere stuck')
    if 'walk' in what:
        for name,(r_,f_) in {'past her and into the meadow':(20,-60),'along the shore, to the left':(-60,-124),'along the shore, to the right':(150,-122),'up the road, without a word':(43,-104)}.items():
            print('walks off,',name);await B.start(pg,0)
            r=await ev("""([r,f])=>{const T=G.TUTOR,P=G.P.position,q=G.at(r,f),g={x:q[0],z:q[1]},E=()=>T.crew.farmer,gap=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z),o={};ME.until(()=>T.part===1&&!T.holds,20);ME.until(()=>!T.no('stick'),5);
              /* first straight up the dock, so nobody falls into the water */const up=G.at(53.4,-127.5);ME.until(()=>gap(P,{x:up[0],z:up[1]})<1.2||G.TALK.on(),30,()=>ME.thumb({x:up[0],z:up[1]},50));
              const t0=ME.t;let far=0;ME.until(()=>G.TALK.talks(),40,()=>{far=Math.max(far,gap(P,E()));ME.thumb(g,50)});ME.off();o.caught=+(ME.t-t0).toFixed(1);o.far=+far.toFixed(1);o.said=document.getElementById('tsay').textContent;o.at=G.rf_(P.x,P.z);
              ME.talk();ME.until(()=>T.part===2,5);const t1=ME.t;/* and on she goes, wherever she likes */let best=1e9,w=0;ME.until(()=>T.part===3,75,()=>{if(T.holds||G.TALK.on())ME.off();else{const d=gap(P,g);if(d<best-.05){best=d;w=0}else if(++w>50){/* something is in the way */const a=G.at(r+Math.sin(ME.t)*50,f+Math.cos(ME.t)*50);ME.thumb({x:a[0],z:a[1]},50);return}ME.thumb(g,50)}});ME.off();o.attack=+(ME.t-t1).toFixed(1);o.part=T.part;o.where=G.rf_(P.x,P.z);o.off=+T.me.d.toFixed(1);o.farmer=+gap(E(),P).toFixed(1);return o}""",[r_,f_])
            print('       ',r);l,o=await log(ev,0);ok(r['said'].startswith('You must be') and r['caught']<14,'she catches up after %s s, you got %s m away'%(r['caught'],r['far']));ok(r['part']==3 and r['attack']<60 and r['farmer']<20,'and it happens there, too: after %s s, %s m off the road, she is %s m away'%(r['attack'],r['off'],r['farmer']))
            e=await finish(ev);l2,o2=await log(ev,0);l=l+l2;s=await ev("[G.sv.ch,G.TUTOR.part,G.TUTOR.on]");ok(e and s[0]==1 and not o and not o2 and order(l)==SPELLS,'and on to the end of the day: %s %s %s'%(s,order(l),[q for q in l if 'GAVE' in q or 'STUCK' in q]))
    if 'shut' in what:
        print('closes every talk');await B.start(pg,0)
        r=await ev("""()=>{const T=G.TUTOR,P=G.P.position,q=G.at(-60,-100),g={x:q[0],z:q[1]},o={shut:0};ME.until(()=>T.part===1&&!T.holds,20);const up=G.at(53.4,-127.5);ME.until(()=>Math.hypot(P.x-up[0],P.z-up[1])<1.2,30,()=>ME.thumb({x:up[0],z:up[1]},50));
          ME.until(()=>T.part>=3,120,()=>{if(G.TALK.talks()){ME.off();if(!o.w)o.w=ME.t;if(ME.t-o.w>.8){o.w=0;o.shut++;document.getElementById('tshut').click()}}else if(T.holds||G.TALK.on())ME.off();else ME.thumb(g,50)});ME.off();o.part=T.part;o.t=ME.t;return o}""")
        l,o=await log(ev);ok(r['part']==3 and r['shut']<4,'it goes on anyway: %s'%r);e=await finish(ev);s=await ev("[G.sv.ch,G.TUTOR.on]");l,o2=await log(ev,0);ok(e and s==[1,False] and not o and not o2,'to the end of the day: %s'%s)
    if 'home' in what:
        print('on the way home, but not where they want to go');await B.start(pg,0);await finish(ev,6);await log(ev,0)
        r=await ev("""()=>{const T=G.TUTOR,P=G.P.position,o={};ME.until(()=>!G.trip&&!T.holds,10);ME.auto({max:16,stop:()=>T.part!==6});const q=G.at(30,-45),g={x:q[0],z:q[1]},t=ME.t;ME.until(()=>T.part!==6,70,()=>{if(T.holds||G.TALK.on())ME.off();else{const a=Math.hypot(P.x-g.x,P.z-g.z)>4?g:{x:P.x+Math.sin(ME.t*.4)*9,z:P.z+Math.cos(ME.t*.4)*9};ME.thumb(a,50)}});ME.off();const E=T.crew.farmer;o.where=G.rf_(P.x,P.z);o.off=+T.me.d.toFixed(1);o.farmer=+Math.hypot(E.x-P.x,E.z-P.z).toFixed(1);o.part=T.part;return o}""")
        print('       ',r);l,o=await log(ev);ok(any('We can go this way, too' in q for q in l),'they come along');e=await finish(ev);l,o2=await log(ev,0);s=await ev("[G.sv.ch,G.TUTOR.on,ME.t]");ok(e and s[:2]==[1,False] and not o and not o2,'and home from there: %s %s'%(s,[q for q in l if 'GAVE' in q or 'STUCK' in q]))
    print('all fine' if not bad else '%d not right'%bad)
asyncio.run(shots2.session(page,fn,390,844,.5,True,"localStorage.clear()"))
