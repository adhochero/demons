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
    # she takes it before she's looked at the recipes, and goes in and out in between, through the door
    await ev("("+open(ROOT+'/tests/story_bot.js').read()+")()")
    await ev("""()=>{window.B_=()=>{const e=document.getElementById('goal');return e.hidden?null:/d0405f/.test(e.innerHTML)?'map':/6fae62/.test(e.innerHTML)?'recipes':'something'};
      window.now_=()=>[G.sv.ch,G.TUTOR.wants(),B_()];
      window.at_=k=>{const s=G.BAG.SPOTS[k];G.P.position.set(s.x,1.5,s.z);for(let i=0;i<500&&G.BAG.use.hidden;i++)G.run(1);return G.BAG.use.hidden?null:G.BAG.use.textContent};
      window.mid_=()=>{G.P.position.set(-.2,1.5,2.2);G.run(200)};
      window.out_=()=>{G.P.position.set(-2.55,-1.2,4.6);G.bot.rest();G.run(5);for(let i=0;i<500&&(G.room||G.trip);i++){G.bot.push(0,-1,false);G.run(1)}G.bot.rest();G.run(60);return!G.room};
      window.in_=()=>{G.P.position.x=-2.9;G.P.position.z=125.52;G.run(5);for(let i=0;i<500&&(!G.room||G.trip);i++){G.bot.push(-1,0,false);G.run(1)}G.bot.rest();G.run(60);return!!G.room};
      window.start_=()=>{G.TUTOR.tale.jump(0);G.sv.ch=0;let n=0;while(G.sv.ch!==1&&n++<400)G.run(1);G.run(60);G.goHome();mid_();G.run(400)}}""")
    find="()=>{const b=[...document.querySelectorAll('button')].find(b=>b.offsetParent&&/Find these|Show me where/.test(b.textContent));const t=b&&b.textContent;if(b)b.click();return t}"
    await ev("()=>start_()");r=await ev("()=>{const l=[now_()];l.push(at_('map'));G.BAG.use.click();G.run(150);mid_();l.push(now_());return l}");ok(r==[[1,'herbs','recipes'],'Take the map',[1,'herbs','recipes']],'the map first, the recipes are still next: %s'%r)
    r=await ev("()=>{const l=[out_(),now_()];G.run(600);l.push(B_(),in_(),(mid_(),now_()));return l}");ok(r==[True,[1,'herbs',None],None,True,[1,'herbs','recipes']],'out of the door and in again: nothing stays on the screen outside: %s'%r)
    r=await ev("()=>{const l=[at_('herbs')];G.BAG.use.click();G.run(20);return l}");t=await ev(find);r+=[t]+await ev("()=>{const l=[];let seen=false;for(let i=0;i<240;i++){G.run(1);seen=seen||!!B_()||!!G.SCENE.busy}l.push(seen,now_(),G.TRAIL.mark&&G.TRAIL.mark.n);l.push(out_(),B_(),G.TUTOR.oops);return l}");ok(r[:2]==['Recipes','Find these'] and r[2] is False and r[3]==[2,None,None] and r[4] and r[5] and r[6] is None and not r[7],'then the recipe, and off to the river: %s'%r)
    # the other way round, and out in between
    await ev("()=>start_()");await ev("()=>{at_('herbs');G.BAG.use.click();G.run(20)}");await ev(find);r=await ev("()=>{G.run(60);mid_();const l=[now_()];l.push(out_(),now_());G.run(600);l.push(B_(),in_(),(mid_(),now_()));l.push(at_('map'));G.BAG.use.click();G.run(150);l.push(now_());return l}");ok(r==[[1,'map','map'],True,[1,'map',None],None,True,[1,'map','map'],'Take the map',[2,None,None]],'the recipe first, and out and in again before the map: %s'%r)
tl.go(page,fn,390,844,.5)
