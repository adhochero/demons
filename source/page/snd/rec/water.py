# The fountain and the mill. Real water and real wood: "Stream" by gluckose and "Boat" by Falcet (freesound.org, both CC0: free for everything), cut out of the app Blanket.
# bank.py puts them into rec.json with everything else. A 1 at the end of an entry means it goes round and round
import numpy as np
from scipy.signal import stft,istft,butter,sosfilt,sosfiltfilt,find_peaks
from scipy.ndimage import uniform_filter
from bank import src,low,high,shelf,pk,W,loud,small,SR,piece as P
from scipy.signal import resample_poly
R=np.random.default_rng(12)
def cut(f,a,b,p=1.):
    x=src(f)[int(a*W):int(b*W)];n=int(len(x)/p);return np.interp(np.arange(n)*p,np.arange(len(x)),x)
def drops(x,floor=.3,much=1.5):
    """less of the even hiss that lies behind everything, and all of the drops"""
    f,t,Z=stft(x,W,nperseg=1024,noverlap=768);A=np.abs(Z);bed=np.percentile(A,35,axis=1,keepdims=True)+1e-9;g=np.clip((A/(bed*much))**1.3,floor,1);g=uniform_filter(g,(5,3));return istft(Z*g,W,nperseg=1024,noverlap=768)[1][:len(x)]
def env(n,a,d):t=np.arange(n)/W;return np.where(t<a,(t/a)**2*(3-2*t/a),np.exp(-(t-a)/d))
def fade(x,a,b):
    x=x.copy();A,B=int(a*W),int(b*W);x[:A]*=np.sin(np.linspace(0,np.pi/2,A))**2;x[-B:]*=np.cos(np.linspace(0,np.pi/2,B))**2;return x
def falling(x,f0,f1,T):
    """it gets duller while it dies away"""
    y=np.zeros(len(x));H=int(.02*W);w=np.hanning(2*H);x=np.concatenate([x,np.zeros(2*H)]);o=np.zeros(len(x)+2*H)
    for i in range(0,len(y),H):k=min(1,i/W/T);o[i:i+2*H]+=low(np.concatenate([np.zeros(200),x[i:i+2*H]]),f0*(f1/f0)**k)[200:][:2*H]*w
    return o[:len(y)]
def out(x,db,top=6,**k):
    o=high(x,k.get('hp',90));o=resample_poly(o,80,147);o=o*10**(min(db-loud(small(o)),db+top-loud(o))/20);m=np.abs(o).max();return .7*np.tanh(o/.7) if m>.7 else o
def fountain():
    """a thin trickle into a stone basin: single drops, and hardly any hiss"""
    x=drops(cut('stream_a',.6,11.4,1.06),.22,1.7);x=high(x,430);x=pk(x,900,2.5,.8);x=shelf(x,2400,-9);x=low(x,4200);y=drops(cut('stream_c',.2,5.3,.62),.25,1.5);y=np.tile(fade(y,.6,.6),2)[:len(x)];y=np.pad(y,(0,len(x)-len(y)));y=low(high(y,300),1500);return x/np.std(x)+.45*y/np.std(y)
def river():
    """the water that pushes the wheel: more of it, and deeper"""
    x=drops(cut('stream_b',.5,11.7,.82),.45,1.5);x=high(x,170);x=shelf(x,1700,-7);x=low(x,3200);y=low(high(cut('stream_a',.5,8.5,.40),110),420);y=y[:len(x)];y=np.pad(y,(0,len(x)-len(y)));y=y[::1];return x/np.std(x)+.5*y/np.std(y)
def dip(i):
    """one of the twelve boards goes into the water, takes some with it, and it runs off again"""
    n=int(1.25*W);o=np.zeros(n);a=[.7,2.3,4.1,5.9,7.6,9.0][i];x=cut('stream_b',a,a+1.6,.74+.03*(i%3))[:n];x=falling(x*env(len(x),.075,.17+.02*(i%2)),2300,650,.5);o[:len(x)]+=x/np.abs(x).max()
    y=cut('stream_b',a+.8,a+1.8,.36)[:n];y=low(y,300)*env(len(y),.05,.12);o[:len(y)]+=.9*y/np.abs(y).max()
    b=cut('impactSoft_heavy_002',0,.4,.62);b=low(b,420);o[int(.02*W):int(.02*W)+len(b)]+=.35*b/np.abs(b).max()
    # what runs off: a few real drops
    s=drops(high(src('stream_a'),500),.02,2.6);e=np.convolve(np.abs(s),np.hanning(400)/200,'same');p,_=find_peaks(e,distance=int(.06*W),height=np.percentile(e,97));p=p[(p>4000)&(p<len(s)-6000)]
    for k,t in enumerate(np.sort(.24+.80*R.uniform(0,1,4+i%3)**1.25)):
        q=p[(i*37+k*11)%len(p)];d=s[q-700:q+3600];d=d*np.sin(np.linspace(0,np.pi,len(d)))**.7;t=int(t*W)
        if t+len(d)<n:o[t:t+len(d)]+=.34*(.80**k)*R.uniform(.45,1)*low(d,2600)/np.abs(d).max()
    return fade(o,.01,.2)
def groan(i):
    """the axle, somewhere inside"""
    a,b,p=[(.93,1.80,.50),(2.13,2.95,.46),(3.28,4.15,.52),(5.55,6.55,.55),(8.83,9.65,.48)][i];x=cut('boat',a,b,p);x=drops(x,.05,2.2);x=high(low(x,1150,3),170);x=pk(x,420,3,.9);return fade(x,.10,.35)
def tok(i):
    """a wooden cog catches the next one"""
    x=cut(['impactWood_medium_000','impactWood_medium_001','impactWood_medium_002'][i],0,.3,.80);return fade(low(x*env(len(x),.002,.05),1100),.001,.05)
WATER={'fountain':([fountain],-38.5,1),'wheel':([river],-40,1),'wheel.dip':([lambda i=i:dip(i) for i in range(6)],-34,0),'wheel.creak':([lambda i=i:groan(i) for i in range(5)],-42,0),'wheel.tok':([lambda i=i:tok(i) for i in range(3)],-43,0)}
def water():return{n:([out(f(),db) for f in l],go) for n,(l,db,go) in WATER.items()}
