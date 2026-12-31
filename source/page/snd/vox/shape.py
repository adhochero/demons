# From a voice to somebody's voice: how big they are, how high they speak, and the melody. It stays a real voice all the way: a vocoder in between makes it tinny
import numpy as np,parselmouth as pm
from parselmouth.praat import call
from scipy.signal import butter,sosfilt,sosfiltfilt,fftconvolve
from scipy.ndimage import gaussian_filter1d as gauss
from vox import say,SR
from cast import CAST
import re,functools,librosa
def f0(x,lo=60,hi=600):return pm.Sound(np.asarray(x,float),SR).to_pitch_ac(time_step=.005,pitch_floor=lo,pitch_ceiling=hi,voicing_threshold=.45,octave_cost=.02).selected_array['frequency']
def pk(x,f,g,q):
    A=10**(g/40);w=2*np.pi*f/SR;c=np.cos(w);a=np.sin(w)/(2*q);b=np.array([1+a*A,-2*c,1-a*A]);d=np.array([1+a/A,-2*c,1-a/A]);return sosfilt([np.concatenate([b/d[0],d/d[0]])],x)
def shelf(x,f,db):
    A=10**(db/40);w=2*np.pi*f/SR;c=np.cos(w);a=np.sin(w)/2*np.sqrt(2);t=2*np.sqrt(A)*a;b=np.array([A*((A+1)+(A-1)*c+t),-2*A*((A-1)+(A+1)*c),A*((A+1)+(A-1)*c-t)]);q=np.array([(A+1)-(A-1)*c+t,2*((A-1)-(A+1)*c),(A+1)-(A-1)*c-t]);return sosfilt([np.concatenate([b/q[0],q/q[0]])],x)
def ease(t):t=np.clip(t,0,1);return t*t*(3-2*t)
def even(x,k=.45):
    """the loud sounds a bit softer, so that nothing sticks out"""
    w=np.hanning(int(.030*SR));e=np.sqrt(np.convolve(x*x,w/w.sum(),'same'))+1e-5;t=e.max()*.35;return x*np.where(e>t,(t/e)**k,1)
def soft(x,out=.09,top=5200):
    """less of what's shrill on a small speaker and of what sounds like an old radio, more of what's warm. And it comes and goes gently"""
    x=sosfilt(butter(2,85,'hp',fs=SR,output='sos'),x);x=even(x);x=pk(x,320,2,.8);x=pk(x,1150,-3,.9);x=pk(x,3000,-3,.8);x=shelf(x,2100,-7);x=sosfilt(butter(2,top,'lp',fs=SR,output='sos'),x)
    e=np.abs(x);on=np.where(e>e.max()*.012)[0];x=x[max(0,on[0]-int(.012*SR)):min(len(x),on[-1]+int(.05*SR))].copy();A=int(.016*SR);Z=min(len(x)//3,int(out*SR));x[:A]*=.5-.5*np.cos(np.pi*np.arange(A)/A);x[-Z:]*=(.5-.5*np.cos(np.pi*np.arange(Z)/Z))[::-1];return x
def loud(x):
    """how loud it is to an ear, like loud() in core.js"""
    y=sosfilt(butter(2,38,'hp',fs=SR,output='sos'),shelf(x,1500,4));H=int(.4*SR);s=np.concatenate([[0],np.cumsum(y*y)]);n=len(y);return -.691+10*np.log10(max((s[min(n,i+H)]-s[i])/H for i in range(0,max(1,n-H+1),480))+1e-12)
def phone(x):
    """what the small speaker of a phone makes of it"""
    y=sosfilt(butter(2,420,'hp',fs=SR,output='sos'),x);return y+.35*sosfilt(butter(1,[1800,4500],'bp',fs=SR,output='sos'),y)
def tune(x,form,f,lively=1.,shift=0,kind='s',lim=7.6,shake=0,rate=5.4,curve=None,pace=None):
    """Nothing is made up here: every push of the throat stays the way it was spoken, they only move closer together or further apart (Praat, PSOLA).
    form: the size of the head, f: how high. lively: how far up and down it goes, but never further than about lim (half notes), so nothing squeaks or cracks. A question goes up at the end, somebody who's worried goes down.
    curve(u): a melody of our own on top, u from 0 to 1. pace: [when (seconds), how much slower], in between it changes evenly"""
    z=720/SR;y=np.concatenate([np.zeros(720),x,np.zeros(960)])
    if form!=1:y=np.interp(np.arange(int(len(y)/form))*form,np.arange(len(y)),sosfiltfilt(butter(6,min(.98,.96/form),'lp',output='sos'),y) if form>1 else y)
    v=f0(y,55,650);v=v[v>0];md=np.median(v);S=pm.Sound(y,SR);man=call(S,"To Manipulation",.005,max(50,md*.45),min(900,md*2.7));pt=call(man,"Extract pitch tier");n=int(call(pt,"Get number of points"))
    t=np.array([call(pt,"Get time from index",i+1) for i in range(n)]);h=np.array([call(pt,"Get value at index",i+1) for i in range(n)]);st=12*np.log2(h/np.median(h))
    # one that's an octave off from what's around it is a mistake
    k=np.array([np.median(st[max(0,i-9):i+10]) for i in range(n)]);st=np.where(np.abs(st-k)>6.5,k,st);st=lim*np.tanh((st-np.median(st))*lively/lim)
    t0,t1=t[0],t[-1];u=(t-t0)/(t1-t0)
    if kind=='q':a=max(.55,1-.42/(t1-t0));w=ease((u-a)/(1-a)*1.05);st=st*(1-.85*w)-1.2*(1-w)*ease((u-a+.35)/.35)+7.2*w
    elif kind=='x':st=st+1.6*np.exp(-((u-.22)/.22)**2)
    elif kind=='w':st=st-1.5*ease((u-.5)/.5)
    if curve:st=st+curve(u)
    if shake:st=st+shake*np.sin(2*np.pi*rate*t+1)*ease((t-t0)/.25)
    q=call("Create PitchTier","p",0,S.xmax)
    for a,b in zip(t,f*2**((st+shift)/12)):call(q,"Add point",float(a),float(b))
    call([q,man],"Replace pitch tier");d=call("Create DurationTier","d",0,S.xmax);last=-1
    for a,b in pace or[(0,1)]:
        a=(a+z)/form
        if last+1e-4<a<S.xmax:call(d,"Add point",float(a),float(form*b));last=a
    call([d,man],"Replace duration tier");return call(man,"Get resynthesis (overlap-add)").values[0]
def dial(x,h,K=34,fmax=5200):
    """from a real voice to a toy, as far as you like: h=1 leaves it as it is, h=0 is only its tone. Every overtone is taken out by itself, made rounder and put back. No vocoder: nothing buzzes, and there's no noise in it that wasn't there"""
    if h>=1:return x
    x=np.concatenate([np.zeros(600),x,np.zeros(600)]);n=len(x);f=f0(x,60,650);t=np.arange(len(f))*.005+.02;v=f>0;ok=np.where(v)[0]
    if len(ok)<6:return x
    # how high it is at every moment. Where there's no tone it glides on to the next
    F=np.exp(np.interp(np.arange(n)/SR,t[ok],gauss(np.log(f[ok]),1.2)));md=np.median(f[ok]);F=np.clip(F,md*.4,md*2.6);ph=2*np.pi*np.cumsum(F)/SR;N=int(min(K,fmax/(md*.8)));k=np.arange(1,N+1)[:,None]
    # every overtone by itself: turned back until it stands still. From here on 1000 numbers a second are enough
    s=SR/(md*.42)/2.2;w=np.exp(-.5*(np.arange(-int(4*s),int(4*s)+1)/s)**2);T=2*fftconvolve(np.where(k*F<fmax,x*np.exp(-1j*k*ph),0),(w/w.sum())[None],'same',axes=1);D=24;T=T[:,::D];Fd=F[::D];R=SR/D;m=1-h
    back=lambda a:np.stack([np.interp(np.arange(n),np.arange(a.shape[1])*D,q) for q in a]);A=np.abs(T);ang=np.unwrap(np.angle(T),axis=1)
    full=lambda A,a:(back(A)*np.cos(k*ph+back(a))).sum(0);rest=x-full(A,ang)
    # the mouth: only its big shapes. And less and less of what lies above 500 Hz, so it's rounder
    B=np.log(A+1e-6);B=B*(1-.85*m)+gauss(B,.55+1.5*m,axis=0,mode='nearest')*.85*m;A=np.exp(gauss(B,.04+m*.007*R,axis=1))*np.maximum(1,k*Fd/500)**(-.75*m)
    # small wobbles of each push of the throat: that's what makes a voice hoarse, and human
    slow=gauss(ang,.030*R,axis=1);return full(A,slow+(ang-slow)*h**1.2)+rest*h**1.6
# How human everybody sounds: 1 is a real voice, 0 only its tone, a toy
HUMAN=.55
SAY=dict(uh='ʌ',eh='ɛ',oo='u',ee='i')
@functools.lru_cache(None)
def sound(who,s):
    """one sound by itself, "duh", spoken like a word. Gives back the sound, and how long it takes from there to the vowel (seconds)"""
    c=CAST[who];x=say(s[0]+'ˈ'+SAY[s[1:]]+'.',c['look'],c['look'],1.);w=np.hanning(int(.012*SR));e=lambda y:20*np.log10(np.sqrt(np.convolve(y*y,w/w.sum(),'same'))+1e-5)
    # the vowel begins where it gets brighter all at once, and it's over when it has become quiet
    b=e(np.diff(x,prepend=0));m=b.max();h=int(.020*SR);r=np.where(b>m-9)[0][0];q=b[max(0,r-h*3):r+h];g=q[int(.010*SR):]-q[:-int(.010*SR)];on=max(0,r-h*3)+int(np.argmax(g))+int(.006*SR);z=e(x);end=on+int(np.where(z[on:]>z.max()-15)[0][-1]);lead=int((.055 if s[0]=='h' else .024)*SR);a=max(0,on-lead);x=x[a:end+1].copy();return x/np.sqrt((x[lead:]**2).mean())*.1,(on-a)/SR
def feats(x):
    """what an ear makes of it: how bright, and how that changes, 200 times a second"""
    x=np.append(x[0],x[1:]-.9*x[:-1]);L=np.log(librosa.feature.melspectrogram(y=x.astype(np.float32),sr=SR,n_fft=512,win_length=400,hop_length=120,n_mels=26,fmin=120,fmax=6000,power=1.)+2e-3);return np.vstack([L,2.2*np.gradient(L,axis=1)])
def align(who,x,W):
    """where each sound begins in a sentence that was spoken in one go: the same sounds, spoken one by one, are laid next to it"""
    T=[];b=[0]
    for w in W:y,lead=sound(who,w);y=y[:int((lead+.24)*SR)];T.append(y);b.append(b[-1]+len(y))
    z=int(.05*SR);e=np.abs(x);on=np.where(e>e.max()*.03)[0];a=max(0,on[0]-600);o=min(len(x),on[-1]+600);_,wp=librosa.sequence.dtw(feats(np.concatenate([np.zeros(z),*T,np.zeros(z)])),feats(x[a:o]/np.sqrt((x[on[0]:on[-1]]**2).mean())*.1),metric='euclidean',step_sizes_sigma=np.array([[1,1],[1,2],[2,1],[1,3],[3,1]]),weights_mul=np.array([1,1.1,1.1,1.3,1.3]));return [(a+wp[np.argmin(np.abs(wp[:,0]-(q+z)/120)),1]*120)/SR for q in b]
def rhythm(who,x,p,sp=1.):
    """some of it slower, some of it faster. A word by itself is slow, and one with a ː is held long. Then come the little bunches, a bit quicker, the last one the quickest. Gives back [when, how much slower]"""
    W=re.sub('[.?!…]','',p).split();V=[re.findall('[bdh]ˈ?[ʌəɛui]ː?|ˈ?[bdh][ʌəɛui]ː?',w) for w in W];N=dict(ʌ='uh',ə='uh',ɛ='eh',u='oo',i='ee');B=align(who,x,[re.sub('[ˈː]','',q)[0]+N[re.sub('[ˈː]','',q)[1]] for l in V for q in l]);n=sum(len(l)>2 for l in V);k=i=0;P=[(0,1.)]
    for l in V:
        f=QUICK[0]+(QUICK[1]-QUICK[0])*(k/(n-1) if n>1 else .6) if len(l)>2 else SLOW;k+=len(l)>2
        for q in l:
            a,b=B[i],B[i+1];i+=1
            # only the vowel is held, the b or the d stays short
            if 'ː' in q:c=min(.085,(b-a)*.45);g=min(2.7,(HELD/sp-c)/max(.05,b-a-c));P+=[(a+.004,1.),(a+c,1.),(a+c+.02,g),(b-.008,g)]
            else:P+=[(a+.008,f),(b-.008,f)]
    return P+[(B[-1]+.02,1.)]
SLOW,QUICK,HELD=1.0,(.91,.84),.42
def talk(who,p,sp=1.,lively=1.,shift=0,h=None,out=.09):
    """one sentence of somebody. p: how it's pronounced, and how it ends says how it's meant: . ? ! or …"""
    c=CAST[who];h=HUMAN if h is None else h;x=say(p.replace('ː',''),c['look'],c['move'],c['sp']*sp);return soft(dial(tune(x,c['form'],c['f'],c['lively']*lively,shift,{'?':'q','!':'x','…':'w'}.get(p[-1],'s'),shake=c['shake'],pace=[(a,b*c['slow']/.82) for a,b in rhythm(who,x,p,c['sp']*sp)]),h),out,2300+2900*h)
