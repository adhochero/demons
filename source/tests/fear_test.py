# berserk devils, from the first smoke to the way home: they keep to their spot, come at her when she gets close, give up when she's gone, get up again when they're left lying there,
# and once the smoke is off they stay calm for good. And what it's like for the whole country. python3 fear_test.py page.html
import os
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
import asyncio,sys,json
sys.path.insert(0,ROOT+'/tests')
import shots2
shots2.HOOK=shots2.HOOK.replace("window.G={","window.G={WISP:()=>wisps.length,berserk,HUG,SHADE,TUTOR,MILL,DENS,QUIET,TOWN,get emb(){return emb},PERK,get now(){return now2},flow,",1)
if 'get pet()' not in shots2.HOOK:shots2.HOOK=shots2.HOOK.replace("window.G={","window.G={get pet(){return pet},",1)
JS=r"""()=>{
 const at=o=>o.g.position,D=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z),P=G.P.position,mad=()=>G.demons.filter(o=>o.mad&&!o.stun&&!o.dead),R=n=>{for(let i=0;i<n;i++)G.run(1)};
 /* the direction with the longest clear way out */
 const free=(x,z)=>{const c={x,z};G.art.bump(c,.4);return Math.hypot(c.x-x,c.z-z)<.01},out=b=>{let ba=0,bl=0;for(let i=0;i<24;i++){const a=i/24*6.283;let l=0;while(l<30&&free(b.x+Math.sin(a)*l,b.z+Math.cos(a)*l))l+=.5;if(l>bl){bl=l;ba=a}}return ba};
 const finite=()=>G.demons.concat(G.guests,G.pet||[]).every(o=>isFinite(o.g.position.x+o.g.position.y+o.g.position.z+o.yaw+o.b.position.y+(o.hp||0)+(o.max===undefined?0:o.max))&&!Number.isNaN(o.hp))&&isFinite(P.x+P.z);
 window.T0={fresh(k){G.sv.bound=[];G.summon(null);const b=G.first(k,true);G.alone();G.TUTOR.quit();if(k==='spider')G.sv.mill=2;G.me.hp=G.me.mp=100;R(2);return b},
 near(b,m,a=.8){G.goOut(b.x+Math.sin(a)*m,b.z+Math.cos(a)*m,a+Math.PI);R(1);let i=0;while(!b.h.d&&i++<400)R(1);return b.h.d},
 /* stays 11 m away for a while: it has to keep to its spot and leave her alone */
 watch(k,secs){const b=T0.fresh(k);let d=T0.near(b,14),far=0,moved=0,l=null,mx=0,ok=true,blows=0;const x=P.x,z=P.z;for(let i=0;i<secs*60;i++){P.x=x;P.z=z;R(1);d=b.h.d;if(!d)return{k,gone:'!! after '+(i/60).toFixed(1)+' s'};far=Math.max(far,D(at(d),b));if(l)moved+=D(at(d),l);l={x:at(d).x,z:at(d).z};mx=Math.max(mx,mad().length);blows=Math.max(blows,G.hits.length);ok=ok&&finite()}return{k,strays:+far.toFixed(1),moves:Math.round(moved)+' m',attacked:mx?'!! '+mx:0,ok,wisps:d.fog?d.fog.length:0,dark:+d.dark.value.toFixed(2),lashes:k==='dark'||blows>0}},
 /* walks up to it, fights it with real spells, sets it free and waits for what it does. Then she asks for a hug */
 full(k){const b=T0.fresh(k),d=T0.near(b,14);R(60);let t=0;while(!d.mad&&t<12){PLAY.steer(at(d).x,at(d).z,false);R(1);t+=1/60}PLAY.stop();const r={k,noticed:+D(at(d),P).toFixed(1)};let f=0;G.target=d;
   while(!d.stun&&f<60){if(!G.target)G.target=d.mad?d:null;if(Math.floor(f*60)%45===0){G.me.mp=100;G.cast(Math.floor(f*60)%135===0?1:0)}R(1);f+=1/60;if(G.me.hp<40)G.me.hp=100}
   r.fight=+f.toFixed(1)+' s';G.me.hp=100;R(8);P.x=at(d).x+d.r+.8;P.z=at(d).z+.3;R(1);const pos={x:at(d).x,z:at(d).z};G.choose(false,d);r.there=G.demons.includes(d)&&d.g.visible&&!d.dead&&D(at(d),pos)<.3;r.wisps=G.WISP()===G.PERK[k].soot;r.clean=!d.fear&&!d.fog&&!d.mad&&d.hp===d.max;
   for(let i=0;i<60*26&&(d.offer||i<240);i++)R(1);r.stayed=!G.WISP();r.friend=!!b.h.friend&&b.h.free;r.home=G.sv.free.some(n=>n>>5===b.g.i&&n&31&1<<b.g.who.indexOf(b.h));r.calm=!G.berserk[b.g.i];R(300);
   const d2=b.h.d;if(d2){const w=out(at(d2));P.x=at(d2).x+Math.sin(w)*3.4;P.z=at(d2).z+Math.cos(w)*3.4;R(60);r.attacks=d2.mad?'!!':'no';const a=G.HUG.ask(d2,'wild');let q=0;while(G.emb&&G.emb.ph!=='hug'&&q<600){R(1);q++}r.asked=a?(G.emb&&G.emb.ph==='hug'?'comes in '+(q/60).toFixed(1)+' s':'gave up'):'no';R(60);PLAY.steer(P.x+5,P.z,false);R(2);r.letsGo=!G.emb;PLAY.stop();R(60)}r.ok=finite()&&!mad().length;return r},
 /* she runs from it: it gives up, goes back to its spot and is still berserk. Then she comes back */
 flee(k){const b=T0.fresh(k),d=T0.near(b,12);let i=0;while(!d.mad&&i++<900){P.x+=(at(d).x-P.x)*.004;P.z+=(at(d).z-P.z)*.004;R(1)}const r={k,mad:d.mad};R(30);const s0=at(d),w=out(s0);P.x=s0.x+Math.sin(w)*3;P.z=s0.z+Math.cos(w)*3;const o={x:P.x,z:P.z};let t=0;while(d.mad&&t<20){G.me.hp=100;P.x=o.x+Math.sin(w)*7.5*t;P.z=o.z+Math.cos(w)*7.5*t;R(1);t+=1/60}r.givesUp=+t.toFixed(1)+' s';let s=0;while(D(at(d),b)>4.5&&s<30){R(1);s+=1/60}r.back=s<30?s.toFixed(1)+' s':'!! '+D(at(d),b).toFixed(1)+' m';r.still=d.fear===1&&G.berserk[b.g.i]===b;R(200);
   {const w=out(at(d));P.x=at(d).x+Math.sin(w)*9;P.z=at(d).z+Math.cos(w)*9}let q=0;while(!d.mad&&q<12){PLAY.steer(at(d).x,at(d).z,false);R(1);q+=1/60}PLAY.stop();r.again=d.mad;r.ok=finite();return r},
 /* beaten and left lying there */
 left(k){const b=T0.fresh(k),d=T0.near(b,10);R(60);G.harm(d,999);R(20);const r={k,stun:!!d.stun};const w=out(at(d));P.x=at(d).x+Math.sin(w)*17;P.z=at(d).z+Math.cos(w)*17;let t=0;while(d.stun&&t<40){R(1);t+=1/60}r.up=+t.toFixed(1)+' s';r.stays=D(at(d),b)<12;r.still=d.fear===1&&!!G.berserk[b.g.i]&&d.hp===d.max&&!!d.mind;R(120);r.ok=finite();return r},
 /* the whole home: how many rage, how many come at once, and that every one of them is remembered by itself */
 home(i){G.first('imp');G.alone();const g=G.packs[i],b=G.berserk[i],r={home:i+' '+g.kinds.join('+')};if(!b)return{...r,calm:true};G.goOut(b.x+13,b.z+4,.8);R(3);const l=g.who.filter(h=>h.d&&h.d.fear);r.berserk=l.length;r.worst=l.filter(h=>!h.d.easy).length;P.x=b.x+3;P.z=b.z+2;let mx=0;for(let k=0;k<60*14;k++){G.me.hp=100;G.me.down=0;R(1);mx=Math.max(mx,mad().length)}r['at once']=mx;for(const o of mad())o.mad=false;l[0].free||(G.harm(l[0].d,9999),R(2),G.choose(false,l[0].d),R(2));r.saved=G.sv.free.map(n=>(n>>5)+':'+(n&31).toString(2)).join();r.left=g.who.filter(h=>h.d&&h.d.fear).length;r.ok=finite();return r}};
 G.goOut();G.run(3);return 1}"""
K=['fire','imp','brute','hexer','dark','snake','spider','knife','storm','boss']
async def f(pg):
    e=pg.evaluate;await e(open(ROOT+'/tests/play.js').read());await e(JS)
    print('on the first day:',await e("""()=>{G.first('imp');const n=G.packs.length,b=Object.keys(G.berserk),q=G.packs.filter(g=>!G.berserk[g.i]);const c={};for(const i of b)c[G.berserk[i].kind]=(c[G.berserk[i].kind]||0)+1;return{homes:n,berserk:b.length,kinds:c,calm:q.map(g=>g.i).join(),devils:G.haunts.length,'of them berserk':b.reduce((s,i)=>s+G.berserk[i].g.who.length,0)}}"""))
    print('nobody is afraid of spiders any more:',await e("()=>{G.first('spider');const a=Object.values(G.berserk).filter(b=>b.kind==='spider').length;const b=G.rage.spider;G.goOut(b.x+13,b.z+4,.8);G.run(60);const d=b.h.d,w=[!!d.fear,!!d.fog];G.sv.mill=4;G.run(90);return[a+' homes',Object.values(G.berserk).filter(b=>b.kind==='spider').length+' homes','one that is right there:',w,'then',[!!d.fear,!!d.fog,+d.dark.value.toFixed(2)]]}"))
    print('before she has learned about the smoke the calm ones stay hidden:',await e("()=>{const i=G.packs.findIndex(g=>!G.berserk[g.i]&&g.i!==G.MILL.home.i),g=G.packs[i];const see=()=>{G.goHome();G.run(3);G.goOut(g.x+14,g.z+5,.8);G.run(30);return g.who.filter(h=>h.d).length};const a=see();G.TUTOR.forget();const b=see();return[a,b]}"))
    for name,ks,a in(('watch',K,'20'),('full',K,''),('flee',K,''),('left',K,''),('home',range(70),'')):
        print('----',name,a)
        if name!='watch' and name=='watch':continue
        await e("()=>{G.sv.know=['stick','run','roll','stam','heart','mana','s0','s1','s2','s3','map','book','smoke','circle','hide','call','read','home'];G.TUTOR.give(...G.sv.know)}")
        for k in ks:
            r=await e("k=>T0.%s(k%s)"%(name,','+a if a else ''),k);bad=[q for q,v in r.items() if v is False or isinstance(v,str) and v.startswith('!!')]
            if name!='home' or bad or k%9==0:print('!! ' if bad else '   ',json.dumps(r),bad or '',flush=True)
    print('mistakes in habits:',await e("[G.WILD.oops,G.TUTOR.oops]"))
asyncio.run(shots2.session(sys.argv[1],f,300,300,.5))
