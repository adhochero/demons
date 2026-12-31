/* ================= the mixing desk =================
   Takes a piece (who plays what, when) and makes two finished tracks out of it, left and right, with a hall around them. It can do that a few seconds at a time, so a tune can go on while the next part is still being made */
const STEP_={C:0,D:2,E:4,F:5,G:7,A:9,B:11};
/* "E4 - A B! | C5~ . ." one sign for each step: a note, - goes on, . nothing. ! hard, , short, ~ slides there from the last one, ^ with a quick note before it, + several at once */
function read(s){let o=4,t=0;const l=[];for(const w of s.split(/\s+/)){if(!w||w==='|')continue;if(w==='-'){if(l.length)for(const q of l[l.length-1])q.d++;t++;continue}if(w==='.'){t++;continue}const c=[];for(const p of w.split('+')){const m=/^([A-G])([#b]?)(\d?)([!,~^]*)$/.exec(p);if(!m)throw new Error('note '+w);if(m[3])o=+m[3];c.push({t,d:1,m:12*(o+1)+STEP_[m[1]]+(m[2]==='#'?1:m[2]==='b'?-1:0),x:m[4]})}l.push(c);t++}return{l,n:t}}
function piece(q){let sd_=q.seed||7;const Q=()=>(sd_=sd_*16807%2147483647)/2147483647,B=q.beats,s0=60/q.bpm,E=[],sw=q.swing||0;
  const sec=b=>{const k=b*4,i=Math.floor(k+1e-6);return(b+(i%2?sw*.25:0))*s0};
  const put=(tr,b,m,d,v,o)=>{const T=q.tracks[tr];if(!T)throw new Error('track '+tr);if(b<0||b>=q.bars*B)return;const j=T.loose===undefined?.005:T.loose;E.push({t:Math.max(0,sec(b)+(Q()-.5)*2*j+(T.late||0)),D:Math.max(.03,d*s0),i:T.i,T,m,v:v*(.90+.20*Q()),o})};
  const api={put,Q,
    /* a line. u: how long one step is (in beats), t: that much higher, len: how much of it is held */
    line(tr,bar,s,v=.6,{u=.5,t=0,len=.95,o}={}){const r=read(s);let last=0;for(const c of r.l)for(const e of c){const b=bar*B+e.t*u,hard=e.x.includes('!'),dry=e.x.includes(','),a=(b%B<.01?1.08:Math.abs(b%1)<.01?1:.88)*(hard?1.28:1);let d=e.d*u*(dry?.42:len);if(e.x.includes('^'))put(tr,b-.07*q.bpm/110,e.m+t+2,.06*q.bpm/110,v*.7,o);put(tr,b,e.m+t,d,Math.min(1,v*a),e.x.includes('~')&&last?{...o,from:last}:o);last=e.m+t}return api},
    /* drums, one sign a step: X hard, x, o soft, . nothing. n: so many bars. The number is which one */
    beat(tr,bar,n,s,v=.6,{u=.25,m}={}){const w=s.split(/\s+/).filter(w=>w&&w!=='|'),L=w.length*u;for(let b=0;b<n*B-.001;b+=L)w.forEach((c,j)=>{if(c!=='.'&&b+j*u<n*B-.001){const k=c.toLowerCase(),g=c==='X'?1.3:k==='x'?1:k==='o'?.5:k==='h'?.9:.8;put(tr,bar*B+b+j*u,m!==undefined?m:k==='h'?1:Math.floor(Q()*8)*(q.tracks[tr].i==='bod'?2:1),.1,Math.min(1,v*g))}});return api},
    /* every n bars the next of these chords, f gets them */
    each(bar,l,f,n=1){l.forEach((c,k)=>f((b,...a)=>put(...[a[0],(bar+k*n)*B+b,...a.slice(1)]),c,k));return api}};
  q.play(api);E.sort((a,b)=>a.t-b.t);return{E,T:sec(q.bars*B),q}}
/* the hall. Sixteen long pipes that lead into each other */
function hall(T60=2.1,damp=4200){const P=[701,809,907,1009,1103,1213,1321,1433,1543,1657,1777,1889,2003,2111,2213,2309],M=P.length,D=P.map(n=>new Float32Array(n+24)),W=new Int32Array(M),Z=new Float64Array(M),o=new Float64Array(M),G=P.map(n=>pow(10,-3*n/(SR*T60))),a=1-exp(-TAU*damp/SR),pre=[new Float32Array(480),new Float32Array(480)];let pi=0,t=0;
  const ap=[[113,.7],[331,.62],[61,.7],[263,.6]].map(([n,g])=>({b:new Float32Array(n),i:0,g})),dif=(q,x)=>{const y=q.b[q.i],v=x+q.g*y;q.b[q.i]=v;if(++q.i>=q.b.length)q.i=0;return y-q.g*v};
  return(L,R)=>{for(let i=0;i<L.length;i++){let l=pre[0][pi],r=pre[1][pi];pre[0][pi]=L[i];pre[1][pi]=R[i];if(++pi>=480)pi=0;l=dif(ap[1],dif(ap[0],l))*.36;r=dif(ap[3],dif(ap[2],r))*.36;t++;let s=0;
      for(let k=0;k<M;k++){const b=D[k],n=b.length;let v;if(k&1){let p=W[k]-P[k];if(p<0)p+=n;v=b[p]}else{/* some of them are never quite the same length */let p=W[k]-P[k]-8+7*sin(t*(.00017+.00002*k)+k);if(p<0)p+=n;const j=p|0,f=p-j;v=b[j]*(1-f)+b[j+1>=n?0:j+1]*f}Z[k]+=a*(v-Z[k]);s+=o[k]=Z[k]*G[k]}
      /* everybody hears everybody */s*=2/M;let x=0,y=0;for(let k=0;k<M;k++){D[k][W[k]]=o[k]-s+(k&1?r:l);if(++W[k]>=D[k].length)W[k]=0;const v=o[k]*(k&2?-1:1);if(k&1)y+=v;else x+=v}
      L[i]=x*.85;R[i]=y*.85}}}
/* how much louder or quieter each player has to be so that all of them are equally loud on their own (in dB) */
const EVEN={xyl:-12.2,mar:-15.7,kal:-16.1,cel:-15,glo:-15.2,bel:-15.2,piz:-8.4,bas:-12.8,sub:-13.7,str:-15.4,spi:-11.3,fid:-14.6,whi:-15.8,cla:-15.7,bsn:-15.2,tub:-13.5,hor:-14.4,sqz:-16.9,cho:-15.4,gho:-12.3,sho:-11.1,kik:-8.8,bom:-13.4,bod:-10.8,rim:-7,bon:-8,snp:-3,clp:1.5,brs:-8.8,shk:-15.4,tam:-12.8,slb:-11.3,tim:-15.3,swl:-16.6,blu:-8.5};
/* from: starts there (in seconds). A piece with loop goes on from that bar for as long as somebody listens */
function desk(r,from=0){const{E,q}=r,TAIL=SR*6|0,A=[0,0,0,0,0,0].map(()=>new Float32Array(TAIL)),rev=hall(q.hall||2.1,q.damp||4200),dl=[new Float32Array(ceil(SR*2)),new Float32Array(ceil(SR*2))],dT=round_((q.echo||.75)*60/q.bpm*SR),bar=q.beats*60/q.bpm;
  const first=t=>{let k=0;while(k<E.length&&E[k].t<t-.02)k++;return k},lap=q.loop===undefined?0:r.T-q.loop*bar;let k=first(from),off=-from,at=0,di=0,cg=0;
  const U=q.push===undefined?5:q.push,AIR=q.air===undefined?.5:q.air,ka=1-exp(-TAU*2300/SR),kb=1-exp(-TAU*36/SR),w=q.wet===undefined?1:q.wet;let hb=[0,0],hz_=[0,0],sa=[0,0],sb=[0,0];
  /* the next n numbers of it, or null when it's over */
  return n=>{if(!lap&&at>(r.T-from+3.4)*SR)return null;const t1=(at+n)/SR;for(;;k++){if(k>=E.length){if(!lap)break;k=first(q.loop*bar);off+=lap}const e=E[k];if(e.t+off>=t1)break;const T=e.T,l=played(e.i,e.m,e.D,e.v,e.o),g=pow(10,((T.g||0)+(EVEN[e.i]||0))/20)*pow(e.v,1.25)*1.6,p=lim((T.p||0)+(l.p||0),-1,1),s=T.s||0,d=T.d||0,o=max(0,round_((e.t+off)*SR)-at),one=l.length<2,gl=g*(one?cos((p+1)*Math.PI/4)*1.41:p>0?1-p*.8:1),gr=g*(one?sin((p+1)*Math.PI/4)*1.41:p<0?1+p*.8:1);
      for(let c=0;c<2;c++){const x=l[one?0:c],a=A[c],b=A[2+c],z=A[4+c],G=c?gr:gl,m=min(x.length,TAIL-o);for(let i=0;i<m;i++){const v=x[i]*G;a[o+i]+=v;if(s)b[o+i]+=v*s;if(d)z[o+i]+=v*d}}}
    const O=A.map(a=>a.slice(0,n));for(const a of A){a.copyWithin(0,n);a.fill(0,TAIL-n)}
    /* the echo goes from one side to the other, and into the hall */
    for(let i=0;i<n;i++){const j=(di-dT+dl[0].length)%dl[0].length,l=dl[0][j],r_=dl[1][j];dl[0][di]=O[4][i]+r_*.42;dl[1][di]=O[5][i]*.3+l*.42;if(++di>=dl[0].length)di=0;O[0][i]+=l*.8;O[1][i]+=r_*.8;O[2][i]+=l*.3;O[3][i]+=r_*.3}
    /* nothing low goes into the hall */
    for(let c=0;c<2;c++){const x=O[2+c];let y=hb[c],z=hz_[c];const a=exp(-TAU*230/SR);for(let i=0;i<n;i++){const v=x[i];y=a*(y+v-z);z=v;x[i]=y}hb[c]=y;hz_[c]=z}
    rev(O[2],O[3]);const L=O[0],R_=O[1];
    for(let i=0;i<n;i++){let l=L[i]+O[2][i]*w,r=R_[i]+O[3][i]*w;/* a bit more air on top, nothing down where nobody hears it */sa[0]+=ka*(l-sa[0]);sa[1]+=ka*(r-sa[1]);l+=AIR*(l-sa[0]);r+=AIR*(r-sa[1]);sb[0]+=kb*(l-sb[0]);sb[1]+=kb*(r-sb[1]);l-=sb[0];r-=sb[1];
      /* what holds it all together: when it gets loud, everything steps back a little */const p=l*l+r*r;cg+=(p-cg)*(p>cg?.004:.00028);const db=10*Math.log10(cg+1e-9)+U,g=db>-9?pow(10,-(db+9)*.42/20):1,G=pow(10,U/20)*g;l=tanh(l*G*.92)/.92;r=tanh(r*G*.92)/.92;L[i]=l;R_[i]=r}
    at+=n;return[L,R_]}}
/* ================= over to the page =================
   The page gets it in parts of three seconds. Two parts overlap for a moment, so nobody hears where one ends. And twice as many numbers a second, worked out properly: a phone does that badly by itself */
const PART=3,LAP=.02,HALF=(()=>{const h=[];for(let k=0;k<12;k++){const x=k+.5;h.push(sin(Math.PI*x)/(Math.PI*x)*pow(cos(Math.PI*x/25),2))}const s=2*h.reduce((a,b)=>a+b,0);return h.map(v=>v/s)})();
/* every call works on a quarter of a second. Nothing comes back until a part is finished, and null when there are no more */
function flow(name,from=0){const q=TUNES[name],next=desk(piece(q),from),H=24,n=SR/4,N=PART*4,old=[new Float32Array(H),new Float32Array(H)],lap=round_(LAP*SR*2),end=[0,1].map(()=>new Float32Array(lap));let k=0,over=false,y=null,i=0;
  return()=>{if(over)return null;const a=k?lap:0;if(!y)y=[0,1].map(()=>new Float32Array(a+PART*SR*2));const l=next(n);if(!l)over=true;else l.forEach((x,c)=>{const z=new Float32Array(H+n),o=y[c],at=a+i*n*2;z.set(old[c]);z.set(x,H);old[c]=z.slice(n);for(let j=0;j<n;j++){o[at+2*j]=z[j+12];let v=0;for(let m=0;m<12;m++)v+=HALF[m]*(z[j+12-m]+z[j+13+m]);o[at+2*j+1]=v}});
    if(++i<N&&!over)return;y.forEach((o,c)=>{if(k){o.set(end[c]);for(let j=0;j<lap;j++)o[j]*=(j+.5)/lap}end[c]=o.slice(o.length-lap);if(!over)for(let j=0;j<lap;j++)o[o.length-1-j]*=(j+.5)/lap});const o={k:k++,l:y,over};y=null;i=0;return o}}
/* what the page has to know about them before they start */
const about=()=>Object.entries(TUNES).map(([n,q])=>[n,{T:q.bars*q.beats*60/q.bpm,loop:q.loop!==undefined,rest:q.rest||[35,60],bar:q.beats*60/q.bpm}]);
