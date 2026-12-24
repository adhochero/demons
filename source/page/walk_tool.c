// which spots of the coven's floors are free: samples every triangle and marks the cells where something stands between shin and shoulder height
// walk_tool in.bin nroom out.bin [soft.txt]   soft.txt: ranges of triangles that belong to small things, which don't stop anyone
#include <stdio.h>
#include <stdlib.h>
#include <math.h>
typedef float F;
#define NX 270
#define NZ 260
#define S .05
#define X0 -5.
#define Z0 -5.5
static double low(double x,double z){double r=hypot(x-.4,z),a=atan2(x-.4,z)*180/M_PI;
  if(r<=5.0&&r>3.72&&a>8&&a<80)return -1.2+2.7*fmin(1,fmax(0,(a-10)/69));
  if(x>-4.4&&z>-4.4&&((x<=-.55&&z<=3.42)||r<=3.77||(x>0&&x<=5.2&&z<=.75&&z>=-1.7)||(x<=5.0&&z<=-1.2)))return 1.5;
  if((x>4.75&&z<1.0&&z>-2.75&&x<8.2)||(r>=4.6&&r<=7.05&&a>65&&a<92&&x>4.75))return -2.05;
  if(r>=3.3&&r<=7.05&&a>54.4&&a<=65)return -1.2-.85*(a-54.4)/10.6;
  if((x>=-4.65&&x<=.9&&z>=2.9&&z<=7)||(r>=3.3&&r<=7.05&&a>-8&&a<=54.4))return -1.2;
  return 99;}
static double up(double x,double z){if(x>=-4.4&&x<=5.0&&z>=-5.2&&z<=-2.95)return 4.7;if(x>=-4.4&&x<=-2.80&&z>=.2&&z<=3.42)return 4.35;return 99;}
int main(int c,char**v){FILE*h=fopen(v[1],"rb");int hd[8];if(!fread(hd,4,8,h))return 1;int nP=hd[0],nI=hd[1],nr=atoi(v[2]);F*P=malloc(12L*nP);if(!fread(P,12,nP,h))return 1;fseek(h,32+12L*nP*3+4L*nP,0);int*I=malloc(12L*nI);if(!fread(I,12,nI,h))return 1;fclose(h);
  F*fl=malloc(4*NX*NZ*2),*top=calloc(NX*NZ*2,4);int*hit=calloc(NX*NZ*2,4),*fh=calloc(NX*NZ*2,4);
  for(int s=0;s<2;s++)for(int j=0;j<NZ;j++)for(int i=0;i<NX;i++){double x=X0+(i+.5)*S,z=Z0+(j+.5)*S;fl[(s*NZ+j)*NX+i]=s?up(x,z):low(x,z);}
  char*soft=calloc(nI,1);if(c>4&&(h=fopen(v[4],"r"))){int a,b;while(fscanf(h,"%d %d",&a,&b)==2)for(int t=a;t<b;t++)soft[t]=1;fclose(h);}
  for(int t=0;t<nI;t++){int*x=I+t*3;if(x[0]>=nr||soft[t])continue;F*A=P+x[0]*3,*B=P+x[1]*3,*C=P+x[2]*3;double la=hypot(hypot(B[0]-A[0],B[1]-A[1]),B[2]-A[2]),lb=hypot(hypot(C[0]-A[0],C[1]-A[1]),C[2]-A[2]);int n=ceil(fmax(la,lb)/.025)+1;
    for(int a=0;a<=n;a++)for(int b=0;a+b<=n;b++){double u=(double)a/n,w=(double)b/n,X=A[0]+(B[0]-A[0])*u+(C[0]-A[0])*w,Y=A[1]+(B[1]-A[1])*u+(C[1]-A[1])*w,Z=A[2]+(B[2]-A[2])*u+(C[2]-A[2])*w;int i=floor((X-X0)/S),j=floor((Z-Z0)/S);if(i<0||j<0||i>=NX||j>=NZ)continue;
      for(int s=0;s<2;s++){int o=(s*NZ+j)*NX+i;double q=Y-fl[o];if(q>.17&&q<1.25){hit[o]++;if(q>top[o])top[o]=q;}if(fabs(q)<.09)fh[o]++;}}}
  h=fopen(v[3],"wb");fwrite(fl,4,NX*NZ*2,h);fwrite(hit,4,NX*NZ*2,h);fwrite(fh,4,NX*NZ*2,h);fwrite(top,4,NX*NZ*2,h);fclose(h);return 0;}
