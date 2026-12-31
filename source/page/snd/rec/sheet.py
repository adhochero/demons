# pictures of sounds: sheet.py OUT.png file… : the shape on top, the frequencies (0–8 kHz) under it
import sys,os;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from harsh import load
import numpy as np
from PIL import Image,ImageDraw
from scipy.signal import stft
out,fs=sys.argv[1],sys.argv[2:];W,H,C=230,150,8;S=float(os.environ.get('SEC','1.0'))
R=(len(fs)+C-1)//C;im=Image.new('RGB',(C*W,R*H),'white');d=ImageDraw.Draw(im)
for k,f in enumerate(fs):
    x,sr=load(f);x=x[:int(S*sr)];X,Y=k%C*W,k//C*H;px=W-10
    f_,t,Z=stft(np.concatenate([x,np.zeros(max(0,int(S*sr)-len(x)))]),sr,nperseg=512,noverlap=384);P=20*np.log10(np.abs(Z)+1e-6);n=(f_<8000).sum();P=P[:n][::-1];P=np.clip((P-P.max()+70)/70,0,1)
    a=(255*(1-P)).astype('uint8');im.paste(Image.fromarray(a).resize((px,85)),(X+4,Y+50))
    pk=np.abs(x).max();e=[np.abs(x[int(i*S*sr/px):int((i+1)*S*sr/px)]).max() if int(i*S*sr/px)<len(x) else 0 for i in range(px)]
    for i,v in enumerate(e):h=v/pk*17;d.line([(X+4+i,Y+32-h),(X+4+i,Y+32+h)],fill=(60,80,160))
    d.text((X+4,Y+1),os.path.basename(f)[:-4]+' %.2fs %.0fdB'%(len(x)/sr,20*np.log10(pk)),fill='black')
im.save(out)
