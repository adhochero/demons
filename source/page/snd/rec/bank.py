# the recordings: paper, cloth, leather, wood and what grows. Cut out of Kenney's "RPG Sounds" and "Impact Sounds" (kenney.nl, CC0: free for everything, no credit needed), put on top of each other, and made soft: no hiss, no hard click, nothing scratches.
# python3 bank.py : writes rec.json (short MP3s as text), and that goes into the page. With a folder behind it the finished sounds as WAV files, too. The list is in list.py, the recordings are in raw/
import sys,os,json,base64,subprocess
HERE=os.path.dirname(os.path.abspath(__file__))+'/'
import numpy as np
from scipy.signal import butter,sosfilt,sosfiltfilt,resample_poly
D=HERE+'raw/';SR=24000;W=44100
_c={}
def src(f):
    if f not in _c:
        p=D+f'{f}.ogg';r=subprocess.run(['ffmpeg','-v','error','-i',p,'-ac','1','-ar',str(W),'-f','f32le','-'],capture_output=True)
        x=np.frombuffer(r.stdout,np.float32).astype(float);_c[f]=x/np.abs(x).max()
    return _c[f].copy()
def low(x,f,n=2):return sosfilt(butter(n,f,'lp',fs=W,output='sos'),x)
def high(x,f,n=2):return sosfilt(butter(n,f,'hp',fs=W,output='sos'),x)
def shelf(x,f,db):
    # softer above f, slowly
    A=10**(db/40);w=2*np.pi*f/W;c=np.cos(w);a=np.sin(w)/2*np.sqrt(2);t=2*np.sqrt(A)*a;b=np.array([A*((A+1)+(A-1)*c+t),-2*A*((A-1)+(A+1)*c),A*((A+1)+(A-1)*c-t)]);q=np.array([(A+1)-(A-1)*c+t,2*((A-1)-(A+1)*c),(A+1)-(A-1)*c-t]);return sosfilt([np.concatenate([b/q[0],q/q[0]])],x)
def piece(f,g=1,at=0,p=1,cut=None,lp=None,hp=None,a=3,d=30,fade=None):
    '''one part of a recording. g how loud, at when (s), p how fast (and high), cut (from,to) in s, lp/hp what's left of it, a/d how softly it begins and ends (ms), fade: it dies away with this time (s)'''
    x=src(f)
    if cut:x=x[int(cut[0]*W):int(cut[1]*W)]
    if p!=1:n=int(len(x)/p);x=np.interp(np.arange(n)*p,np.arange(len(x)),x)
    x=x/np.abs(x).max()
    if lp:x=low(x,lp)
    if hp:x=high(x,hp)
    if fade:x=x*np.exp(-np.arange(len(x))/W/fade)
    A,B=int(a*W/1000),int(d*W/1000);A=min(A,len(x)//2);B=min(B,len(x)//2)
    if A:x[:A]*=.5-.5*np.cos(np.pi*np.arange(A)/A)
    if B:x[-B:]*=(.5-.5*np.cos(np.pi*np.arange(B)/B))[::-1]
    return x*g,at
def tone(f,s,g=1,at=0,a=4,d=16):
    t=np.arange(int(s*W))/W;ph=np.cumsum(f(t))/W*2*np.pi;e=np.where(t<a/1000,(t/(a/1000))**2*(3-2*t/(a/1000)),np.exp(-(t-a/1000)/(d/1000)));return np.sin(ph)*e*g,at
ease=lambda t:np.clip(t,0,1)**2*(3-2*np.clip(t,0,1))
def loud(x):
    # like loud() in core.js: the measure of the radio stations, over the loudest .4 s
    def sh(x,f,g):
        A=10**(g/40);w=2*np.pi*f/SR;c=np.cos(w);a=np.sin(w)/(2*.7071);t=2*np.sqrt(A)*a;b=np.array([A*((A+1)+(A-1)*c+t),-2*A*((A-1)+(A+1)*c),A*((A+1)+(A-1)*c-t)]);q=np.array([(A+1)-(A-1)*c+t,2*((A-1)-(A+1)*c),(A+1)-(A-1)*c-t]);return sosfilt([np.concatenate([b/q[0],q/q[0]])],x)
    y=sosfilt(butter(2,38,'hp',fs=SR,output='sos'),sh(x,1500,4));H=int(.4*SR);s=np.concatenate([[0],np.cumsum(y*y)]);n=len(y)
    return -.691+10*np.log10(max((s[min(n,i+H)]-s[i])/H for i in range(0,max(1,n-H+1),480))+1e-12)
def pk(x,f,g,q):
    A=10**(g/40);w=2*np.pi*f/W;c=np.cos(w);a=np.sin(w)/(2*q);b=np.array([1+a*A,-2*c,1-a*A]);d=np.array([1+a/A,-2*c,1-a/A]);return sosfilt([np.concatenate([b/d[0],d/d[0]])],x)
def small(x):
    # what's left of it on the small speaker of a phone
    y=sosfilt(butter(2,420,'hp',fs=SR,output='sos'),x);return y+.35*sosfilt(butter(1,[1800,4500],'bp',fs=SR,output='sos'),y)
def mixdown(parts,top,db):
    """db: how loud it is on a phone. On something bigger it may be up to 8 more, and there it has more body"""
    n=max(int(at*W)+len(x) for x,at in parts);o=np.zeros(n+200)
    for x,at in parts:o[int(at*W):int(at*W)+len(x)]+=x
    o=high(pk(shelf(low(o,top,2),top*.55,-5),720,4,.6),130);o=resample_poly(o,80,147)
    m=np.abs(o).max();e=len(o)
    while e>200 and abs(o[e-1])<m*.002:e-=1
    o=o[:e+120];B=min(len(o)//2,300);o[-B:]*=np.linspace(1,0,B);o*=10**((min(db-loud(small(o)),db+8-loud(o)))/20);m=np.abs(o).max()
    return .7*np.tanh(o/.7) if m>.7 else o
BANK={}
def S(name,db,top,*versions):BANK[name]=[mixdown(v,top,db) for v in versions]
exec(open(HERE+'list.py').read())
if __name__=='__main__':
    # water.py takes its tools from here, so it only comes in now
    from water import water
    out=sys.argv[1]+'/' if len(sys.argv)>1 else None;J={};size=0;sec=0;import wave
    if out:os.makedirs(out,exist_ok=True)
    for n,(l,go) in {**{n:(l,0) for n,l in BANK.items()},**water()}.items():
        J[n]=[]
        for i,x in enumerate(l):
            sec+=len(x)/SR
            if out:w=wave.open(out+f'{n}_{i}.wav','wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(SR);w.writeframes((np.clip(x,-1,1)*32767).astype('<i2').tobytes());w.close()
            pk_=float(np.abs(x).max());r=subprocess.run(['ffmpeg','-v','error','-f','f32le','-ar',str(SR),'-ac','1','-i','-','-map_metadata','-1','-c:a','libmp3lame','-b:a','56k','-write_xing','0','-id3v2_version','0','-f','mp3','-'],input=np.concatenate([x/pk_*.8,np.zeros(600)]).astype('<f4').tobytes(),capture_output=True);assert r.stdout,r.stderr;size+=len(r.stdout);J[n].append([round(pk_/.8,4),base64.b64encode(r.stdout).decode()]+([0,1] if go else []))
    json.dump(J,open(HERE+'rec.json','w'),separators=(',',':'));print(len(J),'sounds,',sum(map(len,J.values())),'versions, %.1f s, %d KB of MP3, %d KB in the page'%(sec,size/1024,os.path.getsize(HERE+'rec.json')/1024))
