# openings in walls, people right next to houses. Every house, every side, three spots in front of it: how much of the picture is opened, and how much of her would be hidden without it.
# python3 walls_test.py page.html out.json [open: 0 walking around, 1 in a fight or a talk]
import os
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
import sys,json;sys.path.insert(0,ROOT+'/tests')
import tl,tempfile,os
page,out=sys.argv[1],sys.argv[2];op=float(sys.argv[3]) if len(sys.argv)>3 else 1
s=open(page).read();a="function frame(dt,focus,hero,foe,dist,fight=0){";assert s.count(a)==1
s=s.replace(a,a+"window.U_=U;window.CULL_=cull;window.HOMES_=homesOn;")
tmp=tempfile.mktemp(suffix='.html',dir='/tmp');open(tmp,'w').write(s)
JS="""([q,op,vars])=>{const gl=G.renderer.getContext(),w=gl.drawingBufferWidth,h=gl.drawingBufferHeight;
 let Y=0;const shot=(cut,her,v)=>{U_.uHero.value.y=cut?Y:-99;U_.uOpen.value=op;CULL_();G.P.visible=her;G.renderer.render(G.scene,G.cam);const b=new Uint8Array(w*h*4);gl.readPixels(0,0,w,h,gl.RGBA,gl.UNSIGNED_BYTE,b);return b};
 const diff=(a,b,t=14)=>{let n=0;for(let i=0;i<a.length;i+=4)if(Math.abs(a[i]-b[i])+Math.abs(a[i+1]-b[i+1])+Math.abs(a[i+2]-b[i+2])>t)n++;return n};
 const o=[];for(const[x,z,n]of q){G.goOut(x,z,.8);G.run(3);G.P.position.x=x;G.P.position.z=z;G.camT.set(x,G.P.position.y,z);G.run(1);G.P.position.x=x;G.P.position.z=z;
  Y=U_.uHero.value.y;U_.uFoe.value.set(0,-99,0);const B=shot(false,true,0),D=shot(false,false,0),seen=diff(B,D),r=[];for(const v of vars){const A=shot(true,true,v),C=shot(true,false,v);r.push([diff(A,B),diff(A,C)])}o.push([n,+x.toFixed(2),+z.toFixed(2),seen,r]);G.P.visible=true}return o}"""
async def fn(pg):
    ev=pg.evaluate;await ev("G.renderer.setPixelRatio(.5)")
    L=await ev("""()=>{const o=[];for(const[t,l]of HOMES_)for(const[i,x,y,z,a,s]of l){for(let k=0;k<4;k++){const b=a+k*Math.PI/2,nx=Math.sin(b),nz=Math.cos(b);for(const u of[-1.1,0,1.1]){let d=9,ok=false;for(;d>.6;d-=.1){const px=x+nx*d+nz*u,pz=z+nz*d-nx*u;const t_={x:px,z:pz};G.art.bump(t_,.34);if(Math.hypot(t_.x-px,t_.z-pz)>.02){d+=.1;ok=true;break}}if(!ok||d>8.8)continue;o.push([x+nx*d+nz*u,z+nz*d-nx*u,i+':'+k+':'+u])}}}return o}""")
    print(len(L),'spots',await ev("[typeof G.art.bump,[...HOMES_.values()].flat().length].join()"),flush=True);res=[]
    vars=[0]
    for i in range(0,len(L),10):
        res+=await ev("("+JS+")("+json.dumps([L[i:i+10],op,vars])+")");json.dump(res,open(out,'w'))
    tot=lambda q:max(max(c for _,c in q[4]),q[3]) or 1
    F=[q for q in res if q[3]>=.93*tot(q)];H=[q for q in res if q[3]<.8*tot(q)]
    print(len(F),'spots where nothing hides her, opened there on average:',sum(q[4][0][0] for q in F)//len(F),'points |',len(H),'where something does, and then she shows by',round(sum(q[4][0][1] for q in H)/sum(tot(q) for q in H),3))
tl.go(tmp,fn,390,844,1);os.remove(tmp)
