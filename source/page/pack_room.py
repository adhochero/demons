# packs the coven's inside: only what the camera can ever see, with its light already worked in
import os
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
import json,struct,zlib,math,subprocess,sys,asyncio,base64
import numpy as np
sys.path.insert(0,ROOT+'/tests')
W=ROOT+'/world/light/';cnt=json.load(open(W+'cnt.json'));nE,nF,nC,nP=cnt;n=sum(cnt)
f=open(W+'in.bin','rb');hd=struct.unpack('8i',f.read(32));P=np.fromfile(f,np.float32,n*3).reshape(-1,3);N=np.fromfile(f,np.float32,n*3).reshape(-1,3);C=np.fromfile(f,np.float32,n*3).reshape(-1,3);G=np.fromfile(f,np.float32,n);I=np.fromfile(f,np.int32,hd[1]*3).reshape(-1,3);f.close()
GROUPS=['sky','fill','window','sun','brew','fire','herb','desk','door','table','hang','mirror','jars','gate','stair','moon','mantel']
E=np.fromfile(W+'out.bin',np.float32).reshape(n,len(GROUPS),3);M=json.load(open(W+'mix.json'))
# ---- the same mix as in the pictures
def mixed():
    o=np.zeros((n,3),np.float32);rr=np.hypot(P[:,0]+3.28,P[:,2]+1.60);room=np.arange(n)<nE+nF;sel=room&((P[:,1]>3.41)&(P[:,1]<4.0)&(rr>1.27)&(rr<1.7)|(P[:,1]>2.6)&(P[:,1]<3.5)&(rr>1.30)&(rr<1.56)&(np.abs(np.abs(np.arctan2(P[:,0]+3.28,P[:,2]+1.60)-.835)-1.02)<.13))
    for g,(c,k) in M['lights'].items():
        v=E[:,GROUPS.index(g)]*np.array(c,np.float32)*k
        if g=='brew':m=v[sel].max(1,keepdims=True);v[sel]=.30*v[sel]/(1+m/.85)+.70*(m/(1+m/.95))*np.array([1.0,.70,.52],np.float32)
        o+=v
    s=slice(nE+nF,nE+nF+nC);pos=P[s];c=o[s].copy();d=((pos[:,None]-pos[None])**2).sum(2);w=np.exp(-d/.10);w[d>.6]=0;q=c.sum(1);w*=(q[None]>np.percentile(q,12));near=(w[:,:,None]*c[None]).sum(1)/(w.sum(1)[:,None]+1e-6);o[s]=np.maximum(c*.65+near*.35,near*.72);return o
irr=mixed()
def film(x):x=x*(2.51*x+.03)/(x*(2.43*x+.59)+.14);return np.clip(x,0,1)**(1/2.2)
col=np.clip(C,0,None)**(1/1.95);g=G[:,None];t=np.clip((g-.02)/.93,0,1);t=t*t*(3-2*t);D=film(C*irr);D=D*(1-t)+col*t;DE=film((C*.55+np.array([.95,.86,.76])*.45)*irr*1.25+.004)
# ---- what the camera sees from every spot you can stand on
from walkmap import dist,fl,X0,Z0,S,flood
import walkmap as walk
V=[]
for s,pts,rad in((0,[(-2.55,4.3)],.20),(1,[(-.32,-3.45),(-3.25,1.49)],.15)):
    for a,b in pts:
        m=flood(s,a,b,rad);ys,xs=np.nonzero(m);keep={}
        for j,i in zip(ys,xs):
            k=(j//11,i//11)
            if k not in keep:keep[k]=(j,i)
        for j,i in keep.values():
            for d,asp in((27,.75),(22,2.3)):V.append([X0+(i+.5)*S,fl[s][j,i],Z0+(j+.5)*S,d,asp,0])
np.array(V,np.float32).tofile('/tmp/views.bin');print('views',len(V))
subprocess.run(['./room_tool','see',W+'in.bin',str(nE+nF),'/tmp/views.bin','/tmp/seen.bin',sys.argv[1] if len(sys.argv)>1 else '1500'],check=True)
seen=np.fromfile('/tmp/seen.bin',np.int32);room=I[:,0]<nE+nF;vis=(seen>12)&room;print('triangles',room.sum(),'visible',vis.sum(),'edge',(vis&(I[:,0]<nE)).sum())
T=I[vis];T=T[np.argsort(T[:,0]>=nE,kind='stable')]
# ---- corners in the order they are used
order=np.full(n,-1,np.int64);o=[];
for v in T.ravel():
    if order[v]<0:order[v]=len(o);o.append(v)
o=np.array(o);T=order[T];ne=int((o<nE).sum());assert (o[:ne]<nE).all();ntE=int((T[:,0]<ne).sum());print('corners',len(o),'of which edges',ne)
blob=bytearray();man={}
def put(name,a,t):
    a=np.asarray(a,np.int64)
    if t=='b':assert a.min()>=0 and a.max()<256,(name,a.min(),a.max());d=a.astype(np.uint8).tobytes()
    else:assert a.min()>=0 and a.max()<65536,(name,a.min(),a.max());d=(a&255).astype(np.uint8).tobytes()+(a>>8).astype(np.uint8).tobytes()
    man[name]=[len(blob),len(a),t];blob.extend(d);return len(zlib.compress(d,9))
zz=lambda a:np.where(a>=0,a*2,-a*2-1)
q=np.round((P[o]+np.array([7,4,7]))*1000).astype(np.int64);sz={}
for i,k in enumerate('xyz'):sz[k]=put(k,zz(np.diff(q[:,i],prepend=0)),'w')
def d8(a):a=np.round(np.clip(a,0,1)*255).astype(np.int64);return (np.diff(a,prepend=0))&255
c=D[o]
# green as it is, red and blue as how they differ from green
def colours(n_,c):
    a=np.round(np.clip(c,0,1)*255).astype(np.int64);sz[n_+'g']=put(n_+'g',np.diff(a[:,1],prepend=0)&255,'b');sz[n_+'r']=put(n_+'r',np.diff(a[:,0]-a[:,1],prepend=0)&255,'b');sz[n_+'b']=put(n_+'b',np.diff(a[:,2]-a[:,1],prepend=0)&255,'b')
colours('c',c);colours('e',DE[o[:ne]]);sz['glow']=put('gl',np.round(np.clip(G[o],0,1)*255),'b')
ix=T.ravel();hi=np.maximum.accumulate(np.concatenate([[-1],ix]))[:-1]+1;code=hi-ix;print('index reach',code.max());code=np.minimum(code,65535);big=np.nonzero(hi-ix>65535)[0];sz['ix']=put('ix',code,'w')
# ---- light in the air, for people: places nobody can stand in borrow from their neighbours
NX,NZ,PX,PZ,ST=26,24,-4.2,-4.2,.48;pr=irr[-nP:].reshape(2,2,NZ,NX,6,3).copy()
for s in(0,1):
    ok=np.zeros((NZ,NX),bool)
    for j in range(NZ):
        for i in range(NX):
            a,b=walk.cell(PX+i*ST,PZ+j*ST);ok[j,i]=0<=a<walk.NZ and 0<=b<walk.NX and dist[s][max(0,a-2):a+3,max(0,b-2):b+3].max()>.06
    v=ok.copy();q=pr[s].transpose(1,2,0,3,4)*1.
    while not v.all():
        w=np.zeros((NZ,NX));acc=np.zeros_like(q)
        for a,b in((0,1),(1,0),(0,-1),(-1,0),(1,1),(1,-1),(-1,1),(-1,-1)):
            vv=np.roll(v,(a,b),(0,1)).copy();qq=np.roll(q,(a,b),(0,1))
            if a==1:vv[0]=False
            if a==-1:vv[-1]=False
            if b==1:vv[:,0]=False
            if b==-1:vv[:,-1]=False
            k=1 if a*b==0 else .7;w+=vv*k;acc+=qq*(vv*k)[:,:,None,None,None]
        new=~v&(w>0);q[new]=acc[new]/w[new][:,None,None,None];v|=new
    pr[s]=q.transpose(2,0,1,3,4);print('light points used',ok.sum(),'of',NZ*NX)
print('air light',np.percentile(pr,[1,50,90,99,100]).round(3))
enc=np.round(np.sqrt(np.clip(pr,0,16)/16)*255).astype(np.int64);sz['pr']=put('pr',enc.transpose(5,4,0,1,2,3).reshape(-1),'b')
# ---- free floor
wd=np.minimum(np.round(dist*100),255).astype(np.int64);sz['walk']=put('walk',np.diff(wd.reshape(2*walk.NZ,walk.NX),axis=1,prepend=0).ravel()&255,'b')
# ---- leaves, glows, sunbeam
from shots import session
out={}
async def fn(pg):out['j']=await pg.evaluate("()=>{const M=G.art.ROOM_MESH;return JSON.stringify({cards:[...M.cards],glow:M.glow,beam:M.beam,brew:M.brew,top:M.top})}")
asyncio.run(session(ROOT+'/world/wroom.html',fn,300,300,1));j=json.loads(out['j']);K=np.array(j['cards']).reshape(-1,16);ci=irr[nE+nF:nE+nF+nC];rd=lambda a,k=3:[round(float(v),k) for v in a]
cards=[rd(k[:3])+[round(float(k[6]),3),int(k[7])]+[int(round(v*255)) for v in np.clip(film(np.clip(k[8:11],0,None)**1.95*i*1.02),0,1)]+[int(round(v*255)) for v in np.clip(film(np.clip(k[11:14],0,None)**1.95*i*1.02),0,1)]+[round(float(k[14]),2),round(float(k[15]),2)] for k,i in zip(K,ci)]
meta=dict(at=man,ne=ne,nt=len(T),nte=ntE,cards=cards,glow=[rd(q[:5])+[q[5]] for q in j['glow']],beam=[[[rd(v),round(a,3)] for v,a in q] for q in j['beam']],brew=rd(j['brew']),top=rd(j['top']),far=[[int(i),int((hi-ix)[i])] for i in big])
js=json.dumps(meta,separators=(',',':'));open('coven.meta.json','w').write(js);open('coven.raw','wb').write(blob);z=zlib.compressobj(9,zlib.DEFLATED,-15,9);z=z.compress(bytes(blob))+z.flush();open('coven.bin','wb').write(z);print(sz);print('raw',len(blob),'packed',len(z),'list',len(js))
