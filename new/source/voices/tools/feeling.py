# How it's said. The voice stays the same one (shape.py), but how high, how long and how strong every single sound is, that comes from somebody who has really been angry, happy or tired in front of a microphone:
# "Thorsten emotional", an open voice made from the recordings of Thorsten Müller (CC0, github.com/thorstenMueller/Thorsten-Voice), here as an ONNX file from github.com/k2-fsa/sherpa-onnx, release "tts-models". He says the same made-up words, and only the way he says them is taken over

from shape import *
from thor import acted,SR as TR
from told import tells,told
CALM=113. # how high he speaks when nothing is the matter (Hz)
V='ʌəɛui'
def sylls(p,at):
    """for each syllable: when it begins, when its vowel begins, when it's over, and whether it's held or leaned on. at: (from, to) for every sign of p"""
    o=[]
    for i,c in enumerate(p):
        if c in V+'a':
            j=i-1
            while p[j] not in 'bdh':j-=1
            k=i+1
            while k<len(p) and p[k]=='ː':k+=1
            o.append((at[j][0],at[i][0],at[k-1][1],p[i+1:i+2]=='ː','ˈ' in p[max(0,j-1):i],p[j]))
    return o
def track(x,sr,lo=70,hi=520):
    q=pm.Sound(x,sr).to_pitch_ac(time_step=.005,pitch_floor=lo,pitch_ceiling=hi,voicing_threshold=.35,octave_cost=.02);return q.xs(),q.selected_array['frequency']
@functools.lru_cache(32)
def takes(p,mood,n=6):
    """he says it a few times. For every syllable: how high at the beginning, in the middle and at the end (half notes), how long the consonant and the vowel are, how strong (dB)"""
    q=p.replace('ʌ','a').replace('…','.');R=[]
    for _ in range(n):
        x,at=acted(q,mood);t,f=track(x,TR);w=np.hanning(int(.02*TR));e=20*np.log10(np.sqrt(np.convolve(x*x,w/w.sum(),'same'))+1e-5);L=[];last=None
        for a,b,c,*_ in sylls(q,at):
            k=(t>=b-.01)&(t<=c+.01)&(f>0);h=f[k];s=12*np.log2(h/CALM) if len(h)>2 else None
            if s is None:g=None
            else:s=np.array([np.median(z) for z in np.array_split(s,3)]) if len(s)>5 else np.full(3,np.median(s));g=s
            L.append([g,b-a,c-b,e[int(b*TR):max(int(b*TR)+1,int(c*TR))].max()])
        # where he had no tone it glides on
        ok=[i for i,l in enumerate(L) if l[0] is not None]
        if len(ok)<len(L)*.7:continue
        for i,l in enumerate(L):
            if l[0] is None:j=min(ok,key=lambda o:abs(o-i));l[0]=np.full(3,L[j][0].mean())
        # one that's an octave off is a mistake
        m=np.array([l[0][1] for l in L]);md=np.median(m)
        for l in L:
            for z in(12,-12):
                if abs(l[0].mean()+z-md)<abs(l[0].mean()-md)-7:l[0]=l[0]+z
        R.append(L)
    # the liveliest ones first: where it goes up and down the most, and where what matters is higher or stronger than the rest
    W=[l[4] for l in sylls(p,[(0,0)]*len(p))]
    def life(L):m=np.array([l[0].mean() for l in L]);e=np.array([l[3] for l in L]);w=np.array(W);return min(m.std(),5.5)+.35*(m[w].mean()-m[~w].mean() if w.any() and (~w).any() else 0)+.12*(e[w].mean()-e[~w].mean() if w.any() and (~w).any() else 0)+(.25*m.mean() if mood=='angry' else 0)
    return sorted(R,key=life,reverse=True)
# ---- the moods ----
# by: how he said it. own: how much of our own voice's melody stays in it, k: how much of his height is taken over (he goes up nearly an octave when he's angry), wide: how far up and down around it, up: higher or lower on top (half notes)
# fast: how quick, much: how different slow and fast bits are, held: how long the drawn-out ones are, loud (dB), force: how hard the throat works, 0 to 1, shake: trembling (half notes), end: where the last one goes
MOOD=dict(
 calm=dict(by='amused',k=.25,wide=1.30,own=.85,up=0,fast=1.,much=1.55,held=.42,loud=0,force=0,shake=0,end=None),
 ask=dict(by='amused',k=.25,wide=1.1,own=.65,up=.5,fast=1.03,much=1.5,held=.36,loud=0,force=0,shake=0,end=8),
 happy=dict(by='amused',k=.75,wide=1.45,own=.85,up=1.6,fast=1.08,much=1.5,held=.42,loud=1.5,force=.15,shake=0,end=None),
 call=dict(by='amused',k=.75,wide=1.35,own=.85,up=2.6,fast=1.0,much=1.4,held=.52,loud=2.5,force=.35,shake=0,end=None),
 scared=dict(by='surprised',k=.6,wide=1.35,own=.55,up=4.4,fast=1.16,much=1.5,held=.30,loud=0,force=.1,shake=.5,end=2),
 sad=dict(by='sleepy',k=.3,wide=.95,own=.6,up=-1.6,fast=.76,much=1.1,held=.58,loud=-3,force=0,shake=.15,end=-5),
 angry=dict(by='angry',k=.62,wide=1.45,own=.7,up=0,fast=1.0,much=1.5,held=.42,loud=4,force=.65,shake=0,end=None),
 yell=dict(by='angry',k=.88,wide=1.2,own=.6,up=.5,fast=.86,much=1.4,held=.66,loud=6.5,force=1.,shake=0,end=None),
 hush=dict(by='neutral',k=.3,wide=.9,own=.55,up=-1.2,fast=1.10,much=1.4,held=.32,loud=-6,force=-.25,shake=0,end=None),
 cold=dict(by='disgusted',k=.10,wide=.8,own=.6,up=-.8,fast=.84,much=1.35,held=.58,loud=.5,force=.3,shake=0,end=-6))
# how long somebody stops at a comma, at the end of a sentence, and when they hesitate (seconds)
REST=dict(calm=(.11,.24,.36),ask=(.11,.24,.36),happy=(.08,.17,.28),call=(.10,.20,.30),scared=(.13,.17,.34),sad=(.22,.40,.55),angry=(.08,.14,.25),yell=(.10,.16,.28),hush=(.13,.24,.38),cold=(.24,.38,.48))
WOMEN='farmer seamstress innkeeper girl witch'.split()
def put(x,form,T,H,pace):
    """PSOLA (Praat): a head of that size, exactly these pitches (half notes are already Hz here) and that pace"""
    z=720/SR;y=np.concatenate([np.zeros(720),x,np.zeros(960)])
    if form!=1:y=np.interp(np.arange(int(len(y)/form))*form,np.arange(len(y)),sosfiltfilt(butter(6,min(.98,.96/form),'lp',output='sos'),y))
    v=f0(y,55,720);v=v[v>0];md=np.median(v);S=pm.Sound(y,SR);man=call(S,"To Manipulation",.005,max(50,md*.45),min(900,md*2.4));q=call("Create PitchTier","p",0,S.xmax);last=-1
    for a,b in zip(T,H):
        a=(a+z)/form
        if last+1e-4<a<S.xmax:call(q,"Add point",float(a),float(b));last=a
    call([q,man],"Replace pitch tier");d=call("Create DurationTier","d",0,S.xmax);last=-1
    for a,b in pace:
        a=(a+z)/form
        if last+1e-4<a<S.xmax:call(d,"Add point",float(a),float(form*b));last=a
    call([d,man],"Replace duration tier");return call(man,"Get resynthesis (overlap-add)").values[0]
KEY=dict(ʌ='uh',ə='uh',ɛ='eh',u='oo',i='ee')
@functools.lru_cache(8)
def own_(who,q):c=CAST[who];x,d,f,e=tells(q,c['look'],c['move'],c['sp']);return x.astype(float),np.array(d),np.asarray(f,float),np.asarray(e,float)
@functools.lru_cache(32)
def plain(who,p):
    """our own voice, all by itself: how long it takes for everything, its melody and its strength, where each syllable begins (B) and where it's over (Z), and for the ones that are held (ː) where they stand still the most (U)"""
    c=CAST[who];q=p.replace('ː','');x,d,f,e_=own_(who,q);W=[re.sub('ˈ','',z) for w in re.sub('[.?!…,]','',q).split() for z in re.findall('ˈ?[bdh]ˈ?[%s]'%V,w)];B=align(who,x,[w[0]+KEY[w[1]] for w in W])
    # after the last sound before a breath it's quiet for a while
    h=int(.005*SR);w=np.hanning(int(.012*SR));e=20*np.log10(np.sqrt(np.convolve(x*x,w/w.sum(),'same'))+1e-6)[::h];Z=[]
    for a,b in zip(B,B[1:]):
        i,j=int(a*200),int(b*200);m=e[i:j].max();z=j;low_=0
        for k in range(i+int(np.argmax(e[i:j])),j):
            low_=low_+1 if e[k]<m-26 else 0
            if low_>=12:z=k-low_+1;break
        Z.append(z/200)
    Z[-1]=min(Z[-1],B[-1]);held=[s[3] for s in sylls(p,[(0,0)]*len(p))];U={}
    # where the vowel changes the least, among the strong moments of it
    w=np.hanning(int(.03*SR));e=10*np.log10(np.convolve(x*x,w/w.sum(),'same')+1e-9);X=feats(x)[:26];flux=np.abs(np.gradient(gauss(X,1.5,axis=1),axis=1)).sum(0)
    for i in range(len(Z)):
        if not held[i]:continue
        t=np.arange(int((B[i]+.03)*200),max(int((B[i]+.03)*200)+2,int((Z[i]-.015)*200)));q=e[np.minimum(t*120,len(e)-1)];ok=q>q.max()-4.5;t=t[ok];U[i]=float(t[np.argmin(flux[np.minimum(t,len(flux)-1)])]/200)
    return d,f,e_,B,Z,U
def hold(x,u,T,dice):
    """a sound is held from u on (seconds), for about T more. Nothing new is made for it: the pushes of the throat around u are said again. One slow arc through them and back, and always a bit off, so it never stands still, never repeats itself and doesn't wobble either. Gives back the sound, and from when to when it's held"""
    v=f0(x,60,900);v=v[v>0]
    if T<.02 or len(v)<6:return x,None if T>=.02 else (u,u)
    md=np.median(v);S=pm.Sound(x,SR);pp=call(S,"To PointProcess (periodic, cc)",max(60,md*.45),min(1000,md*2.3));n=int(call(pp,"Get number of points"))
    if n<8:return x,None
    P=np.array([call(pp,"Get time from index",i+1) for i in range(n)])*SR;c=int(np.argmin(np.abs(P-u*SR)));per=np.diff(P);T0=np.median(per[max(0,c-4):c+4]);E=np.array([np.sqrt((x[max(0,int(q-T0)):int(q+T0)]**2).mean()+1e-12) for q in P]);good=lambda i:1<=i<n-1 and .7*T0<per[i-1]<1.4*T0 and .7*T0<per[i]<1.4*T0 and E[i]>.32*E[max(0,c-8):c+9].max()
    if not good(c):
        k=[i for i in range(max(1,c-10),min(n-1,c+11)) if good(i)]
        if not k:return x,None
        c=min(k,key=lambda i:abs(i-c))
    a=b=c
    while a-1>0 and good(a-1) and c-a<10:a-=1
    while b+1<n-1 and good(b+1) and b-c<10:b+=1
    if b-a<2:return x,None
    # which of them, one after the other
    K=max(1,int(round(T*SR/T0)));A=min(b-c,max(2,int(.022*SR/T0))) if b-c>=c-a else -min(c-a,max(2,int(.022*SR/T0)));L=[];last=c
    for k in range(K):
        i=int(round(c+A*np.sin(np.pi*(k+1)/(K+1))+dice.uniform(-1.3,1.3)));i=min(b,max(a,i))
        if i==last:i=i+1 if i+1<=b and (i-1<a or dice.random()<.5) else i-1
        L.append(i);last=i
    Pi=np.round(P).astype(int);m=[Pi[c]];
    for i in L:m.append(m[-1]+int(round((per[i-1]+per[i])/2)))
    m.append(m[-1]+int(round((per[c-1]+per[c])/2)));ins=m[-1]-Pi[c];y=np.zeros(len(x)+ins);y[:Pi[c]]=x[:Pi[c]];R=m[1]-m[0];y[m[0]:m[1]]+=x[Pi[c]:Pi[c]+R]*(.5+.5*np.cos(np.pi*np.arange(R)/R))
    for k,i in enumerate(L):
        q=m[k+1];l=q-m[k];r=m[k+2]-q;w=np.concatenate([.5-.5*np.cos(np.pi*np.arange(l)/l),.5+.5*np.cos(np.pi*np.arange(r)/r)]);g=x[max(0,Pi[i]-l):Pi[i]+r]
        if len(g)==len(w):y[q-l:q+r]+=g*w*(E[c]/E[i])**.85*(1-.16*k/len(L))
    l=m[-1]-m[-2];y[m[-1]-l:m[-1]]+=x[Pi[c]-l:Pi[c]]*(.5-.5*np.cos(np.pi*np.arange(l)/l));y[m[-1]:]=x[Pi[c]:];return y,(m[0]/SR,m[-1]/SR)
def act(who,p,mood='calm',take=0,h=None,out=.09,info=None,plain_=()):
    c=CAST[who];M=MOOD[mood];h=HUMAN+.13*M['force'] if h is None else h;woman=who in WOMEN;q=p.replace('ː','');R=takes(p,M['by']);L=R[take%len(R)];d,f_,e_,B,Z,U=plain(who,p);n=len(B)-1;Y=sylls(p,[(0,0)]*len(p));held=[y[3] for y in Y];assert n==len(L)==len(Y),(n,len(L));dice=np.random.default_rng(len(p)*31+take);slow=c['slow']/.82
    # how high: his way, sound by sound
    s=np.array([l[0] for l in L]);mean=s.mean();k=M['k']*(.80 if woman else 1.)*(.8 if who=='girl' else 1.);lim=9.5;dev=lim*np.tanh((s-mean)*M['wide']*c['lively']/lim);lo=mean*k+M['up'];st=dev+lo
    # who yells doesn't get lower on the words that matter
    if mood in('yell','angry'):
        for i,l in enumerate(Y):
            if l[4]:st[i]=st[i]+max(0,lo+(1.5 if l[3] else .5)-st[i].mean())*.8
    # and whoever shouts across the square goes up to it and comes down again: "Stay baAAack!"
    arc=dict(yell=1.,call=.6,angry=.7).get(mood,0)
    for i in range(n):
        if arc and held[i]:st[i]=st[i]+arc*np.array([-2.2,1.7,-2.6])
    # and how it ends
    e=6. if p[-1]=='?' and mood!='ask' else M['end']
    if e is not None:
        if e>5:st[-1]=[lo-1.5,lo+.35*e-1,lo+e]
        else:st[-1]=[st[-1][0]*.6+(lo+e*.3)*.4,(st[-1][1]+lo+e*.7)/2,lo+e]
    # how long the held ones are. What comes after them is that much later
    G={i:max(0.,M['held']/c['sp']*slow*(1.12 if i==n-1 else 1.)-(Z[i]-B[i])) for i in range(n) if held[i] and i not in plain_};later=lambda t:t+sum(g for i,g in G.items() if U[i]<t);B2=[later(b) for b in B];Z2=[later(z) for z in Z];end=len(f_)*.0125;nat=np.arange(0,end+.1,.0125);to=np.array([later(t) for t in nat]);J=[(later(U[i]),later(U[i])+g) for i,g in G.items()]
    T=[0];H=[st[0][0]]
    for i in range(n):
        for u,v in zip((.35,.62,.92),st[i]):T.append(B2[i]+(Z2[i]-B2[i])*u);H.append(v)
    end2=later(end);T.append(end2+.1);H.append(H[-1]);tt=np.arange(0,end2+.1,.0125);hh=gauss(np.interp(tt,T,H),1.2)
    # and what our own voice does in between, all the small movements
    tf=(np.arange(len(f_))+.5)*.0125;v=f_>50;mine=12*np.log2(f_[v]/np.median(f_[v]));mine=np.interp(tt,np.array([later(t) for t in tf[v]]),mine);hh=hh+M['own']*c['lively']*8*np.tanh(mine/8)
    # nobody holds a note like a pipe does: it's always a bit off
    w=np.zeros(len(tt))
    for u,v in J:w=np.maximum(w,ease((tt-u)/.05)*ease((v+.03-tt)/.05))
    sway=gauss(dice.standard_normal(len(tt)),2.6);sway/=sway.std()+1e-9;hh=hh+w*.22*sway
    # not so low that it creaks, not so high that it squeaks
    low_,top_=(-7. if woman else -5.),(6.5 if who=='girl' else 8.5)+(2 if mood=='yell' else 0);hh=np.where(hh<low_,low_+(hh-low_)*.35,np.where(hh>top_,top_+(hh-top_)*.35,hh));hz=c['f']*2**(hh/12)
    # the model says it at that height, as far as it can. The rest is done by moving the pushes of the throat closer together
    top=c['f']*2**((6. if woman else 12.)/12);x=told(q,c['look'],d,np.minimum(np.interp(to,tt,hz),top)/c['form'],e_,move=c['move']).astype(float);J=[];k_=0.
    for i in sorted(G):
        x,j=hold(x,U[i]+k_,G[i],dice)
        # there's nothing steady to hold on to: that one is made longer like all the others
        if not j:return act(who,p,mood,take,h,out,info,(*plain_,i))
        J.append(j);k_+=G[i];x=fit_(x,j,G[i])
    # how long everything else is: his way as well. Words are said slowly, the little bunches quickly
    W=p.split();N=[len(re.findall('[%s]'%V,w)) for w in W];kind=np.concatenate([[1.08 if m<=2 else .96-.10*(i/max(1,len(W)-1))]*m for i,m in enumerate(N)]);his=np.array([l[1]+l[2] for l in L]);own=np.array(Z)-np.array(B[:-1]);rel=(his/his.mean())**M['much']*kind;free_=[i for i in range(n) if not held[i]];D=rel/rel.mean()*(np.mean(own[free_]) if free_ else .15)*slow/M['fast'];pace=[(0,1.)]
    marks=re.findall('[,.!?…]',p);cut=[len(re.findall('[%s]'%V,w)) for w in re.split('[,.!?…]',p)[:-1]];after=dict(zip(np.cumsum(cut)-1,marks))
    for i in range(n):
        a,z,b=B2[i],Z2[i],B2[i+1];g=1. if i in G else min(2.5,M['held']/c['sp']*slow/(z-a)) if held[i] else float(np.clip(max(D[i],.088)/(z-a),.76,1.35 if i==n-1 or i in after else 1.9));pace+=[(a+.008,g),(z-.008,g)]
        # a breath is as long as the mood wants it
        if b-z>.03 and i<n-1:m=after.get(i,',');w=REST[mood][0 if m==',' else 2 if m=='…' else 1]*slow;k=float(np.clip(w/(b-z),.25,3.));pace+=[(z+.006,k),(b-.008,k)]
    pace.append((B2[-1]+.02,1.));y=put(x,c['form'],tt,hz,pace)
    # where everything is now
    P=np.array(pace);ta=np.arange(0,end2,.001);warp=np.concatenate([[0],np.cumsum(np.interp(ta,P[:,0],P[:,1]))*.001]);now=lambda a:np.interp(a,np.append(ta,end2),warp)
    if M['shake'] or c['shake']:y=tremble(y,M['shake']+c['shake']*.6)
    y=force(dial(y,h),M['force'])
    # how strong: his way again, but the small sounds never get lost
    e=np.array([l[3] for l in L],float);e=np.clip((e-e.mean())*.55,-4.5,4.5);tg=[720/SR+now(B2[i]*.4+Z2[i]*.6) for i in range(n)];g=np.interp(np.arange(len(y))/SR,tg,e);g=gauss(g[::48],25);y=y*10**(np.interp(np.arange(len(y)),np.arange(len(g))*48,g)/20)
    if info is not None:info.update(holes=holes(y,[(720/SR+now(B2[i]),720/SR+now(Z2[i])) for i in range(n)])+.3*len(plain_),st=st,tg=tg,mean=mean,rests=[round(float(now(Z2[i])),3) for i in range(n-1) if i in after],D=[round(float(now(b)-now(a)),3) for a,b in zip(B2,Z2)],own=own.round(3).tolist())
    return tidy(y,out,M['force'],h)
def fit_(x,j,T):
    """exactly that much longer, not a push more or less: the last bit is taken away or added where it's held"""
    d=int(round(T*SR))-int(round((j[1]-j[0])*SR))
    if d==0:return x
    b=int(j[1]*SR);
    if d>0:F=min(480,d*2);return np.interp(np.arange(len(x)+d),np.concatenate([np.arange(b-2400),np.linspace(b-2400,b+d,2400),np.arange(b+d,len(x)+d)]) if b>2400 else np.linspace(0,len(x)+d,len(x)),x)
    return np.interp(np.arange(len(x)+d),np.concatenate([np.arange(b-2400),np.linspace(b-2400,b+d,2400),np.arange(b+d,len(x)+d)]) if b>2400 else np.linspace(0,len(x)+d,len(x)),x)
def holes(y,S):
    """is it silent for a moment in the middle of a sound? How long, in hundredths of a second"""
    w=np.hanning(int(.012*SR));e=20*np.log10(np.sqrt(np.convolve(y*y,w/w.sum(),'same'))+1e-6);r=0
    for a,b in S:
        i,j=int((a+.045)*SR),int((b-.02)*SR)
        if j-i<1200:continue
        q=e[i:j:120];k=int(np.argmax(q));m=q[k];r+=int((q[k:]<m-24).sum())*.5 if (q[k:]<m-24).any() and q[-1]>m-20 else 0
    return r
def tremble(x,much,rate=6.3):
    t=np.arange(len(x)+2000)/SR;dt=much*.0578/(2*np.pi*rate);y=np.interp(np.arange(len(x))+SR*dt*np.sin(2*np.pi*rate*np.arange(len(x))/SR+.4*np.sin(2*np.pi*1.7*np.arange(len(x))/SR)),np.arange(len(x)),x);return y
def force(x,f):
    """a throat that works hard gets louder around 1000 Hz more than anywhere else, and brighter (measured: +10 dB there when he's angry, +7 above it). Less of it further up, that's where it would hurt"""
    x=pk(x,1050,7.5*f,.75);x=pk(x,260,-4.5*f,.8);return shelf(pk(x,2500,5.5*f,.9),2100,2.5*f)
def tidy(x,out,f,h):
    """soft() in shape.py, but what's strong stays strong"""
    x=sosfilt(butter(2,85,'hp',fs=SR,output='sos'),x);x=even(x,.72);x=pk(x,320,2,.8);x=pk(x,1150,-3,.9);x=pk(x,3000,-3,.8);x=shelf(x,2100,-7);x=sosfilt(butter(2,2300+2900*h,'lp',fs=SR,output='sos'),x)
    e=np.abs(x);on=np.where(e>e.max()*.012)[0];x=x[max(0,on[0]-int(.012*SR)):min(len(x),on[-1]+int(.05*SR))].copy();A=int(.016*SR);Z=min(len(x)//3,int(out*SR));x[:A]*=.5-.5*np.cos(np.pi*np.arange(A)/A);x[-Z:]*=(.5-.5*np.cos(np.pi*np.arange(Z)/Z))[::-1];return x
def cracks(x):
    """how often the voice jumps or wobbles"""
    q=pm.Sound(x,SR).to_pitch_ac(time_step=.005,pitch_floor=60,pitch_ceiling=900,voicing_threshold=.4);v=q.selected_array['frequency'];w=np.where(v>0)[0]
    if len(w)<8:return 9.
    st=12*np.log2(v[w]);j=int(((np.abs(np.diff(st))>3.2)&(np.diff(w)<4)).sum());wob=int((np.abs(np.diff(st,2))[(np.diff(w)[1:]==1)&(np.diff(w)[:-1]==1)]>1.3).sum());return j+.34*wob
def best(who,p,mood='calm',take=0,n=3,info=None,**k):
    """the first one of a few takes that comes out clean"""
    L=[]
    for i in range(n):
        J={};x=act(who,p,mood,take+i,info=J,**k);c=cracks(x)+J['holes'];L.append((c,i,x,J))
        if c<.7:break
    q=min(L,key=lambda l:l[:2])
    if info is not None:info.update(q[3],cracks=q[0],n=len(L))
    return q[2]
