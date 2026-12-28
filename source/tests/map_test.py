# the map: taken from the table, it never opens by itself, it flashes in the corner until it has been opened once, and stays quiet after that. python3 map_test.py page.html
import os
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
import os,sys,json;os.environ.setdefault('KNOWS_CH','1');sys.path.insert(0,ROOT+'/tests')
import tl
page=sys.argv[1];ok=lambda b,t:print(('  ok   ' if b else '  !!   ')+t,flush=True)
async def fn(pg):
    ev=pg.evaluate
    READY="()=>{G.TUTOR.tale.jump(0);G.run(200);let n=0;while(G.TUTOR.wants()!=='map'&&n++<80){const w=G.TUTOR.wants();if(!G.room){G.goHome();G.run(60);continue}if(w){const s=G.BAG.SPOTS[w];G.P.position.set(s.x,1.5,s.z);G.run(40);if(!G.BAG.use.hidden)G.BAG.use.click()}G.run(60);const x=document.querySelector('#pack .x');if(x&&!document.getElementById('pack').hidden)x.click();if(G.TALK.on())G.TALK.next()}G.run(200);return[G.sv.ch,G.TUTOR.wants()]}"
    COUNT="()=>{window.FL=0;const o=Element.prototype.animate;if(!window.AN){window.AN=o;Element.prototype.animate=function(...a){if(this.classList&&this.classList.contains('ring'))FL++;return AN.apply(this,a)}}}"
    await ev(COUNT);r=await ev(READY);ok(r==[1,'map'],'ready: %s'%r)
    r=await ev("()=>{G.P.position.set(1.45,1.5,.6);G.run(20);const t=G.BAG.use.hidden?'':G.BAG.use.textContent;G.BAG.use.click();G.run(1);const a=[!!document.querySelector('.mapup'),document.getElementById('mapw').className,document.getElementById('chart').hidden,document.querySelector('.goal,#goal').hidden];let k=0;while(document.querySelector('.mapup')&&k++<200)G.run(1);const tip=document.getElementById('tip').textContent;G.run(30);return{t,a,k,tip,mapw:document.getElementById('mapw').className,open:!document.getElementById('chart').hidden,ch:G.sv.ch,goal:G.TRAIL.mark&&G.TRAIL.mark.n,oops:G.TUTOR.oops}}");ok(r['t']=='Take the map' and not r['open'] and r['mapw']=='' and r['ch']==2 and not r['oops'],str(r))
    r=await ev("()=>{const l=[];for(let i=0;i<8;i++){const a=FL;G.run(300);l.push(FL-a)}return l}");ok(r[0]>=2 and r[-1]>=1,'it flashes, how often in 5 seconds each: %s'%r)
    r=await ev("()=>{document.getElementById('mapb').click();G.run(5);const o=!document.getElementById('chart').hidden;document.getElementById('mapb').click();const a=FL;G.run(1200);return[o,FL-a,G.sv.did]}");ok(r[0] and r[1]==0 and 'chart' in r[2],'opened once, then it is quiet: %s'%r)
    await pg.reload();await ev(COUNT);r=await ev("()=>{G.run(900);return[FL,G.sv.ch,G.sv.did]}");ok(r[0]==0,'after a reload it stays quiet: %s'%r)
    # closed before it has been opened
    await ev(READY);await ev("()=>{G.P.position.set(1.45,1.5,.6);G.run(20);G.BAG.use.click();G.run(100)}");await pg.reload();await ev(COUNT);r=await ev("()=>{G.run(400);return[FL,G.sv.ch,G.sv.did,document.body.className]}");ok(r[0]>0,'closed before opening it: it goes on: %s'%r)
    # closed while it is flying
    await ev(READY);await ev("()=>{G.P.position.set(1.45,1.5,.6);G.run(20);G.BAG.use.click();G.run(12)}");await pg.reload();await ev(COUNT);r=await ev("()=>{G.run(400);return[FL,G.sv.ch,G.sv.know.includes('map'),document.getElementById('mapw').className]}");ok(r[2] and r[3]=='','closed while it flies: %s'%r)
    # jumped away while it is flying
    await ev(READY);r=await ev("()=>{G.P.position.set(1.45,1.5,.6);G.run(20);G.BAG.use.click();G.run(12);G.TUTOR.tale.jump(8);G.run(200);return[!!document.querySelector('.mapup'),document.getElementById('mapw').className,G.sv.ch,FL,G.TUTOR.oops]}");ok(not r[0] and r[1]=='' and not r[4],'somewhere else in the middle of it: %s'%r)
    a=await ev("()=>FL");await ev("()=>G.run(900)");ok(await ev("()=>FL")==a,'later in the story it never flashes')
tl.go(page,fn,390,844,.5)
