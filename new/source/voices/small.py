# The little things people say, "hm", "oh", a laugh, "ow", and the murmur of a crowd: python3 small.py
# Writes data/snd.vox.json, that's in the page: for each name a list of [how loud, the sound, how long in seconds]. They go through the same softening as the lines (two.py), so it's the same people
import os,sys,json,base64,subprocess,random,zlib,warnings;warnings.filterwarnings('ignore')
D=os.path.dirname(os.path.abspath(__file__))+'/';sys.path.insert(0,D);sys.path.insert(0,os.environ.get('VOX','/home/claude/work/live/snd/vox'))
import numpy as np
from two import soft as round_,even_
from shape import *
import little,words
RATE=24000;KB='40k';LAUGH='baker girl innkeeper farmer woodcutter old'.split();CROWD='baker seamstress shepherd innkeeper woodcutter farmer'.split()
def everything():
    crowd=[]
    for who in CAST:
        R=random.Random(zlib.crc32(who.encode())+9)
        if who in CROWD:crowd+=[even_(round_(talk(who,words.phrase(k,R)))) for k in('s0','s1','s1','s2','q1')]
        yield who+'.hm',-27,little.hm(who);yield who+'.oh',-24.5,little.oh(who)
        if who in LAUGH:yield who+'.ha',-23.5,little.ha(who)
        if who=='witch':yield 'witch.ow',-21.5,little.ow(who);yield 'witch.hup',-26.5,little.hup(who);yield 'witch.aw',-24.5,little.aw(who)
    yield 'murmur',-37,[murmur(crowd)]
def murmur(l,T=8,X=.8):
    """a few people at once, some way off. It goes round: the last bit is mixed with the beginning"""
    R=random.Random(5);n=int((T+X)*SR);x=np.zeros(n);t=0
    while t<T+X-.9:y=R.choice(l);i=int(t*SR);y=y[:n-i]/np.abs(y).max()*R.uniform(.35,1);x[i:i+len(y)]+=y;t+=R.uniform(.12,.45)
    x=sosfilt(butter(2,1100,'lp',fs=SR,output='sos'),x);k=int(X*SR);w=np.linspace(0,1,k);y=x[:int(T*SR)].copy();y[:k]=y[:k]*np.sqrt(w)+x[int(T*SR):int(T*SR)+k]*np.sqrt(1-w);return y
def level(x,db):return x*10**(min(db-loud(phone(x)),db+6-loud(x))/20)
def mp3(x):
    k=float(np.abs(x).max());r=subprocess.run(['ffmpeg','-v','error','-f','f32le','-ar',str(SR),'-ac','1','-i','-','-map_metadata','-1','-ar',str(RATE),'-c:a','libmp3lame','-b:a',KB,'-write_xing','0','-id3v2_version','0','-f','mp3','-'],input=np.concatenate([x/k*.8,np.zeros(1400)]).astype('<f4').tobytes(),capture_output=True);assert r.stdout,r.stderr;return [round(k/.8,4),base64.b64encode(r.stdout).decode(),round(len(x)/SR,2)]
if __name__=='__main__':
    J={name:[mp3(level(x if name=='murmur' else even_(round_(x)),db)) for x in l] for name,db,l in everything()};json.dump(J,open(D+'../data/snd.vox.json','w'),separators=(',',':'));print(len(J),'names, %d KB in the page'%(os.path.getsize(D+'../data/snd.vox.json')/1024),{k:len(v) for k,v in J.items()})
