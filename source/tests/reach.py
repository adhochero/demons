# can you get everywhere in the big world? A map of all the ground, with everything you bump into drawn at your own width
import os
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
import json,numpy as np,cv2,math,re
o=json.load(open(ROOT+'/page/cook.json'));K=.70710678;C=np.array(o['cols']);cr=(C[:,0]-C[:,1])*K;cf=-(C[:,0]+C[:,1])*K;ly=np.load(ROOT+'/page/lay.npy')
S=8;R0,F0,R1,F1=-225,-150,225,320;W,H=(R1-R0)*S,(F1-F0)*S
j,i=np.mgrid[0:H,0:W].astype(np.float32);r=R0+(i+.5)/S;f=F0+(j+.5)/S;x=K*(r-f);z=-K*(r+f)
mx=(x+K*80+360-.5).astype(np.float32);mz=(z+K*80+360-.5).astype(np.float32);wet=cv2.remap(ly[:,:,0],mx,mz,cv2.INTER_LINEAR);rim=cv2.remap(ly[:,:,1],mx,mz,cv2.INTER_LINEAR)
def ground(rad):
    m=(wet>=rad)
    X=o['cross']
    for (a,b,_,w,nx,ny),L,hw in [(X['west'],4.9,1.38),(X['north'],5.6,1.12),(X['east'],4.9,1.38),(X['meadow'],4.9,1.38),(X['camp'],4.4,.86),(X['shore'],4.4,.86),(X['deep'],3.3,.62),((52.4,-134.5,0,0,0,-1),5.7,.98)]:
        u=(r-a)*nx+(f-b)*ny;v=-(r-a)*ny+(f-b)*nx;m|=(np.abs(u)<L+.3)&(np.abs(v)<hw-rad*.8+.06)
    m&=rim>=1.2+rad;q=m.astype(np.uint8)
    for a,b,c in zip(cr,cf,C[:,2]):cv2.circle(q,(int(round((a-R0)*S*16)),int(round((b-F0)*S*16))),int(round((c+rad)*S*16)),0,-1,cv2.LINE_8,4)
    return q
if __name__=='__main__':
    q=ground(.34);n,l=cv2.connectedComponents(q,connectivity=4);at=lambda a,b:(int((b-F0)*S),int((a-R0)*S));home=l[at(-89.7,-87.9)];print('home label',home,'share of free ground %.3f'%((l==home).sum()/(q>0).sum()))
    s=open(ROOT+'/page/game.py').read();h=re.search(r"const HOMES=\[(.*?)\];",open(ROOT+'/page/wild/main.js').read(),re.S).group(1);pts=[(a,float(b),float(c)) for a,b,c in re.findall(r"\['([\w+]+)',\d+,(-?[\d.]+),(-?[\d.]+)\]",h)]
    J=re.search(r"const JUMPS=\[(.*?)\];",s,re.S).group(1);pts+=[('go: '+a,float(b),float(c)) for a,b,c in re.findall(r"\['([^']+)',(-?[\d.]+),(-?[\d.]+)\]",J)]
    d=cv2.distanceTransform(q,cv2.DIST_L2,5)/S
    for a,b,c in pts:
        y,xx=at(b,c);print('%-22s %7.1f %7.1f  %s  free %.1f m'%(a,b,c,'ok' if l[y,xx]==home else 'NOT REACHED',d[y,xx]))
    # roads: every point of every road
    for name,(w,*P) in o['roads'].items():
        bad=0;tot=0
        for A,B in zip(P,P[1:]):
            L=math.hypot(B[0]-A[0],B[1]-A[1])
            for k in range(int(L)+1):
                t=k/max(1,int(L));y,xx=at(A[0]+(B[0]-A[0])*t,A[1]+(B[1]-A[1])*t);tot+=1;yy=slice(max(0,y-8),y+9);xs=slice(max(0,xx-8),xx+9);bad+=not (l[yy,xs]==home).any()
        print('road',name,'points',tot,'cut off',bad)
    # closed-in pockets of some size
    st=[(int((l==k).sum()/S/S),k) for k in range(1,n) if k!=home] if n<4000 else [];cnt=np.bincount(l.ravel());big=[(cnt[k]/S/S,k) for k in range(1,n) if k!=home and cnt[k]>S*S*6];big.sort(reverse=True);print('pockets over 6 m2:',len(big))
    for a,k in big[:25]:ys,xs=np.nonzero(l==k);print('  %.0f m2 around r %.0f f %.0f'%(a,R0+xs.mean()/S,F0+ys.mean()/S))
    im=np.zeros((H,W,3),np.uint8);im[q>0]=(60,60,200);im[l==home]=(90,170,90);im[wet<0]=(170,120,60);im[rim<0]=(30,30,30);cv2.imwrite('/tmp/reach.png',cv2.resize(im[::-1],None,fx=.4,fy=.4,interpolation=cv2.INTER_AREA))
