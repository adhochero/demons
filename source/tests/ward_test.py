# the wardrobe: she stands still when she puts something on, and stays the way a finger turned her. ward_test.py page.html
import os,sys;os.environ.setdefault('KNOWS_CH','6')
import tl,shots2
page=sys.argv[1];bad=[]
def ok(c,t):print(('  ok   ' if c else '  BAD  ')+str(t)[:300],flush=True);c or bad.append(t)
shots2.HOOK=shots2.HOOK.replace("window.G={","window.G={WARD,VIEW,gets,rig,",1)
async def fn(pg):
    ev=pg.evaluate
    await ev("()=>{G.TUTOR.tale.jump(6);let n=0;G.sv.ch=0;while(G.sv.ch!==6&&n++<400)G.run(1);G.run(100);for(const k of['hat:rope','hat:pages','hat:straw','coat:long','coat:robe','neck:silk','neck:wool','dye:red','dye:green'])G.gets(k);G.sv.fresh=[];G.goHome(-3.36,1.9,1);G.run(30);G.BAG.use.click();G.run(120)}")
    ok(await ev("G.WARD.on"),'it is open')
    turn="""n=>{const a=G.rig.rotation.y;let m=0;for(let i=0;i<n;i++){G.run(1);m=Math.max(m,Math.abs(G.rig.rotation.y-a))}return[+m.toFixed(4),+(G.rig.rotation.y-a).toFixed(4)]}"""
    for t,s in(('hat','[data-v=pages]'),('hat','[data-k=hatC][data-v=green]'),('coat','[data-v=long]'),('neck','[data-v=wool]'),('hair','[data-v=curls]'),('hair','[data-k=tone][data-v="3"]')):
        await pg.click('#wtabs [data-t=%s]'%t);await pg.click('#wgrid '+s);r=await ev(turn,150);ok(r==[0,0],'%s %s: she turned by %s'%(t,s,r[0]))
    b=await ev("(()=>{const r=document.getElementById('wspin').getBoundingClientRect();return[r.left+r.width*.4,r.top+r.height*.25]})()");a=await ev("G.rig.rotation.y");await pg.mouse.move(*b);await pg.mouse.down()
    for i in range(12):await pg.mouse.move(b[0]+i*9,b[1]);await ev("G.run(1)")
    await pg.mouse.up();await ev("G.run(120)");c=await ev("G.rig.rotation.y");r=await ev(turn,400);ok(abs(c-a)>.8 and r[0]<.002,'a finger turns her by %.2f, and she stays like that: %s'%(c-a,r));await pg.click('#wtabs [data-t=hat]');await pg.click('#wgrid [data-v=straw]');r=await ev(turn,150);ok(r[0]<.002,'also when she puts on another hat: %s'%r)
    await pg.click('#wshut');await ev("G.run(60)");ok(not await ev("G.WARD.on"),'closed');print('all fine' if not bad else '%d BAD'%len(bad))
tl.go(page,fn,390,780,1)
