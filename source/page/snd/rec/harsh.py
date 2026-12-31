# how harsh is a sound on a phone: sharpness (DIN 45692, roughly: how much of the loudness sits high up), hiss (how noisy it is above 1.5 kHz), attack (ms until it's at its loudest), rasp (fluttering between 20 and 150 times a second).
import sys,glob,os,wave,subprocess
import numpy as np
from scipy.signal import butter,sosfilt,stft
def load(f,sr=44100):
    r=subprocess.run(['ffmpeg','-v','error','-i',f,'-ac','1','-ar',str(sr),'-f','f32le','-'],capture_output=True);return np.frombuffer(r.stdout,np.float32).astype(float),sr
def phone(x,sr):
    x=sosfilt(butter(2,420,'hp',fs=sr,output='sos'),x);y=sosfilt(butter(1,[1800,4500],'bp',fs=sr,output='sos'),x);return x+.35*y
EDGE=np.array([0,100,200,300,400,510,630,770,920,1080,1270,1480,1720,2000,2320,2700,3150,3700,4400,5300,6400,7700,9500,12000,15500])
def measure(x,sr):
    x=phone(np.concatenate([np.zeros(2048),x,np.zeros(2048)]),sr);n=1024;f,t,Z=stft(x,sr,nperseg=n,noverlap=n*3//4);P=np.abs(Z)**2;e=P.sum(0)
    if e.max()<=0:return None
    # the loudest 60 ms or so count most
    w=e/e.max();k=w>.03;B=np.array([P[(f>=a)&(f<b)][:,k].sum(0) for a,b in zip(EDGE,EDGE[1:])]);N=(B+1e-14)**.23;N-=(1e-14)**.23;N=np.maximum(N,0);z=np.arange(1,25)-.5;g=np.where(z<=15.8,1,.15*np.exp(.42*(z-15.8))+.85)
    S=.11*(N*(g*z)[:,None]).sum(0)/np.maximum(N.sum(0),1e-9);S=float((S*N.sum(0)).sum()/N.sum(0).sum())
    hi=(f>1500)&(f<10000);Q=P[hi][:,k].mean(1)+1e-16;flat=float(np.exp(np.log(Q).mean())/Q.mean());part=float(P[hi][:,k].sum()/P[:,k].sum())
    a=np.abs(x);env=sosfilt(butter(2,400,fs=sr,output='sos'),a);i=int(env.argmax());j=i
    while j>0 and env[j]>.1*env[i]:j-=1
    att=(i-j)/sr*1000
    m=env[max(0,i-int(.02*sr)):];m=m[:int(.35*sr)];sp=np.abs(np.fft.rfft(m*np.hanning(len(m)),1<<15));fr=np.fft.rfftfreq(1<<15,1/sr);rasp=float(np.sqrt((sp[(fr>25)&(fr<150)]**2).sum()/max(1e-12,(sp[fr<25]**2).sum())))
    c=float((f[:,None]*P[:,k]).sum()/P[:,k].sum());pk=float(20*np.log10(np.abs(x).max()+1e-9));r=float(10*np.log10(max(1e-12,e.max()/n)))
    return dict(sharp=S,hiss=flat*part,part=part,att=att,rasp=rasp,cent=c,len=len(x)/sr)
if __name__=='__main__':
    rows=[]
    for f in sys.argv[1:]:
        x,sr=load(f)
        if len(x)<50:continue
        m=measure(x,sr)
        if m:rows.append((os.path.basename(f)[:-4],m))
    rows.sort(key=lambda q:-q[1]['sharp'])
    for n,m in rows:print('%-22s sharp %.2f  above1.5k %3.0f%%  hiss %.2f  attack %4.1f ms  rasp %.2f  centre %5.0f Hz  %.2f s'%(n,m['sharp'],m['part']*100,m['hiss'],m['att'],m['rasp'],m['cent'],m['len']))
