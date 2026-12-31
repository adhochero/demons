# the shepherd's sheep: can the quest be finished whatever she does with the storm devils, and do the sheep really come along. python3 flock_test.py page.html
import os
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
import os,sys,json;os.environ.setdefault('KNOWS_CH','6');sys.path.insert(0,ROOT+'/tests')
import tl,shots2
page=sys.argv[1];bad=0
def ok(b,t):
    global bad
    bad+=not b;print(('  ok   ' if b else '  !!   ')+str(t),flush=True)
shots2.HOOK=shots2.HOOK.replace("window.G={","window.G={HUG,HERD,TOWN,owns,get pet(){return pet},",1)
JS=r"""()=>{const P=G.P.position,H=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z);window.Q={pops:[],
 until(f,s,each){for(let i=0;i<s*60;i++){G.me.hp=100;G.st.v=100;each&&each(i);Q.run(1);if(f())return+(i/60).toFixed(1)}return-1},
 /* one step at a time, and nothing may turn up where she can see it */
 run(n){for(let i=0;i<n;i++){const L=G.HERD.all.filter(b=>b.k==='sheep'),was=L.map(b=>[b.x,b.z]),S=G.demons.filter(d=>d.pack===98&&d.g.visible&&!d.dead),sw=S.map(d=>[d.g.position.x,d.g.position.z]),x=P.x,z=P.z;G.run(1);if(Math.hypot(P.x-x,P.z-z)>1)continue;
   const see=(a,b,h)=>{const[u,v]=G.onScreen(a,h,b);return u>0&&u<innerWidth&&v>0&&v<innerHeight&&Math.hypot(a-P.x,b-P.z)<24};L.forEach((b,i)=>{if(Math.hypot(b.x-was[i][0],b.z-was[i][1])>.6&&(see(b.x,b.z,.5)||see(was[i][0],was[i][1],.5)))Q.pops.push(['sheep',H(b,P).toFixed(1)])});S.forEach((d,i)=>{const p=d.g.position;if(Math.hypot(p.x-sw[i][0],p.z-sw[i][1])>.9&&see(p.x,p.z,.5))Q.pops.push(['storm',H(p,P).toFixed(1)])})}},
 L(){return G.HERD.all.filter(b=>b.k==='sheep').slice(0,9)},sheep(){return Q.L().map(b=>b.tame?'T':b.lost?'L':'-').join('')},
 /* the two of them */
 st(){return G.demons.filter(d=>d.kind==='storm'&&d.pack===98&&d.g.visible&&!d.dead)},wild(){return Q.st().find(d=>d.fear)},calm(){return Q.st().filter(d=>!d.fear&&!d.stun)},
 to(r,f){const[x,z]=G.at(r,f);G.goOut(x,z,.8);G.run(3)},walk(r,f,s,run){const[x,z]=G.at(r,f);for(let i=0;i<s*60;i++){const l=Math.hypot(x-P.x,z-P.z);if(l<.8)break;G.bot.push(x-P.x,z-P.z,!!run);G.st.v=100;G.me.hp=100;Q.run(1)}G.bot.rest()},
 begin(bound,act){G.sv.bound=[...bound];G.TUTOR.tale.jump(6);let n=0;while((G.trip||G.sv.ch!==6)&&n++<900)G.run(1);G.run(60);G.sv.bound=[...bound];G.summon(act||null);G.run(30)},
 two(){for(const[r,f]of[[102,85],[143,84]]){Q.to(r+.8,f+.8);G.run(200)}return Q.sheep()},
 /* down it goes, a good way from the sheep, and the slash */
 beat(){Q.to(118,54);Q.until(()=>!!Q.wild(),6);const d=Q.wild();if(!d)return'no storm';const[x,z]=G.at(121,58);d.g.position.x=x;d.g.position.z=z;d.hp=1;d.mad=true;P.x=x+2;P.z=z+2;G.harm(d,50);Q.until(()=>d.stun>0,5);G.run(20);G.choose(false);G.run(5);window.d_=d;return Math.min(...Q.L().slice(6).map(b=>H(b,P))).toFixed(1)},
 keep(d=d_){const a=Q.until(()=>!!d.offer,16);G.run(20);G.choose(true);return[a,Q.until(()=>G.sv.bound.includes('storm'),14)]},
 /* over to the last three, and then to the shepherd */
 last(){const L=Q.L().slice(6);let i=0;for(;i<60*25&&L.some(b=>b.lost);i++){const b=L[0];G.me.hp=100;G.bot.push(b.x-P.x,b.z-P.z,false);Q.run(1)}G.bot.rest();return Q.sheep()},
 end(){Q.walk(118,62,30);Q.walk(114.2,66,30);const t=Q.until(()=>G.TALK.talks(),30);const n=document.getElementById('tsay').textContent,near=Q.L().filter(b=>H(b,P)<9).length,s=Q.calm().filter(d=>H(d.g.position,P)<9).length;for(let k=0;k<60*40&&!G.sv.did.includes('sheep');k++){G.run(1);if(k%30===0)G.bot.run(.2)}return[t,n,near,s,G.sv.did.includes('sheep')]}}}"""
BOT="("+open(ROOT+'/tests/story_bot.js').read()+")()"
async def fn(pg):
    ev=pg.evaluate
    async def fresh():
        await ev(BOT);await ev(JS)
    async def tail(name):
        r=await ev("()=>[Q.pops.splice(0),G.TUTOR.oops,G.WILD.oops]");ok(r==[[],[],[]],'nobody pops up, no mistakes %s'%r)
    await fresh()
    print('she keeps it before she has walked up to the last three sheep')
    for bound,act in(([],None),(['imp'],'imp')):
        r=await ev("([b,a])=>{Q.begin(b,a);return[Q.two(),Q.beat(),Q.keep(),Q.sheep(),Q.last(),Q.until(()=>Q.calm().some(d=>d.mind.busy===4),12),Q.end()]}",[bound,act])
        ok(r[0]=='TTTTTTLLL' and float(r[1])>4 and r[2][1]>=0 and r[3]=='TTTTTTLLL' and r[4]=='TTTTTTTTT' and r[5]>=0 and 'ten!' in r[6][1] and r[6][2]==9 and r[6][3]==1 and r[6][4],r);await tail('')
    print('she lets it go: both of them come along');r=await ev("()=>{Q.begin(['imp'],'imp');return[Q.two(),Q.beat(),Q.until(()=>false,24),Q.last(),Q.until(()=>Q.calm().filter(d=>d.mind.busy===4).length>1,16),Q.end()]}");ok('eleven!' in r[5][1] and r[5][2]==9 and r[5][3]==2 and r[5][4],r);await tail('')
    print('she hugs the one that comes along, and keeps that one');r=await ev("()=>{Q.begin(['imp'],'imp');const a=[Q.two(),Q.beat(),Q.until(()=>false,24),Q.last(),Q.until(()=>Q.calm().some(d=>d.mind.busy===4),16)];const d=Q.calm().sort((a,b)=>Math.hypot(a.g.position.x-G.P.position.x,a.g.position.z-G.P.position.z)-Math.hypot(b.g.position.x-G.P.position.x,b.g.position.z-G.P.position.z))[0];return[...a,G.HUG.ask(d,'wild'),Q.keep(d),Q.until(()=>Q.calm().some(d=>d.mind.busy===4),16),Q.end()]}");ok(r[5] and r[6][1]>=0 and r[7]>=0 and 'ten!' in r[8][1] and r[8][3]==1 and r[8][4],r);await tail('')
    print('she has had one like it for a long time');r=await ev("()=>{Q.begin(['imp','storm'],'storm');return[Q.two(),Q.beat(),Q.until(()=>false,8),Q.last(),Q.until(()=>Q.calm().some(d=>d.mind.busy===4),16),Q.end()]}");ok(r[5][2]==9 and r[5][3]>=1 and r[5][4],r);await tail('')
    print('the other one doesn’t ask her before the first one is calm');r=await ev("()=>{Q.begin(['imp'],'imp');Q.to(127.3,34);Q.until(()=>Q.st().length>1,5);const d=Q.calm()[0];return[!!d,!!Q.wild(),d&&!!d.mind.h.keeps_,Q.st().map(o=>[o.fear,+Math.hypot(o.g.position.x-G.P.position.x,o.g.position.z-G.P.position.z).toFixed(1)])]}");ok(r[0] and r[1] and r[2],r)
    print('she goes down, and they find her')
    r=await ev("()=>{Q.begin(['imp'],'imp');const a=Q.two();Q.to(118,54);Q.until(()=>!!Q.wild(),6);const d=Q.wild(),P=G.P.position;let i=0;for(;i<60*60&&!G.me.down;i++){const x=d.g.position.x-P.x,z=d.g.position.z-P.z;if(Math.hypot(x,z)>3)G.bot.push(x,z,false);else G.bot.rest();G.me.hp=Math.min(G.me.hp,8);G.run(1)}G.bot.rest();for(let k=0;k<60*40&&(G.me.down||G.trip||G.TALK.on()||G.TUTOR.tale.acts);k++){G.run(1);if(G.TALK.on()&&k%40===0)G.bot.run(.2)}G.bot.rest();const t=Q.until(()=>Q.L().slice(0,6).every(b=>Math.hypot(b.x-P.x,b.z-P.z)<12),14);return[a,t,Q.beat(),Q.keep(),Q.last(),Q.end()]}");ok(0<=r[1]<12 and r[5][2]==9 and r[5][4],r);await tail('')
    print('she goes home in between, and runs off');r=await ev("()=>{Q.begin(['imp'],'imp');const a=Q.two();G.goHome();G.run(300);G.goOut();const t=Q.until(()=>Q.L().slice(0,6).every(b=>Math.hypot(b.x-G.P.position.x,b.z-G.P.position.z)<14),14);Q.walk(-60,-94,14,true);const far=Q.L().slice(0,6).map(b=>+Math.hypot(b.x-G.P.position.x,b.z-G.P.position.z).toFixed(1));return[a,t,far]}");ok(0<=r[1]<12 and max(r[2])<24,r);await tail('')
    print('the page is closed after she has kept it');await ev("()=>{Q.begin(['imp'],'imp');Q.two();Q.beat();Q.keep();G.run(60)}");await pg.reload();await pg.wait_for_function("window.G&&G.P");await fresh()
    r=await ev("()=>{G.run(200);return[G.sv.bound,G.sv.did.includes('cloud'),Q.two(),(Q.to(118,54),Q.until(()=>Q.calm().length===1,8)),!!Q.wild(),Q.last(),Q.until(()=>Q.calm().some(d=>d.mind.busy===4),16),Q.end()]}");ok(r[0]==['imp','storm'] and r[1] and r[3]>=0 and not r[4] and r[5]=='TTTTTTTTT' and r[6]>=0 and 'ten!' in r[7][1] and r[7][4],r);await tail('')
    r=await ev("()=>{const L=Q.L();Q.to(0,-9);G.run(120);return[L.filter(b=>b.tame||b.lost).length,G.TUTOR.crew.shepherd?1:0,G.demons.filter(d=>d.pack===98&&d.g.visible&&!d.dead).length]}");ok(r[0]==0 and r[2]==0,'afterwards everybody is back where they belong: %s'%r)
    print('all fine' if not bad else '%d not right'%bad)
tl.go(page,fn,390,780,.4)
