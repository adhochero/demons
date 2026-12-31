# every sound of the game with how harsh it is and how loud it's played: table.py DIR(with name_i.wav) [recordings dir …]
import sys,os,re,glob,json,collections
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from harsh import load,measure
import numpy as np
D=sys.argv[1];L=collections.defaultdict(list)
for f in sorted(glob.glob(D+'/*.wav')):L[re.sub(r'_\d+$','',os.path.basename(f)[:-4])].append(f)
rows=[]
for n,fs in L.items():
    ms=[];lv=[]
    for f in fs[:4]:
        x,sr=load(f);m=measure(x,sr)
        if not m:continue
        ms.append(m);w=int(.05*sr);e=np.convolve(x*x,np.ones(w)/w,'same');lv.append(10*np.log10(e.max()+1e-12))
    if ms:rows.append((n,{k:float(np.mean([m[k] for m in ms])) for k in ms[0]},float(np.mean(lv)),len(fs)))
rows.sort(key=lambda q:-q[1]['sharp']);json.dump([[n,m,l] for n,m,l,_ in rows],open(sys.argv[2],'w'))
for n,m,l,c in rows:print('%-18s sharp %.2f  >1.5k %3.0f%%  hiss %.2f  attack %5.1f  rasp %.2f  centre %5.0f  loudest 50 ms %6.1f dB  %.2f s'%(n,m['sharp'],m['part']*100,m['hiss'],m['att'],m['rasp'],m['cent'],l,m['len']))
