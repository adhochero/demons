# what is under a spot of the picture inside her house: python3 ray.py PAGE "x,z,up" WxH "px,py;px,py..."
import sys,json;sys.path.insert(0,'/home/claude/work/new/t')
import nl,shots2,asyncio
page,at,size,pts=sys.argv[1:5];W,H=(int(v) for v in size.split('x'));x,z,u=(float(v) for v in at.split(','))
async def fn(pg):
    await pg.evaluate("([x,z,u])=>{G.in(x,z,u,40,.75);G.run(60);G.draw()}",[x,z,int(u)])
    for q in pts.split(';'):
        a,b=(float(v) for v in q.split(','))
        print(q,json.dumps(await pg.evaluate("""([a,b])=>{const r=new G.THREE.Raycaster(),v=new G.THREE.Vector2(a/innerWidth*2-1,1-b/innerHeight*2);r.setFromCamera(v,G.cam);const l=[];G.scene.traverseVisible(o=>{if(o.isMesh)l.push(o)});const h=r.intersectObjects(l,false).filter(q=>q.object.geometry.attributes.normal||1).slice(0,9);return h.map(q=>[+q.point.x.toFixed(2),+q.point.y.toFixed(2),+q.point.z.toFixed(2),q.face?[q.face.normal.x,q.face.normal.y,q.face.normal.z].map(v=>+v.toFixed(1)):null])}""",[a,b])))
asyncio.run(shots2.session(page,fn,w=W,h=H,dpr=1))
