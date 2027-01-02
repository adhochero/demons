# her, close up, in many looks: python3 looks.py PAGE OUT.jpg "js that gives a list of looks" [cols] [size in px] [tall] [mid] [yaw] [mood] [js first]
import sys,io,asyncio,json,base64;sys.path.insert(0,'/home/claude/work/new/t')
import nl,shots2
from PIL import Image
a=sys.argv[1:]+['']*8;page,out,js=a[0],a[1],a[2];cols=int(a[3] or 6);S=int(a[4] or 260);tall=float(a[5] or 1.0);mid=float(a[6] or 1.22);yaw=float(a[7] or .35);mood=a[8] if len(a)>8 and a[8] else 'calm';first=a[9] if len(a)>9 else ''
shots2.HOOK=shots2.HOOK.replace("window.G={","window.G={hero,OUTFIT:OUTFIT_,VIEW,WARD,wear,",1)
async def fn(pg):
    r=await pg.evaluate("""([js,S,tall,mid,yaw,mood,first])=>{const t0=performance.now();document.body.classList.add('dressing');G.go(52.4,-138.9,2);if(G.pet)G.pet.g.visible=false;G.yaw=-.78;G.run(3);if(first)(0,eval)(first);const l=(new Function('return '+js))(),H=G.hero,V=G.VIEW,W=innerWidth,Hh=innerHeight,P=G.P.position,o=[],tr=[];H.up.rotation.set(0,0,0);
      const c=document.createElement('canvas'),q=Math.min(W,Hh)-8;c.width=c.height=S;const x=c.getContext('2d');
      for(const L of l){const M=L.mood||mood,y=L.yaw===undefined?yaw:L.yaw;H.dress({skin:1,eyes:0,tone:0,hair:'long',hat:'witch',coat:'witch',neck:'scarf',hatC:'',coatC:'',neckC:'',...L,mood:undefined,yaw:undefined});tr.push(H.tris);H.show(M);V.to({at:P,yaw:-.78+y,near:1,pitch:.10,tall:L.tall||tall,wide:L.tall||tall,mid:L.mid||mid,free:()=>[W/2-q/2,Hh/2-q/2,W/2+q/2,Hh/2+q/2]},1);V.f=null;
        V.apply();G.renderer.render(G.scene,G.cam);const e=G.renderer.domElement,r=e.width/W;x.drawImage(e,(W/2-q/2)*r,(Hh/2-q/2)*r,q*r,q*r,0,0,S,S);o.push(c.toDataURL('image/jpeg',.9))}
      return[o,tr,performance.now()-t0]}""",[js,S,tall,mid,yaw,mood,first])
    print('tris',r[1]);ims=[Image.open(io.BytesIO(base64.b64decode(u.split(',')[1]))) for u in r[0]];R=-(-len(ims)//cols);B=Image.new('RGB',(cols*(S+4),R*(S+4)),'#222')
    for i,m in enumerate(ims):B.paste(m,(i%cols*(S+4),i//cols*(S+4)))
    B.save(out,quality=90);print(B.size)
asyncio.run(shots2.session(page,fn,w=420,h=420,dpr=2,init=shots2.KNOWS))
