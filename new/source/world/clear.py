# nothing big stands on a street or a path. merged.json and land.npy -> cleared: runs after merge.py and before pack.py.
# Everything else in the world stays exactly where it was: things are picked out of the finished lists and moved, together with their shade, their light and what blocks the way
import json,math,random,sys,os,numpy as np
os.chdir('/home/claude/work/new/world/out');M=json.load(open('merged.json'));K=.70710678118
rf=lambda x,z:((x-z)*K,-(x+z)*K);xz=lambda r,f:((r-f)*K,-(r+f)*K)
# ---- the roads and the streets, the same lines as in core.js
def spline(q,step,cb):
    run=0
    for i in range(len(q)-1):
        a,b,c,d=q[max(0,i-1)],q[i],q[i+1],q[min(len(q)-1,i+2)];L=math.hypot(c[0]-b[0],c[1]-b[1]);n=math.ceil(L/step)
        for k in range(n):
            t=k/n;t2=t*t;t3=t2*t;h=lambda j:.5*(2*b[j]+(c[j]-a[j])*t+(2*a[j]-5*b[j]+4*c[j]-d[j])*t2+(3*b[j]-a[j]-3*c[j]+d[j])*t3);run+=L/n;cb(h(0),h(1),run)
worn=[]
for n,(w,*q) in M['roads'].items():spline(q,.55,lambda r,f,s,w=w:worn.append((r,f,w*(1+math.sin(s*.6)*.16))))
for r,f,R in M['yards']:
    for i in range(7):a=i/7*2*math.pi;worn.append((r+math.cos(a)*R*.42,f+math.sin(a)*R*.42,R*.62))
worn=np.array(worn)
src=open('../core.js').read();i=src.index('const LANES=');j=src.index('const COB=',i);import re
LANES=json.loads(re.sub(r'(?<![\d.])\.(\d)',r'0.\1',re.sub(r'/\*.*?\*/','',src[i:j].split('=',1)[1],flags=re.S).strip().rstrip(';')))
COB=[]
for w,*q in LANES:
    P=[];spline(q,1.1,lambda x,z,s:P.append((x,z)));P.append(tuple(q[-1]));COB+=[(*a,*b,w) for a,b in zip(P,P[1:])]
COB=np.array(COB)
def wornAt(r,f):return float(min(9,(np.hypot(worn[:,0]-r,worn[:,1]-f)-worn[:,2]).min()))
def cobD(r,f):
    if math.hypot(r-4,f+2)>50:return 9
    x,z=(r-f)*.70711,-(r+f)*.70711;m=(((abs(x-.2)/7.5)**2.7+(abs(z)/7.2)**2.7)**(1/2.7)-1)*7.0;a=COB;u=a[:,2]-a[:,0];v=a[:,3]-a[:,1];l=u*u+v*v;l[l==0]=1;t=np.clip(((x-a[:,0])*u+(z-a[:,1])*v)/l,0,1);m=min(m,float((np.hypot(x-a[:,0]-u*t,z-a[:,1]-v*t)-a[:,4]).min()))
    return m+math.sin(x*1.5+z*2.1)*.13+math.sin(x*.7-z*.9)*.17
D=lambda r,f:min(cobD(r,f),wornAt(r,f))
if __name__=='__main__' and len(sys.argv)>1:
    # the same as in the browser?
    a=np.load('/tmp/plan.json.npy')/100;e=0
    for q in range(400):
        i,j=random.randrange(a.shape[1]),random.randrange(a.shape[0]);r,f=-50+(i+.5)*.1,-45+(j+.5)*.1;e=max(e,abs(max(-3,min(3,cobD(r,f)))-a[j,i,0]),abs(max(-3,min(3,wornAt(r,f)))-a[j,i,1]))
    print('largest difference to the browser',round(e,3));sys.exit()
# ---- moving things
XZ=dict(inst=(1,3),ball=(0,2),card=(0,2),fall=(0,1),ao=(0,1),litter=(0,1),cols=(0,1),small=(0,1),big=(0,1),glows=(0,2),lampg=(0,1),wood=(0,1));moved_=[]
def grid(k):
    g={};a,b=XZ[k]
    for q in M[k]:r,f=rf(q[a],q[b]);g.setdefault((int(r//4),int(f//4)),[]).append(q)
    return g
G={k:grid(k) for k in XZ}
def near(k,r,f,R,ok=lambda q:True):
    a,b=XZ[k];o=[]
    for i in range(int((r-R)//4),int((r+R)//4)+1):
        for j in range(int((f-R)//4),int((f+R)//4)+1):
            for q in G[k].get((i,j),()):
                u,v=rf(q[a],q[b])
                if math.hypot(u-r,v-f)<=R and ok(q):o.append(q)
    return o
def shift(l,k,dr,df):
    a,b=XZ[k];dx,dz=xz(dr,df)
    for q in l:q[a]+=dx;q[b]+=dz
def thing(name,r,f,r1,f1,tree=0,light=0,yaw=None):
    """one thing, with everything that belongs to it, from about here to there. tree: how big it is, then its leaves come along"""
    c=near('inst',r,f,.3,lambda q:q[0]==name);assert len(c)>=1,(name,r,f);c=min(c,key=lambda q:math.hypot(rf(q[1],q[3])[0]-r,rf(q[1],q[3])[1]-f));r,f=rf(c[1],c[3]);dr,df=r1-r,f1-f;s=[('inst',[c])]
    if yaw is not None:c[4]=yaw
    for k in('ao','cols','small','big','fall','litter'):s.append((k,near(k,r,f,.02)))
    if tree:
        s.append(('ball',near('ball',r,f,1.3*tree,lambda q:q[1]>1.2)));s.append(('card',near('card',r,f,1.9*tree,lambda q:q[1]>1.35)))
        # the shade of its crown falls to one side
        w=[q for q in near('wood',r,f,3.2*tree) ];own=[q for q in w if min((math.hypot(rf(q[0],q[1])[0]-t[0]-(w_[0]),rf(q[0],q[1])[1]-t[1]-w_[1]),t) for t in [(r,f)] for w_ in [(1.62*tree*.98,1.92*tree*.98)])[0]<.9];s.append(('wood',own[:1]))
        for t in M['trees']:
            if math.hypot(t[0]-r,t[1]-f)<.02:t[0]+=dr;t[1]+=df
    if light:s.append(('glows',near('glows',r,f,light)));s.append(('lampg',near('lampg',r,f,light)))
    for k,l in s:shift(l,k,dr,df)
    moved_.append((name,round(r,1),round(f,1),round(r1,1),round(f1,1),{k:len(l) for k,l in s if l}));return dr,df
def gone(k,r,f,R,ok):
    a,b=XZ[k];n=len(M[k]);M[k]=[q for q in M[k] if not(math.hypot(rf(q[a],q[b])[0]-r,rf(q[a],q[b])[1]-f)<=R and ok(q))];return n-len(M[k])
# ---- in the village: what stood in the middle of a street
thing('bench',.85,-9.76,-3.05,-11.55,yaw=math.pi*.75-.06);thing('logs',1.6,-31.0,2.85,-30.35);thing('crate',26.7,13.2,29.2,11.8);thing('logs',25.9,7.7,28.0,7.3);thing('barrel',-27.0,-18.0,-29.4,-18.3);thing('bucket',29.7,-20.4,30.6,-19.5)
thing('trunk',-22.34,-.28,-20.3,-.4,tree=.95);thing('trunk',15.7,-17.39,16.05,-15.4,tree=.80);thing('trunk',30.69,-6.65,32.0,-8.2,tree=1.1)
# ---- the kitchen garden by the south street: a little smaller, and next to the street. The farmer stands in front of it, see TOWN
OLD=(3.54,-21.64,3.1,2.4);NEW=(5.35,-22.15,2.45,1.85,.62)
def uv(r,f,a,b):return ((r-a)-(f-b))*K,((r-a)+(f-b))*K
inold=lambda q,a,b:(lambda u,v:abs(u)<OLD[2]+.25 and abs(v)<OLD[3]+.25)(*uv(*rf(q[a],q[b]),OLD[0],OLD[1]))
plants=[q for q in M['inst'] if q[0] in('cabbage','carrot','sprout') and inold(q,1,3)];spots={(q[1],q[3]) for q in M['inst'] if q[0] in('cabbage','carrot','sprout') and inold(q,1,3)}
n=[gone('inst',OLD[0],OLD[1],5,lambda q:q[0] in('rails','post','cabbage','carrot','sprout') and inold(q,1,3))]
n+=[gone(k,OLD[0],OLD[1],5,lambda q:abs(q[2]-.16)<.001 and inold(q,0,1)) for k in('cols','big')]
n+=[gone('ao',OLD[0],OLD[1],5,lambda q:inold(q,0,1) and(abs(q[2]-.45)<.001 and abs(q[3]-.6)<.001 or(q[0],q[1]) in spots or abs(q[2]-.4*1)<.03))]
rnd=random.Random(7);jit=lambda v:(rnd.random()-.5)*2*v;a,b,X,Y,m=NEW;P=lambda u,v:(a+(u+v)*K,b+(v-u)*K)
def put(name,r,f,yaw,s,dark,tz=0):x,z=xz(r,f);M['inst'].append([name,x,0,z,yaw,*s,0,tz,1+jit(.05),None]);M['ao'].append([x,z,dark*max(s[0],s[2]),.9])
def fence(p,q):
    L=math.hypot(q[0]-p[0],q[1]-p[1]);k=max(1,round(L/2));yaw=math.pi/4+math.atan2(q[1]-p[1],q[0]-p[0]);at=lambda t:(p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t)
    for i in range(k):r,f=at(i/k);x,z=xz(r,f);M['inst'].append(['rails',x,0,z,yaw,L/k/2,1,1,0,0,1+jit(.05),None])
    for i in range(k+1):s=1+jit(.06);put('post',*at(i/k),rnd.random()*6.283,(s,s,s),.4,jit(.05))
    i=0
    while i*.5<=L:
        x,z=xz(*at(i*.5/L));M['cols'].append([x,z,.16]);M['big'].append([x,z,.16,'']);M['ao'].append([x,z,.45,.6]);i+=1
fence(P(-X,-Y),P(X,-Y));fence(P(X,-Y),P(X,Y));fence(P(-X,Y),P(-X,-Y));fence(P(-X,Y),P(-1.1,Y));fence(P(1.1,Y),P(X,Y))
x,y=X-m,Y-m;i=0;u=-x+.42;np_=0
while u<x-.15:
    v=-y+.36
    while v<y-.12:
        r,f=P(u,v);c=['cabbage','carrot','sprout'][i%3];s=.85+rnd.random()*.35;put(c,r+jit(.05),f+jit(.05),rnd.random()*6.283,(s,s,s),.35);np_+=1;v+=.74
    u+=1.0;i+=1
print('garden: gone',n,'plants',len(plants),'->',np_)
# the dark soil under it
la=np.load('land.npy');N=la.shape[0];SPAN=720;ox,oz=-K*80,-K*80;FI=[(a,b,x,y)];s=N/SPAN
x0,z0=xz(OLD[0],OLD[1]);i0,j0=int((x0-ox+SPAN/2)*s),int((z0-oz+SPAN/2)*s)
for j in range(j0-34,j0+35):
    for i in range(i0-34,i0+35):
        wx=(i+.5)/s-SPAN/2+ox;wz=(j+.5)/s-SPAN/2+oz;r,f=rf(wx,wz);d=9
        for A,B,hx,hy in FI:u,v=uv(r,f,A,B);d=min(d,max(abs(u)-hx,abs(v)-hy))
        if math.hypot(r-OLD[0],f-OLD[1])<7:la[j,i,1]=max(0,min(255,round(max(0,min(1,.5-d/2))*255)))
np.save('land2.npy',la)
G={k:grid(k) for k in XZ}
# ---- the lantern by the travelling show, and the cart on the farm: next to the road instead of on it
thing('lantern',93,-109,92.6,-111.2,light=.6)
thing('basket',-114.4,-6.2,-115.4,-4.3)
thing('cart',151.2,-24.4,149.6,-22.2)
# ---- the pen on the far farm, next to the path up to the meadow: that's where the nine sheep go. Its gate looks at the path. The game knows the place as PEN_, see the tale
PEN=(172.8,3.4,4.4,3.6);a,b,X,Y=PEN;P=lambda u,v:(a+(u+v)*K,b+(v-u)*K)
fence(P(X,-Y),P(X,Y));fence(P(X,Y),P(-X,Y));fence(P(-X,Y),P(-X,-Y));fence(P(-X,-Y),P(-1.45,-Y));fence(P(1.45,-Y),P(X,-Y))
thing('pine',175.1,-1.5,179.2,-3.6,tree=.9)
for q in(-1.45,1.45):r,f=P(q,-Y);put('post',r,f,rnd.random()*6.283,(1.25,1.22,1.25),.5)
def solid(r,f,R):x,z=xz(r,f);M['cols'].append([x,z,R]);M['big'].append([x,z,R,''])
for u,v,y,s_ in((3.3,2.7,.5,1.0),(2.5,3.0,2.0,.85)):r,f=P(u,v);put('hay',r,f,y,(s_,s_,s_),1.1);solid(r,f,.62*s_)
r,f=P(-3.5,2.7);put('tub',r,f,.4,(1.15,.85,1.15),.9);solid(r,f,.5)
for u,v in((1.9,2.2),(3.0,1.7),(1.5,2.9),(-.6,-.8)):r,f=P(u,v);put('straw',r,f,rnd.random()*6.283,(.9,.9,.9),.2)
# ---- the lamps: along the roads and the streets and right next to them, and not in bunches. Nobody needs one in the middle of a field
LAMPS=[q for q in M['inst'] if q[0]=='lantern'];fix=[rf(q[1],q[3]) for q in M['inst'] if q[0]=='lamppost'];WET=la[...,0]
def wet(r,f):x,z=xz(r,f);return WET[int((z-oz+SPAN/2)*s),int((x-ox+SPAN/2)*s)]
solids={}
for x,z,R in M['cols']:r,f=rf(x,z);solids.setdefault((int(r//3),int(f//3)),[]).append((r,f,R))
def blocked(r,f,m=.55):
    return any(math.hypot(r-c,f-d)<R+m for i in(-1,0,1) for j in(-1,0,1) for c,d,R in solids.get((int(r//3)+i,int(f//3)+j),()))
def fit(r,f):return .30<D(r,f)<1.15 and wet(r,f)<100 and not blocked(r,f)
town=lambda r,f:math.hypot(r-4,f+2)<47
small_=('heath','high','marsh','pass','loopA','deep','ring')
# every place where one could stand: on both sides of every road, every half metre
C=[]
def along(w,q,far,tr=lambda a,b:(a,b)):
    l=[];spline(q,.5,lambda r,f,s_:l.append(tr(r,f)))
    for (a,b),(c,d) in zip(l,l[2:]):
        L=math.hypot(c-a,d-b) or 1;nr,nf=-(d-b)/L,(c-a)/L
        for g in(1,-1):
            for o in(.75,.95,.55):
                r,f=a+nr*g*(w+o),b+nf*g*(w+o)
                if fit(r,f):C.append((r,f,far,1 if nf*g>0 else 0,a));break
for n,(w,*q) in M['roads'].items():along(w,q,25 if n in small_ else 16.5)
for w,*q in LANES:along(w,q,11.5,lambda x,z:rf(x,z))
C=[c if not town(c[0],c[1]) else(c[0],c[1],11.5,c[3],c[4]) for c in C]
kept=list(fix);spare=[];least=lambda r,f:8.6 if town(r,f) else 11.5
for q in sorted(LAMPS,key=lambda q:abs(D(*rf(q[1],q[3]))-.6)):
    r,f=rf(q[1],q[3]);d=D(r,f);home=math.hypot(r+84.4,f+89.2)<1
    if(home or .12<d<1.3) and all(math.hypot(r-a,f-b)>least(r,f) for a,b in kept):kept.append((r,f))
    else:spare.append(q)
n0=len(spare);moved=0
while spare:
    # the darkest stretch of road first. On the upper side, if there's room, or it stands in front of whoever walks there
    w=max(C,key=lambda c:min(min(math.hypot(c[0]-a,c[1]-b) for a,b in kept)/c[2],1.6)+.12*c[3])
    if min(math.hypot(w[0]-a,w[1]-b) for a,b in kept)<w[2]*.98:break
    q=spare.pop();r,f=rf(q[1],q[3]);r1,f1=w[0],w[1];arm=near('glows',r,f,.6)+near('lampg',r,f,.6);k=('glows','lampg');thing('lantern',r,f,r1,f1,light=.5)
    # its arm reaches over the road
    side=1 if w[4]>r1 else -1
    for kk in k:
        a_,b_=XZ[kk]
        for g in M[kk]:
            u,v=rf(g[a_],g[b_])
            if math.hypot(u-r1,v-f1)<.6 and abs(v-f1)<.1:
                if(u-r1)*side<0:x,z=xz(2*r1-u,v);g[a_],g[b_]=x,z;q[4]=(q[4]+math.pi)%(2*math.pi) if kk=='lampg' else q[4]
    kept.append((r1,f1));moved+=1
for q in spare:
    r,f=rf(q[1],q[3]);M['inst'].remove(q)
    for k,t in(('glows',.6),('lampg',.6)):gone(k,r,f,t,lambda g:True)
    for k in('ao','cols','small','big'):gone(k,r,f,.02,lambda g:True)
print('lamps',len(LAMPS),'in the wrong place',n0,'moved',moved,'gone',len(spare))
G={k:grid(k) for k in XZ}
# ---- and the small things that had ended up on a path: pumpkins with faces, mushrooms, tufts of grass
YARD=[(r,f,R) for r,f,R in M['yards']]+[(-90,-90,7)];free=lambda r,f:any(math.hypot(r-a,f-b)<R+.5 for a,b,R in YARD);SM={'jack':.34,'pumpkin':.3,'pumpkinB':.3,'pumpkinC':.3,'shroom':.2,'shroomB':.15,'shroomR':.15,'straw':.25,'stump':.35};c=0
for q in list(M['inst']):
    if q[0] not in SM or abs(q[2])>.2:continue
    r,f=rf(q[1],q[3])
    if free(r,f) or math.hypot(r,f)<9.5:continue
    d=D(r,f)
    if d>.05:continue
    r1,f1=r,f
    for _ in range(40):
        e=.1;gr,gf=D(r1+e,f1)-D(r1-e,f1),D(r1,f1+e)-D(r1,f1-e);l=math.hypot(gr,gf)
        if l<1e-6:gr,gf,l=0,1,1
        r1+=gr/l*.1;f1+=gf/l*.1
        if D(r1,f1)>SM[q[0]]:break
    dr,df=r1-r,f1-f
    for k in('ao','cols','small','big'):shift(near(k,r,f,.02),k,dr,df)
    if q[0]=='jack':shift(near('glows',r,f,.45,lambda g:g[1]<.5),'glows',dr,df);shift(near('lampg',r,f,.45),'lampg',dr,df)
    shift([q],'inst',dr,df);c+=1
print('small things moved off a path:',c)
# bushes that had grown over a path, with whatever grows on them
c=0
for q in list(M['ball']):
    if q[1]>.7 or q[3]>1.4:continue
    r,f=rf(q[0],q[2]);R=max(q[3],q[5])*.7;d=D(r,f)
    if d-R>-.3 or d>3:continue
    r1,f1=r,f
    for _ in range(40):
        e=.1;gr,gf=D(r1+e,f1)-D(r1-e,f1),D(r1,f1+e)-D(r1,f1-e);l=math.hypot(gr,gf)
        if l<1e-6:gr,gf,l=0,1,1
        r1+=gr/l*.1;f1+=gf/l*.1
        if D(r1,f1)>R+.05:break
    dr,df=r1-r,f1-f;k=near('card',r,f,max(q[3],q[5])*1.25,lambda g:g[1]<1.6);shift(k,'card',dr,df);shift(near('ao',r,f,.02),'ao',dr,df);shift([q],'ball',dr,df);c+=1;print('   bush at %.1f %.1f by %.1f %.1f, %d leaves'%(r,f,dr,df,len(k)))
print('bushes moved off a path:',c)
for m in moved_:print(m)
json.dump(M,open('cleared.json','w'))
