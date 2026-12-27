# finds the pieces of the packed coven that move by themselves: the brew with its bubbles, the spoon, the fire under the pot, the candle flames and the cat. Written down as [first triangle, how many]
import os
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
import json,zlib,numpy as np
def parts(meta,blob):
    Q=json.loads(meta);B=np.frombuffer(blob,np.uint8)
    def col(n):
        o,l,t=Q['at'][n];return B[o:o+l].astype(np.int64) if t=='b' else B[o:o+l].astype(np.int64)|(B[o+l:o+2*l].astype(np.int64)<<8)
    un=lambda v:np.where(v&1,-(v+1)//2,v//2);P=np.stack([np.cumsum(un(col(k)))/1000-o for k,o in(('x',7),('y',4),('z',7))],1);G=col('gl');code=col('ix').copy()
    for i,v in Q['far']:code[i]=v
    I=(np.cumsum(code==0)-(code==0)-code).reshape(-1,3);T=P[I];lo=T.min(1);hi=T.max(1);mid=(lo+hi)/2;glow=(G[I]>=250).all(1);HX,_,HZ=Q['brew'];d=np.hypot(mid[:,0]-HX,mid[:,2]-HZ)
    def runs(m):
        k=np.flatnonzero(m);c=np.flatnonzero(np.diff(k)>1)+1;return [[int(a[0]),len(a)] for a in np.split(k,c)] if len(k) else []
    y=mid[:,1];brew=glow&(d<.70)&(y>2.90)&(y<3.70);fire=glow&(d<.75)&(y>1.80)&(y<2.20)
    key=np.unique(np.round(P*500).astype(np.int64),axis=0,return_inverse=True)[1].reshape(-1)
    def pieces(m):
        g=np.flatnonzero(m);par={};grp={}
        def f(a):
            while par.setdefault(a,a)!=a:par[a]=par[par[a]];a=par[a]
            return a
        for t in g:
            a,b,c=(int(v) for v in key[I[t]]);par[f(b)]=f(a);par[f(c)]=f(a)
        for t in g:grp.setdefault(f(int(key[I[t,0]])),[]).append(t)
        return [np.array(l) for l in grp.values()]
    # the cat: everything in this box that stands up from the floor
    cat=np.zeros(len(I),bool)
    for l in pieces((lo[:,0]>-.74)&(hi[:,0]<-.17)&(lo[:,2]>2.13)&(hi[:,2]<2.90)&(hi[:,1]<2.40)&(lo[:,1]>1.499)&~glow):
        if hi[l].max(0)[1]>1.60:cat[l]=True
    # flames: pieces that hang together and are as big as the flame of a candle
    candle=[]
    for l in pieces(glow&~brew&~fire):
        s=hi[l].max(0)-lo[l].min(0)
        if s[0]<.075 and s[2]<.075 and .08<s[1]<.20:candle+=[[int(l.min()),len(l)]];assert l.max()-l.min()+1==len(l)
    # the spoon: the only thing that stands up out of the brew and leans on the rim
    spoon=[]
    for l in pieces((d<.75)&(y>2.85)&(y<3.80)&~glow):
        if lo[l].min(0)[1]<2.95 and hi[l].max(0)[1]>3.55:spoon+=l.tolist()
    spoon=np.isin(np.arange(len(I)),spoon)
    return dict(brew=runs(brew),spoon=runs(spoon),fire=runs(fire),candle=sorted(candle),cat=runs(cat))
if __name__=='__main__':
    D=ROOT+'/page/';p=parts(open(D+'coven.meta.json').read(),zlib.decompress(open(D+'coven.bin','rb').read(),-15))
    for k,v in p.items():print(k,len(v),'runs',sum(n for _,n in v),'triangles',v[:8])
