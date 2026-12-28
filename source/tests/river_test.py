# the one at the river: it only comes once she has the last thing for the salve, stays where it falls, and is up again in the same spot when she comes back. python3 river_test.py page.html
import os
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
import os,sys,json,io;os.environ.setdefault('KNOWS_CH','2');sys.path.insert(0,ROOT+'/tests')
import tl
page=sys.argv[1];ok=lambda b,t:print(('  ok   ' if b else '  !!   ')+t,flush=True)
BOT="("+open(ROOT+'/tests/story_bot.js').read()+")()"
JS="""()=>{const RF=p=>{const a=G.at(1,0),b=G.at(0,1);return[+(p.x*a[0]+p.z*a[1]).toFixed(1),+(p.x*b[0]+p.z*b[1]).toFixed(1)]},P=G.P.position;window.RT_={RF,said:[],last:'',log:[],
 /* everybody of that kind who is out there right now */
 all(){return G.demons.filter(d=>d.g.visible&&!d.dead).map(d=>({k:d.kind,at:RF(d.g.position),fear:+(d.fear>0),stun:!!d.stun,odd:!!d.odd,mad:!!d.mad,dark:+d.dark.value.toFixed(2),gap:+Math.hypot(d.g.position.x-P.x,d.g.position.z-P.z).toFixed(1)}))},
 tip(){const t=document.getElementById('tip');const x=t.classList.contains('gone')?'':t.textContent;if(x&&x!==RT_.last)RT_.said.push(x);RT_.last=x}};
 const o=G.run;if(!G.run_){G.run_=o;G.run=n=>{for(let i=0;i<n;i++){o(1);RT_.tip();RT_.look&&RT_.look()}}}}"""
async def fn(pg):
    ev=pg.evaluate;await ev(BOT);await ev(JS)
    print('gathering');await ev("()=>{G.TUTOR.tale.jump(1);G.run(60);G.bot.take=false;RT_.first=null;RT_.look=()=>{if(!RT_.first&&G.demons.some(d=>d.mad&&!d.dead))RT_.first={ready:G.BAG.ready('salve'),bag:JSON.stringify(G.sv.bag),t:G.now2}}}")
    r=await ev("()=>{let n=0;while(n++<60&&G.TUTOR.no('odd'))G.bot.run(5);G.run(60);return{first:RT_.first,left:G.sv.left,all:RT_.all().filter(d=>d.k==='imp'),said:RT_.said.splice(0),ch:G.sv.ch,oops:G.TUTOR.oops}}")
    ok(r['first'] and r['first']['ready'],'it comes when she has everything: %s'%r['first']);print('      ',r['said']);ok(r['left'] and len(r['all'])==1 and r['all'][0]['stun'] and r['all'][0]['at']==r['left'],'it lies there: %s, saved %s'%(r['all'],r['left']));ok(not any('burn up' in s or 'smoke' in s for s in r['said']),'nobody calls it anything')
    left=r['left']
    # she wanders off and comes back
    r=await ev("""l=>{const go=(r,f,n)=>{const[x,z]=G.at(r,f);G.P.position.x=x;G.P.position.z=z;G.run(n)};go(l[0]-24,l[1]-8,200);const a=RT_.all().filter(d=>d.k==='imp');go(l[0]-3,l[1]-1.5,60);return[a,RT_.all().filter(d=>d.k==='imp'),RT_.said.splice(0)]}""",left);ok(len(r[1])==1 and r[1][0]['stun'] and r[1][0]['at']==left and r[1][0]['dark']>.5,'still lying there when she comes back: %s'%r[1]);print('      ',r[2])
    # home, and out again before it's brewed
    r=await ev("""l=>{G.goHome();G.run(120);const ch=G.sv.ch;const[x,z]=G.at(l[0]-3,l[1]-1.5);G.goOut(x-9,z,.8);G.run(60);const[u,w]=G.at(l[0]-3,l[1]-1.5);G.P.position.x=u;G.P.position.z=w;G.run(60);return[ch,G.sv.ch,RT_.all().filter(d=>d.k==='imp')]}""",left);ok(len(r[2])==1 and r[2][0]['stun'] and r[2][0]['at']==left and r[2][0]['dark']>.5,'chapter %s, out again without the salve: %s'%(r[1],r[2]))
    await pg.reload();await ev(BOT);await ev(JS);await ev("()=>{G.run(60)}")
    r=await ev("""l=>{const[x,z]=G.at(l[0]-12,l[1]-2);G.goOut(x,z,.8);G.run(60);const[u,w]=G.at(l[0]-3,l[1]-1.5);G.P.position.x=u;G.P.position.z=w;G.run(40);return[G.sv.ch,G.sv.left,RT_.all().filter(d=>d.k==='imp')]}""",left);ok(len(r[2])==1 and r[2][0]['stun'] and r[2][0]['at']==left,'after closing the page: %s'%r)
    # brew, and off to the village on foot
    r=await ev("()=>{G.goHome();G.run(120);G.bot.take=false;let n=0;while(n++<60&&G.sv.ch<4)G.bot.run(2);return[G.sv.ch,JSON.stringify(G.sv.bag)]}");ok(r[0]==4,'brewed: %s'%r)
    r=await ev("""l=>{RT_.said.length=0;const L=[];let was='';RT_.look=()=>{const a=RT_.all().filter(d=>d.k==='imp'),s=a.map(d=>[d.fear,d.stun,d.mad].join()).join(' | ');if(s!==was){was=s;L.push([a.map(d=>d.at.join('/')+' fear '+d.fear+(d.stun?' lies':'')+(d.mad?' mad':'')+' gap '+d.gap).join(' | '),'she '+RF_(G.P.position)])}};window.RF_=RT_.RF;let n=0;while(n++<80&&G.sv.ch===4&&G.TUTOR.no('smoke'))G.bot.run(3);G.bot.run(6);RT_.look=null;return{L,said:RT_.said.splice(0),ch:G.sv.ch,known:!G.TUTOR.no('smoke'),oops:G.TUTOR.oops}}""",left)
    for l in r['L']:print('      ',l)
    print('      ',r['said']);first=[l for l in r['L'] if l[0]]
    at=[float(v) for v in first[0][0].split(' ')[0].split('/')] if first else [999,999];ok(abs(at[0]-left[0])+abs(at[1]-left[1])<3,'there it is, where she left it (%s, %s)'%(at,left));ok('It’s up again!' in r['said'] and 'It’s back!' not in r['said'] and r['known'] and not r['oops'],'and it is up again, and she dispels it')
tl.go(page,fn,390,844,.5)
