# berserk devils and hugs, from the first smoke to the way home. python3 fear_test.py page.html
import os
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
import asyncio,sys,json
sys.path.insert(0,ROOT+'/tests')
import shots2
shots2.HOOK=shots2.HOOK.replace("window.G={","window.G={WISP:()=>wisps.length,",1)
shots2.HOOK=shots2.HOOK.replace("window.G={","window.G={berserk,quiet,HUG,get emb(){return emb},PERK,eased,darken,wisps,get now(){return now2},flow,",1)
if 'get pet()' not in shots2.HOOK:shots2.HOOK=shots2.HOOK.replace("window.G={","window.G={get pet(){return pet},",1)
JS=r"""()=>{
 const at=o=>o.g.position,D=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z),P=G.P.position,me=()=>P,mad=()=>G.demons.filter(o=>o.mad&&!o.stun&&!o.dead),R=n=>{for(let i=0;i<n;i++)G.run(1)};
 /* the direction with the longest clear way out */
 const free=(x,z)=>{const c={x,z};G.art.bump(c,.4);return Math.hypot(c.x-x,c.z-z)<.01},out=b=>{let ba=0,bl=0;for(let i=0;i<24;i++){const a=i/24*6.283;let l=0;while(l<30&&free(b.x+Math.sin(a)*l,b.z+Math.cos(a)*l))l+=.5;if(l>bl){bl=l;ba=a}}return ba};
 const finite=()=>G.demons.concat(G.guests,G.pet||[]).every(o=>isFinite(o.g.position.x+o.g.position.y+o.g.position.z+o.yaw+o.b.position.y+(o.hp||0)+(o.max===undefined?0:o.max))&&!Number.isNaN(o.hp))&&isFinite(P.x+P.z);
 window.T0={fresh(k){/* everything as on the first day, and one of this kind is berserk */G.goHome();G.sv.worry=null;G.sv.mill=4;/* the one at the mill has a test of its own */G.sv.bound=[];G.summon(null);if(k==='spider'&&G.berserk.spider){G.berserk.spider.g.fear=null;G.berserk.spider=null}G.me.hp=100;G.me.mp=100;for(const q in G.quiet)delete G.quiet[q];R(2);if(!G.berserk[k])G.darken(k);return G.berserk[k]},
 near(b,m,a=.8){G.goOut(b.x+Math.sin(a)*m,b.z+Math.cos(a)*m,a+Math.PI);R(1);let i=0;while(!b.h.d&&i++<400)R(1);if(i)console.log('waited',b.kind,i);return b.h.d},
 /* stays 11 m away for a while: it has to keep to its spot and leave her alone */
 watch(k,secs){const b=T0.fresh(k);let d=T0.near(b,14),far=0,moved=0,l=null,mx=0,ok=true,blows=0,who='';const x=P.x,z=P.z;for(let i=0;i<secs*60;i++){P.x=x;P.z=z;R(1);d=b.h.d;if(!d)return{k,gone:'!! after '+(i/60).toFixed(1)+' s',on:b.g.on,away:+D(P,b).toFixed(1),same:G.berserk[k]===b};far=Math.max(far,D(at(d),b));if(l)moved+=D(at(d),l);l={x:at(d).x,z:at(d).z};if(mad().length>mx){mx=mad().length;who=mad().map(o=>o.kind+' '+D(at(o),P).toFixed(1)+' m from her, '+D(at(o),b).toFixed(1)+' m from its spot').join()}blows=Math.max(blows,G.hits.length);ok=ok&&finite()}return{k,strays:+far.toFixed(1),runs:Math.round(moved)+' m',attacked:mx,who,ok,wisps:d.fog?d.fog.length:0,dark:+d.dark.value.toFixed(2),lashes:k==='dark'||blows>0}},
 /* walks up to it, fights it with real spells, sets it free and waits for what it does */
 full(k,o={}){const b=T0.fresh(k),d=T0.near(b,14);R(60);let t=0;while(!d.mad&&t<9){PLAY.steer(at(d).x,at(d).z,false);R(1);t+=1/60}PLAY.stop();const r={k,noticed:+D(at(d),P).toFixed(1)};let hurt=0,was=G.me.hp,f=0,caught=0;G.target=d;
   while(!d.stun&&f<60){if(!G.target)G.target=mad()[0]||null;if(Math.floor(f*60)%45===0){G.me.mp=100;G.cast(Math.floor(f*60)%135===0?1:0)}R(1);f+=1/60;if(G.me.hp<was)hurt+=was-G.me.hp;if(G.me.hp<40)G.me.hp=100;was=G.me.hp;caught=Math.max(caught,mad().length-1)}
   r.fight=+f.toFixed(1)+' s';r.hurt=Math.round(hurt);r.friends=caught;G.me.hp=100;
   for(const e of mad())G.harm(e,999);R(8);const all=G.demons.filter(e=>e.stun),want=all.reduce((s,e)=>s+G.PERK[e.kind].soot,0);
   /* she stands next to it, the way you do when you have just drawn the line */
   if(o.near){P.x=at(d).x+d.r+.8;P.z=at(d).z+.3;R(1)}
   const pos={x:at(d).x,z:at(d).z};for(const e of all)G.choose(false,e);r.there=G.demons.includes(d)&&d.g.visible&&!d.dead&&D(at(d),pos)<.3;r.wisps=G.WISP()===want;r.clean=!d.fear&&!d.fog&&!d.mad&&d.hp===d.max;let hug='',h=0;const seen=new Set();
   for(let i=0;i<60*9;i++){R(1);if(G.emb&&!hug){hug=G.emb.o===d?'from it':'?'}if(G.emb&&G.emb.ph==='hug')h++}
   r.wisps=r.wisps&&!G.WISP();r.hug=hug?hug+' '+(h/60).toFixed(1)+' s':'-';r.friend=!!b.h.friend;r.next=G.berserk[k]?'too early':'in '+Math.round(G.quiet[k]-G.now+9)+' s';r.awayFromHer=+D(at(d),P).toFixed(1);r.ok=finite()&&!mad().length;
   /* and now she asks */
   const d2=b.h.d;if(d2){P.x=at(d2).x+3;P.z=at(d2).z+3;R(30);const a=G.HUG.ask(d2,'wild');let q=0;while(G.emb&&G.emb.ph!=='hug'&&q<600){R(1);q++}r.asked=a?(G.emb&&G.emb.ph==='hug'?'comes in '+(q/60).toFixed(1)+' s':'gave up'):'no';const gap=G.emb?D(at(d2),P):0;R(60);PLAY.steer(P.x+5,P.z,false);R(2);r.letsGo=!G.emb;PLAY.stop();R(60);r.ok=r.ok&&finite()}
   return r},
 /* she runs from it: it gives up, goes back to its spot and is still berserk. Then she comes back */
 flee(k){const b=T0.fresh(k),d=T0.near(b,9);let i=0;while(!d.mad&&i++<900){P.x+=(at(d).x-P.x)*.004;P.z+=(at(d).z-P.z)*.004;R(1)}const r={k,mad:d.mad};R(30);const s0=at(d),w=out(s0);P.x=s0.x+Math.sin(w)*3;P.z=s0.z+Math.cos(w)*3;const o={x:P.x,z:P.z};let t=0;while(d.mad&&t<20){G.me.hp=100;P.x=o.x+Math.sin(w)*7.5*t;P.z=o.z+Math.cos(w)*7.5*t;R(1);t+=1/60}r.ranOff=+D(P,b).toFixed(0)+' m';r.givesUp=+t.toFixed(1)+' s';let s=0;while(D(at(d),b)>4.5&&s<30){R(1);s+=1/60}r.back=s<30?s.toFixed(1)+' s':'!! '+D(at(d),b).toFixed(1)+' m';r.still=d.fear===1&&G.berserk[k]===b;R(200);
   {const w=out(at(d));P.x=at(d).x+Math.sin(w)*6;P.z=at(d).z+Math.cos(w)*6}let q=0;while(!d.mad&&q<9){PLAY.steer(at(d).x,at(d).z,false);R(1);q+=1/60}PLAY.stop();r.again=d.mad;r.ok=finite();return r},
 /* beaten and left lying there */
 left(k){const b=T0.fresh(k),d=T0.near(b,6);R(60);G.harm(d,999);R(20);const r={k,stun:d.stun};const w=out(at(d));P.x=at(d).x+Math.sin(w)*17;P.z=at(d).z+Math.cos(w)*17;let t=0;while(d.stun&&t<40){R(1);t+=1/60}r.up=+t.toFixed(1)+' s';r.stays=D(at(d),b)<9;r.still=d.fear===1&&!!G.berserk[k]&&d.hp===d.max&&!!d.mind;R(120);r.ok=finite()&&(!d.fog||d.fog.length===Math.min(6,G.PERK[k].soot));return r},
 /* a circle takes it home. Its place is empty for a while, and another one has too much some time later */
 take(k){const b=T0.fresh(k),d=T0.near(b,6);R(60);G.harm(d,999);R(10);P.x=at(d).x+2;P.z=at(d).z+.5;G.choose(true,d);let w=0;while(!G.sv.bound.includes(k)&&w++<900)R(1);R(5);const r={k,after:(w/60).toFixed(1)+' s',mine:G.sv.bound.includes(k),with:G.pet&&G.pet.kind===k,calm:!G.berserk[k]};let t=0;P.x+=60;while(!G.berserk[k]&&t<130){R(10);t+=1/6}r.next=t.toFixed(0)+' s';r.elsewhere=k==='boss'?!G.berserk[k]&&!G.packs[69].on||!b.h.d:!!G.berserk[k]&&G.berserk[k].g!==b.g;G.summon(null);r.ok=finite();return r}};
 return Object.entries(G.berserk).map(([k,b])=>b?k:'!! '+k).join(' ')}"""
K=['fire','imp','brute','hexer','dark','snake','spider','knife','storm','boss']
async def f(pg):
    pg.on('console',lambda m:print('   ..',m.text) if 'waited' in m.text else None)
    e=pg.evaluate;await e(open(ROOT+'/tests/play.js').read());print('berserk from the start:',await e(JS.replace("()=>{","()=>{G.goOut();G.run(3);",1)))
    for name,ks,a in(('watch',K,'20'),('full',K,'{near:true}'),('full',K,'{}'),('flee',K,''),('left',K,''),('take',K,'')):
        print('----',name,a)
        for k in ks:
            r=await e("k=>T0.%s(k%s)"%(name,','+a if a else ''),k);bad=[q for q,v in r.items() if v is False or isinstance(v,str) and v.startswith('!!')];print('!! ' if bad else '   ',json.dumps(r),bad or '')
    print('mistakes in habits:',await e("G.WILD.oops"))
asyncio.run(shots2.session(sys.argv[1],f,300,300,.5))
