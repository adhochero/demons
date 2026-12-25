# the coven's inside. python3 room.py export | bake [direct] [bounce] | shot out.png W H dpr cx,cy,cz,half
import os
ROOT=os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
import asyncio,sys,json,base64,subprocess,os,struct
import numpy as np
sys.path.insert(0,ROOT+'/world');sys.path.insert(0,ROOT+'/tests')
import wshot
from shots import session
os.chdir(ROOT+'/world')
GROUPS=['sky','fill','window','sun','brew','fire','herb','desk','door','table','hang','mirror','jars','gate','stair','moon','mantel']
SUND=(.44,.735,-1.0)
WHO=json.load(open('light/who.json')) if os.path.exists('light/who.json') else []
SET="""(who)=>{const T=G.THREE;if(window.CV)return;window.CV=1;const R=G.art.covenRoom;G.scene.children.forEach(o=>{if(o!==R&&!o.isLight&&o!==G.P)o.visible=false});R.visible=true;G.demons.forEach(d=>d.g.visible=false);if(G.pet)G.pet.g.visible=false;window.CH=[];
 for(const[k,x,y,z,a,s]of who){let g;if(k==='witch'){g=G.P;g.visible=true;G.P.position.set(x,y,z);const rg=G.P.children.find(c=>c.children.length&&!c.isMesh);rg.rotation.y=a}else{const o=G.art.demon(k);G.scene.add(o.g);let t=2;for(let i=0;i<70;i++){t+=1/60;G.art.act(o,1/60,t,{calm:true})}o.g.position.set(x,o.g.position.y+y,z);o.g.rotation.y=a;if(s)o.g.scale.multiplyScalar(s);g=o.g}
  g.updateMatrixWorld(true);g.traverse(m=>{if(m.isMesh&&m.visible&&m.geometry.attributes.tint&&m.material.uniforms&&m.material.uniforms.uShaded&&!(m.material.defines&&m.material.defines.EDGE)){let v=true,p=m;while(p){if(!p.visible)v=false;p=p.parent}if(v)CH.push(m)}})}}"""
B64="""a=>{const u=new Uint8Array(a.buffer,a.byteOffset,a.byteLength);let s='';for(let i=0;i<u.length;i+=32768)s+=String.fromCharCode.apply(null,u.subarray(i,i+32768));return btoa(s)}"""
NX,NZ,X0_,Z0_,ST=26,24,-4.2,-4.2,.48
def floor(x,z):
    import math
    r=math.hypot(x-.4,z);a=math.degrees(math.atan2(x-.4,z))
    if x>-4.4 and z>-4.4 and ((x<=-.55 and z<=3.42) or r<=3.77 or (0<x<=5.2 and -1.7<=z<=.75) or (x<=5.0 and z<=-1.2)):return 1.5
    if r<=5.0 and 8<a<80:return -1.2+2.7*min(1,max(0,(a-10)/69))
    if a>65 or (x>4.75 and z<1.9):return -2.05
    if a>54.4:return -1.2-.85*(a-54.4)/10.6
    return -1.2
def probes():
    o=[]
    for up in(0,1):
        for h in(.30,1.05):
            for j in range(NZ):
                for i in range(NX):
                    x,z=X0_+i*ST,Z0_+j*ST;y=(4.35 if z>-1.3 else 4.70) if up else floor(x,z)
                    for d in range(6):o.append((x,y+h,z))
    return np.array(o,np.float32)
async def export():
    out={}
    async def f(pg):
        await pg.add_style_tag(content=wshot.HIDE);await pg.evaluate(SET,WHO)
        out['r']=await pg.evaluate("()=>{const B=%s,M=G.art.ROOM_MESH,o={lights:M.lights,soft:M.soft,sun:M.sun,cards:B(M.cards)};for(const k of['edge','flat'])for(const q of['p','n','c','g','ix'])o[k+q]=B(M[k][q]);return o}"%B64)
        out['c']=await pg.evaluate("""()=>{const B=%s,T=G.THREE,o=[];for(const m of CH){const g=m.geometry,P=g.attributes.position,N=g.attributes.normal,n=P.count,p=new Float32Array(n*3),q=new Float32Array(n*3),v=new T.Vector3(),M=new T.Matrix3().getNormalMatrix(m.matrixWorld);for(let i=0;i<n;i++){v.fromBufferAttribute(P,i).applyMatrix4(m.matrixWorld);p.set([v.x,v.y,v.z],i*3);v.fromBufferAttribute(N,i).applyMatrix3(M).normalize();q.set([v.x,v.y,v.z],i*3)}const ix=g.index?new Uint32Array(g.index.array):new Uint32Array([...Array(n).keys()]);o.push({p:B(p),n:B(q),ix:B(ix)})}return o}"""%B64)
    await session('wroom.html',f,300,300,1)
    d=lambda s,t=np.float32:np.frombuffer(base64.b64decode(s),t)
    r=out['r'];P=[];N=[];C=[];Gl=[];I=[];off=0;cnt=[]
    for k in('edge','flat'):
        p=d(r[k+'p']).reshape(-1,3);P.append(p);N.append(d(r[k+'n']).reshape(-1,3));C.append(d(r[k+'c']).reshape(-1,3)**1.95);Gl.append(d(r[k+'g']));I.append(d(r[k+'ix'],np.uint32).reshape(-1,3)+off);off+=len(p);cnt.append(len(p))
    nr=off
    for m in out['c']:
        p=d(m['p']).reshape(-1,3);P.append(p);N.append(d(m['n']).reshape(-1,3));C.append(np.full((len(p),3),.12,np.float32));Gl.append(np.zeros(len(p),np.float32));I.append(d(m['ix'],np.uint32).reshape(-1,3)+off);off+=len(p);cnt.append(len(p))
    k=d(r['cards']).reshape(-1,16);P.append(k[:,:3]);N.append(k[:,3:6]);C.append(np.full((len(k),3),.3,np.float32));Gl.append(np.zeros(len(k),np.float32));off+=len(k);cnt.append(len(k))
    G=probes();P.append(G);N.append(np.tile(np.array([[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]],np.float32),(len(G)//6,1)));C.append(np.full((len(G),3),.3,np.float32));Gl.append(np.zeros(len(G),np.float32));off+=len(G);cnt.append(len(G))
    P,N,C,Gl,I=[np.concatenate(a) for a in(P,N,C,Gl,I)];L=np.zeros((len(r['lights']),13),np.float32)
    for i,l in enumerate(r['lights']):
        l=list(l);l[1]=GROUPS.index(l[1]);L[i,:len(l)]=l
    with open('light/in.bin','wb') as f:
        f.write(struct.pack('8i',len(P),len(I),len(L),len(GROUPS),GROUPS.index('sun'),GROUPS.index('sky'),GROUPS.index('fill'),len(P)-nr))
        for a,t in((P,np.float32),(N,np.float32),(C,np.float32),(Gl,np.float32),(I,np.int32),(L,np.float32),(np.array(r['sun']),np.float32),(np.array(SUND),np.float32)):f.write(np.ascontiguousarray(a,t).tobytes())
    json.dump(cnt,open('light/cnt.json','w'));open('light/soft.txt','w').write(''.join('%d %d\n'%tuple(q) for q in r['soft']));print("corners",cnt,len(P),"triangles",len(I))
def mixed():
    cnt=json.load(open('light/cnt.json'));n=sum(cnt);E=np.fromfile('light/out.bin',np.float32).reshape(n,len(GROUPS),3);M=json.load(open('light/mix.json'));o=np.zeros((n,3),np.float32)
    pos=np.fromfile('light/in.bin',np.float32,offset=32)[:n*3].reshape(-1,3);rr=np.hypot(pos[:,0]+3.28,pos[:,2]+1.60);sel=(pos[:,1]>3.41)&(pos[:,1]<4.0)&(rr>1.27)&(rr<1.7)|(pos[:,1]>2.6)&(pos[:,1]<3.5)&(rr>1.30)&(rr<1.56)&(np.abs(np.abs(np.arctan2(pos[:,0]+3.28,pos[:,2]+1.60)-.835)-1.02)<.13)
    for g,(c,k) in M['lights'].items():
        v=E[:,GROUPS.index(g)]*np.array(c,np.float32)*k
        if g=='brew':m=v[sel].max(1,keepdims=True);v[sel]=.30*v[sel]/(1+m/.85)+.70*(m/(1+m/.95))*np.array([1.0,.70,.52],np.float32)
        o+=v
    k=cnt[-1];pos=np.fromfile('light/in.bin',np.float32,offset=32)[:n*3].reshape(-1,3)[-k:];c=o[-k:].copy();d=((pos[:,None]-pos[None])**2).sum(2);w=np.exp(-d/.10);w[d>.6]=0;s=c.sum(1);w*=(s[None]>np.percentile(s,12));near=(w[:,:,None]*c[None]).sum(1)/(w.sum(1)[:,None]+1e-6);o[-k:]=np.maximum(c*.65+near*.35,near*.72)
    return o,cnt
async def shot(out,W,H,dpr,cam):
    o,cnt=mixed();b=lambda a:base64.b64encode(np.ascontiguousarray(a,np.float32).tobytes()).decode();parts=[];q=0
    for c in cnt[:-1]:parts.append(b(o[q:q+c]));q+=c
    js=open('lit/draw.js' if os.path.exists('lit/draw.js') else 'light/draw.js').read()
    async def f(pg):
        await pg.add_style_tag(content=wshot.HIDE);await pg.evaluate(SET,WHO);await pg.evaluate(js);await pg.evaluate("(p)=>LIT(p)",parts)
        for name,(cx,cy,cz,half) in cam:
            print(await pg.evaluate("(a)=>DRAW(...a)",[cx,cy,cz,half,H/W]));await pg.screenshot(path=name,timeout=600000)
    await session('wroom.html',f,W,H,dpr)
if __name__=='__main__':
    a=sys.argv
    if a[1]=='export':asyncio.run(export())
    if a[1]=='bake':subprocess.run(['light/bake','light/in.bin','light/out.bin',a[2] if len(a)>2 else '4',a[3] if len(a)>3 else '24'],check=True)
    if a[1]=='shot':
        cams=[(a[i],tuple(float(v) for v in a[i+1].split(','))) for i in range(5,len(a)-1,2)];asyncio.run(shot(None,int(a[2]),int(a[3]),float(a[4]),cams))
