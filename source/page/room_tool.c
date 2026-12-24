// coven geometry helper. gcc -O3 -march=native -ffast-math room_tool.c -lm
// see:   which triangles are ever visible from the game's camera.   room_tool see in.bin nroom views.bin out.bin W
#include <stdio.h>
#include <stdlib.h>
#include <math.h>
#include <string.h>
typedef float F;
static void*rd(const char*f,long*n){FILE*h=fopen(f,"rb");fseek(h,0,2);*n=ftell(h);rewind(h);void*p=malloc(*n);if(fread(p,1,*n,h)!=*n)exit(2);fclose(h);return p;}
int main(int c,char**v){
  long n;char*b=rd(v[2],&n);int*hd=(int*)b;int nP=hd[0],nI=hd[1];F*P=(F*)(b+32),*rest=P+3L*nP*3+nP;int*I=(int*)rest;
  int nroom=atoi(v[3]);
  if(!strcmp(v[1],"see")){
    long m;F*V=rd(v[4],&m);int nv=m/24; // per view: tx,ty,tz, dist, aspect, unused
    int H=atoi(v[6]);unsigned char*seen=calloc(nI,1);int*cnt=calloc(nI,4);
    const double Y=M_PI/4,p=.64;double D[3]={sin(Y)*cos(p),sin(p),cos(Y)*cos(p)};
    #pragma omp parallel for schedule(dynamic)
    for(int k=0;k<nv;k++){F*q=V+k*6;int W=(int)(H*q[4]);if(W>H*2.3)W=H*2.3;double E[3]={q[0]+D[0]*q[3],q[1]+D[1]*q[3],q[2]+D[2]*q[3]},L[3]={q[0]-E[0],q[1]+.6-E[1],q[2]-E[2]};double l=sqrt(L[0]*L[0]+L[1]*L[1]+L[2]*L[2]);for(int i=0;i<3;i++)L[i]/=l;
      double R[3]={-L[2],0,L[0]};l=sqrt(R[0]*R[0]+R[2]*R[2]);R[0]/=l;R[2]/=l;double U[3]={R[1]*L[2]-R[2]*L[1],R[2]*L[0]-R[0]*L[2],R[0]*L[1]-R[1]*L[0]};
      double f=1/tan(16*M_PI/180);F*S=malloc(12L*nP);for(int i=0;i<nP;i++){double x=P[i*3]-E[0],y=P[i*3+1]-E[1],z=P[i*3+2]-E[2],d=x*L[0]+y*L[1]+z*L[2],a=x*R[0]+y*R[1]+z*R[2],e=x*U[0]+y*U[1]+z*U[2];S[i*3]=(a/d*f/q[4]*.5+.5)*W;S[i*3+1]=(.5-e/d*f*.5)*H;S[i*3+2]=1/d;}
      F*Z=calloc((long)W*H,4);int*T=malloc(4L*W*H);memset(T,255,4L*W*H);
      for(int t=0;t<nI;t++){int*x=I+t*3;if(x[0]>=nroom)continue;F*A=S+x[0]*3,*B=S+x[1]*3,*C=S+x[2]*3;F ar=(B[0]-A[0])*(C[1]-A[1])-(B[1]-A[1])*(C[0]-A[0]);if(fabsf(ar)<1e-6)continue;
        F x0=fminf(A[0],fminf(B[0],C[0])),x1=fmaxf(A[0],fmaxf(B[0],C[0])),y0=fminf(A[1],fminf(B[1],C[1])),y1=fmaxf(A[1],fmaxf(B[1],C[1]));int i0=fmaxf(0,floorf(x0-.5f)),i1=fminf(W-1,ceilf(x1-.5f)),j0=fmaxf(0,floorf(y0-.5f)),j1=fminf(H-1,ceilf(y1-.5f));if(i0>i1||j0>j1)continue;F ia=1/ar;
        for(int j=j0;j<=j1;j++)for(int i=i0;i<=i1;i++){F X=i+.5f,Yy=j+.5f;F u=((B[0]-X)*(C[1]-Yy)-(B[1]-Yy)*(C[0]-X))*ia,w=((C[0]-X)*(A[1]-Yy)-(C[1]-Yy)*(A[0]-X))*ia,s=1-u-w;if(u<0||w<0||s<0)continue;F z=u*A[2]+w*B[2]+s*C[2];long o=(long)j*W+i;if(z>Z[o]){Z[o]=z;T[o]=t;}}}
      for(long o=0;o<(long)W*H;o++)if(T[o]>=0){__sync_fetch_and_add(&cnt[T[o]],1);}
      free(S);free(Z);free(T);}
    FILE*h=fopen(v[5],"wb");fwrite(cnt,4,nI,h);fclose(h);long s=0;for(int i=0;i<nI;i++)s+=cnt[i]>0;printf("seen %ld of %d\n",s,nI);
  }
  return 0;}
