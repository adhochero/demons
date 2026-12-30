# by the river: it only comes once she has the last thing for the salve. She won't kill it, she dispels it, it gets her the grimoire, and then she can keep it. Then the salve, the farmer, and where all of it comes from. And what if she runs home in the middle of it. python3 river_test.py page.html
import os
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
import os,sys,json;os.environ.setdefault('KNOWS_CH','2');sys.path.insert(0,ROOT+'/tests')
import tl
page=sys.argv[1];bad=0
def ok(b,t):
    global bad
    bad+=not b;print(('  ok   ' if b else '  !!   ')+str(t),flush=True)
BOT="("+open(ROOT+'/tests/story_bot.js').read()+")()"
JS="""()=>{window.RT_={first:null,look(){if(!RT_.first&&G.demons.some(d=>d.mad&&!d.dead))RT_.first={ready:G.BAG.ready('salve'),bag:JSON.stringify(G.sv.bag)}},
 play(sec,stop){for(let i=0;i<sec*60;i++){G.bot.step();G.run(1);RT_.look();if(stop&&stop())return+(i/60).toFixed(1)}return sec}};const o=G.TUTOR;return 1}"""
ST="()=>({ch:G.sv.ch,did:G.sv.did.join(' '),know:['odd','smoke','book','read','circle','why'].filter(k=>G.sv.know.includes(k)).join(' '),bound:G.sv.bound.join(' '),own:G.sv.own.join(' '),bag:JSON.stringify(G.sv.bag),oops:G.TUTOR.oops})"
async def fn(pg):
    ev=pg.evaluate;await ev(BOT);await ev(JS);BASE="{G.TUTOR.tale.jump(1);G.sv.bound=[];G.summon(null);G.run(60);G.bot.log.length=0;G.bot.said.clear();G.bot.t=0;RT_.first=null}"
    for take in(True,False):
        print('she keeps it' if take else 'she lets it go');await ev("t=>{"+BASE[1:-1]+";G.bot.take=t}",take)
        for k in range(40):
            t=await ev("()=>RT_.play(10,()=>G.sv.ch>2)")
            if t<10:break
        s=await ev(ST);f=await ev("()=>RT_.first")
        for q in await ev("()=>G.bot.log.splice(0)"):print('       ',q[0],q[1])
        ok(f and f['ready'],'it comes when she has everything: %s'%f);ok(s['ch']==3 and all(k in s['know'] for k in('odd','smoke','book','read')) and not s['oops'],s);ok((s['bound']=='imp')==take,'hers: %s'%s['bound'])
        for k in range(40):
            t=await ev("()=>RT_.play(10,()=>G.sv.ch>5)")
            if t<10:break
        for q in await ev("()=>G.bot.log.splice(0)"):print('       ',q[0],q[1])
        s=await ev(ST);ok(s['ch']==6 and 'why' in s['know'] and 'knees' in s['did'] and 'fearIn' in s['did'] and 'hat:straw' in s['own'] and 'carrots' in s['bag'] and not s['oops'],s);ok(not await ev("()=>G.demons.some(d=>d.mad&&!d.dead)"),'and nobody is after her')
        left=await ev("()=>[G.demons.filter(d=>d.mind&&d.mind.h.g.i<0).length,G.demons.filter(d=>d.mind&&d.mind.wait>1e6).length]");ok(left==[0,0],'the one from the river has gone home, and nobody just stands around: %s'%left)
    print('she runs home before it is over');await ev("()=>{"+BASE[1:-1]+";G.bot.take=true;for(let i=0;i<60*240&&!G.demons.some(d=>d.mad&&!d.dead);i++){G.bot.step();G.run(1)}G.run(30);G.goHome();G.run(200)}");s=await ev(ST);print('       ',s)
    for k in range(50):
        t=await ev("()=>RT_.play(10,()=>G.sv.ch>5)")
        if t<10:break
    for q in await ev("()=>G.bot.log.splice(0)"):print('       ',q[0],q[1])
    s=await ev(ST);ok(s['ch']==6 and 'book' in s['know'] and 'why' in s['know'] and not s['oops'],s)
    print('she goes down in the middle of it');await ev("()=>{"+BASE[1:-1]+";G.bot.take=true;G.bot.god=false;for(let i=0;i<60*240&&!G.demons.some(d=>d.mad&&!d.dead);i++){G.bot.step();G.run(1)}G.run(60);G.me.hp=1;let n=0;while(n++<900&&!G.me.down){G.me.hp=Math.min(G.me.hp,1);G.run(1)}G.run(400)}");s=await ev(ST);print('       ',s,await ev("()=>[G.room,G.me.down,G.me.hp]"));await ev("()=>{G.bot.god=true}")
    for k in range(60):
        t=await ev("()=>RT_.play(10,()=>G.sv.ch>5)")
        if t<10:break
    for q in await ev("()=>G.bot.log.splice(0)"):print('       ',q[0],q[1])
    s=await ev(ST);ok(s['ch']==6 and s['bound']=='imp' and 'why' in s['know'] and not s['oops'],s)
    print('all fine' if not bad else '%d not right'%bad)
tl.go(page,fn,390,844,.5)
