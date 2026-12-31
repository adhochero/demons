# witches side by side. python3 her/sheet.py PAGE OUT.png JSON [W H FOV UP PITCH]   JSON: list of looks, or {"folk":"baker"}
import os
ROOT=os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
import os,sys,json,io;os.environ.setdefault('KNOWS_CH','12');sys.path.insert(0,ROOT+'/tests')
import tl,shots2
from PIL import Image
page,out,L=sys.argv[1:4];L=json.loads(L);W=int(sys.argv[4]) if len(sys.argv)>4 else 1400;H=int(sys.argv[5]) if len(sys.argv)>5 else 430;FOV=float(sys.argv[6]) if len(sys.argv)>6 else 6.4;UP=float(sys.argv[7]) if len(sys.argv)>7 else .78;PITCH=float(sys.argv[8]) if len(sys.argv)>8 else .64
GAP=float(os.environ.get('GAP','1.12'));YAW=[float(v) for v in os.environ.get('YAW','0').split(',')]
s=open(page).read();a="return{X_:{SOFT,mesh,group},";assert s.count(a)==1
s=s.replace(a,"return{EV:q=>eval(q),X_:{SOFT,mesh,group},");page='/tmp/look_page.html';open(page,'w').write(s)
shots2.HOOK=shots2.HOOK.replace("window.G={","window.G={rig,hero,scene,cam_:cam,get floats(){return floats},get trails(){return trails},",1)
async def fn(pg):
    ev=pg.evaluate;src=open(ROOT+'/page/her/witch.js').read()
    print(await ev("""([src,L,GAP,YAW])=>{G.summon(null);const[x,z]=G.at(125,83);G.goOut(x,z,.785);G.run(40);const mk=G.art.EV('(()=>{'+src+';return witch})()'),R=G.at(1,0),out=[];
      L.forEach((q,i)=>{let o,t=0;if(q.folk){const f=G.art.folk(q.folk);f.show&&f.show('calm');o=f.g}else{const t0=performance.now();const w=mk();w.dress(q);t=performance.now()-t0;w.show(q.mood||'calm');w.lean(1,0);o=w.root;out.push([w.tris,Math.round(t)])}
        const s=(i-(L.length-1)/2)*GAP;o.position.set(G.P.position.x+R[0]*s,G.P.position.y,G.P.position.z+R[1]*s);o.rotation.y=.785+(YAW[i%YAW.length]||0);G.scene.add(o)});return JSON.stringify(out)+" now "+G.hero.tris}""",[src,L,GAP,YAW]))
    await pg.add_style_tag(content='#hud,#bars,#pet,#sootp,#tip,#pad,#talk,#compass,#safe,button{display:none!important}');await pg.wait_for_timeout(300)
    await ev("""([f,up,pitch])=>{for(const p of G.TOWN.folk)if(p.o)p.o.g.visible=false;G.rig.visible=false;G.floats.length=0;G.trails.length=0;const c=G.cam_;c.fov=f;c.updateProjectionMatrix();const w=G.P.position.clone();w.y+=up;const y=Math.PI/4,d=w.clone().set(Math.sin(y)*Math.cos(pitch),Math.sin(pitch),Math.cos(y)*Math.cos(pitch));c.position.copy(w).addScaledVector(d,22);c.lookAt(w);c.updateMatrixWorld(true);G.renderer.render(G.scene,c)}""",[FOV,UP,PITCH])
    b=await pg.screenshot(type='png');Image.open(io.BytesIO(b)).convert('RGB').save(out)
tl.go(page,fn,W,H,1.5)
