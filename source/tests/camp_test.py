# she goes down out there: does she wake up by the hunter's fire, does what she picked wait for her, and is everybody back where they belong afterwards? python3 camp_test.py page.html
import os
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
import os;os.environ.setdefault('KNOWS_CH','6')
import sys,json,asyncio;sys.path.insert(0,ROOT+'/tests')
import tl,shots2
page=sys.argv[1]
JS="""()=>{const P=G.P.position,D=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z);window.V={
 put(r,f){const[x,z]=G.at(r,f);G.goOut(x,z,.8);G.run(20)},
 pick(n){const l=[];for(let i=0;i<n;i++){const q=G.BAG.round.filter(n=>!n.gone&&n.k!=='lost')[0];if(!q)break;P.x=q.x+.5;P.z=q.z;G.run(12);const[a,b]=G.onScreen(q.x,(q.y||0)+q.top*.6,q.z);G.BAG.tap(a,b);G.run(110);l.push(q.k)}return l.length},
 down(){G.me.hp=0;G.me.down=1.8;G.run(1)},
 /* until she can walk again. Taps through whatever he says */
 wake(){let t=0,talk=0;for(;t<40;t+=.1){G.run(6);if(G.TALK.on()&&(talk++%4)===3){const b=document.querySelector('#tpick .call.in');if(b)b.click();else{G.TALK.next()}}if(t>3&&!G.TUTOR.tale.acts&&!G.TALK.on()&&!G.me.down&&G.TUTOR.tale.lies===0)break}return+t.toFixed(1)},
 at(){const q=G.at(...G.TUTOR.tale.FIRE);return{room:G.room,fire:+D(P,{x:q[0],z:q[1]}).toFixed(1),hp:G.me.hp,spot:G.sv.fire}},
 man(){const p=G.TOWN.folk.find(p=>p.kind==='hunter'),o=p.o;return{led:!!p.led,sits:!!p.sits,legs:o.legs.every(l=>l.visible),boots:!!p.boots&&p.boots.visible,spear:o.gear.parent===o.arms[1]?'in his hand':o.gear.parent===G.scene?'in the ground':'?',up:+o.up.position.y.toFixed(2),near:+D(p,P).toFixed(1)}},
 sum(l){const s={};for(const b of l)for(const k in b)s[k]=(s[k]||0)+b[k];return Object.entries(s).sort().map(e=>e.join(' ')).join(', ')},
 all(){return V.sum([G.sv.bag,...G.sv.lost.map(o=>o.bag)])},
 back(){const n=G.BAG.lost[G.BAG.lost.length-1];if(!n)return null;G.goOut(n.x+1.6,n.z+1.6,.8);G.run(30);const q=G.BAG.round.find(o=>o===n);if(!q)return'not there';const[a,b]=G.onScreen(n.x,(n.y||0)+n.top*.6,n.z);G.BAG.tap(a,b);G.run(150);return G.sv.lost.length}}}"""
ok=lambda b,t:print(('  ok   ' if b else '  !!   ')+t,flush=True)
async def one(pg):
    ev=pg.evaluate;await ev(JS)
    print('in the meadow, with a familiar and a remedy in her bag');await ev("()=>{G.sv.bound=['imp'];G.sv.bag={salve:1};V.put(100,60);G.summon('imp');G.run(40)}")
    a=await ev("()=>[V.pick(3),V.all(),!!G.pet]");print('      picked:',a)
    r=await ev("()=>{V.down();G.run(120);const h=V.man(),t=V.wake();return[t,V.at(),h,G.sv.bag,G.sv.lost,V.all(),G.pet?1:0,G.SHADE.who,G.sv.camp,G.TUTOR.oops]}")
    ok(r[1]['fire']<2 and not r[1]['room'],'wakes up by the fire after %.1f s, health %d'%(r[0],r[1]['hp']));ok(r[2]['sits'] and r[2]['boots'] and not r[2]['legs'] and r[2]['spear']=='in the ground','he sits there: '+str(r[2]));ok(r[3]=={'salve':1} and len(r[4])==1,'the salve is still in her bag, the rest is out there: '+json.dumps(r[4]));ok(r[5]==a[1],'nothing is gone: '+r[5]);ok(r[6]==0 and r[7]=='imp','her familiar is in her shadow');ok(not r[9],'no mistakes '+str(r[9])[:300])
    r=await ev("()=>{const m0=V.man();const[x,z]=G.at(-60,40);for(let i=0;i<900;i++){P0=G.P.position;const d=Math.hypot(x-P0.x,z-P0.z);if(d>1){P0.x+=(x-P0.x)/d*.12;P0.z+=(z-P0.z)/d*.12}G.run(1)}return[m0,V.man(),G.EVE.k,G.TUTOR.tale.lies]}".replace('P0=','window.P0='))
    ok(not r[1]['led'] and r[1]['legs'] and not r[1]['boots'] and r[1]['spear']=='in his hand' and r[1]['near']>50,'she has left, and he is back on his feet: '+str(r[1]));ok(r[2]<.8,'it gets light again: %.2f'%r[2])
    r=await ev("()=>[V.back(),V.all(),G.sv.bag,G.TRAIL.mark&&G.TRAIL.mark.n]");ok(r[0]==0 and r[1]==a[1],'back for it: '+str(r))
    print('again and again, in different places');tot=await ev("()=>{let n=0;for(const[r,f]of[[100,60],[110,72],[104,64],[-119,-8],[-150,150],[30,120],[60,80],[120,90],[-40,110]]){V.put(r,f);n+=V.pick(3);const b=V.all();V.down();V.wake();if(V.all()!==b)return['lost something',b,V.all()]}return[n,G.sv.lost.length,V.all(),G.sv.camp,G.TUTOR.oops]}");ok(tot[0]!='lost something' and tot[1]<=6,'%s bundles, everything still there: %s'%(tot[1],tot[2]))
    r=await ev("()=>{const b=V.all();for(let i=0;i<9&&G.sv.lost.length;i++)V.back();return[G.sv.lost.length,V.sum([G.sv.bag]),b,G.TUTOR.oops]}");ok(r[0]==0 and r[1]==r[2],'all of them picked up again: '+r[1]);ok(not r[3],'no mistakes '+str(r[3])[:300])
    print('nothing picked');r=await ev("()=>{G.goHome();G.run(30);V.put(100,60);V.down();const t=V.wake();return[t,V.at(),G.sv.lost.length,G.TUTOR.oops]}");ok(r[1]['fire']<2 and r[2]==0,'wakes up after %.1f s, nothing lies out there'%r[0])
    print('two at the same place');r=await ev("()=>{G.goHome();G.run(30);V.put(100,60);V.pick(2);V.down();V.wake();const n=G.BAG.lost[0];G.goOut(n.x+.6,n.z,.8);G.run(20);V.pick(0);G.sv.bag={};const k=G.BAG.round.filter(q=>!q.gone&&q.k!=='lost')[0];if(k){const p=G.P.position;p.x=k.x+.5;p.z=k.z;G.run(12);const[a,b]=G.onScreen(k.x,(k.y||0)+k.top*.6,k.z);G.BAG.tap(a,b);G.run(110)}G.P.position.x=n.x+.5;G.P.position.z=n.z;G.run(2);V.down();V.wake();return[G.sv.lost.length,V.all()]}");ok(r[0]==1,'they are one: '+str(r))
    print('closed in between');await ev("()=>{G.sv.lost=[{x:G.at(100,60)[0],z:G.at(100,60)[1],bag:{redcap:3,lavender:2}}];V.put(-137,97);G.run(200)}")
    await pg.evaluate("()=>{const o=JSON.parse(localStorage.getItem('demons-save'));o.lost=G.sv.lost;o.camp=3;localStorage.setItem('demons-save',JSON.stringify(o))}")
async def fn(pg):
    await one(pg);await pg.reload();await pg.wait_for_timeout(1500)
    ev=pg.evaluate;await ev(JS);r=await ev("()=>{V.put(-60,40);return[G.sv.lost.length,G.sv.camp,V.back(),G.sv.bag,G.TUTOR.oops]}");ok(r[0]==1 and r[1]==3 and r[2]==0 and r[3].get('redcap')==3,'opened again: '+str(r))
    print('in the story')
    for i,name,where in((4,'the farmer’s knees',None),(6,'the shepherd’s sheep',None),(11,'The Dark at the standing stones',(-181,196)),(15,'the old ruin',(148,247))):
        r=await ev("""([i,w])=>{G.TUTOR.tale.jump(i);G.run(240);if(w)V.put(...w);G.run(120);const ch=G.sv.ch,did=G.sv.did.join(),aim=JSON.stringify(G.TUTOR.tale.aim);V.down();const t=V.wake();G.run(60);const a=V.at();G.run(240);return[t,a,ch,G.sv.ch,did===G.sv.did.join(),aim,JSON.stringify(G.TUTOR.tale.aim),G.TRAIL.mark&&G.TRAIL.mark.n,G.TUTOR.oops]}""",[i,list(where) if where else None])
        ok(r[1]['fire']<3 and r[2]==r[3] and not r[8],'%s: %.1f s, chapter %s, it goes on with %s, the lights lead to %s %s'%(name,r[0],r[3],r[6],r[7],str(r[8])[:300]))
    r=await ev("""()=>{G.TUTOR.tale.jump(20);G.run(240);const d=G.demons.find(d=>d.kind==='fallen');V.down();G.run(200);const p=G.P.position;return[!!d,G.me.hp,G.me.down,G.demons.includes(d),+Math.hypot(p.x-G.at(-89,-90)[0],p.z-G.at(-89,-90)[1]).toFixed(1),G.sv.camp]}""");ok(r[0] and r[1]==100 and r[4]<12,'the angel: she gets up right there '+str(r))
tl.go(page,fn,390,844,.5)
