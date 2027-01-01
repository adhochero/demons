# packs what the recorder wrote down into one small block of bytes. Everything is sorted by map tile (8 m, along the screen)
import json,zlib,math,numpy as np,collections,cv2
import os;os.chdir('/home/claude/work/new/world/out');o=json.load(open('cleared.json'));ly=np.load('lay.npy');exec(open('../edge.py').read());K=.70710678118;TS=8;R0=-264;F0=-200;TW=66;TH=70  # tiles: r from -264, f from -200
rf=lambda x,z:((x-z)*K,-(x+z)*K)
blob=bytearray();man={}
def put(name,a,t):
    """t: b one byte, w two bytes (low bytes first, then high bytes)"""
    a=np.asarray(np.round(a),np.int64)
    if t=='b':assert a.min()>=0 and a.max()<256,(name,a.min(),a.max());d=a.astype(np.uint8).tobytes()
    else:assert a.min()>=0 and a.max()<65536,(name,a.min(),a.max());d=(a&255).astype(np.uint8).tobytes()+(a>>8).astype(np.uint8).tobytes()
    man[name]=[len(blob),len(a),t];blob.extend(d)
def tiles(r,f):
    i=np.floor((r-R0)/TS).astype(int);j=np.floor((f-F0)/TS).astype(int);assert i.min()>=0 and i.max()<TW and j.min()>=0 and j.max()<TH,(i.min(),i.max(),j.min(),j.max());return j*TW+i
def table(name,r,f,cols,key=None):
    """r,f in metres; cols: (suffix, values, scale, offset, type)"""
    r=np.asarray(r,float);f=np.asarray(f,float);t=tiles(r,f);k=np.lexsort(([0]*len(r) if key is None else key,t));t=t[k]
    put(name+'.n',np.minimum(np.bincount(t,minlength=TW*TH),65535),'w')
    put(name+'.r',(r[k]-R0-(t%TW)*TS)*400,'w');put(name+'.f',(f[k]-F0-(t//TW)*TS)*400,'w')
    for s,v,sc,of,ty in cols:put(name+'.'+s,(np.asarray(v,float)[k]-of)*sc,ty);man[name+'.'+s]+=[sc,of]
    return k
# ---- animals walk around: they leave no shade behind on the ground, and nobody bumps into the place where they once stood. page/wild/herd.js moves them
BEASTS={'sheep','duck','duckB','goose','hen','henB','catA','catB','catC'};was={(round(q[1],3),round(q[3],3)) for q in o['inst'] if q[0] in BEASTS}
for k in('ao','cols'):o[k]=[q for q in o[k] if (round(q[0],3),round(q[1],3)) not in was]
# ---- things put down one by one
I=o['inst'];names=sorted({q[0] for q in I},key=lambda n:(-sum(q[0]==n for q in I),n));A=np.array([q[1:11] for q in I],float);r,f=rf(A[:,0],A[:,2]);yaw=np.mod(A[:,3],2*math.pi)
m=np.array([names.index(q[0]) for q in I])
table('inst',r,f,[('m',m,1,0,'b'),('y',A[:,1],1000,-10,'w'),('a',yaw/(2*math.pi)*4096%4096,1,0,'w'),('sx',A[:,4],1000,0,'w'),('sy',A[:,5]-A[:,4],1000,-32,'w'),('sz',A[:,6]-A[:,4],1000,-32,'w'),('tx',A[:,7],400,-.3,'b'),('tz',A[:,8],400,-.3,'b')],m)
# ---- buildings
st=o['stands'];known=[i for i,s in enumerate(st) if s['name']];builds=[[st[i]['name'],st[i]['seed'],st[i]['plain']] for i in known];raised=[]
def mat(x,y,z,yaw,s):
    c,n=math.cos(yaw),math.sin(yaw);return np.array([[c*s,0,n*s,x],[0,s,0,y],[-n*s,0,c*s,z]])
custom=list(o['custom']);cards=[list(q) for q in o['card']]
def h2(c):return [(c>>16&255)/255,(c>>8&255)/255,(c&255)/255] if not isinstance(c,list) else c
for i,x,y,z,a,s in o['raised']:
    S=st[i]
    if S['name']:raised.append([known.index(i),round(x,4),round(y,4),round(z,4),round(a,5),round(s,4)]);continue
    M=mat(x,y,z,a,s);N=M[:,:3]/s
    for g,b in((S['geo']['o'],0 if S['plain'] else 3),(S['geo']['skin'],2)):
        if not g or not g['g']:continue
        p=np.array(g['p']).reshape(-1,3);n=np.array(g['n']).reshape(-1,3);custom.append(dict(b=b,p=(p@M[:,:3].T+M[:,3]).ravel().tolist(),n=(n@N.T).ravel().tolist(),t=g['t'],g=g['g'],s=g['s'],ix=g['ix']))
    for q in S['geo']['leaf']:
        p=M[:,:3]@np.array(q[:3])+M[:,3];n=N@np.array(q[3]);cards.append([*p,n.tolist(),q[4]*s,q[5],h2(q[6]),h2(q[7]),.012])
# ---- leaf balls and single leaves
L=o['ball'];hx=lambda c:c if isinstance(c,int) else sum(int(round(v*255))<<s for v,s in zip(c,(16,8,0)))
def style(q):
    op=q[10] if len(q)>10 else {};mx=op.get('mix');return json.dumps([q[6],hx(q[8]),hx(q[9]),op.get('kind',0),op.get('sway',.05),op.get('low',-.55),[mx['p'],hx(mx['hi']),hx(mx['lo'])] if mx else 0])
cs=collections.Counter(style(q) for q in L);sty=[k for k,_ in cs.most_common()];b=np.array([q[:8] for q in L],float);r,f=rf(b[:,0],b[:,2]);si=np.array([sty.index(style(q)) for q in L])
table('ball',r,f,[('s',si,1,0,'b'),('y',b[:,1],200,-1,'w'),('rx',b[:,3],100,0,'w'),('ry',b[:,4],100,0,'b'),('rz',b[:,5]-b[:,3],100,-1,'b'),('d',b[:,7],100,0,'b')],si)
cc=collections.Counter(json.dumps([q[5],hx(q[6]),hx(q[7])]) for q in cards);cst=[k for k,_ in cc.most_common()];ci=np.array([cst.index(json.dumps([q[5],hx(q[6]),hx(q[7])])) for q in cards]);c3=np.array([[*q[:3],*q[3],q[4],q[8]] for q in cards],float);r,f=rf(c3[:,0],c3[:,2]);nn=c3[:,3:6]/np.linalg.norm(c3[:,3:6],axis=1)[:,None]
table('card',r,f,[('s',ci,1,0,'b'),('y',c3[:,1],200,-1,'w'),('nx',nn[:,0],100,-1.1,'b'),('ny',nn[:,1],100,-1.1,'b'),('nz',nn[:,2],100,-1.1,'b'),('d',c3[:,6],100,0,'b'),('w',c3[:,7],500,0,'b')],ci)
# ---- fallen leaves under trees
E=o['fall'];pal=sorted({(hx(q[4]),hx(q[5])) for q in E});e=np.array([q[:4] for q in E],float);r,f=rf(e[:,0],e[:,1]);table('fall',r,f,[('p',[pal.index((hx(q[4]),hx(q[5]))) for q in E],1,0,'b'),('d',e[:,2],50,0,'b'),('c',e[:,3],1,0,'b')])
# ---- one-off shapes, corner by corner
P=collections.defaultdict(lambda:dict(p=[],n=[],t=[],g=[],s=[],ix=[]))
for c in custom:
    p=np.array(c['p']).reshape(-1,3);r,f=rf(p[:,0].mean(),p[:,2].mean());t=int(tiles(np.array([r]),np.array([f]))[0]);q=P[(t,c['b'])];v0=len(q['g']);q['p']+=p.tolist();q['n']+=np.array(c['n']).reshape(-1,3).tolist();q['t']+=np.array(c['t']).reshape(-1,3).tolist();q['g']+=c['g'];q['s']+=c['s'];q['ix']+=[i+v0 for i in c['ix']]
ks=sorted(P);put('cu.t',[k[0] for k in ks],'w');put('cu.b',[k[1] for k in ks],'b');put('cu.v',[len(P[k]['g']) for k in ks],'w');put('cu.i',[len(P[k]['ix']) for k in ks],'w')
pp=np.concatenate([np.array(P[k]['p'])-[[(R0+(k[0]%TW)*TS)*K-(F0+(k[0]//TW)*TS)*K,0,-(R0+(k[0]%TW)*TS)*K-(F0+(k[0]//TW)*TS)*K]] for k in ks]);print('one-off corners',len(pp),pp.min(0),pp.max(0))
for i,n in enumerate('xyz'):put('cu.'+n,(pp[:,i]+40)*500,'w')
nn=np.concatenate([np.array(P[k]['n']) for k in ks]);tt=np.concatenate([np.array(P[k]['t']) for k in ks])
for i,n in enumerate(('nx','ny','nz')):put('cu.'+n,np.clip(nn[:,i]*120+120,0,240),'b')
for i,n in enumerate(('cr','cg','cb')):put('cu.'+n,np.clip(tt[:,i]*255,0,255),'b')
put('cu.g',np.concatenate([np.array(P[k]['g']) for k in ks])*255,'b');put('cu.s',np.concatenate([np.array(P[k]['s']) for k in ks])*500,'b');put('cu.ix',np.concatenate([np.array(P[k]['ix']) for k in ks]),'w')
# ---- what you bump into, soft shade, lantern light, tree cover
C=np.array(o['cols'],float);r,f=rf(C[:,0],C[:,1]);table('col',r,f,[('q',C[:,2],80,0,'b')])
a=np.array(o['ao'],float);r,f=rf(a[:,0],a[:,1]);r=np.round(r/.05)*.05;f=np.round(f/.05)*.05
def dabs(name,r,f,cols):
    r=np.asarray(r);f=np.asarray(f);i=np.floor((r-R0)/TS).astype(int);j=np.floor((f-F0)/TS).astype(int);ok=(i>=0)&(i<TW)&(j>=0)&(j<TH);t=(j*TW+i)[ok];k=np.argsort(t,kind='stable');t=t[k];r=r[ok][k];f=f[ok][k];put(name+'.n',np.bincount(t,minlength=TW*TH),'w')
    put(name+'.r',(r-R0-(t%TW)*TS)*20,'b');put(name+'.f',(f-F0-(t//TW)*TS)*20,'b')
    for s,v,sc in cols:put(name+'.'+s,np.asarray(v,float)[ok][k]*sc,'b');man[name+'.'+s]+=[sc,0]
    return ok.sum()
print('shade',len(a),dabs('ao',r,f,[('d',np.minimum(a[:,2],12),20),('v',a[:,3],100)]))
for n,c in(('litter',4),('lampg',3),('wood',3)):
    q=np.array(o[n],float);r,f=rf(q[:,0],q[:,1]);print(n,len(q),dabs(n,r,f,[('d',np.minimum(q[:,2],12),20)]+([('v',q[:,3],100)] if n=='litter' else [])))
G=np.array(o['glows'],float);r,f=rf(G[:,0],G[:,2])
# ---- maps, guessed from the points beside them so that only the surprises are stored
def pmap(name,a):
    a=a.astype(np.int16);l=np.zeros_like(a);l[:,1:]=a[:,:-1];u=np.zeros_like(a);u[1:]=a[:-1];ul=np.zeros_like(a);ul[1:,1:]=a[:-1,:-1];d=((a-np.clip(l+u-ul,0,255))&255).astype(np.uint8)
    # check that it comes back the same
    man[name]=[len(blob),a.shape[0],'m'];blob.extend(d.tobytes());print(name,a.shape,len(zlib.compress(d.tobytes(),9)))
fi=np.load('field.npy');la=np.load('land2.npy');zo=np.load('zone.npy');sm=lambda a,n:cv2.resize(a,(n,n),interpolation=cv2.INTER_AREA)
pmap('path',fi[:,:,0]);
for c,n in enumerate(('water','till','gorge','cobble')):pmap(n,sm(la[:,:,c],1024))
for c,n in enumerate(('wood_','meadow','marsh','heath')):pmap(n,zo[:,:,c])
pmap('rim',np.clip(cv2.resize(ly[:,:,1],(360,360),interpolation=cv2.INTER_AREA)*6+60,0,255).astype(np.uint8))
meta=dict(names=names,builds=builds,raised=raised,balls=[json.loads(s) for s in sty],cards=[json.loads(s) for s in cst],pal=[list(p) for p in pal],
  lamps=[[round(v,3) for v in q] for q in o['glows']],smoke=[[round(v,2) for v in q] for q in o['smoke']],cross={k:[round(x,4) for x in v] for k,v in o['cross'].items()},gorge=dict(p=[round(v,3) for v in o['gorge']['p']],ix=o['gorge']['ix']),at=man,grid=[R0,F0,TS,TW,TH],seeds=dict((k,v) for k,v in o['seeds']))
j=json.dumps(meta,separators=(',',':'));open('world.meta.json','w').write(j);open('world.raw','wb').write(blob)
c=zlib.compressobj(9,zlib.DEFLATED,-15,9);z=c.compress(bytes(blob))+c.flush();open('world.bin','wb').write(z)
print('raw',len(blob),'packed',len(z),'list',len(j),len(zlib.compress(j.encode(),9)))
