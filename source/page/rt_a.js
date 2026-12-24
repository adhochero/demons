/* ---------- the world ---------- */
/* Everything is laid out the way you see it: r = right on screen, f = up the screen. The village square is 0,0.
   Where each thing stands was worked out beforehand and comes packed at the end of this page. Only the ground around you is built, patch by patch, while you walk */
const LIST=JSON.parse($('world-list').textContent),RAW=PACK('world-data'),MID=80,OX=F.x*MID,OZ=F.z*MID,LOW=.42,COT=1/Math.tan(EL),TREE=1,ICON=1,BIG=1;
const[R0,F0,TS,TW,TH]=LIST.grid;$('world-list').remove();
/* one column of numbers: a byte each, or two bytes each (all the low ones first, then all the high ones) */
const col=n=>{const[o,l,t,k=1,z=0]=LIST.at[n],a=new Float32Array(l);if(t==='b')for(let i=0;i<l;i++)a[i]=RAW[o+i]/k+z;else for(let i=0;i<l;i++)a[i]=(RAW[o+i]|RAW[o+l+i]<<8)/k+z;return a};
/* a list sorted by patch: the things on patch t are the ones from at[t] up to at[t+1] */
const table=(n,k,...cs)=>{const c=col(n+'.n'),r=col(n+'.r'),f=col(n+'.f'),N=r.length,at=new Int32Array(TW*TH+1),x=new Float32Array(N),z=new Float32Array(N),o={at,x,z,N};
  for(let t=0,i=0;t<TW*TH;t++){at[t]=i;const a=R0+t%TW*TS,b=F0+Math.floor(t/TW)*TS;for(let q=c[t];q>0;q--,i++){const[X,Z]=W(a+r[i]/k,b+f[i]/k);x[i]=X;z[i]=Z}at[t+1]=i}
  for(const q of cs)o[q]=col(n+'.'+q);return o};
/* a map: every point is stored as how far it is off from a guess made from its neighbours */
const chart=n=>{const[o,N]=LIST.at[n],a=RAW.subarray(o,o+N*N);for(let j=0,i=0;j<N;j++)for(let k=0;k<N;k++,i++){const l=k?a[i-1]:0,u=j?a[i-N]:0,g=l+u-(k&&j?a[i-N-1]:0);a[i]+=g<0?0:g>255?255:g}return a};
const pathM=chart('path'),waterM=chart('water'),tillM=chart('till'),gorgeM=chart('gorge'),cobbleM=chart('cobble'),rimM=chart('rim');
/* soft round brush for the world maps: keeps the stronger value */
function dab(map,n,ch,x,z,rad,amt){const s=n/SPAN,cx=(x-OX+SPAN/2)*s,cz=(z-OZ+SPAN/2)*s,q=rad*s;for(let j=Math.max(0,Math.floor(cz-q));j<=Math.min(n-1,Math.ceil(cz+q));j++)for(let i=Math.max(0,Math.floor(cx-q));i<=Math.min(n-1,Math.ceil(cx+q));i++){
  const u=i+.5-cx,v=j+.5-cz,d=(u*u+v*v)/(q*q);if(d>=1)continue;const a=amt*(1-d)*(1-d*.4)*255,o=(j*n+i)*4+ch;if(a>map[o])map[o]=a}}
{const f=new Uint8Array(MN*MN*4);for(let i=0;i<pathM.length;i++)f[i*4]=pathM[i];
  /* old flagstones, where the forgotten house stood */
  {const[x,z]=W(143.6,258.8),s=MN/SPAN,cx=(x-OX+SPAN/2)*s|0,cz=(z-OZ+SPAN/2)*s|0;for(let j=cz-14;j<cz+14;j++)for(let i=cx-14;i<cx+14;i++)f[(j*MN+i)*4+1]=clamp(.5-(Math.hypot((i+.5)/s-SPAN/2+OX-x,(j+.5)/s-SPAN/2+OZ-z)-1.5)/3)*255}
  const a=table('ao',20,'d','v'),l=table('litter',20,'d','v');for(let i=0;i<a.N;i++)dab(f,MN,3,a.x[i],a.z[i],a.d[i],a.v[i]);for(let i=0;i<l.N;i++)dab(f,MN,2,l.x[i],l.z[i],l.d[i],l.v[i]);U.tField.value=dataTex(f,MN,{wrap:false,mip:false});
  const n=1024,q=new Uint8Array(n*n*4);for(let i=0;i<n*n;i++){q[i*4]=waterM[i];q[i*4+1]=tillM[i];q[i*4+2]=gorgeM[i];q[i*4+3]=cobbleM[i]}U.tLand.value=dataTex(q,n,{wrap:false,mip:false});
  const Z=512,k=new Uint8Array(Z*Z*4);['wood_','meadow','marsh','heath'].forEach((m,c)=>{const v=chart(m);for(let i=0;i<Z*Z;i++)k[i*4+c]=v[i]});U.tZone.value=dataTex(k,Z,{wrap:false,mip:false});
  /* lantern light, and how much of the sky the trees cover */
  const g=new Uint8Array(GN*GN*4);for(let j=0;j<GN;j++)for(let i=0;i<GN;i++){const o=(Math.floor(j*Z/GN)*Z+Math.floor(i*Z/GN))*4;g[(j*GN+i)*4+1]=.36*(255-.62*Math.min(255,k[o+1]+k[o+3]))}
  const b=table('lampg',20,'d'),w=table('wood',20,'d');for(let i=0;i<b.N;i++)dab(g,GN,0,b.x[i],b.z[i],b.d[i],1);for(let i=0;i<w.N;i++)dab(g,GN,1,w.x[i],w.z[i],w.d[i],.62);U.tGlow.value=dataTex(g,GN,{wrap:false,mip:false})}
/* reading a map at one spot, in metres */
const look=(a,n)=>(x,z)=>{const s=n/SPAN,u=clamp((x-OX+SPAN/2)*s-.5,0,n-1.01),v=clamp((z-OZ+SPAN/2)*s-.5,0,n-1.01),i=u|0,j=v|0,p=u-i,q=v-j,o=j*n+i;return(a[o]*(1-p)+a[o+1]*p)*(1-q)+(a[o+n]*(1-p)+a[o+n+1]*p)*q};
const wAt=look(waterM,1024),pAt=look(pathM,MN),cAt=look(cobbleM,1024),tAt=look(tillM,1024),eAt=look(rimM,360);
const waterAt=(x,z)=>(127.5-wAt(x,z))/31.875,pathAt=(x,z)=>(127.5-pAt(x,z))/134.2,cobbleAt=(x,z)=>(127.5-cAt(x,z))/85,tillAt=(x,z)=>(127.5-tAt(x,z))/127.5,rimAt=(x,z)=>(eAt(x,z)-60)/6;
const glows=LIST.lamps,SMOKE=LIST.smoke;

