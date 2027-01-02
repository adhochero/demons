# Speaks every line in lines.txt (part|who|how|line): python3 speak.py [only these, a regular expression for "who|how|line"]
# One sound file for each of them in KEEP, and a few words about how it came out. What's there already isn't spoken again. pack.py puts them together for the game
import sys,os,re,json,hashlib,warnings;warnings.filterwarnings('ignore')
from multiprocessing import Pool
D=os.path.dirname(os.path.abspath(__file__))+'/';KEEP=os.environ.get('KOKORO','/home/claude/voice')+'/kept2/';sys.path.insert(0,D)
VERSION='2' # another number here, and everything is spoken anew
LOUD=dict(calm=0,ask=0,happy=1,call=2,scared=0,sad=-1.5,angry=3,yell=4.5,hush=-4,cold=0)
def lines():return [(int(p),*r) for p,*r in (l.rstrip('\n').split('|',3) for l in open(D+'lines.txt',encoding='utf8') if l.strip() and l[0]!='#')]
def file_of(who,how,t):return KEEP+hashlib.sha1('|'.join((VERSION,who,how,t)).encode()).hexdigest()[:20]
def meas(x):
    """how often it jumps or wobbles, how much of it is sharp (dB above 2.5 kHz), and how far the peaks stick out"""
    import numpy as np;from feeling import cracks,SR
    X=np.abs(np.fft.rfft(x*np.hanning(len(x))))**2;F=np.fft.rfftfreq(len(x),1/SR);on=np.abs(x)>np.abs(x).max()*.05;return float(cracks(x)),float(10*np.log10(X[F>2500].sum()/X.sum()+1e-9)),float(np.abs(x).max()/np.sqrt(np.mean(x[on]**2)))
def speak(a,first=0,n=3):
    who,how,t=a;f=file_of(*a);had=json.load(open(f+'.json'))['bad'] if os.path.exists(f+'.json') else None
    if had is not None and not first:return
    import numpy as np;from two import two,spell,SR;from shape import loud,phone
    p=spell(t,1,how=how);L=[]
    for take in range(first,first+n):
        try:info={};x=two(who,p,how,take,info)
        except Exception as e:print('!!',who,how,t[:40],repr(e)[:160],flush=True);continue
        c,hi,cr=meas(x);bad=c+max(0,hi+38)*.15+max(0,cr-3.6)*1.5;L.append((bad,take,x,dict(cracks=round(c,2),hi=round(hi,1),crest=round(cr,2),rests=[round(float(r),3) for r in info.get('rests',[])])))
        if bad<.9:break
    if not L:return
    bad,take,x,i=min(L,key=lambda l:l[:2])
    if had is not None and bad>=had:return
    db=-23.5+LOUD[how];x=x*10**(min(db-loud(phone(x)),db+6-loud(x))/20)
    np.save(f+'.npy',x.astype('f4'));json.dump(dict(who=who,how=how,t=t,p=p,take=take,bad=round(bad,2),T=round(len(x)/SR,3),peak=round(float(np.abs(x).max()),3),**i),open(f+'.json','w'),ensure_ascii=False)
def again(a):return speak(a,3,6)
if __name__=='__main__':
    # the ones that jumped or wobbled too much, a few more times: python3 speak.py --again
    if sys.argv[1:]==['--again']:
        todo=[l[1:] for l in lines() if os.path.exists(file_of(*l[1:])+'.json') and json.load(open(file_of(*l[1:])+'.json'))['bad']>.9];print(len(todo),'once more',flush=True)
        with Pool(2,maxtasksperchild=40) as P:
            for _ in P.imap_unordered(again,todo):pass
        print('still:',sum(json.load(open(file_of(*a)+'.json'))['bad']>.9 for a in todo));sys.exit()
    os.makedirs(KEEP,exist_ok=True);only=re.compile(sys.argv[1]) if len(sys.argv)>1 else None;todo=[l[1:] for l in lines() if not os.path.exists(file_of(*l[1:])+'.json') and (not only or only.search('|'.join(l[1:])))];print(len(todo),'to speak',flush=True)
    import time;t0=time.time()
    with Pool(2,maxtasksperchild=40) as P:
        for n,_ in enumerate(P.imap_unordered(speak,todo,chunksize=3)):
            if n%20==19:print(n+1,'of',len(todo),'%.1f s each'%((time.time()-t0)/(n+1)),flush=True)
    print('done',round(time.time()-t0),'s')
