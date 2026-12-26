# hits one devil in every home, many times over, and counts who comes along with it: three at most, and nobody joins once the fight is on, no matter how many rage next door. And they let her go when she runs.
# python3 wild_fight.py page.html
import os
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
import asyncio,sys,json
sys.path.insert(0,ROOT+'/tests')
import shots2
shots2.HOOK=shots2.HOOK.replace("window.G={","window.G={berserk,DENS,TUTOR,",1)
JS="""([kind,times,calm])=>{const o={homes:0,tries:0,around:0,n:[0,0,0,0,0],most:0,late:0,strangers:0,err:0,back:0};const W=G.WILD;W.oops.length=0;G.alone();
 for(let i=0;i<G.packs.length;i++){const g=G.packs[i];if(g.kinds[0]!==kind)continue;o.homes++;for(let t=0;t<times;t++){G.sv.bound=[];G.summon(null);G.first(kind);G.TUTOR.quit();if(calm)G.calm();G.me.hp=100;const B=G.berserk[i];if(!calm!==!!B)continue;const c=B||g;G.goOut(c.x+12,c.z+5,.8);G.run(60+t*20);const l=g.who.filter(h=>h.d).map(h=>h.d);if(!l.length)continue;const d=B?B.h.d:l[t%l.length],p=d.g.position;for(const q of G.demons)if(q.mad)q.mad=false;G.P.position.set(p.x+3,0,p.z+3);G.run(1);
   /* she casts everything she has at one that is calm */if(calm){o.tries++;let m=0;for(let k=0;k<240;k++){if(k%40===0){G.yaw=Math.atan2(p.x-G.P.position.x,p.z-G.P.position.z);G.me.mp=100;G.me.cd.fill(0);G.cast((k/40)%2)}G.run(1);m=Math.max(m,G.demons.filter(q=>q.mad||q.hp<q.max).length)}o.most=Math.max(o.most,m);o.n[Math.min(4,m)]++;continue}
   G.harm(d,1);o.tries++;o.around+=l.length-1;let at1=0,mx=0;const mad=()=>G.demons.filter(q=>q.mad&&!q.dead&&!q.stun).length;
   for(let k=0;k<60*9;k++){G.me.hp=100;G.me.down=0;G.run(1);const n=mad();mx=Math.max(mx,n);if(k===150)at1=n;if(k>150&&n>at1)o.late++}
   o.most=Math.max(o.most,mx);o.n[Math.min(4,mx)]++;o.strangers+=G.demons.filter(q=>q.mad&&q.mind&&q.mind.g!==g).length;
   /* she runs: they let her go and calm down again */
   G.P.position.x+=40;G.P.position.z+=40;let k=0;while(mad()&&k++<600)G.run(1);if(!mad())o.back++;}}
 o.err=W.oops.slice(0,3);return o}"""
async def f(pg):
    for k in('imp','storm','hexer','fire','knife','dark','snake','brute','spider'):
        o=await pg.evaluate(JS,[k,4,0]);n=max(1,o['tries']);c=await pg.evaluate(JS,[k,2,1])
        print('%-7s %2d homes, hit %3d times, others around %.1f | alone %3d%%, two %3d%%, three %3d%%, more %d | most at once %d, joined late %d, strangers %d | let her go %d%% | spells at a calm one: %d of %d mind %s'%(k,o['homes'],o['tries'],o['around']/n,100*o['n'][1]/n,100*o['n'][2]/n,100*o['n'][3]/n,o['n'][4],o['most'],o['late'],o['strangers'],100*o['back']/n,c['tries']-c['n'][0],c['tries'],(o['err'] or '') or (c['err'] or '')),flush=True)
asyncio.run(shots2.session(sys.argv[1],f,300,300,.5))
