# pictures and numbers of sounds, because nobody here can hear them: python3 an.py DIR OUT.png [part of the name ...] [--all] [--fmax 9000] [--cols 6]
import sys,glob,os,wave,numpy as np
import matplotlib;matplotlib.use('Agg');import matplotlib.pyplot as plt
from scipy import signal
a=sys.argv[1:];D,O=a[0],a[1];ALL='--all' in a;FM=float(a[a.index('--fmax')+1]) if '--fmax' in a else 9000;C=int(a[a.index('--cols')+1]) if '--cols' in a else 6
w=[v for i,v in enumerate(a[2:],2) if v!='--facts']
w=[v for i,v in enumerate(a[2:],2) if not v.startswith('--') and a[i-1] not in('--fmax','--cols')]
def rd(f):
    q=wave.open(f);n=q.getnframes();x=np.frombuffer(q.readframes(n),'<i2').astype(float)/32768;return q.getframerate(),x.reshape(-1,q.getnchannels())
F=sorted(glob.glob(D+'/*.wav'));F=[f for f in F if (ALL or f.endswith('_0.wav')) and (not w or any(v in os.path.basename(f) for v in w))]
def facts(sr,x):
    m=x.mean(1);P=np.abs(np.fft.rfft(m*np.hanning(len(m))))**2;fr=np.fft.rfftfreq(len(m),1/sr);T=P.sum()+1e-20
    e=np.sqrt(signal.lfilter(np.ones(48)/48,1,m**2));k=int(np.argmax(e));t=e.max();i=np.where(e[:k+1]>.1*t)[0];j=np.where(e[:k+1]>.9*t)[0];up=((j[0]-i[0]) if len(i) and len(j) else 0)/sr*1000
    A=m**2;return dict(c=(P*fr).sum()/T,hi=P[fr>4000].sum()/T,phone=10*np.log10(P[fr>350].sum()/T),up=up,pk=np.abs(x).max())
if '--facts' in sys.argv:
    # centre: where most of it is. sharp: share above 4 kHz. phone: how much is left on a small speaker (dB). up: how fast it comes
    for f in F:
        sr,x=rd(f);d=facts(sr,x);print('%-18s %.2fs centre %5d  >4k %3d%%  phone %5.1f  up %4.0fms  peak %.2f'%(os.path.basename(f)[:-4],len(x)/sr,d['c'],d['hi']*100,d['phone'],d['up'],d['pk']))
    sys.exit()
R=(len(F)+C-1)//C;fig,ax=plt.subplots(R*2,C,figsize=(C*3.1,R*2.7),gridspec_kw={'height_ratios':[1,3]*R},squeeze=False)
for q in ax.flat:q.axis('off')
for i,f in enumerate(F):
    sr,x=rd(f);m=x.mean(1);n=os.path.basename(f)[:-6] if not ALL else os.path.basename(f)[:-4];d=facts(sr,x);r,c=i//C*2,i%C
    q=ax[r][c];q.axis('on');q.plot(np.arange(len(m))/sr,m,lw=.5,color='#6a3fa0');q.set_ylim(-max(.05,d['pk']*1.05),max(.05,d['pk']*1.05));q.set_xlim(0,len(m)/sr);q.set_xticks([]);q.set_yticks([]);q.set_title('%s  %.2fs'%(n,len(m)/sr),fontsize=8,pad=2)
    N=256 if len(m)/sr<1.2 else 512 if len(m)/sr<4 else 1024;q=ax[r+1][c];q.axis('on')
    if len(m)<N:m=np.pad(m,(0,N-len(m)))
    fr,t,Z=signal.spectrogram(m,sr,nperseg=N,noverlap=N*3//4,nfft=N*4 if N<1024 else N*2);Z=10*np.log10(Z+1e-14);v=Z.max();q.pcolormesh(t,fr,Z,vmin=v-62,vmax=v,cmap='magma',shading='nearest',rasterized=True);q.set_yscale('symlog',linthresh=300);q.set_ylim(40,min(FM,sr/2));q.set_yticks([100,300,1000,3000,8000][:5 if FM>8000 else 4]);q.set_yticklabels(['100','300','1k','3k','8k'][:5 if FM>8000 else 4],fontsize=6);q.tick_params(axis='x',labelsize=6,length=2,pad=1)
    q.text(.02,.02,'centre %d  >4k %d%%  up %.0fms  phone %.0fdB'%(d['c'],d['hi']*100,d['up'],d['phone']),transform=q.transAxes,fontsize=6,color='#8df0d0')
plt.subplots_adjust(left=.02,right=.995,top=.985,bottom=.015,hspace=.12,wspace=.13);plt.savefig(O,dpi=95);print(len(F),O)
