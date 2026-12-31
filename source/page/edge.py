# the edge of the world. The rest of the world stays exactly as world/fill.js made it: this only changes what's outside and right at the edge, see pack.py.
# Wherever she can't go on there's something to see that stops her: rock along the top, both sides, and water along the bottom. o: what the recorder wrote down, ly: plain grids, a metre apart
import random,math,numpy as np
_K=.70710678118;_rf=lambda x,z:((x-z)*_K,-(x+z)*_K);_xz=lambda r,f:((r-f)*_K,-(r+f)*_K);_rng=random.Random(20261230);_R=_rng.random;_jit=lambda a:(_R()*2-1)*a
_RIM=[[-196,-74],[-160,-108],[-118,-124],[-70,-130],[-20,-126],[36,-138],[86,-140],[134,-128],[172,-108],[198,-76],[206,-30],[199,20],[209,70],[200,120],[206,170],[196,222],[176,268],[140,298],[92,304],[44,296],[-6,308],[-70,304],[-112,296],[-160,286],[-194,250],[-207,196],[-199,140],[-209,84],[-201,30],[-208,-24]]
# down on the left the land goes on to the lake now, and the rock goes on into it
_END=[[-204,-112],[-160,-117],[-118,-130]]+_RIM[3:]+[[-201,-70]]
def _dist(P,r,f):
    r=np.asarray(r,float);f=np.asarray(f,float);m=np.full(r.shape,1e9);ins=np.zeros(r.shape,bool)
    for i in range(len(P)):
        a,b=P[i-1],P[i];u,v=b[0]-a[0],b[1]-a[1];t=np.clip(((r-a[0])*u+(f-a[1])*v)/(u*u+v*v),0,1);m=np.minimum(m,np.hypot(r-a[0]-u*t,f-a[1]-v*t))
        if b[1]!=a[1]:ins^=((b[1]>f)!=(a[1]>f))&(r<(a[0]-b[0])*(f-b[1])/(a[1]-b[1])+b[0])
    return np.where(ins,m,-m)
_wet=lambda r,f:float(ly[int(min(719,max(0,_xz(r,f)[1]+360+_K*80))),int(min(719,max(0,_xz(r,f)[0]+360+_K*80))),0])
# the ones of the first row stand where the old round blocks were
_old=[c for c in o['cols'] if abs(c[2]-2.6)<1e-6];o['cols']=[c for c in o['cols'] if abs(c[2]-2.6)>=1e-6]
# ---- 1. nobody stands outside any more. In the marsh nothing did
_out=lambda r,f,m=.9:r<-140 and f<296 and _dist(_RIM,r,f)<m and not(f<-50 and _dist(_END,r,f)>m)
_n0=len(o['inst']);o['inst']=[q for q in o['inst'] if q[0].startswith('cliff') or q[2]>1 or q[2]<-.2 and _rf(q[1],q[3])[1]<-90 or not _out(*_rf(q[1],q[3]))]
_gone=_n0-len(o['inst']);o['ball']=[q for q in o['ball'] if q[1]>3 and _dist(_RIM,*_rf(q[0],q[2]))<-3 and _rf(q[0],q[2])[1]>248 or not _out(*_rf(q[0],q[2]))]
o['card']=[q for q in o['card'] if not _out(*_rf(q[0],q[2]))]
for k in('ao','litter','wood','fall','cols'):o[k]=[q for q in o[k] if not _out(*_rf(q[0],q[1]))]
# ---- 2. the rock on the left: four rows, each one higher, like at the top and on the right
def _spline(q,step):
    L=[]
    for i in range(len(q)-1):
        a,b,c,d=q[max(0,i-1)],q[i],q[i+1],q[min(len(q)-1,i+2)];n=math.ceil(math.hypot(c[0]-b[0],c[1]-b[1])/step)
        for k in range(n):
            t=k/n;h=lambda j:.5*(2*b[j]+(c[j]-a[j])*t+(2*a[j]-5*b[j]+4*c[j]-d[j])*t*t+(3*b[j]-a[j]-3*c[j]+d[j])*t**3);L.append((h(0),h(1)))
    return L
_L=_spline([[-160,286],[-194,250],[-207,196],[-199,140],[-209,84],[-201,30],[-208,-24],[-201,-70],[-204,-112],[-212,-132]],.8);_sm=lambda a,b,x:(lambda t:t*t*(3-2*t))(max(0,min(1,(x-a)/(b-a))))
_cl=[q for q in o['inst'] if q[0].startswith('cliff')];_first=[]
for c in _old:_first.append(min(_cl,key=lambda q:(q[1]-c[0])**2+(q[3]-c[1])**2))
_new=0
for _row,(d,h,q) in enumerate([(3.2,6.2,4.3),(8.4,10.4,5.4),(15,14.5,7),(24,17,8.6)]):
    last=None
    for i in range(len(_L)):
        a,b=_L[max(0,i-6)],_L[min(len(_L)-1,i+6)];l=math.hypot(b[0]-a[0],b[1]-a[1]);nx,ny=(b[1]-a[1])/l,-(b[0]-a[0])/l;r,f=_L[i];R0,F0=r+nx*d,f+ny*d
        if last and math.hypot(R0-last[0],F0-last[1])<q:continue
        if any((_xz(R0,F0)[0]-p[1])**2+(_xz(R0,F0)[1]-p[3])**2<(q*.86)**2 for p in _cl if max(p[5],p[7])<q*1.25):continue
        last=(R0,F0);R_,F_=R0+_jit(.8),F0+_jit(.8);H=h*(_sm(-60,20,f)*.6+.4)*(.82+_R()*.4);x,z=_xz(R_,F_);s,t=q*(.9+_R()*.3),q*(.9+_R()*.3)
        p=[['cliffA','cliffB','cliffC'][_new%3],x,-.42 if _wet(R_,F_)<-.2 else 0,z,_R()*2*math.pi,s,H,t,0,0,1+_jit(.05),None];_new+=1;o['inst'].append(p);o['ao'].append([x,z,.62*max(s,t),.9])
        if d<4:_first.append(p)
        if d>8 and _R()<.62:k=1+_R()*.5;X,Z=_xz(R_+_jit(1),F_+_jit(1));o['inst'].append(['pine',X,H*.97,Z,_R()*2*math.pi,k,k,k,0,0,1+_jit(.05),None])
        elif d>3 and _R()<.3:o['ball'].append([x,H+.2,z,1,.6,1,12,.8,0xffa23f,0xb84a2b,{'kind':0}])
# ---- 3. what stops her is the foot of the rock itself: small circles along its edges, as far as she could ever get there
def _foot(q):
    seed={'cliffA':1,'cliffB':2,'cliffC':3}[q[0]];v=lambda i,k:math.modf(math.sin(i*12.9+k*37.7+seed*91.3)*43758.5)[0]%1;c,n=math.cos(q[4]),math.sin(q[4]);P=[]
    for i in range(8):a=(i+v(i,9)*.5)/8*2*math.pi;e=.62*1.12*(.86+v(i,1)*.32);X,Z=math.sin(a)*e*q[5],math.cos(a)*e*q[7];P.append(_rf(q[1]+X*c+Z*n,q[3]-X*n+Z*c))
    return P
_FEET=[_foot(q) for q in _first];_nc=0
for q,P in zip(_first,_FEET):
    m=_rf(q[1],q[3])
    for i in range(8):
        a,b=P[i],P[(i+1)%8];l=math.hypot(b[0]-a[0],b[1]-a[1]);nx,ny=(b[1]-a[1])/l,-(b[0]-a[0])/l
        if (a[0]-m[0])*nx+(a[1]-m[1])*ny>0:nx,ny=-nx,-ny
        rho=min(1.1,.42*min(q[5],q[7]));k=max(1,math.ceil((l-.5)/1.05))
        for j in range(k+1):
            t=.5 if k==0 else j/k;t=(.30/l)+t*(1-.60/l);r,f=a[0]+(b[0]-a[0])*t+nx*rho,a[1]+(b[1]-a[1])*t+ny*rho
            # nobody gets behind the first row
            if _dist(_RIM if f>-60 or r>0 else _END,r,f)<-4.6:continue
            x,z=_xz(r,f);o['cols'].append([x,z,rho]);_nc+=1
# ---- 4. where two of them stand too far apart there's a boulder in between
_B=np.array([[*_rf(c[0],c[1]),c[2]] for c in o['cols']]);_nb=0
def _far(r,f,nx,ny):
    # straight out from 3 m inside: how far past the old outline she gets
    dx,dy=_B[:,0]-(r-nx*3),_B[:,1]-(f-ny*3);t=dx*nx+dy*ny;q=np.abs(dx*ny-dy*nx);R=_B[:,2]+.34;ok=(q<R)&(t>0);return (t[ok]-np.sqrt(R[ok]**2-q[ok]**2)).min()-3 if ok.any() else 99
_P=_RIM[9:]+[[-201,-70],[-203,-94]];_rays=[]
for i in range(len(_P)-1):
    a,b=_P[i],_P[i+1];l=math.hypot(b[0]-a[0],b[1]-a[1]);n=((b[1]-a[1])/l,-(b[0]-a[0])/l)
    if i:
        # round the corner
        m=_rays[-1][2:];g=math.atan2(m[0]*n[1]-m[1]*n[0],m[0]*n[0]+m[1]*n[1])
        for k in range(1,math.ceil(abs(g)/.12)):h=g*k/math.ceil(abs(g)/.12);_rays.append((a[0],a[1],m[0]*math.cos(h)-m[1]*math.sin(h),m[0]*math.sin(h)+m[1]*math.cos(h)))
    k=0
    while k<l:_rays.append((a[0]+(b[0]-a[0])*k/l,a[1]+(b[1]-a[1])*k/l,*n));k+=.5
for r,f,nx,ny in _rays:
    if _wet(r,f)<.6 or _wet(r+nx*2,f+ny*2)<.4 or _far(r,f,nx,ny)<1.9:continue
    s=1.15+_R()*.55;t=.05+.34+.86*s;R_,F_=r+nx*t,f+ny*t;x,z=_xz(R_,F_);o['inst'].append([['rock','rockB'][_nb%2],x,.001,z,_R()*2*math.pi,s,s*(.95+_R()*.45),s*(.85+_R()*.25),0,0,1+_jit(.05),None]);o['cols'].append([x,z,.86*s]);o['ao'].append([x,z,1.5*s,.9]);_B=np.vstack([_B,[R_,F_,.86*s]]);_nb+=1
# ---- 5. the corner of the marsh she couldn't get to before: grown over like the rest of it. Everything is copied from somewhere else in the marsh, with whatever belongs to it
_I=[(q,*_rf(q[1],q[3])) for q in o['inst']];_BL=[(q,*_rf(q[0],q[2])) for q in o['ball']];_CD=[(q,*_rf(q[0],q[2])) for q in o['card']];_in=lambda r,f:-150<r<-108 and -100<f<-46
_taken=[(r,f,.8) for q,r,f in _I if r<-120 and f<-40];_np=0
def _copy(kind,r,f):
    # kind: a thing, or a low round bush
    if kind in('bush','mound'):
        l=[b for b in _BL if _in(b[1],b[2]) and b[0][1]<.4 and (b[0][6]==24)==(kind=='bush')];b,r0,f0=l[int(_R()*len(l))];R=.01
    else:
        l=[b for b in _I if b[0][0]==kind and _in(b[1],b[2]) and b[0][2]>=0];b,r0,f0=l[int(_R()*len(l))];R=2.7 if kind in('bare','trunk') else .01
    dx,dz=(lambda a,b:(a[0]-b[0],a[1]-b[1]))(_xz(r,f),_xz(r0,f0))
    if kind not in('bush','mound'):o['inst'].append([b[0],b[1]+dx,b[2],b[3]+dz,*b[4:]])
    for q,a,c in _BL:
        if math.hypot(a-r0,c-f0)<=R and (R<1)==(q[1]<.9):o['ball'].append([q[0]+dx,q[1],q[2]+dz,*q[3:]])
    if R>1:
        for q,a,c in _CD:
            if math.hypot(a-r0,c-f0)<=R and q[1]>.9:o['card'].append([q[0]+dx,q[1],q[2]+dz,*q[3:]])
    for k,m in(('ao',.05),('cols',.05),('litter',.05),('fall',.05),('wood',3 if R>1 else .05)):
        for q in list(o[k]):
            a,c=_rf(q[0],q[1])
            if math.hypot(a-r0,c-f0)<=m:o[k].append([q[0]+dx,q[1]+dz,*q[2:]])
for kind,n,room in(('bare',4,3.4),('trunk',2,3.6),('log',2,2.2),('stump',2,1.6),('bush',15,1.5),('mound',7,1.2),('reeds',22,.8),('shroom',4,.9),('straw',10,.7)):
    m=t=0
    while m<n and t<3000:
        t+=1;r=-205+_R()*85;f=-114+_R()*62
        if kind=='reeds' and m%4 and _np:r,f=_taken[-1][0]+_jit(1.5),_taken[-1][1]+_jit(1.1);room=.45
        w=_wet(r,f)
        if _dist(_RIM,r,f)>1.4 or _dist(_END,r,f)<2.4 or w<(.5 if kind=='reeds' else 1.1) or kind=='reeds' and m%4==0 and w>5 or _far(r,f,-1,0)<-1.4 or any(math.hypot(r-a,f-c)<room+q*.5 for a,c,q in _taken):continue
        _copy(kind,r,f);_taken.append((r,f,room));m+=1;_np+=1
# ---- 6. the outline itself lies behind the face of the rock and out in the water, so it never stops anybody
_i,_j=np.meshgrid(np.arange(720),np.arange(720));_x=_i+.5-360-_K*80;_z=_j+.5-360-_K*80;ly=ly.copy();ly[:,:,1]=_dist(_END,(_x-_z)*_K,-(_x+_z)*_K)+4.0
print('edge: taken away',_gone,'new rock',_new,'circles along its foot',_nc,'boulders',_nb,'plants in the marsh',_np)
import os as _os
_DUMP=_os.environ.get('EDGE_DUMP')
if _DUMP:import json as _js;_js.dump({'feet':[[list(v) for v in P] for P in _FEET],'end':_END,'rim':_RIM,'cols':[[*_rf(c[0],c[1]),c[2]] for c in o['cols']]},open(_DUMP,'w'))
