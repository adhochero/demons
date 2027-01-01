# the new map: only where something changed it's the new world, everywhere else it stays exactly the one from before, tree for tree.
# old: live/cook.json, new: out/cook.json (the recorder's lists of everything that was put anywhere) -> out/merged.json. Then pack.py
import json,math,numpy as np,collections,os
os.chdir('/home/claude/work/new/world/out');A=json.load(open('/home/claude/work/live/cook.json'));B=json.load(open('cook.json'));K=.70710678118;rf=lambda x,z:((x-z)*K,-(x+z)*K)
def line(P,d):
    P=[p[:2] for p in P]
    def f(r,q):
        m=1e9
        for (a,b),(c,e) in zip(P,P[1:]):
            u,v=c-a,e-b;t=min(1,max(0,((r-a)*u+(q-b)*v)/(u*u+v*v)));m=min(m,math.hypot(r-a-u*t,q-b-v*t))
        return m<d
    return f
disc=lambda a,b,R,Q=None:lambda r,f:math.hypot((r-a)/R,(f-b)/(Q or R))<1
R_=B['roads'];ZONE=[
 line([[-57,76],[-62,64],[-60,46],[-49.5,21],[-50,-14],[-63,-46],[-52,-86],[-40,-112],[-38,-130]],14.5),  # where the left arm of the river was
 disc(-20,-68,37,36),disc(32,22,13.5),disc(48,27.4,14.5),                                              # the church and the churchyard, where they are now and where they were
 line([[31.4,-22.6],[43,-19],[57,-15.4],[72.2,-16],[89,-19],[110,-28],[130,-31]],6.5),line(R_['farm'][1:6],6),line(R_['east'][1:],5), # the middle bridge and its road, the new way to the farm
 lambda r,f:f>73 and disc(14,118,51,45)(r,f) and not(r<-28 and f<100),disc(-9,77,6),                     # the forest behind the last lantern
 line(R_['night'][1:],4),line([[-33.8,18],[-48.5,14],[-70,12.4]],7),                                     # the way to the mill, the road to the west without its bridge
 line([[-26.2,-63.2],[-91,-89]],6.5),line(R_['coven'][7:],7),disc(-87.2,-90.2,4.2),                       # from the church window to her front door, the last bit of the lane, and right in front of the door
 disc(94,16,7)]
inside=lambda r,f:any(z(r,f) for z in ZONE)
def grid(T):
    g=collections.defaultdict(list)
    for r,f in T:g[(int(r//4),int(f//4))].append((r,f))
    return g
def owner(g,r,f,d=2.7):
    """the tree something belongs to"""
    b=None;m=d;i,j=int(r//4),int(f//4)
    for a in(-1,0,1):
        for c in(-1,0,1):
            for t in g.get((i+a,j+c),()):
                q=math.hypot(t[0]-r,t[1]-f)
                if q<m:m=q;b=t
    return b
cache={};ins=lambda t:cache.setdefault(t,inside(*t));ga,gb=grid(A['trees']),grid(B['trees'])
# a new tree doesn't grow into one that's still there
keepA=[tuple(t) for t in A['trees'] if not ins(tuple(t))];gk=grid(keepA);dropB={tuple(t) for t in B['trees'] if ins(tuple(t)) and owner(gk,*t,1.9)}
def pick(k,pos,tree=True):
    o=[]
    for W,g,new in((A,ga,False),(B,gb,True)):
        for q in W[k]:
            r,f=pos(q);t=owner(g,r,f) if tree else None;t=t or (r,f);i=ins(t) if t in cache or tree else inside(r,f)
            if i==new and not(new and t in dropB):o.append(q)
    return o
xz=lambda a,b:(lambda q:rf(q[a],q[b]));mid=lambda c:rf(sum(c['p'][0::3])/(len(c['p'])/3),sum(c['p'][2::3])/(len(c['p'])/3))
M=dict(inst=pick('inst',xz(1,3)),ball=pick('ball',xz(0,2)),card=pick('card',xz(0,2)),fall=pick('fall',xz(0,1)),custom=pick('custom',mid,False),ao=pick('ao',xz(0,1)),litter=pick('litter',xz(0,1)),lampg=pick('lampg',xz(0,1),False),wood=pick('wood',xz(0,1)),
 cols=pick('cols',xz(0,1)),small=pick('small',xz(0,1)),big=pick('big',xz(0,1)),glows=pick('glows',xz(0,2),False),smoke=pick('smoke',xz(0,2),False))
# ---- buildings: everything that was there before is still exactly the same one
st=list(A['stands']);name={s['name']:i for i,s in enumerate(st) if s['name']};raised=[];CHANGED={'church'}
for W,new in((A,False),(B,True)):
    for i,*q in W['raised']:
        s=W['stands'][i];r,f=rf(q[0],q[2])
        # her house is where it was, only the lamp at the door is gone
        if inside(r,f)!=new:continue
        if not new:raised.append([i,*q]);continue
        n=s['name'];j=name.get(n) if n and n not in CHANGED else None
        if j is None:j=len(st);st.append(s);name[n or '#%d'%j]=j
        raised.append([j,*q]);print('new:',n or 'one of its own','at %.1f %.1f'%(r,f))
used={q[0] for q in raised};m={};S=[]
for i,s in enumerate(st):
    if i in used:m[i]=len(S);S.append(s)
M['stands']=S;M['raised']=[[m[i],*q] for i,*q in raised]
for k in('seeds','cross','roads','yards','clear','homes','gorge'):M[k]=B[k]
M['trees']=[list(t) for t in keepA]+[t for t in B['trees'] if ins(tuple(t)) and tuple(t) not in dropB];M['placed']=B['placed'];json.dump(M,open('merged.json','w'))
print({k:(len(A[k]),len(B[k]),len(M[k])) for k in('inst','ball','card','custom','cols','glows','trees','raised','stands')})
