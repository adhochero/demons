# the mill, everything that can get in the way of it: while the Spider cleans up, when the seamstress comes, a game saved at every stage, and the same scene at different frame rates.
# (The whole of it, played from the first word to the scarf, is in job_test.py and story_test.py.) python3 mill_test.py page.html
import os
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
import asyncio,os,sys,json
os.environ.setdefault('KNOWS_CH','6') # a normal day, long before the end
sys.path.insert(0,ROOT+'/tests')
import shots2
shots2.HOOK=shots2.HOOK.replace("window.G={","window.G={berserk,HUG,SHADE,TUTOR,get emb(){return emb},TALK,TOWN,LINES,MILL,hero,stunned,upd:update,RT_:RT,F_:F,get now(){return now2},",1)
if 'get pet()' not in shots2.HOOK:shots2.HOOK=shots2.HOOK.replace("window.G={","window.G={get pet(){return pet},",1)
JS=r"""()=>{const P=G.P.position,D=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z);window.Q={P,D,rf:p=>[+(p.x*G.RT_.x+p.z*G.RT_.z).toFixed(1),+(p.x*G.F_.x+p.z*G.F_.z).toFixed(1)],who:k=>G.TOWN.folk.find(p=>p.kind===k),say:()=>document.getElementById('tip').classList.contains('gone')?'':document.getElementById('tip').textContent};
 window.until=(f,s=30,each)=>{let t=0;while(!f()&&t<s){each&&each();G.run(1);t+=1/60}return+t.toFixed(1)};window.run_=(s,dx=8,dz=-8)=>until(()=>false,s,()=>{PLAY.steer(Q.P.x+dx,Q.P.z+dz,true);G.st.v=100});
 /* it lies there, she stands beside it. own: she has one already. Then the slash, and the circle if she wants it */
 window.begin=(own,at=[-43,79])=>{G.goHome();G.MILL.again();G.MILL.set(1);G.sv.bound=own?['spider']:[];G.sv.from={};G.summon(null);G.me.hp=100;G.goOut(...G.at(...at),.8);G.run(30);const d=window.O=G.demons.find(d=>d.kind==='spider'&&d.fear);G.harm(d,9999);G.run(40);const p=d.g.position;Q.P.x=p.x+1.9;Q.P.z=p.z+.6;G.run(3);G.choose(false,d);return d};
 window.take=()=>{until(()=>O.offer,12);G.choose(true,O)};
 window.after=(s=7)=>{G.run(s*60);const M=G.MILL.wheel.parent;return JSON.stringify({state:G.sv.mill,webs:M.children.filter(o=>o.userData.at&&o.visible).length,bound:G.sv.bound,mark:G.TRAIL.mark&&G.TRAIL.mark.n,said:Q.say(),berserk:!!G.berserk[G.MILL.home.i],camera:+G.MILL.s.k.toFixed(2),scarf:G.sv.scarf,'she is':G.TUTOR.crew.seamstress?'here':Q.D(Q.who('seamstress'),Q.P)<12?'near':'in the village',oops:G.TUTOR.oops.length||undefined})};
 /* goes through a talk */
 window.talk=(pick=0,s=20)=>{const l=[];until(()=>G.TALK.talks(),s);let n=0;while(G.TALK.on()&&n++<40){until(()=>{const b=[...document.getElementById('tpick').children];return b.length?b.every(o=>o.classList.contains('in')):!document.getElementById('tmore').hasAttribute('hidden')},14);l.push(document.getElementById('tsay').textContent);const b=[...document.getElementById('tpick').children];if(b.length)b[Math.min(pick,b.length-1)].click();else G.TALK.next();G.run(3)}return l.length+' lines'}}"""
async def edge(pg):
    e=pg.evaluate;await e(open(ROOT+'/tests/play.js').read());await e(JS)
    for name,js in(('all the way, lets it go',"()=>{begin(0);const t=until(()=>G.sv.mill===3,60);return[t+' s',after()]}"),
        ('all the way, circle',"()=>{begin(0);take();const t=until(()=>G.sv.bound.length,60);return[t+' s',after(2)]}"),
        ('she has one already',"()=>{begin(1);const t=until(()=>G.sv.mill===3,60);return[t+' s',after()]}"),
        ('walks off right after the slash',"()=>{begin(0);G.run(60);run_(15);PLAY.stop();return[Q.rf(Q.P),after()]}"),
        ('walks off after the circle',"()=>{begin(0);take();G.run(60);run_(15);PLAY.stop();return[Q.rf(Q.P),after()]}"),
        ('goes home while it cleans up',"()=>{begin(0);take();until(()=>G.sv.mill===2&&G.MILL.busy());G.goHome();G.run(60);const a=[G.sv.mill,G.sv.bound,G.room];G.goOut(...G.at(-43,79),.8);return[a,after()]}"),
        ('knocked out while it cleans up',"()=>{begin(0);take();until(()=>G.MILL.busy());G.me.hp=0;G.me.down=1.8;G.run(300);return[G.sv.mill,G.sv.bound,G.room]}"),
        ('another one attacks meanwhile',"()=>{begin(0);take();until(()=>G.MILL.busy());G.spawn('imp',9,Q.P.x+4,Q.P.z);const d=G.demons[G.demons.length-1];d.mad=true;d.wait=99;G.run(500);d.mad=false;return after()}"),
        ('she is suddenly far away',"()=>{begin(0);until(()=>G.MILL.busy());G.goOut(...G.at(.4,-13),.8);return after()}"),
        ('left lying there, it gets up again',"()=>{G.goHome();G.MILL.again();G.MILL.set(1);G.sv.bound=[];G.goOut(...G.at(-43,79),.8);G.run(30);const d=G.demons.find(d=>d.kind==='spider'&&d.fear);G.harm(d,9999);G.run(20);const[x,z]=G.at(-20,79);Q.P.x=x;Q.P.z=z;G.run(200);return[G.sv.mill,!!d.fear,!!G.berserk[G.MILL.home.i],!!d.stun]}"),
        ('the seamstress comes, all of it',"()=>{begin(0);take();until(()=>G.TUTOR.crew.seamstress,60);const s=G.SHADE.who,p=G.pet&&G.pet.kind;const t=until(()=>G.TALK.talks(),20);const w=G.SHADE.who;return['with her: '+(p||s),'talks after '+t+' s','in her shadow: '+w,talk(1),G.sv.mill,G.sv.scarf,after(9)]}"),
        ('walks away while she comes',"()=>{begin(0);take();until(()=>G.TUTOR.crew.seamstress,60);run_(12,8,8);PLAY.stop();const a=!!G.TUTOR.crew.seamstress;return[a?'still after her':'let her go',after(20)]}"),
        ('leaves the talk, she waits, a tap goes on',"()=>{begin(0);take();until(()=>G.TALK.talks()&&G.TUTOR.crew.seamstress,80);G.run(200);G.TALK.next();G.run(200);const t=()=>document.getElementById('tsay').textContent,a=t();G.TALK.leave();const off=!G.TALK.on();G.run(300);const b=[G.sv.mill,!!G.TUTOR.crew.seamstress,Q.say(),G.TALK.on()];G.TALK.ask(G.TUTOR.crew.seamstress);until(()=>G.TALK.talks(),12);G.run(120);return['left: '+off,b,a===t()?'the same line again':[a,t()],talk(1),G.sv.mill,G.sv.scarf]}"),
        ('leaves the talk, walks off, comes back later',"()=>{begin(0);take();until(()=>G.TALK.talks()&&G.TUTOR.crew.seamstress,80);G.run(60);G.TALK.leave();const a=G.sv.mill;run_(16,8,8);PLAY.stop();G.run(900);const b=[G.sv.mill,!!G.TUTOR.crew.seamstress];const p=Q.who('seamstress');G.goOut(...G.at(.4,-12.5),.8);G.run(400);const q=Q.rf(p);Q.P.x=p.x+1.7;Q.P.z=p.z+.4;G.run(30);G.TALK.ask(p);return[a,b,'now at',q,talk(0),G.sv.mill,G.sv.scarf]}"),
        ('a fight while she comes',"()=>{begin(0);take();until(()=>G.TUTOR.crew.seamstress,60);G.spawn('imp',9,Q.P.x+4,Q.P.z);const d=G.demons[G.demons.length-1];d.fear=1;d.mad=true;d.wait=99;G.run(700);const a=['talks: '+G.TALK.on()];d.mad=false;d.fear=0;until(()=>G.TALK.talks(),30);return[a,talk(0),after()]}"),
        ('goes home while she comes',"()=>{begin(0);take();until(()=>G.TUTOR.crew.seamstress,60);G.run(60);G.goHome();G.run(200);const a=[!!G.TUTOR.crew.seamstress,G.pet&&G.pet.kind,G.sv.mill];G.goOut();G.run(60);return[a,after()]}")):
        r=await e(js);print('%-42s'%name,r if isinstance(r,str) else json.dumps(r,ensure_ascii=False).replace('\\"',''),flush=True)
    print('--- frame rates')
    for fps in(20,30,60,120):print(fps,await e("""fps=>{begin(1);const n=Math.max(1,Math.ceil(60/fps-1e-6)),log=[];let t=0,w=3;const M=G.MILL.wheel.parent.children.filter(o=>o.userData.at);while(t<40&&G.sv.mill<3){for(let i=0;i<n;i++)G.upd(1/fps/n);t+=1/fps;const k=M.filter(o=>o.visible).length;if(k!==w){w=k;log.push(k+' webs at '+t.toFixed(1))}}log.push('silk at '+t.toFixed(1),'wheel '+G.MILL.wheel.rotation.z.toFixed(2));return log.join(', ')}""",fps))
    print('mistakes',await e("[G.WILD.oops,G.TUTOR.oops]"))
async def saved():
    for m in(0,1,2,3,4):
        async def f(pg):
            e=pg.evaluate;await e(JS);print('saved at',m,await e("()=>{G.TUTOR.boot();const k=G.TRAIL.mark&&G.TRAIL.mark.n;G.goOut(...G.at(.4,-9.5),.8);G.run(200);const s=Q.who('seamstress'),p=Q.who('priest'),h=Q.who('hunter');return JSON.stringify({state:G.MILL.state(),scarf:G.sv.scarf,bubbles:[G.LINES.about(p),G.LINES.about(s)],hunter:h.o&&h.o.g.visible?'in the village':'away',atMill:!!G.berserk[G.MILL.home.i],berserk:Object.keys(G.berserk).length,lights:k,says:[(G.LINES.of(p)||[['-']])[0][0],(G.LINES.of(s)||[['-']])[0][0]]})}"))
        await shots2.session(sys.argv[1],f,390,844,.5,init="localStorage.setItem('demons-save',JSON.stringify({bound:['imp'],active:null,mill:%d,scarf:%s,tut:99}))"%(m,"'silk'" if m==4 else 'null'))
asyncio.run(shots2.session(sys.argv[1],edge,390,844,.5));asyncio.run(saved())
