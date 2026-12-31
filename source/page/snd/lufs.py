# how loud a longer piece is over time (LUFS), how much of it is sharp: python3 lufs.py file ...
import sys,wave,numpy as np
from scipy import signal
def rd(f):
    q=wave.open(f);x=np.frombuffer(q.readframes(q.getnframes()),'<i2').astype(float)/32768;return q.getframerate(),x.reshape(-1,q.getnchannels())
def K(sr,x):
    def bi(b,a,x):return signal.lfilter(b,a,x,axis=0)
    f0,G,Q=1681.97,3.99984,.70718;K_=np.tan(np.pi*f0/sr);V=10**(G/20);Vb=V**.499667;a0=1+K_/Q+K_*K_
    x=bi([(V+Vb*K_/Q+K_*K_)/a0,2*(K_*K_-V)/a0,(V-Vb*K_/Q+K_*K_)/a0],[1,2*(K_*K_-1)/a0,(1-K_/Q+K_*K_)/a0],x);f0,Q=38.135,.5003;K_=np.tan(np.pi*f0/sr);d=1+K_/Q+K_*K_
    return bi([1,-2,1],[1,2*(K_*K_-1)/d,(1-K_/Q+K_*K_)/d],x)
def lufs(sr,x,win=.4,hop=.1):
    y=K(sr,x);p=(y**2).sum(1);c=np.concatenate([[0],np.cumsum(p)]);n=int(win*sr);h=int(hop*sr);i=np.arange(0,max(1,len(p)-n),h);return i/sr,-.691+10*np.log10((c[np.minimum(i+n,len(p))]-c[i])/n+1e-12)
def whole(sr,x):
    t,l=lufs(sr,x);e=10**((l+.691)/10);g=e[l>-70];r=-.691+10*np.log10(g.mean())-10;return -.691+10*np.log10(e[(l>-70)&(l>r)].mean())
if __name__=='__main__':
    for f in sys.argv[1:]:
        sr,x=rd(f);t,l=lufs(sr,x,3,.5);m=x.mean(1);F,P=signal.welch(m,sr,nperseg=4096);T=P.sum();b=lambda a,c:10*np.log10(P[(F>=a)&(F<c)].sum()/T+1e-9);y=signal.sosfilt(signal.butter(4,350,'hp',fs=sr,output='sos'),x,axis=0)
        print('%-10s %6.1f LUFS  (3s: %5.1f to %5.1f)  phone %6.1f  bands: <120 %5.1f  120-350 %5.1f  350-1k %5.1f  1-3k %5.1f  3-6k %5.1f  peak %.2f'%(f.split('/')[-1][:-4],whole(sr,x),np.percentile(l,5),l.max(),whole(sr,y),b(0,120),b(120,350),b(350,1000),b(1000,3000),b(3000,6000),np.abs(x).max()))
