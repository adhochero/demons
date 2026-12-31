# every plant stands where she can get at it, one thing in every remedy leads to a part of the world of its own, and the next request is always somewhere else. python3 herbs_test.py page.html
import os
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
import os,sys,json;os.environ.setdefault('KNOWS_CH','6');sys.path.insert(0,ROOT+'/tests')
import tl,shots2
page=sys.argv[1];bad=0
def ok(b,t):
    global bad
    bad+=not b;print(('  ok   ' if b else '  !!   ')+str(t),flush=True)
shots2.HOOK=shots2.HOOK.replace("window.G={","window.G={GIFTS,placeAt,RT,F,PLACES,solid,WHERE_:null,",1)
async def fn(pg):
    ev=pg.evaluate
    await ev("()=>{G.TUTOR.tale.jump(21);let n=0;G.sv.ch=0;while(G.sv.ch<11&&n++<400)G.run(1);G.run(60);G.sv.bound=[];G.sv.jobs=[];window.near_=(r,f)=>{let b=null,m=1e9;for(const[n,a,c,R]of G.PLACES){const q=Math.hypot(r-a,f-c)-R;if(q<m){m=q;b=n}}return b}}")
    print('where they grow');r=await ev("()=>G.BAG.nodes.map(n=>[n.k,+n.r.toFixed(1),+n.f.toFixed(1),near_(n.r,n.f)])")
    C={}
    for k,a,b,p in r:C.setdefault(k,{}).setdefault(p,0);C[k][p]+=1
    for k in C:print('       ',k,C[k])
    print('she can walk up to every one of them, and pick it')
    for i,(k,a,b,p) in enumerate(r):
        q=await ev("""([i])=>{const n=G.BAG.nodes[i];G.sv.bag={};for(const m of G.BAG.nodes)if(m.gone<1e11){m.gone=0;if(m.b)m.b.show(true)}G.sv.did=G.sv.did.filter(d=>d!=='burn');if(!(n.k==='fireweed'&&n.r<0))G.sv.did.push('burn');else n.gone=0;let s=null;for(let a=0;a<16&&!s;a++)for(const d of[7,9,5]){const x=n.x+Math.sin(a*.393)*d,z=n.z+Math.cos(a*.393)*d,t={x,z};G.solid(t,.35);if(Math.hypot(t.x-x,t.z-z)<.03&&G.TRAIL.around(x,z,n.x,n.z)){s=[x,z];break}}if(!s)return'no way there';
          for(const d of G.demons)d.dead=1;G.goOut(s[0],s[1],.8);for(let j=0;j<400&&(j<40||!n.b||G.trip);j++){G.run(1);for(const d of G.demons){d.fear=0;d.mad=false}}const near=n.b&&(n.b.v.visible||n.k==='bark');G.draw();
          const c=n.x*G.RT.x+n.z*G.RT.z,[u,v]=G.onScreen(n.x,n.y+n.top*.6,n.z);G.BAG.tap(u,v);let t=0;while(!G.sv.bag[n.k]&&t++<900){G.run(1);G.me.hp=100;for(const d of G.demons){d.fear=0;d.mad=false}}/* two of them can be right behind each other, then it's the other one */const m=G.BAG.nodes.find(m=>m.k===n.k&&m.gone&&Math.hypot(m.x-n.x,m.z-n.z)<1.6)||n;return[near,!!G.sv.bag[n.k],+(t/60).toFixed(1),!m.b.v.visible||n.k==='bark',m.b.l[0].visible]}""",[i])
        two=k in('hazel','moss','bark');good=type(q) is list and q[0] and q[1] and q[2]<9 and q[3] and q[4]==two
        if not good:ok(False,[k,a,b,p,q])
    ok(True,'all %d of them tried'%len(r))
    print('what goes into the remedies');r=await ev("()=>Object.fromEntries(['balm','plaster','rub','ache','sneeze','cough','broth','tea','burn','salve'].map(k=>[k,G.BAG.BOOK[k].need.map(([i,n])=>{const p=G.BAG.best(i,1,[-92,-89])[0];return i+' '+n+' '+(p?near_(p.r,p.f):'?')})]))")
    for k in r:print('       ',k,r[k])
    key=[r[k][0].split(' ',2)[2] for k in('balm','plaster','ache','sneeze','cough','broth','tea')];ok(len(set(key))==7,'every one leads somewhere else: %s'%key)
    print('the burnt spot by the road');r=await ev("()=>{G.sv.did=G.sv.did.filter(d=>d!=='burn');for(const n of G.BAG.nodes)if(n.k==='fireweed')n.gone=0;const a=G.BAG.best('fireweed',1,[-60,-70])[0],f=()=>{const[x,z]=G.at(60,60);G.goOut(x,z,.8);G.run(90)};f();G.sv.did.push('burn');f();const b=G.BAG.best('fireweed',1,[-60,-70])[0];return[near_(a.r,a.f),a.r,near_(b.r,b.f),b.r]}");ok(r[1]<0 and r[3]>0,'once his hand is fine it is only in the Ember fields: %s'%r)
    print('the next request is somewhere else');r=await ev("""()=>{const o=[];for(let z=0;z<40;z++){G.sv.heard=[];G.sv.cures=0;G.sv.jobs=[];const l=[];for(let i=0;i<26;i++){const j=G.JOBS.next(()=>true);if(!j)return'nobody';l.push(G.JOBS.job(j).k);G.sv.heard=[...G.sv.heard.filter(i=>i!==j.i),j.i];G.sv.cures++;G.JOBS.drop(j)}o.push(l)}return o}""")
    print('       ',r[0]);rep=[min((j-i for i in range(len(l)) for j in range(i+1,len(l)) if l[i]==l[j]),default=99) for l in r];ok(min(rep)>=5,'never the same one again right away: at least %d others in between'%(min(rep)-1));ok(all(len(set(l[:8]))>=6 for l in r),'the first eight take her to at least %d different places'%min(len(set(l[:8])) for l in r));ok(all(l[0] in('plaster','sneeze','tea','balm','cough') for l in r),'nothing far away to begin with')
    print('where she has just been comes last');r=await ev("()=>{const a=G.BAG.best('moss',1,[-92,-89])[0],n=G.BAG.nodes.find(n=>n.k==='moss'&&Math.hypot(n.r-a.r,n.f-a.f)<1);return[a.r,a.f]}");print('       ',r)
    ok(not await ev("()=>G.TUTOR.oops.length+G.WILD.oops.length"),'no mistakes');print('all fine' if not bad else '%d not right'%bad)
tl.go(page,fn,390,780,.4)
