// light for the coven, worked out once for every corner. in.bin -> out.bin
#include <stdio.h>
#include <stdlib.h>
#include <math.h>
#include <string.h>
#include <stdint.h>
#include <omp.h>
typedef struct{float x,y,z;}V;
static inline V sub(V a,V b){return(V){a.x-b.x,a.y-b.y,a.z-b.z};}
static inline V add(V a,V b){return(V){a.x+b.x,a.y+b.y,a.z+b.z};}
static inline V mul(V a,float k){return(V){a.x*k,a.y*k,a.z*k};}
static inline float dot(V a,V b){return a.x*b.x+a.y*b.y+a.z*b.z;}
static inline V cross(V a,V b){return(V){a.y*b.z-a.z*b.y,a.z*b.x-a.x*b.z,a.x*b.y-a.y*b.x};}
static inline V nor(V a){float l=sqrtf(dot(a,a));return l>1e-12f?mul(a,1.f/l):(V){0,1,0};}
typedef struct{V a,e1,e2;int id;}Tri;
typedef struct{float lo[3],hi[3];int left,cnt;}Node;
static Tri*T;static Node*B;static int nB=0;static float*cen;static int*ord;
static int nV,nT,nL,nG,nChar;static V*P,*N;static float*alb,*glo;static int*IX;static float*L;static float sunr[5];static V sund;static int gSun,gSky,gFill;
static uint64_t mix(uint64_t x){x^=x>>33;x*=0xff51afd7ed558ccdULL;x^=x>>33;x*=0xc4ceb9fe1a85ec53ULL;x^=x>>33;return x;}
static inline float rnd(uint64_t*s){*s=*s*6364136223846793005ULL+1442695040888963407ULL;uint32_t x=((*s>>18)^*s)>>27,r=*s>>59;x=(x>>r)|(x<<((-r)&31));return x*2.3283064e-10f;}
static void bounds(int*id,int n,float*lo,float*hi){for(int k=0;k<3;k++){lo[k]=1e9;hi[k]=-1e9;}for(int i=0;i<n;i++){Tri*t=&T[id[i]];V q[3]={t->a,add(t->a,t->e1),add(t->a,t->e2)};for(int j=0;j<3;j++){float*f=&q[j].x;for(int k=0;k<3;k++){if(f[k]<lo[k])lo[k]=f[k];if(f[k]>hi[k])hi[k]=f[k];}}}}
static void build(int me,int s,int n){Node*b=&B[me];bounds(ord+s,n,b->lo,b->hi);if(n<=4){b->left=s;b->cnt=n;return;}
  float cl[3]={1e9,1e9,1e9},ch[3]={-1e9,-1e9,-1e9};for(int i=0;i<n;i++)for(int k=0;k<3;k++){float c=cen[ord[s+i]*3+k];if(c<cl[k])cl[k]=c;if(c>ch[k])ch[k]=c;}
  float best=1e30;int ax=-1,bs=0;enum{K=16};for(int k=0;k<3;k++){float w=ch[k]-cl[k];if(w<1e-6)continue;int c[K]={0};float lo[K][3],hi[K][3];for(int i=0;i<K;i++)for(int j=0;j<3;j++){lo[i][j]=1e9;hi[i][j]=-1e9;}
    for(int i=0;i<n;i++){int id=ord[s+i],q=(int)((cen[id*3+k]-cl[k])/w*K);if(q>=K)q=K-1;c[q]++;float l[3],h[3];bounds(&id,1,l,h);for(int j=0;j<3;j++){if(l[j]<lo[q][j])lo[q][j]=l[j];if(h[j]>hi[q][j])hi[q][j]=h[j];}}
    float rA[K];int rc[K];float l[3]={1e9,1e9,1e9},h[3]={-1e9,-1e9,-1e9};int m=0;for(int i=K-1;i>0;i--){for(int j=0;j<3;j++){if(lo[i][j]<l[j])l[j]=lo[i][j];if(hi[i][j]>h[j])h[j]=hi[i][j];}m+=c[i];float a=h[0]-l[0],d=h[1]-l[1],e=h[2]-l[2];rA[i]=m?a*d+d*e+e*a:0;rc[i]=m;}
    for(int j=0;j<3;j++){l[j]=1e9;h[j]=-1e9;}m=0;for(int i=0;i<K-1;i++){for(int j=0;j<3;j++){if(lo[i][j]<l[j])l[j]=lo[i][j];if(hi[i][j]>h[j])h[j]=hi[i][j];}m+=c[i];if(!m||!rc[i+1])continue;float a=h[0]-l[0],d=h[1]-l[1],e=h[2]-l[2],co=(a*d+d*e+e*a)*m+rA[i+1]*rc[i+1];if(co<best){best=co;ax=k;bs=i;}}}
  int m;if(ax<0)m=n/2;else{float w=ch[ax]-cl[ax];int i=s,j=s+n-1;while(i<=j){int q=(int)((cen[ord[i]*3+ax]-cl[ax])/w*K);if(q>=K)q=K-1;if(q<=bs)i++;else{int t=ord[i];ord[i]=ord[j];ord[j]=t;j--;}}m=i-s;if(m<=0||m>=n)m=n/2;}
  int l=nB;nB+=2;b->left=l;b->cnt=0;build(l,s,m);build(l+1,s+m,n-m);}
static inline float box(const Node*b,const float*o,const float*iv,float tm){float t0=0,t1=tm;for(int k=0;k<3;k++){float a=(b->lo[k]-o[k])*iv[k],c=(b->hi[k]-o[k])*iv[k];float mn=a<c?a:c,mx=a<c?c:a;if(mn>t0)t0=mn;if(mx<t1)t1=mx;}return t0<=t1?t0:1e30f;}
/* any: stop at the first thing in the way */
static int hit(V o,V d,float tm,int any,float*th){float O[3]={o.x,o.y,o.z},I[3]={1.f/(fabsf(d.x)<1e-9f?1e-9f:d.x),1.f/(fabsf(d.y)<1e-9f?1e-9f:d.y),1.f/(fabsf(d.z)<1e-9f?1e-9f:d.z)};int st[64],sp=0,r=-1;st[sp++]=0;
  while(sp){Node*b=&B[st[--sp]];if(box(b,O,I,tm)>1e29f)continue;if(b->cnt){for(int i=0;i<b->cnt;i++){Tri*t=&T[ord[b->left+i]];V p=cross(d,t->e2);float det=dot(t->e1,p);if(fabsf(det)<1e-12f)continue;float iv=1.f/det;V s=sub(o,t->a);float u=dot(s,p)*iv;if(u<0||u>1)continue;V q=cross(s,t->e1);float v=dot(d,q)*iv;if(v<0||u+v>1)continue;float k=dot(t->e2,q)*iv;if(k>1e-4f&&k<tm){if(any)return 1;tm=k;r=t->id;}}}
    else{float a=box(&B[b->left],O,I,tm),c=box(&B[b->left+1],O,I,tm);if(a<c){if(c<1e29f)st[sp++]=b->left+1;if(a<1e29f)st[sp++]=b->left;}else{if(a<1e29f)st[sp++]=b->left;if(c<1e29f)st[sp++]=b->left+1;}}}
  if(any)return 0;*th=tm;return r;}
static V hemi(V n,uint64_t*s,float u1){float r=sqrtf(u1),a=6.2831853f*rnd(s),x=r*cosf(a),y=r*sinf(a),z=sqrtf(fmaxf(0,1-u1));V t=fabsf(n.x)>.7f?(V){0,1,0}:(V){1,0,0};V b=nor(cross(n,t)),c=cross(n,b);return add(add(mul(b,x),mul(c,y)),mul(n,z));}
#define WRAP .10f
/* one point on a light, and how much it would give without anything in the way */
static float give(int j,V p,V n,uint64_t*s,V*dir,float*dist){float*q=L+j*13;V l;float w=1;if(q[0]<.5f){float r=q[5];V j3={rnd(s)*2-1,rnd(s)*2-1,rnd(s)*2-1};l=(V){q[2]+j3.x*r,q[3]+j3.y*r,q[4]+j3.z*r};w=q[6];}else{float a=rnd(s),b=rnd(s);V u={q[5],q[6],q[7]},v={q[8],q[9],q[10]};l=add((V){q[2],q[3],q[4]},add(mul(u,a),mul(v,b)));V m=cross(u,v);float A=sqrtf(dot(m,m));m=mul(m,1/A);V d=nor(sub(p,l));float c=dot(m,d);if(c<=0)return 0;w=q[11]*A*c*.3183f;}
  V d=sub(l,p);float D2=dot(d,d),D=sqrtf(D2);d=mul(d,1/D);float c=(dot(d,n)+WRAP)/(1+WRAP);if(c<=0)return 0;*dir=d;*dist=D;return w*c/(D2+.09f);}
static int sunSees(V p,V d){if(d.z>-1e-4f)return 0;float t=(sunr[4]-p.z)/d.z;if(t<=0)return 0;float x=p.x+d.x*t,y=p.y+d.y*t;return x>sunr[0]&&x<sunr[1]&&y>sunr[2]&&y<sunr[3];}
int main(int ac,char**av){int nd=atoi(av[3]),ni=atoi(av[4]);FILE*f=fopen(av[1],"rb");int h[8];if(fread(h,4,8,f)!=8)return 1;nV=h[0];nT=h[1];nL=h[2];nG=h[3];gSun=h[4];gSky=h[5];gFill=h[6];nChar=h[7];
  P=malloc(nV*12);N=malloc(nV*12);alb=malloc(nV*12);glo=malloc(nV*4);IX=malloc(nT*12);L=malloc(nL*52);size_t z=0;z+=fread(P,12,nV,f);z+=fread(N,12,nV,f);z+=fread(alb,12,nV,f);z+=fread(glo,4,nV,f);z+=fread(IX,12,nT,f);z+=fread(L,52,nL,f);z+=fread(sunr,4,5,f);z+=fread(&sund,12,1,f);fclose(f);sund=nor(sund);
  T=malloc(nT*sizeof(Tri));cen=malloc(nT*12);ord=malloc(nT*4);int m=0;for(int i=0;i<nT;i++){int*q=IX+i*3;if(glo[q[0]]+glo[q[1]]+glo[q[2]]>2.4f)continue;V a=P[q[0]],b=P[q[1]],c=P[q[2]];T[m]=(Tri){a,sub(b,a),sub(c,a),i};cen[m*3]=(a.x+b.x+c.x)/3;cen[m*3+1]=(a.y+b.y+c.y)/3;cen[m*3+2]=(a.z+b.z+c.z)/3;ord[m]=m;m++;}
  B=malloc(sizeof(Node)*(m*2+4));nB=1;build(0,0,m);fprintf(stderr,"corners %d, triangles %d (%d block light), lights %d, groups %d\n",nV,nT,m,nL,nG);double t0=omp_get_wtime();
  float*D=calloc((size_t)nV*nG*3,4),*Q=calloc((size_t)nV*nG*3,4);
#pragma omp parallel for schedule(dynamic,256)
  for(int i=0;i<nV;i++){uint64_t s=mix(i*7919ULL+13);V n=nor(N[i]),p=add(P[i],mul(n,.022f));if(glo[i]>.95f)continue;float*d=D+(size_t)i*nG*3,*q=Q+(size_t)i*nG*3;
    for(int j=0;j<nL;j++){float*l=L+j*13;int g=(int)l[1],k=l[0]<.5f?nd:nd*2;float e=0;for(int a=0;a<k;a++){V dr;float ds,w=give(j,p,n,&s,&dr,&ds);if(w<.0006f)continue;if(!hit(p,dr,ds-.02f,1,0))e+=w;}e/=k;for(int c=0;c<3;c++)d[g*3+c]+=e;}
    {float e=0;for(int a=0;a<nd;a++){V dr=nor((V){sund.x+(rnd(&s)-.5f)*.035f,sund.y+(rnd(&s)-.5f)*.035f,sund.z+(rnd(&s)-.5f)*.035f});float c=(dot(dr,n)+WRAP)/(1+WRAP);if(c<=0||!sunSees(p,dr))continue;if(!hit(p,dr,60,1,0))e+=c;}e/=nd;for(int c=0;c<3;c++)d[gSun*3+c]+=e;}
    int nn=i>=nV-nChar?ni/2+1:ni;for(int a=0;a<nn;a++){V o=p,m_=n;float th[3]={1,1,1};for(int b=0;b<4;b++){V dr=hemi(m_,&s,b?rnd(&s):(a+rnd(&s))/nn);float t;int id=hit(o,dr,60,0,&t);if(id<0){float up=.45f+.55f*fmaxf(0,dr.y),fl=fmaxf(0,dot(dr,(V){.78f,.36f,.51f}));fl=fl*fl;for(int c=0;c<3;c++){q[gSky*3+c]+=th[c]*up/nn;q[gFill*3+c]+=th[c]*fl/nn;}break;}
        int*v=IX+id*3;V e1=sub(P[v[1]],P[v[0]]),e2=sub(P[v[2]],P[v[0]]);V g=nor(cross(e1,e2));if(dot(g,dr)>0)g=mul(g,-1);for(int c=0;c<3;c++)th[c]*=(alb[v[0]*3+c]+alb[v[1]*3+c]+alb[v[2]*3+c])/3;o=add(add(o,mul(dr,t)),mul(g,.004f));m_=g;
        /* pick one light, more often the ones that matter here */
        float w[96],W=0;V dl[96];float ds[96];for(int j=0;j<nL;j++){w[j]=give(j,o,g,&s,&dl[j],&ds[j]);W+=w[j];}float sc=dot(sund,g);if(sc>0&&sunSees(o,sund)&&!hit(o,sund,60,1,0))for(int c=0;c<3;c++)q[gSun*3+c]+=th[c]*sc/nn;
        if(W>1e-6f){float r=rnd(&s)*W;int j=0;while(j<nL-1&&r>w[j]){r-=w[j];j++;}if(w[j]>0&&!hit(o,dl[j],ds[j]-.02f,1,0)){int gg=(int)L[j*13+1];for(int c=0;c<3;c++)q[gg*3+c]+=th[c]*fminf(W,6.f)/nn;}}}}}
  fprintf(stderr,"light %.0fs\n",omp_get_wtime()-t0);
  /* the bounced light is grainy: even it out between neighbours that face the same way */
  {float R=.30f;int H=1<<20;int*hd=malloc(H*4),*nx=malloc(nV*4);memset(hd,-1,H*4);
#define KEY(a,b,c) (((unsigned)((a)*73856093)^(unsigned)((b)*19349663)^(unsigned)((c)*83492791))&(H-1))
    for(int i=0;i<nV;i++){int k=KEY((int)floorf(P[i].x/R),(int)floorf(P[i].y/R),(int)floorf(P[i].z/R));nx[i]=hd[k];hd[k]=i;}float*O=malloc((size_t)nV*nG*12);
    for(int it=0;it<2;it++){
#pragma omp parallel for schedule(dynamic,512)
      for(int i=0;i<nV;i++){float*o=O+(size_t)i*nG*3;float W=0;for(int k=0;k<nG*3;k++)o[k]=0;V n=nor(N[i]);int c0=(int)floorf(P[i].x/R),c1=(int)floorf(P[i].y/R),c2=(int)floorf(P[i].z/R),cnt=0;unsigned seen[27];int ns=0;for(int a=-1;a<2;a++)for(int b=-1;b<2;b++)for(int c=-1;c<2;c++){unsigned key=KEY(c0+a,c1+b,c2+c);int dup=0;for(int x=0;x<ns;x++)if(seen[x]==key)dup=1;if(dup)continue;seen[ns++]=key;for(int j=hd[key];j>=0;j=nx[j]){if(glo[j]>.95f)continue;V d=sub(P[j],P[i]);float d2=dot(d,d);if(d2>R*R)continue;float nd_=dot(n,nor(N[j]));if(nd_<.82f||fabsf(dot(d,n))>.07f)continue;float w=expf(-d2/(R*R)*3.5f)*(nd_-.80f);float*q=Q+(size_t)j*nG*3;for(int k=0;k<nG*3;k++)o[k]+=q[k]*w;W+=w;if(++cnt>160)goto en;}}en:if(W>0)for(int k=0;k<nG*3;k++)o[k]/=W;else memcpy(o,Q+(size_t)i*nG*3,nG*12);}
      float*t=Q;Q=O;O=t;}}
  for(size_t i=0;i<(size_t)nV*nG*3;i++)D[i]+=Q[i];f=fopen(av[2],"wb");fwrite(D,4,(size_t)nV*nG*3,f);fclose(f);fprintf(stderr,"done %.0fs\n",omp_get_wtime()-t0);return 0;}
