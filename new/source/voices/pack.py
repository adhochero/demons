# Puts everything that has been spoken (speak.py) together for the game: python3 pack.py
# say/<who><number>-<what's in it>.mp3: what somebody says, a few files for each of them, the first one has what they say first. One line after the other, each of them an MP3 of its own. They lie next to the page, in voices/
# ../data/snd.say.json, that's in the page: for each of them the files [name, bytes], and for each line [what's written (a number made from it), which file, how many bytes, how loud, how long (seconds), how it's said, when there's a breath]
import sys,os,re,json,subprocess,hashlib
from multiprocessing import Pool
D=os.path.dirname(os.path.abspath(__file__))+'/';OUT=D+'say/';RATE=24000;KB='40k';FULL=300000;sys.path.insert(0,D);sys.path.insert(0,os.environ.get('VOX','/home/claude/work/live/snd/vox'))
from speak import lines,file_of
def mark(t):
    h=2166136261
    for i in range(0,len(t.encode('utf-16-le')),2):h=((h^int.from_bytes(t.encode('utf-16-le')[i:i+2],'little'))*16777619)&0xffffffff
    s='';n=h
    while 1:
        s='0123456789abcdefghijklmnopqrstuvwxyz'[n%36]+s;n//=36
        if not n:return s
def rounder(x):
    """whoever shouts isn't sharper than everybody else: what's above 2 kHz comes down until it's like the others, and it stays as loud as it was"""
    import numpy as np;from shape import shelf,loud,phone,SR
    X=np.abs(np.fft.rfft(x*np.hanning(len(x))))**2;F=np.fft.rfftfreq(len(x),1/SR);hi=10*np.log10(X[F>2500].sum()/X.sum()+1e-9);d=min(6,hi+42)
    if d<=0:return x
    y=shelf(x,1900,-d);return y*10**((loud(phone(x))-loud(phone(y)))/20)
def mp3(f):
    import numpy as np;x=rounder(np.load(f+'.npy').astype(float));k=float(np.abs(x).max());r=subprocess.run(['ffmpeg','-v','error','-f','f32le','-ar','24000','-ac','1','-i','-','-map_metadata','-1','-ar',str(RATE),'-c:a','libmp3lame','-b:a',KB,'-write_xing','0','-id3v2_version','0','-f','mp3','-'],input=np.concatenate([x/k*.8,np.zeros(1400)]).astype('<f4').tobytes(),capture_output=True);assert r.stdout,r.stderr;return round(k/.8,3),r.stdout
if __name__=='__main__':
    os.makedirs(OUT,exist_ok=True);L=lines();F=[file_of(*l[1:]) for l in L];miss=[l for l,f in zip(L,F) if not os.path.exists(f+'.json')];print(len(L),'lines,',len(miss),'not spoken yet',miss[:3]);L,F=zip(*[(l,f) for l,f in zip(L,F) if os.path.exists(f+'.json')])
    with Pool(2) as P:M=P.map(mp3,F,chunksize=20)
    J={};B={};sec=0
    for (part,who,how,t),f,(g,b) in zip(L,F,M):
        i=json.load(open(f+'.json'));fs=B.setdefault(who,[]);q=J.setdefault(who,dict(f=[],l=[]))
        if not fs or len(fs[-1][1])>FULL*1.5 or len(fs[-1][1])>FULL and fs[-1][0]!=part:fs.append([part,b''])
        fs[-1][0]=part;q['l'].append([mark(t),len(fs)-1,len(b),g,round(i['T'],2),how,[round(r,2) for r in i['rests'] if r<i['T']-.12]]);fs[-1][1]+=b;sec+=i['T']
    have=set()
    for w in B:
        for k,(_,b) in enumerate(B[w]):n='%s%d-%s'%(w,k+1,hashlib.sha1(b).hexdigest()[:6]);open(OUT+n+'.mp3','wb').write(b);have.add(n+'.mp3');J[w]['f'].append([n,len(b)])
    for f in os.listdir(OUT):
        if f not in have:os.remove(OUT+f)
    json.dump(J,open(D+'../data/snd.say.json','w'),separators=(',',':'));print({w:(len(J[w]['l']),[s//1024 for _,s in J[w]['f']]) for w in J});print('%.0f s, %d KB, list %d KB'%(sec,sum(s for w in J for _,s in J[w]['f'])/1024,os.path.getsize(D+'../data/snd.say.json')/1024))
