# Says everything for everybody and packs it as short MP3s: python3 pack.py [folder for WAV files]
# Writes vox.json, that's what goes into the page: for each name a list of [how loud, the sound, how long in seconds], from short to long. And said.json: what it is that they say
import sys,os,json,base64,subprocess,random,zlib,warnings;warnings.filterwarnings('ignore')
import numpy as np
from shape import *
import little,words
D=os.path.dirname(os.path.abspath(__file__))+'/';RATE=16000;KB='32k'
FOLK='s0*2 s1*3 s2*3 s3*2 q0 q1*2 q2 x0 x1*2 x2 w1 w2'
WANT=dict(witch='s0*4 s1*3 q0*2 q1 x0*2 x1',old='s1*3 s2*2 q1 x1 w1*2')
HOW=dict(s=dict(),q=dict(lively=1.05,shift=.3),x=dict(lively=1.10,shift=1.0,sp=1.04),w=dict(lively=.88,shift=-.4,sp=.92))
LAUGH='baker girl innkeeper farmer woodcutter old'.split();CROWD='baker seamstress shepherd innkeeper woodcutter farmer'.split()
def fine(x):
    """does the voice crack anywhere, and how far does it go up and down"""
    f=f0(x);w=np.where(f>0)[0]
    if len(w)<8:return -9
    v=12*np.log2(f[w]);crack=int(((np.abs(np.diff(v))>4.5)&(np.diff(w)<4)).sum());return -2*crack-.3*max(0,6-(np.percentile(v,95)-np.percentile(v,5)))
def sentences(who):
    R=random.Random(zlib.crc32(who.encode())+9);used=set()
    for kk in WANT.get(who,FOLK).split():
        k,_,n=kk.partition('*')
        for _ in range(int(n or 1)):
            L=[]
            # the first one that comes out well, or else the best of four
            while len(L)<4 and not(L and L[-1][0]>-.9):
                p=words.phrase(k,R);f=(k[0],p.split()[0].strip('ː,.!?…'),p.count(' '))
                if f in used and R.random()<.9:continue
                o=dict(HOW[k[0]]);o['sp']=round(o.get('sp',1)*R.uniform(.96,1.05),3);o['shift']=round(o.get('shift',0)+R.uniform(-.5,.5),2);x=talk(who,p,**o);L.append((fine(x),len(L),p,o,x,f))
            q=max(L,key=lambda l:(l[0],-l[1]));used.add(q[5]);yield k,q[2],q[3],q[4]
def everything(said=None):
    """a name, how loud, and the sounds"""
    crowd=[]
    for who in CAST:
        B={}
        for k,p,o,x in sentences(who):
            B.setdefault(k[0],[]).append((len(x),x,p))
            if who in CROWD and k[0] in 'sq':crowd.append(x)
        for k in 'sqxw':
            if k in B:l=sorted(B[k],key=lambda l:l[0]);yield who+'.'+k,-23,[x for _,x,_ in l]
            if k in B and said is not None:said[who+'.'+k]=[p for *_,p in l]
        yield who+'.hm',-26,little.hm(who);yield who+'.oh',-24,little.oh(who)
        if who in LAUGH:yield who+'.ha',-23,little.ha(who)
        if who=='witch':yield 'witch.ow',-21,little.ow(who);yield 'witch.hup',-26,little.hup(who);yield 'witch.aw',-24,little.aw(who)
    yield 'murmur',-37,[murmur(crowd)]
def murmur(l,T=8,X=.8):
    """a few people at once, some way off. It goes round: the last bit is mixed with the beginning"""
    R=random.Random(5);n=int((T+X)*SR);x=np.zeros(n);t=0
    while t<T+X-.9:y=R.choice(l);i=int(t*SR);y=y[:n-i]/np.abs(y).max()*R.uniform(.35,1);x[i:i+len(y)]+=y;t+=R.uniform(.12,.45)
    x=sosfilt(butter(2,1100,'lp',fs=SR,output='sos'),x);k=int(X*SR);w=np.linspace(0,1,k);y=x[:int(T*SR)].copy();y[:k]=y[:k]*np.sqrt(w)+x[int(T*SR):int(T*SR)+k]*np.sqrt(1-w);return y
def level(x,db):
    """db: how loud it is on a phone. On something bigger it may be up to 6 more"""
    return x*10**(min(db-loud(phone(x)),db+6-loud(x))/20)
def mp3(x):
    k=float(np.abs(x).max());r=subprocess.run(['ffmpeg','-v','error','-f','f32le','-ar',str(SR),'-ac','1','-i','-','-map_metadata','-1','-ar',str(RATE),'-c:a','libmp3lame','-b:a',KB,'-write_xing','0','-id3v2_version','0','-f','mp3','-'],input=np.concatenate([x/k*.8,np.zeros(700)]).astype('<f4').tobytes(),capture_output=True);assert r.stdout,r.stderr;return [round(k/.8,4),base64.b64encode(r.stdout).decode(),round(len(x)/SR,2)],len(r.stdout)
if __name__=='__main__':
    out=sys.argv[1]+'/' if len(sys.argv)>1 else None;J={};size=sec=0;said={}
    if out:import soundfile as sf;os.makedirs(out,exist_ok=True)
    for name,db,l in everything(said):
        J[name]=[]
        for i,x in enumerate(l):
            x=level(x,db);q,n=mp3(x);J[name].append(q);size+=n;sec+=len(x)/SR
            if out:sf.write(out+f'{name}_{i}.wav',np.clip(x,-1,1),SR)
        print(name,len(l),end='  ',flush=True)
    json.dump(J,open(D+'vox.json','w'),separators=(',',':'));json.dump(said,open(D+'said.json','w'),ensure_ascii=False,indent=0);print('\n%d names, %d sounds, %.0f s, %d KB of MP3, %d KB in the page'%(len(J),sum(map(len,J.values())),sec,size/1024,os.path.getsize(D+'vox.json')/1024))
