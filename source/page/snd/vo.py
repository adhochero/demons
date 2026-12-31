# looks at the voices: python3 vo.py DIR OUT.png name name ... (spectrum over time up to 5 kHz, the three strongest tones of the mouth, and how high the voice is)
import sys,wave,numpy as np
import matplotlib;matplotlib.use('Agg');import matplotlib.pyplot as plt
from scipy import signal
D,O=sys.argv[1:3];W=sys.argv[3:]
def rd(f):
    q=wave.open(f);x=np.frombuffer(q.readframes(q.getnframes()),'<i2').astype(float)/32768;return q.getframerate(),x
def lpc(x,p):
    r=np.correlate(x,x,'full')[len(x)-1:len(x)+p];r[0]*=1.0001
    a=np.zeros(p+1);a[0]=1;e=r[0]
    for i in range(1,p+1):
        k=-(r[i]+np.dot(a[1:i],r[i-1:0:-1]))/e;b=a.copy();b[1:i]=a[1:i]+k*a[i-1:0:-1];b[i]=k;a=b;e*=1-k*k
    return a
def tracks(sr,x,f0guess):
    y=signal.resample_poly(x,11025,sr);s=11025;H=int(.008*s);N=int(.030*s);y=signal.lfilter([1,-.95],1,y);T=[];F=[];P=[]
    z=signal.resample_poly(x,11025,sr)
    for i in range(0,len(y)-N,H):
        w=y[i:i+N]*np.hamming(N);t=(i+N/2)/s
        if np.sqrt(np.mean(z[i:i+N]**2))<.01:continue
        R=np.roots(lpc(w,12));R=R[np.imag(R)>0];f=np.angle(R)*s/2/np.pi;b=-np.log(np.abs(R))*s/np.pi;k=(f>180)&(b<500)&(f<4800);T.append(t);F.append(np.sort(f[k])[:4])
        q=z[i:i+N]-z[i:i+N].mean();c=np.correlate(q,q,'full')[N-1:];c/=c[0]+1e-12;lo,hi=int(s/520),int(s/65);j=lo+np.argmax(c[lo:min(hi,N-1)]);P.append(s/j if c[j]>.35 else np.nan)
    return np.array(T),F,np.array(P)
C=6;R=(len(W)+C-1)//C;fig,ax=plt.subplots(R,C,figsize=(C*3.6,R*2.5),squeeze=False)
for q in ax.flat:q.axis('off')
for i,n in enumerate(W):
    sr,x=rd(D+'/'+n+'.wav');q=ax[i//C][i%C];q.axis('on');fr,t,Z=signal.spectrogram(x,sr,nperseg=200,noverlap=170,nfft=1024);Z=10*np.log10(Z+1e-14);q.pcolormesh(t,fr,Z,vmin=Z.max()-58,vmax=Z.max(),cmap='gray_r',shading='nearest',rasterized=True);q.set_ylim(0,5000);q.set_title(n,fontsize=9,pad=2);q.tick_params(labelsize=6)
    T,F,P=tracks(sr,x,0)
    for a,f in zip(T,F):q.plot([a]*len(f),f,'.',ms=3,color='#d0208a')
    q.plot(T,P*5,'-',lw=1.4,color='#1f9fe0')
    ok=P[~np.isnan(P)];q.text(.01,.97,'pitch %d..%d'%(np.min(ok),np.max(ok)) if len(ok) else '-',transform=q.transAxes,fontsize=7,va='top',color='#0b6ea8')
plt.tight_layout(pad=.4);plt.savefig(O,dpi=100)
