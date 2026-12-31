# everything that's made has nothing above 12 kHz. So if there is something up there for a moment, it clicked: clicks.py file.wav ...
import os
ROOT=os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
import sys,json,numpy as np
from scipy import signal
sys.path.insert(0,ROOT+'/page/snd');import lufs
for f in sys.argv[1:]:
    sr,x=lufs.rd(f);m=x.mean(1);h=signal.sosfiltfilt(signal.butter(8,14500,'hp',fs=sr,output='sos'),m);n=int(.004*sr);e=np.sqrt(np.convolve(h*h,np.ones(n)/n,'same'));p,_=signal.find_peaks(e,height=2.5e-4,distance=int(.05*sr));log=json.load(open(f[:-4]+'.json'))[0]
    print(f.split('/')[-1],len(p),'moments, floor %.1e'%np.median(e))
    for i in sorted(p,key=lambda i:-e[i])[:10]:
        t=i/sr;print('   %.2fs %.1e'%(t,e[i]),[q[1] for q in log if abs(q[0]-t)<.03],'ending:',[q[1] for q in log if abs(q[0]+q[3]-t)<.03][:4])
