# is there a sound for everything, and is it the right one. python3 snd_test.py page.html
import sys,os;os.environ.setdefault('KNOWS_CH','8')
import tl,shots2
shots2.HOOK=shots2.HOOK.replace("window.G={","window.G={EARS,NAVE,BAG,openWin,finishRite,gest,PLACES,F,RT,",1)
page=sys.argv[1];bad=[]
def ok(c,t):print(('  ok   ' if c else '  BAD  ')+str(t)[:420],flush=True);c or bad.append(t)
async def fn(pg):
    ev=pg.evaluate
    await ev("async()=>{for(let i=0;i<100&&!SND.list.size;i++)await new Promise(f=>setTimeout(f,100));SND.need([...SND.list.keys()]);for(let i=0;i<300;i++){let k=true;for(const q of SND.list.values())if(q.raw.filter(Boolean).length+q.buf.filter(Boolean).length<q.n)k=false;if(k)break;await new Promise(f=>setTimeout(f,200))}}")
    await ev("()=>{window.LOG=[];SND.lab(1);const run=G.run;G.run=(n,f)=>{for(let i=0;i<n;i++){run(1);f&&f(i);SND.tick(1/60);G.EARS.frame(1/60)}};window.heard=()=>[...new Set(LOG.splice(0).map(q=>q[1]))]}")
    r=await ev("()=>{const l=[...SND.list.values()];return[l.length,l.filter(q=>[...Array(q.n)].some((_,i)=>{const x=q.raw[i];return!x||!x[0].length||x[0].some(v=>!(Math.abs(v)<=1))})).map(q=>q.name)]}");ok(r[0]>250 and r[1]==[],'%d sounds, all of them made, none of them broken: %s'%tuple(r))
    # what she walks on
    r=await ev("""()=>{G.calm();const o={};const spots={'the square':[4.4,-7],'the dock':[52.4,-137],'deep in the woods':[-150,195],'the burnt fields':[14,226],'the path to the village':[0,-30],'the marsh':[-150,-79]};for(const n in spots){const[x,z]=G.at(...spots[n]);G.goOut(x,z,.8);G.alone();G.run(20);heard();for(const k of['KeyW','KeyD','KeyS','KeyA']){G.keys[k]=true;G.run(70);G.keys[k]=false}o[n]=heard().filter(s=>s.startsWith('step.')&&s!=='step.soft')}
      G.goHome(.6,1.4,0,.75);G.run(20);heard();const p=(x,y,z)=>{G.P.position.set(x,y,z);return G.EARS.under(x,z)};o.home=[p(.5,1.5,1.2),p(1.5,1.5,-3.9),p(-2.55,-1.2,3.2),p(6.5,-2.05,-.8)];return o}""");print('      ',r)
    ok('step.stone' in r['the square'] and 'step.wood' in r['the dock'] and 'step.leaves' in r['deep in the woods'] and 'step.ash' in r['the burnt fields'],'every ground has its own')
    ok(r['home']==['rug','wood','stone','stone'],'and so has every floor at home: %s'%r['home'])
    # every kind of devil: hums, screams, winds up and hits
    r=await ev("""()=>{const o={};const[x,z]=G.at(118,68);G.goOut(x,z,.8);G.alone();for(const k of['imp','brute','hexer','boss','fire','dark','snake','spider','knife','storm','fallen']){G.me.hp=100;G.me.down=0;G.spawn(k,90,x+2.4,z+1.6);const d=G.demons[G.demons.length-1];d.hp=d.max=1e6;G.run(2);heard();G.target=d;G.harm(d,3);for(let i=0;i<60*16;i++){G.me.hp=100;G.me.inv=0;G.run(1)}const h=heard();G.target=null;d.mad=false;d.dead=1e9;d.g.visible=false;d.run=null;for(const l of[G.teles,G.hits])while(l.length)G.art.give(l.pop().o);d.later.length=0;o[k]=[h.includes(k+'.mad'),h.includes('rise.'+k),h.includes('hit.'+k),h.includes(k+'.hurt'),h.includes('hurt')]}return o}""")
    for k in r:ok(all(r[k]),'%s: %s'%(k,r[k]))
    # her spells
    r=await ev("""()=>{const[x,z]=G.at(118,68);G.goOut(x,z,.8);G.me.hp=100;G.spawn('imp',91,x+5,z+3);const d=G.demons[G.demons.length-1];window.D=d;d.hp=d.max=400;d.held=1e9;heard();G.target=d;G.run(5);const o=[];for(const i of[0,1,2,3]){G.me.cd.fill(0);G.cast(i);G.run(80);o.push(heard())}G.cast(3);G.run(4);G.cast(3);G.run(20);o.push(heard());d.hp=1;G.harm(d,9);G.run(30);o.push(heard());G.choose(false,d);G.run(200);o.push(heard());return o}""")
    ok('bolt' in r[0] and 'bolt.hit' in r[0],r[0]);ok('charge' in r[1] and 'blast' in r[1] and 'blast.hit' in r[1],r[1]);ok('ward' in r[2],r[2]);ok('frost' in r[3] and 'frost.hit' in r[3],r[3]);ok('deny' in r[4],r[4]);ok('stun' in r[5] and 'imp.hurt' in r[5],r[5]);ok('slash.hit' in r[6] and 'dispel' in r[6],r[6])
    # the pot, the windows
    r=await ev("""()=>{const B=G.BAG,o=[];G.sv.bag={};for(const[i,n]of B.BOOK.ache.need)G.sv.bag[i]=n;G.goHome(-.12,-.55);G.run(30);heard();B.cook('ache');G.run(20);document.querySelectorAll('#cook .tray button').forEach(e=>e.click());G.run(120);o.push(heard());let n=0,st=0;while(B.cooking&&n++<900){const q=B.cooking;if(q.ph==='stir'&&q.c){q.from=1;q.last=Math.atan2(Math.sin(n*.08),Math.cos(n*.08));q.turn+=.01;if(SND.levels().some(l=>l.startsWith('stir')&&+l.split(' ')[1]>.2))st=1}G.run(1)}o.push(heard(),st);G.run(200);heard();
      for(const w of['bagb','mapb','bookb']){document.getElementById(w).click();G.run(3);o.push(heard());for(const b of document.querySelectorAll('.seal,#pack .x'))if(b.offsetParent)b.click();G.run(3);o.push(heard())}return o}""")
    ok('plop' in r[0],r[0]);ok('brewed' in r[1] and r[2]==1,'%s, and the spoon'%r[1]);ok('bag.open' in r[3] and 'bag.close' in r[4] and 'map.open' in r[5] and 'map.close' in r[6] and 'book.open' in r[7] and 'book.close' in r[8],r[3:])
    # everybody has a voice
    r=await ev("""()=>{const o={};for(const k of['hunter','baker','seamstress','shepherd','farmer','girl','digger','woodcutter','priest','innkeeper']){const[x,z]=G.at(.4,-7.9);G.goOut(x,z,.8);G.JOBS.s.rest=1e7;G.sv.jobs=[];const p=G.TOWN.folk.find(p=>p.kind===k);p.x=x+1.6;p.z=z+.4;p.path=null;p.t=99;p.run=null;G.run(2);heard();let a=G.TALK.ask(p),n=0;while(!G.TALK.talks()&&n++<300)G.run(1);G.run(50);o[k]=heard().filter(s=>s.startsWith(k+'.')).length;G.TALK.stop();G.run(20)}return o}""");ok(all(v>0 for v in r.values()),r)
    # doors, and the church
    r=await ev("""()=>{const o=[];G.goHome(-2.55,3.9,0,Math.PI);G.P.position.y=-1.2;G.run(3);heard();return SND.stats().room}""");ok(r=='wood','at home it sounds like a room full of wood: %s'%r)
    r=await ev("()=>{G.NAVE.enter();G.run(90);const a=SND.stats().room;G.goOut(...G.at(28,16),.8);G.run(90);return[a,SND.stats().room]}");ok(r==['church','out'],r)
    # tunes
    r=await ev("""()=>{G.calm();const o={};for(const[n,r,f]of[['The village',2,-12],['The meadow',118,68],['Lakeside',52,-122],['The marsh',-150,-74],['Travelling show',95,-108],['Deep forest',-150,195]]){const[x,z]=G.at(r,f);G.goOut(x,z,.8);G.alone();G.run(60*6);o[n]=SND.wish}return o}""");ok(r=={'The village':'village','The meadow':'meadow','Lakeside':'water','The marsh':'dark','Travelling show':'show','Deep forest':'woods'},r)
    r=await ev("[[...SND.lost],SND.oops,G.EARS.oops,G.TUTOR.oops]");ok(r==[[],[],[],[]],r)
    print('all fine' if not bad else '%d BAD'%len(bad))
tl.go(page,fn,390,780,1)
