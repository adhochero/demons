# a berserk one stays berserk until she dispels it herself, whoever is calm out there is one she has helped, and it takes more than one quest until people stop being afraid of a kind. python3 stay_test.py page.html
import os
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
import sys,os,json;os.environ.setdefault('KNOWS_CH','6');sys.path.insert(0,ROOT+'/tests')
import tl,shots2
shots2.HOOK=shots2.HOOK.replace("window.G={","window.G={DENS,fears,with_,num,lessFear,marks,eased_:(h,f)=>eased(h,f),out_:out,moodOf,stir_:n=>stir(9,n),fearStep_:()=>{fearT=0;fearStep(0)},gone_:gone,taken_:(d,q)=>taken(d,q),get hope(){return hope},get sayT(){return sayT},keep_:keep,",1)
page=sys.argv[1];bad=[]
def ok(c,t):
    print('ok ' if c else 'BAD',t,flush=True)
    if not c:bad.append(t)
JS="""()=>{const D=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z);window.V={
 wild:k=>Object.values(G.berserk).filter(b=>!k||b.kind===k).length,
 devils:k=>G.packs.filter(g=>!g.pal&&g.fear).reduce((n,g)=>n+g.who.filter(h=>!h.free&&(!k||h.kind===k)).length,0),
 calm:()=>G.packs.filter(g=>!g.pal).flatMap(g=>g.who).filter(h=>!G.out_(h)&&(h.free||!h.g.fear)),
 /* as on the first day in chapter 6: nobody helped, nobody at her side */
 fresh(ch=6,did=[],mill=0){G.TUTOR.tale.halt();G.sv.ch=ch;G.sv.did=[...did];G.sv.mill=mill;G.sv.bound=[];G.sv.from={};G.sv.free=[];G.sv.met=[];G.summon(null);G.JOBS.s.rest=1e7;G.sv.jobs=[];for(const h of G.haunts){h.free=h.friend=false;h.back=0}for(const g of G.packs)g.later=false;G.fearStep_()},
 there(i,m=12){const g=G.packs[i];const q=g.fear||g;G.goOut(q.x+m*.7,q.z+m*.3,.8);G.run(90);return g.who.filter(h=>h.on).length},
 /* everybody she could see at one home */
 seen(i){const g=G.packs[i];G.goOut(g.x+13,g.z+4,.8);G.run(75);return G.demons.filter(d=>d.mind&&!d.dead&&!d.mind.g.pal&&D(d.g.position,g)<40).map(d=>({k:d.kind,i:d.mind.g.i,fear:!!d.fear,free:!!d.mind.h.free}))},
 help(h){const d=h.d;if(!d)return false;G.harm(d,9999);G.run(12);G.P.position.x=d.g.position.x+d.r+.8;G.P.position.z=d.g.position.z+.3;G.run(1);G.choose(false,d);G.run(6);return!d.fear&&h.free}}}"""
async def fn(pg):
    ev=pg.evaluate;await ev(JS);await ev("("+open(ROOT+'/tests/story_bot.js').read()+")()")
    # 1. nothing calms any of them down from afar
    a=await ev("()=>{V.fresh();return[V.wild(),V.devils(),V.calm().length]}");ok(a[0]==64 and a[1]==114 and a[2]==0,'at the start %d places, %d devils, and %d calm ones'%tuple(a))
    r=await ev("()=>{V.fresh();const a=V.devils();V.fresh(6,[],4);return[a,V.devils(),V.wild('spider')]}");ok(r[0]==r[1] and r[2]==8,'the seamstress isn’t afraid any more, and all the other spiders are still the way they were: %s'%r)
    ALL=['knees','cloud','sheep','burn','bear','sled','wood','laughed','show','dark','girl','shed','marsh','calmed','grave']
    r=await ev("d=>{V.fresh(10,d,4);return[V.devils(),Object.fromEntries(['imp','spider','fire','storm','dark','brute','hexer','snake','knife','boss'].map(k=>[k,G.fears(k)]))]}",ALL);ok(r[0]>=a[1]-1,'every quest is done, and nobody has calmed down by that: %s'%r[0]);print('    how afraid they still are:',r[1]);ok(all(v>0 for v in r[1].values()),'one quest isn’t enough for any of them')
    r=await ev("()=>{V.fresh(6,[],3);const n=V.there(49),g=G.packs[9];V.there(9,13);const h=g.who[0],d=h.d,a=!!d.fear&&!!d.fog;G.sv.mill=4;G.run(240);return[a,!!h.d.fear,!!h.d.fog,h.free]}");ok(r==[True,True,True,False],'she stands next to one while people stop being afraid: it stays berserk: %s'%r)
    r=await ev("()=>{V.fresh(11);const a=V.devils();G.sv.ch=12;G.fearStep_();G.run(60);const b=V.devils();return[a,b,V.calm().length,G.fears('imp')]}");ok(r[1]>=r[0]-1 and r[2]==0 and r[3]==0,'after the end nobody is afraid, and the ones that are left still need her: %s'%r)
    # 2. whoever is calm out there is one she has helped. All the homes, one after the other, late in the story
    r=await ev("()=>{V.fresh(9,['knees','cloud','sheep','burn','bear','sled','wood','laughed','show','dark','girl','shed','marsh','mass'],4);for(const h of[G.packs[24].who[1],G.packs[47].who[0],G.packs[12].who[0]]){G.sv.met.push(h.kind);G.marks(h);G.moodOf(h.g)}const calm=new Set(),odd=[];let n=0;for(const g of G.packs)if(!g.pal)for(const o of V.seen(g.i)){n++;if(!o.fear){calm.add(o.k+o.i);if(!o.free)odd.push(o)}}return[n,[...calm].sort(),odd]}")
    ok(r[1]==['dark12','imp24','imp47'] and not r[2],'at every home once: %d devils seen, calm are only the ones she has helped: %s %s'%tuple(r))
    # 3. she takes one home: it's missing out there, and when it goes back it's there again
    r=await ev("()=>{V.fresh();V.there(24);const g=G.packs[24],l=[];for(const h of g.who)l.push(V.help(h));G.run(200);for(const h of g.who)if(h.d)h.d.offer=0;return[l,V.wild('imp'),g.who.map(h=>h.on)]}");ok(r[0]==[True]*3,'three Fangs, all of them helped: %s'%r)
    r=await ev("()=>{const g=G.packs[24],h=g.who[1],d=h.d;G.taken_(d,true);G.run(3);const a=[...G.sv.bound];for(let i=0;i<60*150;i++)G.run(1);const b=g.who.filter(h=>h.on).length;V.there(3);const c=V.there(24);G.keep_();return[a,G.sv.from,b,c,g.who.map(h=>G.with_(h))]}");ok(r[0]==['imp'] and r[1]=={'imp':24*32+1} and r[2]==2 and r[3]==2 and r[4]==[False,True,False],'one of them comes along. After two and a half minutes there are two, and when she comes back, too: %s'%r)
    save=await ev("()=>localStorage.getItem(Object.keys(localStorage).find(k=>k.startsWith('demons-save')))")
    r=await ev("()=>{G.sv.bound=[];G.summon(null);G.run(60);V.there(3);return V.there(24)}");ok(r==3,'let go again, there are three: %s'%r)
    # 4. one that was only there for the story has a home, too
    r=await ev("()=>{V.fresh();G.goOut(...G.at(128,40),.8);G.run(20);const n=V.devils('storm');const h=G.WILD&&G.packs[27];return n}");n0=r
    r=await ev("""()=>{V.fresh(6,[],4);G.TUTOR.tale.jump(6);let k=0;G.sv.ch=-1;while(G.sv.ch!==6&&k++<400)G.run(1);G.JOBS.s.rest=1e7;G.sv.jobs=[];G.run(60);const t=G.bot.run(260,()=>G.sv.did.includes('sheep')&&!G.TUTOR.tale.acts);return[+t.toFixed(0),G.sv.did.includes('sheep'),G.packs[27].who.map(h=>h.free),G.sv.bound,G.sv.from,G.demons.filter(d=>d.mind&&d.mind.g.i===29&&!d.dead).length,G.TUTOR.oops.slice(-2)]}""")
    ok(r[1] and r[2]==[True,True] and not r[6],'the shepherd’s sheep: the two storms live there now: %s'%r);ok(r[5]==0,'and the five by the signpost don’t pop up right next to him')
    r=await ev("()=>{G.TUTOR.tale.halt();const f=()=>{const[x,z]=G.at(114.2,68.6);G.goOut(x,z,.8)};V.there(3);G.run(30);const a=V.there(29,14);return[a,G.packs[29].who.map(h=>h.d&&!!h.d.fear)]}");ok(r[0]==5 and all(r[1]),'when she comes back later they’re there, all five berserk: %s'%r)
    # 5. what it takes until nobody is afraid of a kind
    r=await ev("()=>{V.fresh(6,[],0);const l=[G.fears('brute')];G.sv.did.push('wood');l.push(G.fears('brute'));const said=[];for(const i of[3,21,48]){const h=G.packs[i].who[0];h.friend=true;G.eased_(h,1);l.push(G.fears('brute'));said.push(G.hope&&G.hope.s)}return[l,said,V.wild('brute'),G.berserk[51]&&1]}")
    ok(r[0]==[4,3,2,1,0],'the woodcutter and three places: %s'%r[0]);ok(r[1][:2]==['This place is calm now. People will be a little less afraid.']*2 and r[1][2].startswith('Nobody in the village'),'she thinks about it: %s'%r[1]);ok(r[2]==3 and r[3]==1,'and the last three Bears are still berserk')
    r=await ev("()=>{G.goOut(...G.at(60,-20),.8);let t=0;while(G.hope&&t<20){G.run(1);t+=1/60}return[+t.toFixed(1),document.getElementById('tip').textContent]}");ok(r[1].startswith('Nobody in the village is afraid of them') and r[0]<8,'it’s said once it’s quiet: %s'%r)
    r=await ev("()=>[G.lessFear('brute','He','bears'),G.lessFear('hexer','She','clowns')]");print('   ',r);ok('still are' in r[1] and r[0].startswith('Nobody is afraid'),'what the story says fits')
    r=await ev("()=>{V.fresh(6,['knees','sheep','burn','wood','show','girl','marsh'],4);for(const g of G.packs)if(!g.pal&&g.kinds[0]==='storm'&&![29].includes(g.i)&&G.DENS[g.i])for(const h of g.who)if(h.kind==='storm'){G.marks(h)}G.fearStep_();const c={};for(let i=0;i<300;i++){G.sv.worry=null;if(G.WORRY.begin_)break}return[G.fears('storm'),V.wild('storm')]}");ok(r==[0,1],'storms: nobody is afraid, one place is left: %s'%r)
    # 6. the sermon: half of those she has helped, never the one with her, never a kind nobody is afraid of
    r=await ev("""()=>{const tot=[0,0],odd=[];for(let q=0;q<4;q++){V.fresh(6,[],4);G.TUTOR.tale.jump(8);let k=0;G.sv.ch=-1;while(G.sv.ch!==6&&k++<400)G.run(1);G.JOBS.s.rest=1e7;G.sv.jobs=[];
      /* storms: the quest and three places. And ten others */
      /* no kind that nobody is afraid of by then, apart from the storms */const l=[41,45,53,16,28,14,25,23,40,11,34,10,12];for(const i of l)for(const h of G.packs[i].who)G.marks(h);G.sv.bound=['snake'];G.sv.from={snake:14*32};G.sv.met=['imp','snake','storm','fire','knife','hexer','spider','dark'];G.sv.mill=3;G.fearStep_();const f=G.fears('storm');
      const t=G.bot.run(260,()=>G.sv.did.includes('mass')&&!G.TUTOR.tale.acts);if(!G.sv.did.includes('mass')){odd.push('no sermon '+t);continue}
      const c=i=>G.packs[i].who.every(h=>h.free);if(f!==0)odd.push('fear '+f);for(const i of[41,45,53,27,49,14])if(!c(i))odd.push('home '+i);const m=l.filter(i=>![41,45,53,14].includes(i));tot[0]+=m.filter(c).length;tot[1]+=m.length;
      const saved=new Set(G.sv.free.map(n=>n>>5)),free=new Set(G.haunts.filter(h=>h.free).map(h=>h.g.i));if([...saved].sort().join()!==[...free].sort().join())odd.push('saved '+[...saved])}
      return[tot,odd,G.TUTOR.oops.slice(-2)]}""");ok(not r[1] and not r[2] and .25<r[0][0]/r[0][1]<.75,'after the sermon %d of %d places are still calm %s %s'%(r[0][0],r[0][1],r[1],r[2]))
    # 7. what's saved: the same after a reload, and a game from before all this
    await pg.add_init_script("if(sessionStorage.stay)localStorage.setItem('demons-save',sessionStorage.stay)")
    async def load(o):
        await ev("o=>{sessionStorage.stay=typeof o==='string'?o:JSON.stringify(o)}",o);await pg.reload();await pg.wait_for_function("window.G&&G.packs");await ev(JS);await ev("()=>{G.JOBS.s.rest=1e7;G.fearStep_()}")
    await load(save);r=await ev("()=>[G.sv.from,G.packs[24].who.map(h=>[h.free,G.with_(h)]),V.there(24)]");ok(r[0]=={'imp':24*32+1} and r[1]==[[True,False],[True,True],[True,False]] and r[2]==2,'after a reload two of them are there: %s'%r)
    old=json.loads(save);know=old['know']
    base=dict(bound=['storm','imp'],active='imp',mill=4,tut=99,ch=10,know=know,free=[24*32+1,49*32+1],met=['imp','storm','spider','dark'],did=['river','knees','sheepAsk','cloud','sheep','burnAsk','burn','mass','bear','sled','wood','laughed','show','lamp','dark','girl','marshAsk','shed','marsh','calmed'],jobs=[],cures=5,heard=[],read=[],bag={})
    await load(base);r=await ev("()=>{const l=V.calm();return[l.map(h=>h.kind+h.g.i).sort(),G.sv.from,G.sv.kin,V.wild('boss'),V.wild()]}");ok(set(r[0])-{'imp17','imp24'}=={'storm27','spider49','brute3','hexer20','dark64','snake4'} and len(r[0])==7 and r[1]['storm']==27*32 and r[1]['imp'] in(17*32,24*32) and r[2]==1 and r[3]==0,'a game from before: the ones from the story are at home, and the two that are with her aren’t: %s'%r)
    print('ALL FINE' if not bad else 'BAD: %s'%bad)
tl.go(page,fn,390,780,1)
