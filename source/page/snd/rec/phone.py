# how loud each sound is on its own and through the small speaker of a phone: phone.py DIR [names…]
import sys,glob,os,re,collections;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from harsh import load,phone
import numpy as np
from scipy.signal import butter,sosfilt
def shelf(x,f,db,sr):
    A=10**(db/40);w=2*np.pi*f/sr;c=np.cos(w);a=np.sin(w)/2*np.sqrt(2);t=2*np.sqrt(A)*a;b=np.array([A*((A+1)+(A-1)*c+t),-2*A*((A-1)+(A+1)*c),A*((A+1)+(A-1)*c-t)]);q=np.array([(A+1)-(A-1)*c+t,2*((A-1)-(A+1)*c),(A+1)-(A-1)*c-t]);return sosfilt([np.concatenate([b/q[0],q/q[0]])],x)
def loud(x,sr):
    y=sosfilt(butter(2,38,'hp',fs=sr,output='sos'),shelf(np.concatenate([x,np.zeros(int(.4*sr))]),1500,4,sr));H=int(.4*sr);s=np.concatenate([[0],np.cumsum(y*y)]);return -.691+10*np.log10(max((s[i+H]-s[i])/H for i in range(0,len(y)-H+1,960))+1e-12)
if __name__=='__main__':
    L=collections.defaultdict(list)
    for f in sorted(glob.glob(sys.argv[1]+'/*.wav')):L[re.sub(r'_\d+$','',os.path.basename(f)[:-4])].append(f)
    for n,fs in L.items():
        if len(sys.argv)>2 and not any(n==w or w.endswith('*') and n.startswith(w[:-1]) for w in sys.argv[2:]):continue
        a=[];b=[]
        for f in fs[:3]:x,sr=load(f);a.append(loud(x,sr));b.append(loud(phone(x,sr),sr))
        print('%-16s %6.1f  phone %6.1f'%(n,np.mean(a),np.mean(b)))
