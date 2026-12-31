# how sharp something is to an ear, in acum (DIN 45692, roughly): 1 is a noise around 1 kHz, over 2 starts to sting. sharp.py file.wav ... or a folder
import sys,os,glob,wave,numpy as np
from scipy import signal
Z=lambda f:13*np.arctan(.00076*f)+3.5*np.arctan((f/7500)**2)
def sharp(sr,x):
    m=x.mean(1) if x.ndim>1 else x
    if len(m)<1024:m=np.pad(m,(0,1024-len(m)))
    F,P=signal.welch(m,sr,nperseg=min(2048,len(m)),window='hann');z=Z(F);b=np.arange(0,24,.5);E=np.array([P[(z>=k)&(z<k+.5)].sum() for k in b]);E/=E.max()+1e-20
    # spreads into the neighbours, 27 dB down per bark below and about 12 above
    S=np.zeros_like(E)
    for i,e in enumerate(E):
        d=(b-b[i]);S+=e*np.where(d<0,10**(2.7*d),10**(-1.2*d))
    N=np.maximum(0,S)**.23*(S>1e-6);zc=b+.25;g=np.where(zc<15.8,1,.15*np.exp(.42*(zc-15.8))+.85);return .11*(N*g*zc).sum()/N.sum()
if __name__=='__main__':
    l=[]
    for a in sys.argv[1:]:
        for f in sorted(glob.glob(a+'/*_0.wav')) if os.path.isdir(a) else [a]:
            q=wave.open(f);x=np.frombuffer(q.readframes(q.getnframes()),'<i2').astype(float)/32768;l.append((sharp(q.getframerate(),x.reshape(-1,q.getnchannels())),os.path.basename(f)[:-4]))
    l.sort(reverse=True);print(', '.join('%s %.2f'%(n,s) for s,n in l[:70]))
