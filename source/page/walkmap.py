# free floor inside the coven: distance to whatever stops you, for both storeys, and a test that every place can be reached
import numpy as np,cv2,sys,math
NX,NZ,S,X0,Z0=270,260,.05,-5.,-5.5
a=np.fromfile('walk.bin',np.float32);n=NX*NZ*2;fl=a[:n].reshape(2,NZ,NX).copy();hit=a[n:2*n].view(np.int32).reshape(2,NZ,NX);fh=a[2*n:3*n].view(np.int32).reshape(2,NZ,NX);top=a[3*n:].reshape(2,NZ,NX)
X,Z=np.meshgrid(X0+(np.arange(NX)+.5)*S,Z0+(np.arange(NZ)+.5)*S)
r=np.hypot(X-.4,Z);ang=np.degrees(np.arctan2(X-.4,Z))
stairs=(r<=5.0)&(r>3.72)&(ang>8)&(ang<80);steps=(r>=4.9)&(r<=7.05)&(ang>52)&(ang<=66.5)
out=[]
for s in(0,1):
    ok=fl[s]<50;bl=hit[s]>0
    if s==0:
        # steps are not in the way, railings are
        bl=np.where(stairs,top[s]>.62,bl);bl=np.where(steps&~stairs,top[s]>.5,bl);ok=ok&((fh[s]>0)|stairs|steps|(r<4.1))
        # the wall beside the stairs is one clean curve: the edge of the floor above it doesn't catch your shoulder
        bl&=~(stairs&(r>3.86)&(r<4.4))
        # round hearth: you can't step onto it (hot), and nothing behind the fireplace
        bl|=(np.hypot(X+1.92,Z+.50)<1.55)|(np.hypot(X+3.28,Z+1.60)<1.45)|((X<-3.2)&(Z<-1.2)&(Z>-3.1))
        # the dark corner between the hearth and the herb bench: nobody would see you there
        bl|=(X<-2.75)&(Z<.95)&(Z>-1.2)
    else:
        ok=ok&(fh[s]>0)&(Z>-4.45)
    free=ok&~bl
    # a drop is as good as a wall
    f=np.where(fl[s]<50,fl[s],9);d=np.zeros_like(free)
    for ax in(0,1):
        q=np.abs(np.diff(f,axis=ax))>.24
        if ax==0:d[:-1]|=q;d[1:]|=q
        else:d[:,:-1]|=q;d[:,1:]|=q
    free&=~d
    free=cv2.morphologyEx(free.astype(np.uint8),cv2.MORPH_OPEN,np.ones((2,2),np.uint8))
    out.append(free)
free=np.stack(out)
dist=np.stack([cv2.distanceTransform(cv2.copyMakeBorder(f,1,1,1,1,cv2.BORDER_CONSTANT,value=0),cv2.DIST_L2,5)[1:-1,1:-1]*S for f in free])
def cell(x,z):return int((z-Z0)/S),int((x-X0)/S)
def flood(s,x,z,rad):
    m=(dist[s]>=rad).astype(np.uint8);j,i=cell(x,z);assert m[j,i],('start blocked',s,x,z,dist[s][j,i]);n,l=cv2.connectedComponents(m,connectivity=4);return l==l[j,i]
if __name__=='__main__':
    rad=.20;A=flood(0,-2.55,4.3,rad)
    for name,s,x,z in[('way in',0,-2.55,4.3),('stair foot',0,1.0,4.6),('stair top',0,4.2,.75),('main',0,1.2,1.6),('desk',0,.9,-3.1),('ladder gallery',0,-.32,-2.0),('ladder balcony',0,-2.0,1.47),('herb bench',0,-3.2,2.2),('armchair',0,2.2,-2.4),('cellar',0,6.45,-.9),('gate',0,6.72,-1.9),('steps',0,5.1,3.3)]:
        j,i=cell(x,z);print('%-16s'%name,'reached' if A[j,i] else 'NOT reached','clear %.2f'%dist[s][j,i])
    for name,x,z in[('gallery',-.32,-3.45),('balcony',-3.25,1.49)]:
        B=flood(1,x,z,.15);ys,xs=np.nonzero(B);print(name,'x %.2f..%.2f z %.2f..%.2f'%(X0+xs.min()*S,X0+xs.max()*S,Z0+ys.min()*S,Z0+ys.max()*S),'cells',B.sum())
    im=[]
    for s in(0,1):
        q=np.zeros((NZ,NX,3),np.uint8);q[free[s]>0]=(110,110,110);reach=A if s==0 else flood(1,-.32,-3.45,.15)|flood(1,-3.25,1.49,.15);q[reach]=(90,200,90);im.append(cv2.resize(q,None,fx=4,fy=4,interpolation=cv2.INTER_NEAREST))
        for x in range(-4,9):cv2.putText(im[-1],str(x),(int((x+5)*80)+2,12),0,.45,(255,255,255),1);cv2.line(im[-1],(int((x+5)*80),0),(int((x+5)*80),NZ*4),(70,70,30),1)
        for z in range(-5,8):cv2.putText(im[-1],str(z),(2,int((z+5.5)*80)-2),0,.45,(255,255,255),1);cv2.line(im[-1],(0,int((z+5.5)*80)),(NX*4,int((z+5.5)*80)),(70,70,30),1)
    cv2.imwrite('/tmp/walk.png',np.hstack(im))
