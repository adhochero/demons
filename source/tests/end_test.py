# after the end: the small one in front of her house, and devils in town. python3 end_test.py page.html
import os
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
import os,sys,json;os.environ.setdefault('KNOWS_CH','12');sys.path.insert(0,ROOT+'/tests')
import tl,shots2
page=sys.argv[1];bad=0
def ok(b,t):
    global bad
    bad+=not b;print(('  ok   ' if b else '  !!   ')+str(t),flush=True)
shots2.HOOK=shots2.HOOK.replace("window.G={","window.G={TOWNED,TOWNIES,TOWN,LINES,HUG,TALK,NOOK,met,berserk,BESIDE,WORRY,",1)
JS="""()=>{window.E={rf(o){const[a,b]=G.at(1,0),[c,d]=G.at(0,1);return[o.x*a+o.z*b,o.x*c+o.z*d]},
  on:()=>G.TOWNED.all.filter(g=>g.on&&g.who[0].d&&g.who[0].d.g.visible).map(g=>g.kinds[0]),
  of:k=>G.TOWNED.all.find(g=>g.kinds[0]===k),
  walk(r,f,secs=40){const[x,z]=G.at(r,f),P=G.P.position;let t=0;for(;t<secs*60&&Math.hypot(P.x-x,P.z-z)>1;t++){const w=G.TRAIL.way(P.x,P.z,r,f);const q=w&&w.find(q=>Math.hypot(q.x-P.x,q.z-P.z)>1.2)||{x,z};G.bot.push(q.x-P.x,q.z-P.z,true);for(let i=0;i<8;i++)G.run(1);t+=7}G.bot.rest();return+(t/60).toFixed(1)}}}"""
BOT="("+open(ROOT+'/tests/story_bot.js').read()+")()"
async def fn(pg):
    ev=pg.evaluate;await ev(BOT);await ev(JS);await ev("()=>{G.JOBS.s.rest=1e6}")
    print('before the end there are none in town')
    for i,n in((6,'sheep'),(13,'priest'),(18,'grave')):
        r=await ev("i=>{G.TUTOR.tale.jump(i);G.run(160);const[x,z]=G.at(0,-9);G.goOut(x,z,.8);G.run(400);return E.on()}",i);ok(r==[],'%s: %s'%(n,r))
    print('after the end');await ev("()=>{G.TUTOR.tale.jump(21);G.run(200);G.sv.own=['hat:straw','neck:wool','neck:kerchief','neck:silk','hat:pages','hat:rope','coat:rope'];G.sv.pages=[...new Set([...G.sv.pages,'quick'])];G.sv.jobs=[];G.JOBS.s.rest=1e6}")
    r=await ev("()=>{const[x,z]=G.at(-88,-93);G.goOut(x,z,3.9);G.run(60);return[E.on(),G.sv.met]}");ok(r[0]==['cherub'],'in front of the house: %s, she has met %s'%(r[0],r[1]))
    r=await ev("()=>{const[x,z]=G.at(0,-9);G.goOut(x,z,.8);G.run(60);return E.on()}");m=await ev('()=>G.sv.met');ok(len(r)==4 and set(r)<=set(m),'in town, only kinds she knows: %s of %s'%(r,m));r=await ev("()=>{const[x,z]=G.at(44,24);G.goOut(x,z,.8);G.run(60);return E.on()}");ok('boss' in r,'and Death in the churchyard: %s'%r)
    # she comes on foot: the two of them are there by the time she is
    r=await ev("()=>{const o={};const[x,z]=G.at(-60,12);G.goOut(x,z,2.4);for(const p of G.TOWN.folk){p.n=p.kind==='farmer'?1:p.n;const s=p.day[p.n];p.x=s.x;p.z=s.z;p.path=null}const t=E.walk(-9,1,60);G.run(60*12);for(const g of G.TOWNED.all)if(g.on&&g.pal.w){const p=G.TOWN.folk.find(p=>p.kind===g.pal.w),s=p.day[g.pal.n];o[g.kinds[0]]=+Math.hypot(p.x-s.x,p.z-s.z).toFixed(1)}return[t,o]}");ok(all(v<.6 for v in r[1].values()) and len(r[1])>3,'she walks in, after %s s everybody is with their devil: %s'%(r[0],r[1]))
    print('with every kind she could meet');await ev("()=>{G.sv.met=['imp','brute','hexer','boss','fire','dark','snake','spider','knife','storm'];}")
    seen=set()
    for i in range(5):
        r=await ev("()=>{G.goHome();G.run(30);const[x,z]=G.at(-88,-93);G.goOut(x,z,3.9);G.run(60*100);const[a,b]=G.at(0,-9);G.goOut(a,b,.8);G.run(90);return E.on()}");seen|=set(r);ok(len(r)==4,'visit %d: %s'%(i+1,r))
    ok(len(seen)==9,'in five visits everybody has been there: %s'%sorted(seen))
    print('what they say, and where she stands meanwhile')
    r=await ev("""()=>{const o=[];for(const g of G.TOWNED.all){if(!g.pal.w)continue;const k=g.kinds[0];G.TOWNED.pick=()=>{};G.TOWNED.now=new Set([g]);const p=G.TOWN.folk.find(p=>p.kind===g.pal.w),s=p.day[g.pal.n],[r,f]=E.rf(s),[x,z]=G.at(r+.4,f-3.4);G.goOut(x,z,3.9);G.TOWNED.now=new Set([g]);G.run(150);const d=g.who[0].d;if(!d){o.push([k,'not there']);continue}
        const said=G.TOWNED.lines(p,[]).map(l=>l[0][0]);G.TALK.forget(p);const a=G.TALK.ask(p);let n=0;while(!G.TALK.talks()&&n++<400)G.run(1);const q=G.P.position,l=Math.hypot(q.x-d.g.position.x,q.z-d.g.position.z),line=document.getElementById('tsay').textContent;const near=Math.hypot(q.x-p.x,q.z-p.z);while(G.TALK.on()&&n++<900){G.TALK.leave&&G.TALK.leave();G.run(1)}
        o.push([k,p.kind,a,said.includes(line)||line,+(l-d.r).toFixed(2),+near.toFixed(2)])}return o}""")
    for q in r:ok(len(q)>2 and q[2] and q[3] is True and q[4]>.15 and q[5]<3,'%s'%q)
    print('nobody in anybody’s way, for five minutes')
    for rnd in range(2):
        r=await ev("""()=>{const l=G.TOWNED.all.filter(g=>g.pal.w||g.kinds[0]==='knife').sort(()=>Math.random()-.5).slice(0,5);G.TOWNED.now=new Set(l);const[x,z]=G.at(1,-1.5);G.goOut(x,z,.8);G.TOWNED.now=new Set(l);G.P.position.y=0;let worst=0,who='',o={},stuck={};const last={};for(let i=0;i<60*150;i++){G.run(1);if(i%15)continue;for(const p of G.TOWN.folk){if(p.x>9e3)continue;for(const g of G.TOWNED.all){const d=g.on&&g.who[0].d;if(!d)continue;const q=Math.hypot(p.x-d.g.position.x,p.z-d.g.position.z),v=d.r*.85+.30-q;if(v>worst&&p.kind!==g.pal.w){worst=v;who=p.kind+' in '+g.kinds[0]}}
          const k=p.kind,h=last[k]||(last[k]={x:p.x,z:p.z,t:0});if(p.path&&Math.hypot(p.x-h.x,p.z-h.z)<.3){h.t+=.25;if(h.t>6)stuck[k]=Math.max(stuck[k]||0,h.t)}else{h.x=p.x;h.z=p.z;h.t=0}}
          for(const k of E.on())o[k]=(o[k]||0)+1}return[l.map(g=>g.kinds[0]),+worst.toFixed(2),who,stuck,o,G.WILD.oops,G.TUTOR.oops]}""");ok(r[1]<.35 and not r[3] and r[5]==[] and r[6]==[],r)
    print('she keeps one of them')
    r=await ev("""()=>{const g=E.of('imp');G.TOWNED.pick=()=>{};G.TOWNED.now=new Set([g]);const[x,z]=G.at(4,-9);G.goOut(x,z,.8);G.TOWNED.now=new Set([g]);G.run(60);window.d_=g.who[0].d;return 1}""");
    r=await ev("""()=>{G.sv.bound=[];G.sv.active=null;if(G.pet)G.summon(null);const d=d_;G.HUG.ask(d,'wild',0);let i=0;for(;i<60*12&&!d.offer;i++)G.run(1);const a=i/60;G.run(30);G.choose(true);for(i=0;i<60*8&&!G.sv.bound.includes('imp');i++)G.run(1);G.run(30);return[+a.toFixed(1),G.sv.bound,G.pet&&G.pet.kind,E.on()]}""");ok(r[1]==['imp'] and r[2]=='imp' and 'imp' not in r[3],'a hug, it asks after %s s, the circle, and it comes along: %s'%(r[0],r))
    r=await ev("()=>{let i=0;for(;i<60*150&&!E.on().includes('imp');i++)G.run(1);const d=E.of('imp').who[0].d;G.run(60*14);const q=E.of('imp'),p=d&&d.g.position;return[Math.round(i/60),d&&+Math.hypot(p.x-q.x,p.z-q.z).toFixed(1)]}");ok(r[1] is not None and r[1]<.6,'after %s s another one has come along: %s m from its spot'%tuple(r))
    r=await ev("()=>{G.sv.bound=['boss'];const[x,z]=G.at(46,24);G.goOut(x,z,.8);G.run(60);const a=E.on();G.sv.bound=[];const h=G.haunts.filter(h=>h.kind==='boss'&&!h.g.pal)[0],[c,e]=[h.x,h.z];G.goOut(c+4,e+4,.8);G.run(60);return[a,!!h.d]}");ok('boss' not in r[0] and not r[1],'there is only one Death: with her it isn’t in the churchyard %s, and nobody is at the ruin any more: %s'%tuple(r))
    print('the small one');r=await ev("""()=>{G.summon(null);const[x,z]=G.at(-88.4,-93.4);G.goOut(x,z,3.9);G.run(60);const d=E.of('cherub').who[0].d;G.HUG.ask(d,'wild',0);let i=0;for(;i<60*12&&!d.offer;i++)G.run(1);const a=i/60;G.run(30);G.choose(true);for(i=0;i<60*8&&!G.sv.bound.includes('cherub');i++)G.run(1);G.run(60);return[+a.toFixed(1),G.sv.bound,G.pet&&G.pet.kind,E.on(),document.getElementById('tip').textContent]}""");ok(r[1]==['cherub'] and r[2]=='cherub' and r[3]==[],r)
    r=await ev("()=>{G.run(60*100);return E.on()}");ok(r==[],'nobody else moves in there: %s'%r)
    r=await ev("()=>{G.sv.met=['imp','spider','storm','dark','boss'];G.sv.free=[];for(const h of G.haunts)h.free=false;G.summon(null);G.run(120);const l=Object.values(G.berserk).filter(b=>G.WORRY.known(b)).map(b=>b.kind);const n=l.length;G.sv.bound=[];const m=Object.values(G.berserk).filter(b=>G.WORRY.known(b)).length;G.sv.bound=['cherub'];return[[...new Set(l)].sort(),n,m]}");ok(r[0]==['brute','dark','fire','hexer','imp','knife','snake','spider','storm'] and r[1]>r[2],'the map shows who still needs her, the closest one of every kind: %s (%s places, %s without it)'%tuple(r))
    r=await ev("()=>{G.goHome();G.run(60);const o=G.guests.find(o=>o.kind==='cherub');return[!!o,o&&o.g.position.toArray().map(v=>+v.toFixed(1)),JSON.parse(localStorage.getItem('demons-save')).bound]}");ok(r[0] and r[2]==['cherub'],'at home: %s'%r)
    ok(await ev("()=>G.TUTOR.oops.length+G.WILD.oops.length")==0,'no mistakes: %s'%(await ev("()=>[G.TUTOR.oops,G.WILD.oops]")))
    print('all fine' if not bad else '%d not right'%bad)
tl.go(page,fn,390,780,.4)
