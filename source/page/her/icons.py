# pictures of everything she can wear, for the wardrobe: her/icons.webp. Every piece alone, once in front of black and once in front of white, so what's between them is how see-through it is. python3 her/icons.py PAGE
import os
ROOT=os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
import os,sys,json,io;os.environ.setdefault('KNOWS_CH','12');sys.path.insert(0,ROOT+'/tests')
import tl,shots2,numpy as np
from PIL import Image
page=sys.argv[1]
s=open(page).read();a="return{X_:{SOFT,mesh,group},";assert s.count(a)==1
s=s.replace(a,"return{EV:q=>eval(q),X_:{SOFT,mesh,group},");page='/tmp/look_page.html';open(page,'w').write(s)
shots2.HOOK=shots2.HOOK.replace("window.G={","window.G={rig,hero,scene,cam_:cam,",1)
L=['hat:witch','hat:rope','hat:pages','hat:hood','hat:straw','coat:witch','coat:rope','coat:long','coat:robe','neck:scarf','neck:silk','neck:wool','neck:kerchief','hair:long','hair:braids','hair:bob','hair:curls','hair:short']
N=132;out=[]
async def fn(pg):
    ev=pg.evaluate;src=open(ROOT+'/page/her/witch.js').read()
    await pg.add_style_tag(content='body>*:not(#game){display:none!important}')
    await ev("""src=>{G.summon(null);const[x,z]=G.at(121.5,84);G.goOut(x,z,.785);G.run(40);window.mk=G.art.EV('(()=>{'+src+';return witch})()');window.w=mk();w.root.position.copy(G.P.position);w.root.rotation.y=.785;
      window.one=(k,v,bg)=>{const all=G.scene.children.map(o=>[o,o.visible]);for(const[o]of all)if(!o.isLight&&!(o.children.length&&o.children[0].isLight))o.visible=false;
        w.dress({neck:'none',hat:'none',hair:'short',...(k==='coat'&&v==='long'?{}:{}),[k]:v});w.show('calm');w.lean(-1,0);G.scene.add(w.root);w.root.visible=true;const on=w.on;for(const f of w.faces)f.visible=k==='hair'&&f===w.faces[0];
        for(const n in on)if(on[n])on[n].visible=k==='hair'?n==='hair':k==='hat'?n==='hat'||n==='tip':k==='neck'?n==='neck':n==='body'||n.startsWith('arm')||n.startsWith('leg');
        w.arms[0].rotation.set(0,0,-.42);w.arms[1].rotation.set(0,0,.42);
        const box=new G.art.THREE.Box3();w.root.updateMatrixWorld(true);w.root.traverse(m=>{let q=m,ok=m.isMesh;while(q&&ok){ok=q.visible;q=q===w.root?null:q.parent}if(ok&&m.isMesh){m.geometry.computeBoundingBox();box.union(m.geometry.boundingBox.clone().applyMatrix4(m.matrixWorld))}});
        const c=G.cam_,y=.785+(k==='hair'?.45:.38),p=k==='hat'?.30:.22,d=new G.art.THREE.Vector3(Math.sin(y)*Math.cos(p),Math.sin(p),Math.cos(y)*Math.cos(p)),m=box.getCenter(new G.art.THREE.Vector3());c.aspect=1;c.fov=6;c.position.copy(m).addScaledVector(d,30);c.lookAt(m);c.updateMatrixWorld(true);
        /* as big as it fits */let r=0;const V=new G.art.THREE.Vector3(),I=c.matrixWorldInverse.copy(c.matrixWorld).invert();let x0=9,x1=-9,y0=9,y1=-9;w.root.traverse(q=>{let o=q,ok=q.isMesh;while(o&&ok){ok=o.visible;o=o===w.root?null:o.parent}if(!ok)return;const P=q.geometry.attributes.position;for(let i=0;i<P.count;i++){V.fromBufferAttribute(P,i).applyMatrix4(q.matrixWorld).applyMatrix4(I);x0=Math.min(x0,V.x);x1=Math.max(x1,V.x);y0=Math.min(y0,V.y);y1=Math.max(y1,V.y)}});
        const R=new G.art.THREE.Vector3(1,0,0).applyQuaternion(c.quaternion),U=new G.art.THREE.Vector3(0,1,0).applyQuaternion(c.quaternion);c.position.addScaledVector(R,(x0+x1)/2).addScaledVector(U,(y0+y1)/2);c.fov=2*Math.atan(Math.max(x1-x0,y1-y0)*.56/30)*180/Math.PI;c.updateProjectionMatrix();c.updateMatrixWorld(true);
        const was=G.scene.background;G.scene.background=new G.art.THREE.Color(bg);G.renderer.render(G.scene,c);G.scene.background=was;for(const[o,q]of all)o.visible=q}}""",src)
    for q in L:
        k,v=q.split(':');A=[]
        for bg in(0x000000,0xffffff):
            await ev("([k,v,bg])=>one(k,v,bg)",[k,v,bg]);b=await pg.screenshot(type='png');A.append(np.asarray(Image.open(io.BytesIO(b)).convert('RGB')).astype(float)/255)
        B,Wh=A;a=1-np.clip((Wh-B).mean(2),0,1);c=np.where(a[...,None]>.004,B/np.maximum(a[...,None],.004),0);out.append(Image.fromarray((np.dstack([np.clip(c,0,1),a])*255).round().astype('uint8'),'RGBA').resize((N,N),Image.LANCZOS))
tl.go(page,fn,420,420,1.5)
S=Image.new('RGBA',(N*6,N*3),(0,0,0,0))
for i,m in enumerate(out):S.paste(m,(i%6*N,i//6*N))
S.save(ROOT+'/page/her/icons.webp',quality=82,method=6);bg=Image.new('RGB',S.size,(250,240,214));bg.paste(S,(0,0),S);bg.save('/tmp/icons.png');print(S.size,os.path.getsize(ROOT+'/page/her/icons.webp'))
