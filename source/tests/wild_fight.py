# makes one devil in every home go berserk, many times over, hits it, and counts who it takes with it, who runs and who couldn't care less. python3 wild_fight.py page.html
import os
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
import asyncio,sys,json
sys.path.insert(0,ROOT+'/tests')
import shots2
shots2.HOOK=shots2.HOOK.replace("window.G={","window.G={berserk,DENS,",1)
from shots2 import session
JS="""([kind,times])=>{const o={kind,tries:0,friends:0,join:[0,0,0,0,0],ran:0,most:0,late:0,strangers:0,err:0,back:0,far:0};const W=G.WILD;W.oops.length=0;
 for(const g of G.packs){if(g.kinds[0]!==kind||!G.DENS[g.i])continue;for(let t=0;t<times;t++){G.goHome();G.sv.bound=[];G.me.hp=100;{const old=G.berserk[kind],[r,f]=G.DENS[g.i],[x,z]=G.at(r,f),hs=G.haunts.filter(h=>h.g===g);if(old)old.g.fear=null;const b=G.berserk[kind]=g.fear={g,x,z,r,f,kind,h:hs[t%hs.length]};b.h.friend=false}const B=g.fear;G.goOut(B.x+9,B.z+9,.8);G.run(60+t*20);const l=G.haunts.filter(h=>h.g===g&&h.d).map(h=>h.d);if(!l.length)continue;const d=B.h.d;if(!d)continue;const p=d.g.position;G.P.position.set(p.x+3,0,p.z+3);const was=new Map(l.map(q=>[q,Math.hypot(q.g.position.x-p.x,q.g.position.z-p.z)]));G.run(1);
   G.harm(d,1);o.tries++;o.friends+=l.length-1;let at1=0,mx=0;const mad=()=>G.demons.filter(q=>q.mad&&!q.dead&&!q.stun).length;
   for(let k=0;k<60*9;k++){G.me.hp=100;G.run(1);const n=mad();mx=Math.max(mx,n);if(k===150)at1=n;if(k>150&&n>at1)o.late++}
   o.most=Math.max(o.most,mx);o.join[Math.min(4,mx-1)]++;for(const q of l)if(q!==d&&!q.mad&&q.mind){const r=Math.hypot(q.g.position.x-p.x,q.g.position.z-p.z);if(q.mind.busy===2)o.ran++;}
   o.strangers+=G.demons.filter(q=>q.mad&&q.mind&&q.mind.g!==g).length;
   /* she runs: they let her go, calm down and go home */
   G.P.position.x+=40;G.P.position.z+=40;let k=0;while(mad()&&k++<600)G.run(1);if(!mad())o.back++;else o.why=G.demons.filter(q=>q.mad&&!q.dead&&!q.stun).map(q=>q.kind+(q===d?' the same one':q.mind.g===g?' a friend':' somebody else')+' '+Math.hypot(q.g.position.x-G.P.position.x,q.g.position.z-G.P.position.z).toFixed(1)+' m').join();}}
 o.err=W.oops.slice(0,3);return o}"""
async def f(pg):
    for k in('imp','storm','hexer','fire','knife','dark','snake','brute','spider'):
        o=await pg.evaluate(JS,[k,14]);n=o['tries'];print(o.get('why',''),'%-7s hit %3d times, friends around %.1f | alone %3d%%, one joins %3d%%, two join %3d%%, more %d | most at once %d, joined late %d, strangers %d | ran away %d%% of friends | calmed down %d%% %s'%(k,n,o['friends']/n,100*o['join'][0]/n,100*o['join'][1]/n,100*o['join'][2]/n,o['join'][3]+o['join'][4],o['most'],o['late'],o['strangers'],100*o['ran']/max(1,o['friends']),100*o['back']/n,o['err'] or ''))
asyncio.run(session(sys.argv[1],f,300,300,1))
