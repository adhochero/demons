# which spot on the ground is under a pixel of a look.py picture: python3 gp.py PAGE WxH "r,f,zoom" "px,py;px,py;..."
import os,sys,json;sys.path.insert(0,'/home/claude/work/new/t');import nl,shots2,asyncio
if 'SCENE' not in shots2.HOOK:shots2.HOOK=shots2.HOOK.replace("window.G={","window.G={SCENE,",1)
page,size,spot,pts=sys.argv[1:5];W,H=(int(v) for v in size.split('x'));r,f,k=(float(v) for v in spot.split(','))
async def fn(pg):
    await pg.evaluate("""([r,f,k])=>{const[x,z]=G.at(r,f);for(const d of G.demons)d.dead=1;G.goOut(x,z,.8);G.run(4);G.SCENE.at(r,f,k,{cut:1});for(let i=0;i<20;i++){G.run(2)}G.draw()}""",[r,f,k])
    for q in pts.split(';'):
        a,b=(float(v) for v in q.split(','))
        print(q,await pg.evaluate("""([a,b])=>{const c=G.cam,v=new G.THREE.Vector3(a/innerWidth*2-1,1-b/innerHeight*2,.5).unproject(c),o=c.position,t=-o.y/(v.y-o.y),x=o.x+(v.x-o.x)*t,z=o.z+(v.z-o.z)*t,K=.70711;return[+((x-z)*K).toFixed(1),+(-(x+z)*K).toFixed(1)]}""",[a,b]))
asyncio.run(shots2.session(page,fn,w=W,h=H,dpr=1))
