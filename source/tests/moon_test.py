# the little girl and her flower: she asks for it, it's closed by day, and at night she's gone and you know where. And then the priest has locked himself in. python3 moon_test.py page.html
import os
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
import os,sys,json;os.environ.setdefault('KNOWS_CH','6');sys.path.insert(0,ROOT+'/tests')
import tl,shots2
page=sys.argv[1];bad=0
def ok(b,t):
    global bad
    bad+=not b;print(('  ok   ' if b else '  !!   ')+str(t),flush=True)
shots2.HOOK=shots2.HOOK.replace("window.G={","window.G={NOTES,scene,",1)
JS="""()=>{window.$=i=>document.getElementById(i);window.Q={log:[],
 say(){const t=$('tip').classList.contains('gone')?'':$('tip').textContent,s=$('shout');const b=s.hidden||s.classList.contains('off')?'':s.textContent;for(const q of[t,b])if(q&&Q.log[Q.log.length-1]!==q&&!Q.log.slice(-4).includes(q))Q.log.push(q)},
 run(n,f){for(let i=0;i<n;i++){G.me.hp=100;G.st.v=100;G.run(1);Q.say();if(f&&f())return i}return-1},
 /* taps through whatever somebody says. pick: which answer */talk(pick=0,m=60){let k=0;const o=[];while(G.TALK.on()&&k++<m){let j=0;while(j++<900&&G.TALK.on()){G.run(1);if(G.TALK.talks()&&(!$('tmore').hasAttribute('hidden')||$('tpick').querySelector('.call.in')&&[...$('tpick').children].every(b=>b.classList.contains('in'))))break}if(!G.TALK.on())break;o.push($('tsay').textContent);const b=[...$('tpick').children];if(b.length)(b[pick]||b[0]).click();else $('tpaper').click();G.run(2)}return o},
 to(r,f){const[x,z]=G.at(r,f);G.goOut(x,z,.8);G.run(4)},
 begin(ch6){G.TUTOR.tale.jump(8);let n=0;G.sv.ch=-1;while(G.sv.ch!==6&&n++<400)G.run(1);for(const d of['people','mass','sheepAsk','sheep','burnAsk','burn','bakerTold','hand'])if(!G.sv.did.includes(d))G.sv.did.push(d);G.MILL.set(4);G.JOBS.s.rest=1e9;Q.log.length=0},
 did:k=>G.sv.did.includes(k),dark(){return G.demons.find(d=>d.kind==='dark'&&d.pack===98&&!d.dead)},
 sprites(){let n=0;G.scene.traverse(o=>{if(o.isSprite&&o.visible&&o.renderOrder===8)n++});return n}}}"""
BOT="("+open(ROOT+'/tests/story_bot.js').read()+")()"
async def fn(pg):
    ev=pg.evaluate;await ev(JS)
    print('she asks for it')
    for pick,end in((0,'what he said'),(1,'Hm')):
        r=await ev("p=>{Q.begin();Q.to(3,-6);const t=Q.run(60*30,()=>G.TALK.talks());const l=Q.talk(p);Q.run(200);return[t,l,Q.did('wish'),G.NOTES.all().map(o=>o.t+': '+o.s)]}",pick)
        ok(r[0]>=0 and len(r[1])>=6 and end in r[1][-1] and r[2] and any('standing stones' in n for n in r[3]),r)
    r=await ev("()=>{Q.begin();G.goHome();const a=Q.run(60*12,()=>G.TALK.on());G.goOut();const b=Q.run(60*30,()=>G.TALK.talks());return[a,b,G.TALK.partner&&G.TALK.partner.kind,Q.talk(0).length,Q.did('wish')]}");ok(r[0]<0 and r[1]>=0 and r[2]=='girl' and r[4],'not while she is at home, but in front of the house: %s'%r)
    r=await ev("()=>{Q.begin();Q.to(-120,150);const a=Q.run(60*10,()=>G.TALK.on());Q.to(3,-6);const b=Q.run(60*30,()=>G.TALK.talks());G.TALK.stop();Q.run(30);const n=Q.did('wish');const c=Q.run(60*30,()=>G.TALK.talks());const l=Q.talk(0).length;Q.run(120);return[a,b,n,c,l,Q.did('wish')]}");ok(r[0]<0 and r[1]>=0 and not r[2] and r[3]>=0 and r[5],'not out in the woods, and if you walk off she tries again: %s'%r)
    print('by day they are closed');r=await ev("()=>{Q.begin();G.sv.did.push('wish');G.sv.cures=0;Q.run(60);const a=Q.sprites();Q.to(-186,200);Q.log.length=0;Q.run(60*9);const n=G.NOTES.all().find(o=>/glows/.test(o.t));return[Q.did('buds'),Q.log,a,Q.sprites(),n&&n.s,n&&n.go()]}");ok(r[0] and any('only open at night' in q for q in r[1]) and r[2]==r[3] and 'only opens at night' in r[4] and r[5] is None,r)
    print('the evening');r=await ev("()=>{G.TUTOR.tale.jump(9);let n=0;G.sv.ch=-1;while(G.sv.ch!==7&&n++<400)G.run(1);Q.log.length=0;Q.to(.4,-9);Q.run(60*50,()=>Q.did('missing')&&/know where/.test(Q.log.join()));return[Q.log,G.TRAIL.mark&&G.TRAIL.mark.n,G.NOTES.all().map(o=>o.s)]}");ok(any('flower' in q for q in r[0]) and any('Her bed is empty' in q for q in r[0]),r)
    r=await ev("()=>{Q.run(300);return[G.TRAIL.mark&&G.TRAIL.mark.n,G.NOTES.all().map(o=>o.t+': '+o.s)]}");ok(r[0]=='the deep forest',r)
    print('and she closes the page in between');s=await ev("()=>JSON.stringify(G.sv)")
    print('at the stones');r=await ev("()=>{G.TUTOR.tale.jump(11);let n=0;G.sv.ch=-1;while(G.sv.ch!==7&&n++<400)G.run(1);Q.log.length=0;const a=Q.sprites();Q.to(-186,197);Q.run(140);const b=Q.sprites(),d=Q.dark();for(let k=0;k<9&&d.fear>0;k++){if(!d.stun){const p=d.g.position;G.P.position.x=p.x+2;G.P.position.z=p.z+1.5;d.hp=1;d.mad=true;G.harm(d,50)}Q.run(300,()=>d.stun>0);Q.run(25);G.choose(false);Q.run(90,()=>!d.fear)}const t=Q.run(60*40,()=>G.TALK.talks());const l=Q.talk(1);const x=Q.run(60*60,()=>Q.did('girl'));Q.run(300);return[a,b,t,l,x,Q.log,Q.sprites(),G.sv.ch,G.EVE.k]}")
    ok(r[1]-r[0]==10 and r[2]>=0 and any('glow even more' in q for q in r[3]) and r[4]>=0 and any('always said that, too' in q for q in r[5]) and r[6]<=r[0]+1 and r[7]==8,r)
    r=await ev("()=>{let n=0;G.TOWN.folk.find(p=>p.kind==='girl').o.g.traverse(o=>{if(o.isMesh&&o.geometry.attributes.position.count<900&&Math.abs(o.parent.position.z-.30)<1e-6&&Math.abs(o.parent.position.y-.36)<1e-6)n++});return n}");ok(r==0,'she has put the flower away: %s'%r)
    print('he has locked himself in');r=await ev("()=>{G.JOBS.s.rest=1e9;Q.log.length=0;const D=G.NAVE.DOOR,a=G.NOTES.all().map(o=>o.t+': '+o.s);Q.to(D.or,D.of);const[x,z]=G.at(D.r,D.f);for(let i=0;i<400;i++){G.bot.push(x-G.P.position.x,z-G.P.position.z,false);G.me.hp=100;G.run(1);Q.say()}G.bot.rest();const p=G.TOWN.folk.find(p=>p.kind==='priest');return[a,Q.log,Q.did('pace'),G.NAVE.in,G.NOTES.all().map(o=>o.t+': '+o.s),p.x>9e3||!p.o.g.visible]}")
    ok(any('pale' in q for q in r[0]) and any('walking up and down' in q for q in r[1]) and r[2] and not r[3] and any('locked himself in' in q for q in r[4]),r);ok(r[5],'and he is not out on the square')
    r=await ev("()=>{G.sv.cures=9;for(const d of['marshAsk','shed','marsh'])if(!G.sv.did.includes(d))G.sv.did.push(d);G.TUTOR.tale.halt();Q.run(30);Q.log.length=0;Q.to(3,-6);const t=Q.run(60*40,()=>G.TALK.talks());const l=Q.talk(0);Q.run(60);const D=G.NAVE.DOOR;Q.to(D.or,D.of);const[x,z]=G.at(D.r,D.f);let i=0;for(;i<600&&!G.NAVE.in;i++){G.bot.push(x-G.P.position.x,z-G.P.position.z,false);G.run(1)}G.bot.rest();return[t,l,Q.did('sent'),G.NAVE.in]}");ok(r[0]>=0 and 'wants to see you' in r[1][0] and r[2] and r[3],r)
    ok(not await ev("()=>G.TUTOR.oops.length+G.WILD.oops.length"),'no mistakes %s'%await ev("()=>G.TUTOR.oops.slice(0,1).map(t=>t.slice(0,300))"));print('all fine' if not bad else '%d not right'%bad)
async def start(pg):
    await pg.evaluate(BOT);await fn(pg)
tl.go(page,start,390,780,.4)
