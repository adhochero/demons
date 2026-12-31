import os
ROOT=os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
import json,sys,subprocess,matplotlib;matplotlib.use('Agg');import matplotlib.pyplot as plt
N=sys.argv[2:];d=json.loads(subprocess.check_output(['node',ROOT+'/page/snd/roll.js']+N));C=dict(clar='#1f77d0',oca='#e0a000',box='#d0208a',harp='#48b060',pizz='#48b060',bass='#8a5030',pad='#bbbbdd',ooh='#c8a8e0',acc='#e07050',org='#9090d0',low='#444444')
fig,ax=plt.subplots(len(N),1,figsize=(26,4.6*len(N)),squeeze=False)
for a,n in zip(ax[:,0],N):
    r=d[n]
    for t,du,m,i,v in r['E']:
        if m<20:continue
        a.barh(m,max(du,.05),left=t,height=.8,color=C.get(i,'k'),alpha=min(1,.25+v*2.2),lw=0)
    x=0
    while x<r['T']:a.axvline(x,color='#ddd',lw=.5,zorder=0);x+=r['B']
    a.set_xlim(0,r['T']);a.set_title(n,fontsize=10,pad=2);a.set_yticks(range(36,97,12));a.set_yticklabels(['C2','C3','C4','C5','C6','C7']);a.grid(axis='y',color='#eee')
plt.tight_layout(pad=.4);plt.savefig(sys.argv[1],dpi=80)
