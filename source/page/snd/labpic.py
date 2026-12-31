# a picture of a recording with what was played: labpic.py file.wav out.png [from to]
import os
ROOT=os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
import sys,json,numpy as np,matplotlib;matplotlib.use('Agg');import matplotlib.pyplot as plt
from scipy import signal
sys.path.insert(0,ROOT+'/page/snd');import lufs
f,o=sys.argv[1:3];sr,x=lufs.rd(f);A=float(sys.argv[3]) if len(sys.argv)>3 else 0;B=float(sys.argv[4]) if len(sys.argv)>4 else len(x)/sr;log,lev=json.load(open(f[:-4]+'.json'))
m=x.mean(1);y=signal.resample_poly(m,1,2);s2=sr/2;fr,t,Z=signal.spectrogram(y,s2,nperseg=1024,noverlap=768);Z=10*np.log10(Z+1e-13)
fig,ax=plt.subplots(3,1,figsize=(22,11),gridspec_kw=dict(height_ratios=[1.6,3,3.4]),sharex=True)
T,L=lufs.lufs(sr,x);T3,L3=lufs.lufs(sr,x,3,.25);ax[0].plot(T+.2,L,lw=.8,color='#7a4fc0');ax[0].plot(T3+1.5,L3,lw=2,color='#e0702a');ax[0].set_ylim(-55,-8);ax[0].grid(alpha=.3);ax[0].set_ylabel('LUFS');ax[0].axhline(-23,color='k',lw=.5,ls=':')
ax[1].pcolormesh(t,fr,Z,vmin=-105,vmax=-35,cmap='magma',shading='nearest',rasterized=True);ax[1].set_yscale('symlog',linthresh=300);ax[1].set_ylim(40,10000);ax[1].set_yticks([100,300,1000,3000,8000]);ax[1].set_yticklabels(['100','300','1k','3k','8k'])
names=[];C=plt.cm.tab20
for q in log:
    k=q[1].split('.')[0]
    if k not in names:names.append(k)
for t0,n,v,d in log:
    if not A-1<=t0<=B:continue
    i=names.index(n.split('.')[0]);ax[2].barh(i,max(.03,d),left=t0,height=.7,color=C(i%20),alpha=min(1,.25+.75*v));
ax[2].set_yticks(range(len(names)));ax[2].set_yticklabels(names,fontsize=8);ax[2].set_ylim(len(names)-.4,-.6);ax[2].grid(alpha=.3)
for q in lev:
    if A<=q[0]<=B and int(q[0])%max(1,int((B-A)/14))==0:ax[0].text(q[0],-10,q[1]+'\n'+q[2]+'\n'+'\n'.join(q[3:]),fontsize=6,va='top')
ax[2].set_xlim(A,B);plt.tight_layout(pad=.4);plt.savefig(o,dpi=75)
c={}
for q in log:c[q[1]]=c.get(q[1],0)+1
print(len(log),'sounds:',', '.join('%s %d'%(k,v) for k,v in sorted(c.items(),key=lambda a:-a[1]))[:900])
