# pictures of hairstyles for the tiles in the wardrobe: python3 icons.py PAGE OUTDIR hair hair …
import sys,io,asyncio,base64;sys.path.insert(0,'/home/claude/work/new/t')
import nl,shots2
from PIL import Image
page,out=sys.argv[1:3];l=sys.argv[3:]
shots2.HOOK=shots2.HOOK.replace("window.G={","window.G={hero,OUTFIT:OUTFIT_,VIEW,WARD,wear,",1)
async def fn(pg):
    r=await pg.evaluate("""l=>{document.body.classList.add('dressing');G.go(52.4,-138.9,2);if(G.pet)G.pet.g.visible=false;G.yaw=-.78;G.run(3);const H=G.hero,V=G.VIEW,W=innerWidth,Hh=innerHeight,P=G.P.position,o=[],R=new THREE_.WebGLRenderTarget(1024,1024);
      const keep=new Set();let q=H.root;while(q){keep.add(q);q=q.parent}for(const c of G.scene.children)if(!keep.has(c))c.visible=false;G.scene.background=null;
      for(const h of l){H.dress({skin:1,eyes:0,tone:0,eye:'soft',pup:'round',brow:'soft',cheek:'light',hair:h,hat:'none',coat:'witch',neck:'none',hatC:'',coatC:'',neckC:''});H.show('calm');
        for(const k in H.on)if(H.on[k])H.on[k].visible=k==='hair';H.up.traverse(c=>{});
        V.to({at:P,yaw:-.78+.52,pitch:.10,tall:1.3,wide:1.3,mid:1.19,free:()=>[0,0,W,Hh]},1);V.f=null;V.apply();G.renderer.setRenderTarget(R);G.renderer.setClearColor(0,0);G.renderer.clear();G.renderer.render(G.scene,G.cam);const d=new Uint8Array(1024*1024*4);G.renderer.readRenderTargetPixels(R,0,0,1024,1024,d);G.renderer.setRenderTarget(null);
        const c=document.createElement('canvas');c.width=c.height=1024;const x=c.getContext('2d'),m=x.createImageData(1024,1024);for(let y=0;y<1024;y++)for(let i=0;i<4096;i++)m.data[y*4096+i]=d[(1023-y)*4096+i];x.putImageData(m,0,0);o.push(c.toDataURL())}
      return o}""".replace('THREE_','G.THREE'),l)
    for h,u in zip(l,r):Image.open(io.BytesIO(base64.b64decode(u.split(',')[1]))).save(out+'/hair_'+h+'.png')
asyncio.run(shots2.session(page,fn,w=512,h=512,dpr=1,init=shots2.KNOWS))
