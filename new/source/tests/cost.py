# what it costs: things drawn, triangles, and computing time for one step, outside by day and by night and in the house: python3 cost.py PAGE [part for the day] [part for the night]
import sys,asyncio,json;sys.path.insert(0,'/home/claude/work/new/t')
import nl,shots2
page=sys.argv[1];day,night=(int(v) for v in (sys.argv[2:4] if len(sys.argv)>3 else (15,17)))
OUT=[('village',0,-8),('garden beside the street',-26,-40),('docks road',43,-105),('farm',95,20),('meadow',118,58),('the mill',-43,74),('berry woods',-90,24),('ember fields',20,160),('marsh',-150,-60)]
JS="""([r,f,home])=>{if(home)G.goHome();else{const[x,z]=G.at(r,f);G.goOut(x,z,.8)}G.run(200);const i=G.renderer.info;i.autoReset=false;let c=0,t=0;for(let k=0;k<4;k++){i.reset();G.run(8);G.draw();c=Math.max(c,i.render.calls);t=Math.max(t,i.render.triangles)}i.autoReset=true;const s=performance.now();G.run(900);return[c,t,G.demons.filter(d=>d.g.visible).length,G.TOWN.folk.filter(p=>p.o&&p.o.g.visible).length,+((performance.now()-s)/900).toFixed(3),G.room]}"""
async def fn(pg):
    ev=pg.evaluate
    for what,p in(('day',day),('night',night)):
        await ev("p=>{G.TUTOR.tale.jump(p);G.run(400)}",p)
        for n,r,f in OUT:
            q=await ev(JS,[r,f,0]);print('%-6s %-26s calls %4d  triangles %7d  devils %d people %2d   %.3f ms a step'%(what,n,*q[:5]),flush=True)
        if what=='night':
            q=await ev("()=>{G.TUTOR.tale.jump(%d);G.run(300);const i=G.renderer.info;i.autoReset=false;i.reset();G.draw();const c=i.render.calls,t=i.render.triangles;i.autoReset=true;const s=performance.now();G.run(600);return[c,t,(performance.now()-s)/600]}"%(12 if day<15 else 9));print('night  in the house              calls %4d  triangles %7d   %.3f ms a step'%tuple(q))
    print('oops',await ev("G.TUTOR.oops.slice(0,3)"))
asyncio.run(shots2.session(page,fn,390,844,1))
