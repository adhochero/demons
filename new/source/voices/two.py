# version 2, the one he picked: a whole line, the way /tmp/v3.py made it
import sys,os,functools,re;sys.path.insert(0,os.environ.get('VOX','/home/claude/work/live/snd/vox'))
from clean import *
import clean
from spell import spell
B0=clean.build;clean.build=functools.partial(B0,breath=.7)
def soft(x,lp=2700,sh=-4):
    x=shelf(x,1700,sh);return sosfiltfilt(butter(1,lp,'lp',fs=SR,output='sos'),x)
def even_(x):
    """no single push sticks out: the loudest bits a little lower"""
    e=np.sqrt(gauss(x**2,.012*SR));m=np.percentile(e[e>e.max()*.05],70);g=np.where(e>m,(m/np.maximum(e,1e-9))**.45,1.);return x*gauss(g,.006*SR)
for m in MOOD.values():m['wide']*=1.4;m['much']=min(1.3,m['much']*1.35)
def two(who,p,how,take=0,info=None):return even_(soft(act2(who,p,how,take=take,info=info)))
