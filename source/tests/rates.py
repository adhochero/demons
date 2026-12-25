# the same actions at different frame rates. python3 rates.py page.html out.json
import os
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
import asyncio,sys,json
sys.path.insert(0,ROOT+'/tests')
import shots2
shots2.HOOK=shots2.HOOK.replace("window.G={","window.G={step:dt=>{const n=typeof stepsIn===\"undefined\"?1:stepsIn(dt);for(let i=1;i<=n;i++)update(dt/n,i===n?dt:null)},get dg(){return dg},get wisps(){return wisps},floats,puffs,get camT_(){return camT},get cool(){return cool},shoot,harm_:harm,snag,turn_:turn,pets,shock,WISP:()=>wisps.length,",1)
JS=r"""()=>{
 const K=.70711;
 /* a steady rate, or one that stutters: mostly quick with slow ones in between */
 const J=[1/60,1/60,1/24,1/60,1/30,1/60,1/60,1/20,1/40,1/60,1/90,1/30];
 window.CLOCK=f=>{let i=0;return()=>typeof f==='number'?1/f:J[i++%J.length]};
 let next=CLOCK(60);window.SET=f=>{next=CLOCK(f)};
 /* runs for some seconds; each(t) may stop it by returning something. The last step is cut so everything ends at the same moment */
 window.RUN=(secs,each)=>{let t=0;/* the thumb is down before the first step */if(each&&/HOLD/.test(each))each(0,0);while(t<secs-1e-6){const d=Math.min(next(),secs-t);G.step(d);t+=d;const r=each&&each(t,d);if(r)return t}return t};
 /* a long, open straight in the country */
 const ok=(x,z)=>{const v={x,y:0,z};G.art.bump(v,.8);return Math.hypot(v.x-x,v.z-z)<1e-6&&G.art.lift(x,z)<=.01};
 window.LINE=(()=>{for(let r=60;r<175;r+=3)for(let f=40;f<240;f+=3)for(let k=0;k<8;k++){const a=k*.7854,[x,z]=G.at(r,f);let l=0;while(l<34&&ok(x+Math.sin(a)*l,z+Math.cos(a)*l))l+=.5;if(l>=34)return{x,z,a,r,f}}return null})();
 window.PLACE=(l=0,s=0)=>{G.goOut(LINE.x+Math.sin(LINE.a)*l+Math.cos(LINE.a)*s,LINE.z+Math.cos(LINE.a)*l-Math.sin(LINE.a)*s,LINE.a);G.me.hp=G.me.mp=100;G.st.v=100;G.st.wait=0;G.sv.bound=[];PLAY.stop();};
 /* only her: the wild ones are sent away */
 window.ALONE=()=>{for(const g of G.packs){g.x0=g.x0===undefined?g.x:g.x0}};
 window.HOLD=(fast)=>{const p=G.P.position;PLAY.steer(p.x+Math.sin(LINE.a)*50,p.z+Math.cos(LINE.a)*50,fast)};
 window.ALONG=()=>{const p=G.P.position;return(p.x-LINE.x)*Math.sin(LINE.a)+(p.z-LINE.z)*Math.cos(LINE.a)};
 G.goHome();G.packs.splice(0);G.haunts.splice(0);G.goOut(LINE.x,LINE.z,LINE.a);return[LINE,G.demons.length]}"""
T={}
T['walk 3 s, then let go']="()=>{PLACE();const a=ALONG();RUN(3,()=>{HOLD(false)});const b=ALONG();PLAY.stop();RUN(1);return{'distance (m)':b-a,'slides on (m)':ALONG()-b}}"
T['run 3 s, then let go']="()=>{PLACE();const a=ALONG();RUN(3,()=>{HOLD(true)});const b=ALONG(),s=G.st.v;PLAY.stop();RUN(1);return{'distance (m)':b-a,'slides on (m)':ALONG()-b,'stamina used':100-s}}"
T['run until winded']="()=>{PLACE();G.st.v=30;const t=RUN(9,()=>{HOLD(true);return G.st.v<=0});PLAY.stop();const u=RUN(20,()=>G.st.v>0);const w=RUN(20,()=>G.st.v>=99.99);return{'empty after (s)':t,'pause before refill (s)':u,'full again (s)':w}}"
T['roll, standing']="()=>{PLACE();RUN(.5);const a=ALONG();G.startDodge(0,0,true);const t=RUN(2,()=>!G.dg);const b=ALONG();RUN(1);return{'distance (m)':b-a,'with sliding out (m)':ALONG()-a,'takes (s)':t}}"
T['roll, running']="()=>{PLACE();RUN(1,()=>{HOLD(true)});const a=ALONG();G.startDodge(0,0,true);RUN(1,()=>{HOLD(true)});return{'distance in 1 s (m)':ALONG()-a}}"
T['turning round']="()=>{PLACE();G.yaw=LINE.a+3;const w=q=>Math.abs(Math.atan2(Math.sin(q),Math.cos(q)));const t=RUN(3,()=>{HOLD(false);return w(G.yaw-LINE.a)<.15});return{'takes (s)':t}}"
T['camera']="()=>{PLACE();RUN(2,()=>{HOLD(true)});const p=G.P.position,c=G.camT;const lag=Math.hypot(p.x-c.x,p.z-c.z);PLAY.stop();const t=RUN(4,()=>Math.hypot(p.x-c.x,p.z-c.z)<.1);return{'away from her while running (m)':lag,'settles in (s)':t}}"
T['ladder and door']="()=>{G.goHome(-.32,-2.0,0,Math.PI);RUN(.3);let t0=0;RUN(3,()=>{PLAY.steer(G.P.position.x,G.P.position.z-3,false);return G.climb});PLAY.stop();const t=RUN(5,()=>!G.climb);G.travel(()=>{});const u=RUN(3,()=>!G.trip);return{'climb (s)':t,'door (s)':u}}"
T['mana and health back']="()=>{PLACE();G.me.mp=0;G.me.hp=20;RUN(4);return{'mana':G.me.mp,'health':G.me.hp}}"
# a devil put in front of her, tied to nothing
SP="const DV=(k,q)=>{PLACE();const p=G.P.position;G.spawn(k,99,p.x+Math.sin(LINE.a)*q,p.z+Math.cos(LINE.a)*q);const d=G.demons[G.demons.length-1];d.home={x:d.g.position.x,z:d.g.position.z};d.yaw=LINE.a+Math.PI;return d},END=d=>{G.scene.remove(d.g);G.demons.splice(G.demons.indexOf(d),1);G.target=null;for(const l of[G.teles,G.hits,G.shots]){for(const q of l)G.art.give(q.o);l.length=0}};"
T['spells']="()=>{"+SP+"const o={};for(const[n,i]of[['bolt',0],['blast',1],['hex',3]]){const d=DV('brute',9);G.target=d;G.me.mp=100;G.me.cd.fill(0);const h=d.hp;G.cast(i);o[n+' lands after (s)']=RUN(4,()=>d.hp<h);const c=RUN(20,()=>G.me.cd[i]<=0);o[n+' ready again (s)']=c;END(d)}return o}"
T['companion']="()=>{PLACE();G.sv.bound=['imp'];G.summon('imp');const p=G.P.position,e=G.pet.g.position;RUN(1);e.set(p.x+Math.sin(LINE.a+1)*9,0,p.z+Math.cos(LINE.a+1)*9);const t=RUN(6,()=>Math.hypot(e.x-p.x,e.z-p.z)<2.2);RUN(2,()=>{HOLD(true)});const l=Math.hypot(e.x-p.x,e.z-p.z);PLAY.stop();G.summon(null);return{'catches up (s)':t,'behind her while running (m)':l}}"
KINDS=['imp','brute','hexer','fire','dark','snake','spider','knife','storm']
T['devils coming at her']="()=>{"+SP+"const o={};for(const k of"+json.dumps(KINDS)+"){const d=DV(k,13);d.mad=true;d.wait=99;const p=d.g.position,x=p.x,z=p.z;RUN(2.5);o[k+' comes closer by (m)']=Math.hypot(p.x-x,p.z-z);END(d)}return o}"
T['their attacks']="()=>{"+SP+"const o={};for(const k of"+json.dumps(KINDS)+"){const L=[...G.KINDS[k].moves,...(G.KINDS[k].far||[])];L.forEach((f,i)=>{const d=DV(k,k==='brute'&&i>=G.KINDS[k].moves.length?7:3);d.mad=true;d.run=f(d);d.wait=0;const p=d.g.position,x=p.x,z=p.z;let hit=0,far=0,dmg=0;G.me.hp=100;const t=RUN(9,(t)=>{if(!hit&&G.me.hp<100)hit=t;if(G.me.hp<100){dmg+=100-G.me.hp;G.me.hp=100}far=Math.max(far,Math.hypot(p.x-x,p.z-z));return!d.run});RUN(1.2,()=>{if(!hit&&G.me.hp<100)hit=9;if(G.me.hp<100){dmg+=100-G.me.hp;G.me.hp=100}});o[k+' '+(i+1)+' first hit (s)']=hit;o[k+' '+(i+1)+' takes (s)']=t;o[k+' '+(i+1)+' moves (m)']=far;o[k+' '+(i+1)+' damage']=dmg;END(d)})}return o}"
T['wisps into the jar']="()=>{"+SP+"const d=DV('boss',3);G.sv.soot=0;G.stun(d);RUN(.3);G.choose(false,d);const n=G.WISP();const t=RUN(6,()=>!G.WISP());END(d);return{'wisps':n,'all in after (s)':t}}"
T['stun, bind']="()=>{"+SP+"const d=DV('imp',2);G.stun(d);RUN(.3);G.choose(true,d);const t=RUN(4,()=>!d.stun);G.summon(null);G.sv.bound=[];END(d);return{'bound after (s)':t}}"
T['two devils on one spot']="()=>{"+SP+"const a=DV('imp',12),p=a.g.position,b=(G.spawn('imp',99,p.x+.1,p.z),G.demons[G.demons.length-1]);b.home={x:p.x,z:p.z};a.mad=b.mad=false;a.held=b.held=0;a.mad=b.mad=true;a.wait=b.wait=99;const q=b.g.position;const t=RUN(2,()=>Math.hypot(p.x-q.x,p.z-q.z)>.72);END(a);END(b);return{'apart after (s)':t}}"
async def main(page,out):
    R={}
    async def f(pg):
        await pg.evaluate(open(ROOT+'/tests/play.js').read())
        print('line',await pg.evaluate(JS))
        for r in(120,60,30,20,'stutter'):
            for n,js in T.items():
                await pg.evaluate("r=>{SET(r);let sd=4242;Math.random=()=>(sd=(sd*16807)%2147483647)/2147483647}",r)
                try:R.setdefault(n,{})[str(r)]=await pg.evaluate(js)
                except Exception as e:R.setdefault(n,{})[str(r)]={};print('!!',n,r,str(e)[:160])
    await shots2.session(page,f,390,844,.5);json.dump(R,open(out,'w'))
def table(R):
    C=['120','60','30','20','stutter']
    for n,v in R.items():
        print('\n'+n)
        for k in v['60']:
            x=[v[c].get(k) for c in C]
            if any(q is None for q in x):print('   %-38s'%k,x);continue
            b=x[1];w=max(abs(q-b) for q in x);rel=w/max(abs(b),1e-9)
            print('   %-38s'%k,'  '.join('%7.2f'%q for q in x),'   off by %4.1f%%'%(100*rel) if abs(b)>1e-6 else '', '  <<' if (rel>.05 and w>.03) else '')
if __name__=='__main__':asyncio.run(main(*sys.argv[1:3]));table(json.load(open(sys.argv[2])))
