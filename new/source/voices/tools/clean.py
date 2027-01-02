# How it's said, second version. The model says a line once, and after that nothing is cut, doubled or glued: the sound is taken apart into its overtones, and they are moved as smoothly as a hand would move them.
# So a sound can be held as long as it has to be and stays perfectly steady, and how high, how long and how strong everything is comes from somebody who has really been angry, happy or tired (feeling.py)
from feeling import *
RATE_=1000
def study(x,K=40,fmax=5600):
    """every overtone by itself, 1000 times a second: how strong (A), where it is in its swing (ang), how high the voice is (F), and what's left over, the breath (rest)"""
    x=np.concatenate([np.zeros(1200),x,np.zeros(2400)]);n=len(x);f=f0(x,60,720);t=np.arange(len(f))*.005+.02;ok=np.where(f>0)[0];md=np.median(f[ok])
    # one that's an octave off is a mistake
    st=12*np.log2(f[ok]/md);k=np.array([np.median(st[max(0,i-8):i+9]) for i in range(len(st))]);good=np.abs(st-k)<4.5;ok=ok[good];F=np.exp(np.interp(np.arange(n)/SR,t[ok],gauss(np.log(f[ok]),1.6)));F=np.clip(F,md*.45,md*2.3);ph=2*np.pi*np.cumsum(F)/SR;N=int(min(K,fmax/(md*.8)));k=np.arange(1,N+1)[:,None]
    s=SR/(md*.42)/2.2;w=np.exp(-.5*(np.arange(-int(4*s),int(4*s)+1)/s)**2);T=2*fftconvolve(np.where(k*F<fmax,x*np.exp(-1j*k*ph),0),(w/w.sum())[None],'same',axes=1);D=SR//RATE_;T=T[:,::D];A=np.abs(T);ang=np.unwrap(np.angle(T),axis=1)
    back=lambda a:np.stack([np.interp(np.arange(n),np.arange(a.shape[1])*D,q) for q in a]);rest=x-(back(A)*np.cos(k*ph+back(ang))).sum(0)
    # where there's a tone at all
    v=np.zeros(len(f));v[ok]=1;return dict(A=A,ang=ang,F=F[::D],rest=rest,z=1200/SR,n=n,N=N,voiced=np.interp(np.arange(A.shape[1])/RATE_,t,gauss(v,1.)))
def build(S,to,hz,form,h,still,breath=1.):
    """S: study(). to: for every thousandth of a second of what comes out, where that is in what was said (seconds). hz: how high it is then. still: 0 to 1, where it's held and nothing may flicker"""
    A,ang,F,N=S['A'],S['ang'],S['F'],S['N'];m_=A.shape[1];i=np.clip((to+S['z'])*RATE_,0,m_-1.001);a=i.astype(int);b=(i-a)[None];m=1-h;k=np.arange(1,N+1)
    # what's held is taken from a calmer picture of it
    L=np.log(A+1e-6);Ls=gauss(L,9,axis=1);s=still[None];P=lambda q:q[:,a]*(1-b)+q[:,a+1]*b;La=P(L)*(1-s)+P(Ls)*s
    slow=gauss(ang,30,axis=1);fast=ang-slow;sl=P(slow);fa=P(fast)*h**1.2*(1-.75*s);Fs=F[a]*(1-b[0])+F[a+1]*b[0]
    # the shape of the mouth stays where it is while the tone moves. A smaller head: everything in it a bit higher
    top=int(min(46,5600/(np.median(hz)*.85)));K=np.arange(1,top+1);J=K[:,None]*(hz/(form*Fs))[None];B=np.empty_like(J)
    for c in range(J.shape[1]):B[:,c]=np.interp(J[:,c],k,La[:,c],right=-13.)
    B[J>N]=-13.;B=np.where(K[:,None]*hz[None]<5600,B,-13.)
    # only its big shapes, no single overtone may stick out, and less and less of what lies above 500 Hz: that's what makes it round
    w=.85*m+.15*s;B=B*(1-w)+gauss(B,.55+1.5*m,axis=0,mode='nearest')*w;q=gauss(B,2.2,axis=0,mode='nearest');B=q+np.where(B>q,(B-q)*.62,B-q);G=np.exp(gauss(B,.04+m*7,axis=1))*np.maximum(1,K[:,None]*hz[None]/500)**(-.75*m)
    n=len(to)*(SR//RATE_);tt=np.arange(n)/SR;t1=np.arange(len(to))/RATE_;up=lambda q:np.interp(tt,t1,q);ph=2*np.pi*np.cumsum(up(hz))/SR;y=np.zeros(n)
    for j in range(top):
        g=min(j,N-1);y+=up(G[j])*np.cos((j+1)*ph+up(sl[g]+fa[g]))
    # the breath, and the b, d and h. Where nothing is stretched it's exactly what it was
    r=S['rest'];H=int(.012*SR);win=.5-.5*np.cos(2*np.pi*np.arange(2*H)/(2*H));R=np.zeros(n+2*H);dice=np.random.default_rng(3);v=np.interp(to,np.arange(m_)/RATE_-S['z'],S['voiced'])
    for c in range(0,n,H):
        q=min(len(to)-1,c*RATE_//SR);o=(to[q]+S['z'])*SR;st=still[q];o+=dice.uniform(-1,1)*st*.012*SR;o=int(round(o))-H
        if 0<=o and o+2*H<len(r):R[c:c+2*H]+=r[o:o+2*H]*win*(1-.45*st)*(h**1.6*v[q]+(1-v[q])*(.55+.45*h))
    return y+breath*np.concatenate([R[H:n+H]])
def gentle(x,f):
    """a throat that works harder: fuller, not shriller"""
    x=pk(x,900,4.5*f,.55);x=pk(x,250,-3.*f,.7);return shelf(x,2000,2.2*f)
def finish(x,out,f,h):
    x=sosfilt(butter(2,85,'hp',fs=SR,output='sos'),x);x=even(x,.55);x=pk(x,320,2,.8);x=pk(x,1150,-3.5,.8);x=pk(x,3000,-3.5,.7);x=shelf(x,2100,-7);x=sosfilt(butter(2,2300+2700*h,'lp',fs=SR,output='sos'),x)
    e=np.abs(x);on=np.where(e>e.max()*.012)[0];x=x[max(0,on[0]-int(.012*SR)):min(len(x),on[-1]+int(.05*SR))].copy();A=int(.016*SR);Z=min(len(x)//3,int(out*SR));x[:A]*=.5-.5*np.cos(np.pi*np.arange(A)/A);x[-Z:]*=(.5-.5*np.cos(np.pi*np.arange(Z)/Z))[::-1];return x
def curve_(T,H,t):
    """one smooth line through all of these points, and never further than they go (Fritsch and Carlson)"""
    from scipy.interpolate import PchipInterpolator as Pc
    T=np.array(T,float);H=np.array(H,float);k=np.concatenate([[True],np.diff(T)>1e-3]);return Pc(T[k],H[k],extrapolate=False)(np.clip(t,T[k][0],T[k][-1]))
def act2(who,p,mood='calm',take=0,h=None,out=.10,info=None):
    c=CAST[who];M=MOOD[mood];h=HUMAN+.06*M['force'] if h is None else h;woman=who in WOMEN;q=p.replace('ː','');R=takes(p,M['by']);L=R[take%len(R)];d,f_,e_,B,Z,U=plain(who,p);n=len(B)-1;Y=sylls(p,[(0,0)]*len(p));held=[y[3] for y in Y];assert n==len(L)==len(Y),(n,len(L));slow=c['slow']/.82
    # ---- how high: his way, sound by sound (feeling.py) ----
    s=np.array([l[0] for l in L]);mean=s.mean();k=M['k']*(.80 if woman else 1.)*(.8 if who=='girl' else 1.);lim=9.5;dev=lim*np.tanh((s-mean)*M['wide']*c['lively']/lim);lo=mean*k+M['up'];st=dev+lo
    if mood in('yell','angry'):
        for i,l in enumerate(Y):
            if l[4]:st[i]=st[i]+max(0,lo+(1.5 if l[3] else .5)-st[i].mean())*.8
    arc=dict(yell=1.,call=.6,angry=.7).get(mood,0)
    for i in range(n):
        if held[i]:
            # a held one goes one way, or up and down again once. Nothing else
            a,b,e=st[i];st[i]=[a*.75+b*.25,b,b*.25+e*.75];st[i]=st[i]+arc*np.array([-2.,1.4,-2.2])
    e=6. if p[-1]=='?' and mood!='ask' else M['end']
    if e is not None:
        if e>5:st[-1]=[lo-1.5,lo+.35*e-1,lo+e]
        else:st[-1]=[st[-1][0]*.6+(lo+e*.3)*.4,(st[-1][1]+lo+e*.7)/2,lo+e]
    # ---- how long everything is ----
    W=p.split();Nn=[len(re.findall('[%s]'%V,w)) for w in W];kind=np.concatenate([[1.08 if m<=2 else .96-.10*(i/max(1,len(W)-1))]*m for i,m in enumerate(Nn)]);his=np.array([l[1]+l[2] for l in L]);own=np.array(Z)-np.array(B[:-1]);rel=(his/his.mean())**M['much']*kind;free_=[i for i in range(n) if not held[i]];D=rel/rel.mean()*(np.mean(own[free_]) if free_ else .15)*slow/M['fast']
    marks=re.findall('[,.!?…]',p);cut=[len(re.findall('[%s]'%V,w)) for w in re.split('[,.!?…]',p)[:-1]];after=dict(zip(np.cumsum(cut)-1,marks))
    end=len(f_)*.0125;src=[0.];dst=[0.];Hs=[];rests=[]  # where it was, and where it goes
    quiet_=[]  # where a sentence is over but the model went straight on: a real pause goes in there
    def go(a,b,g):
        if b-a>1e-4:src.append(b);dst.append(dst[-1]+(b-a)*g)
    go(0,B[0],1.);V0=[]
    for i in range(n):
        a,z,b=B[i],Z[i],B[i+1];lead=min((z-a)*.45,.055 if Y[i][5]=='h' else .034);go(a,a+lead,.92 if held[i] else float(np.clip((max(D[i],.085)/(z-a))**.4,.85,1.1)));V0.append(dst[-1]);v=a+lead
        if held[i]:
            T=max(.10,M['held']/c['sp']*slow*(1.12 if i==n-1 else 1.)-lead);u=float(np.clip(U.get(i,(v+z)/2),v+.03,z-.03)) if z-v>.07 else (v+z)/2;w=min(.055,u-v,z-u)
            x_=np.linspace(u-w,u+w,24);more=max(0.,T-(z-v));bump=np.cos(np.pi*(x_[:-1]+x_[1:]-2*u)/4/w)**2;bump*=more/(bump.sum()*(x_[1]-x_[0]));go(v,x_[0],1.);h0=dst[-1]
            for j in range(23):go(x_[j],x_[j+1],1+bump[j])
            Hs.append((h0,dst[-1]));go(x_[-1],z,1.)
        else:go(v,z,float(np.clip((max(D[i],.088)-lead)/(z-v),.72,1.45 if i==n-1 or i in after else 1.9)))
        e1=dst[-1]
        if b-z>.03 and i<n-1:m=after.get(i,',');w=REST[mood][0 if m==',' else 2 if m=='…' else 1]*slow;go(z,b,float(np.clip(w/(b-z),.25,3.)));rests+=[e1] if i in after else []
        elif i in after and i<n-1:
            m=after[i];w=REST[mood][0 if m==',' else 2 if m=='…' else 1]*slow;go(z,b,1.);e1=dst[-1];src.append(src[-1]+1e-4);dst.append(dst[-1]+w);quiet_.append((e1,dst[-1]));rests.append(e1)
        else:go(z,b,1.)
        V0[-1]=(V0[-1],e1)
    go(B[-1],max(end,B[-1]+.02),1.);src,dst=np.array(src),np.array(dst);t=np.arange(0,dst[-1],1/RATE_);to=np.interp(t,dst,src);to=gauss(to,3,mode='nearest')
    still=np.zeros(len(t))
    for a,b in Hs:still=np.maximum(still,ease((t-a+.03)/.07)*ease((b+.03-t)/.07))
    # ---- the line it follows: three points for every sound, and a smooth way from one to the next ----
    T_=[];H_=[]
    for i,(a,b) in enumerate(V0):
        u_=(.10,.45,.92) if held[i] else (.22,.55,.90)
        for u,v in zip(u_,st[i]):T_.append(a+(b-a)*u);H_.append(v)
    hh=curve_([0,*T_,dst[-1]+.1],[H_[0],*H_,H_[-1]],t);hh=gauss(hh,16,mode='nearest')
    # our own voice's small movements in between, slow ones only, and none at all where it's held
    tf=(np.arange(len(f_))+.5)*.0125;v=f_>50;mine=12*np.log2(f_[v]/np.median(f_[v]));mine=gauss(np.interp(tf,tf[v],mine),2.2);free=1-gauss(np.maximum(still,0),25,mode='nearest');hh=hh+M['own']*c['lively']*.8*7*np.tanh(np.interp(to,tf,mine)/7)*np.clip(free,0,1)
    low_,top_=(-7. if woman else -5.),(6.5 if who=='girl' else 8.5)+(2 if mood=='yell' else 0);hh=np.where(hh<low_,low_+(hh-low_)*.35,np.where(hh>top_,top_+(hh-top_)*.35,hh));hh=gauss(hh,8,mode='nearest');hz=c['f']*2**(hh/12)
    # the model says it at that height, as far as it can, in its own time
    nat=np.arange(0,end+.1,.0125);at_=np.interp(nat,src,dst);cap=c['f']*2**((6. if woman else 12.)/12);x=told(q,c['look'],d,np.minimum(np.interp(at_,t,hz),cap)/c['form'],e_,move=c['move']).astype(float)
    y=gentle(build(study(x),to,hz,c['form'],h,still),max(0,M['force']))
    # ---- how strong: his way again, but the small sounds never get lost, and a held one comes and goes in one swell ----
    e=np.array([l[3] for l in L],float);e=np.clip((e-e.mean())*.5,-4.,4.);tg=[(a*.5+b*.5) for a,b in V0];g=curve_([0,*tg,dst[-1]+.1],[e[0],*e,e[-1]],t);g=gauss(g,28,mode='nearest')
    y=y[:len(t)*(SR//RATE_)]*10**(np.interp(np.arange(len(t)*(SR//RATE_))/SR,t,g)/20)
    # it gets quiet before a pause, and after it the next one starts clean
    tt=np.arange(len(y))/SR
    for a,b in quiet_:y=y*(1-ease((tt-a+.075)/.085)*(1-ease((tt-b+.012)/.018)))
    if info is not None:info.update(held=Hs,rests=[round(float(r),3) for r in rests],hz=hz,still=still,V0=V0)
    x=finish(y,out,M['force'],h)
    # a held one is as strong as the line says. What the model did with it in between is evened out
    return x
