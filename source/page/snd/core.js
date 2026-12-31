/* ================= how everything sounds =================
   Nearly every sound is worked out from scratch when the page opens, on the side, so nothing has to wait for it. Only paper, cloth, leather and wood are recordings (rec/list.py).
   This part knows nothing about the game: it only makes sounds and gives them back as lists of numbers.
   S(name, how many versions, how loud, how it's made) puts one on the list. Loud is what it would measure on its own, in LUFS: the quietest are around -40, the loudest around -12.
   With several versions no two footsteps sound the same */
const SR=24000,TAU=Math.PI*2,{sin,cos,exp,pow,abs,min,max,floor,ceil,sqrt,tanh,random:_}=Math;
let sd=1;const R=()=>(sd=sd*16807%2147483647)/2147483647,rr=(a,b)=>a+(b-a)*R(),N=()=>R()*2-1,pick=l=>l[floor(R()*l.length)],lim=(v,a,b)=>v<a?a:v>b?b:v,mix=(a,b,t)=>a+(b-a)*t,smooth=t=>{t=lim(t,0,1);return t*t*(3-2*t)};
const round_=v=>floor(v+.5);
const SND_=[],S=(name,n,db,f,o={})=>SND_.push({name,n,db,f,o});
const buf=s=>new Float32Array(max(1,ceil(s*SR))),each=(x,f)=>{for(let i=0;i<x.length;i++)x[i]=f(i/SR,x[i],i);return x};
const add=(d,x,at=0,g=1)=>{let o=floor(at*SR);for(let i=0;i<x.length;i++,o++)if(o>=0&&o<d.length)d[o]+=x[i]*g;return d};
/* around the corner: what doesn't fit at the end goes on at the beginning. For loops */
const wrap=(d,x,at=0,g=1)=>{let o=floor(at*SR);const n=d.length;for(let i=0;i<x.length;i++,o++)d[(o%n+n)%n]+=x[i]*g;return d};
const noise=s=>each(buf(s),()=>N());
/* softer than white noise: less and less the higher it gets */
const pink=s=>{let a=0,b=0,c=0,d=0,e=0,f=0,g=0;return each(buf(s),()=>{const w=N();a=.99886*a+w*.0555179;b=.99332*b+w*.0750759;c=.969*c+w*.153852;d=.8665*d+w*.3104856;e=.55*e+w*.5329522;f=-.7616*f-w*.016898;const o=a+b+c+d+e+f+g+w*.5362;g=w*.115926;return o*.11})};
const brown=s=>{let a=0;return each(buf(s),()=>(a=a*.996+N()*.09))};
/* ---- filters. The usual ones: what's below a pitch, above it, or around it. loop: it goes through twice, so that the end fits to the beginning */
function coef(k,f,q,g=0){f=lim(f,10,SR*.48);const w=TAU*f/SR,c=cos(w),s=sin(w),a=s/(2*q),A=pow(10,g/40);let b0,b1,b2,a0,a1,a2;
  if(k==='lp'){b1=1-c;b0=b2=b1/2;a0=1+a;a1=-2*c;a2=1-a}else if(k==='hp'){b1=-(1+c);b0=b2=-b1/2;a0=1+a;a1=-2*c;a2=1-a}else if(k==='bp'){b0=a;b1=0;b2=-a;a0=1+a;a1=-2*c;a2=1-a}
  else if(k==='pk'){b0=1+a*A;b1=-2*c;b2=1-a*A;a0=1+a/A;a1=-2*c;a2=1-a/A}else{const t=2*sqrt(A)*a,u=k==='hs'?1:-1;/* shelves */b0=A*((A+1)+u*(A-1)*c+t);b1=-2*u*A*((A-1)+u*(A+1)*c);b2=A*((A+1)+u*(A-1)*c-t);a0=(A+1)-u*(A-1)*c+t;a1=2*u*((A-1)-u*(A+1)*c);a2=(A+1)-u*(A-1)*c-t}
  return[b0/a0,b1/a0,b2/a0,a1/a0,a2/a0]}
function fil(x,k,f,q=.7071,g=0,loop=false){const[b0,b1,b2,a1,a2]=coef(k,f,q,g);let p=0,r=0;for(let n=loop?2:1;n--;){const last=!n;for(let i=0;i<x.length;i++){const v=x[i],y=b0*v+p;p=b1*v-a1*y+r;r=b2*v-a2*y;if(last)x[i]=y}}return x}
const lp=(x,f,q,l)=>fil(x,'lp',f,q,0,l),hp=(x,f,q,l)=>fil(x,'hp',f,q,0,l),bp=(x,f,q=1,l)=>fil(x,'bp',f,q,0,l),pk=(x,f,g,q=1,l)=>fil(x,'pk',f,q,g,l),hs=(x,f,g,l)=>fil(x,'hs',f,.7,g,l),ls=(x,f,g,l)=>fil(x,'ls',f,.7,g,l);
/* one whose pitch moves. f(t) in Hz */
function sv(x,k,f,q=1,loop=false){let a=0,b=0,g=0,h=0,F=0;const d=1/q;for(let n=loop?2:1;n--;){const last=!n;for(let i=0;i<x.length;i++){if(!(i&15)){F=lim(typeof f==='function'?f(i/SR):f,10,SR*.45);g=Math.tan(Math.PI*F/SR);h=1/(1+g*(g+d))}
    const v0=x[i],v3=v0-b,v1=h*(a+g*v3),v2=b+g*v1;a=2*v1-a;b=2*v2-b;if(last)x[i]=k==='lp'?v2:k==='bp'?v1*d:v0-d*v1-v2}}return x}
/* ---- shapes. a: how long it comes up, d: how long until it's down to a third */
const ad=(t,a,d)=>t<0?0:t<a?smooth(t/a):exp(-(t-a)/d);
const amp=(x,f)=>each(x,(t,v)=>v*f(t));
/* a tone whose pitch moves: f(t) in Hz, g(t) how loud */
const tone=(s,f,g,wave=sin)=>{let p=0;const fix=typeof f==='number';return each(buf(s),t=>{p+=(fix?f:f(t))/SR;return wave(p*TAU)*g(t)})};
/* rounder than a saw: a few overtones, each one a bit softer */
const reed=(n,k)=>{const a=[];let m=0;for(let i=1;i<=n;i++){a.push(k(i));m+=abs(k(i))}return p=>{let v=0;for(let i=0;i<n;i++)if(a[i])v+=a[i]*sin(p*(i+1));return v/m}};
/* things that ring when you knock on them: [pitch, how loud, how long] */
const ring=(s,l,f0=1,d0=1,ph=0)=>{const x=buf(s);for(const[f,g,d]of l){if(f*f0>SR*.46)continue;const w=TAU*f*f0/SR,D=exp(-1/(d*d0*SR));let e=g,p=ph?R()*TAU:0;for(let i=0;i<x.length&&e>1e-5;i++){x[i]+=sin(p)*e;p+=w;e*=D}}return x};
/* a short burst of noise around one pitch */
const grain=(f,q,d,g=1)=>{const x=noise(d*5);bp(x,f,q);return amp(x,t=>g*ad(t,.0006,d))};
/* many of those. when(): where in the time each of them falls */
const crumbs=(s,n,when,f,d,q=1.4,loop)=>{const x=buf(s);for(let i=0;i<n;i++){const u=when(),g=grain(f(u),q,d(u),pow(R(),1.7));(loop?wrap:add)(x,g,u*s)}return x};
/* one bubble in water, the way they really sound: r is its size in millimetres. Small ones are high and short */
const bubble=(r,rise=.1,g=1)=>{const m=r/1000,f=3/m,d=.13/m+.0072*pow(m,-1.5),x=buf(min(.5,6/d));let p=0;return each(x,t=>{p+=f*(1+rise*d*t)/SR;return sin(p*TAU)*exp(-d*t)*min(1,t*f*.8)*g})};
const soft=(x,k=1.5)=>each(x,(t,v)=>tanh(v*k)/k);
/* no click at either end */
const ends=(x,a=.002,b=.012)=>{const n=x.length,A=max(1,a*SR|0),B=max(1,b*SR|0);for(let i=0;i<A&&i<n;i++)x[i]*=i/A;for(let i=0;i<B&&i<n;i++)x[n-1-i]*=i/B;return x};
/* quiet at the end: cut off what nobody hears */
const trim=x=>{let n=x.length,m=0;for(let i=0;i<n;i++)m=max(m,abs(x[i]));const e=m*.0012;while(n>200&&abs(x[n-1])<e)n--;return x.subarray(0,min(x.length,n+240)).slice()};
/* how loud it is to an ear: the measure that radio stations use, over the loudest 0.4 seconds */
function loud(l){let w=0;const H=floor(.4*SR),n=l[0].length,sum=new Float64Array(n+1);for(const c of l){const x=c.slice();fil(x,'hs',1500,.7071,4);fil(x,'hp',38,.5);for(let i=0;i<n;i++)sum[i+1]+=x[i]*x[i]}
  for(let i=1;i<=n;i++)sum[i]+=sum[i-1];for(let i=0;i<=max(0,n-H);i+=480)w=max(w,(sum[min(n,i+H)]-sum[i])/H);return-.691+10*Math.log10(w+1e-12)}
/* what comes out: one list, or two for left and right. rate: how many numbers a second */
/* a note that can be held: MORE says from where on it goes round, and how high it really is */
let MORE=null;
/* the speaker of a phone is all treble: whatever hisses, sizzles or crackles gets harsh on it. So these get softer from a certain pitch on, and above another there's nothing left. [who, from where (Hz), how much (dB), where it ends (Hz)] */
const TAME=[[/^room\./,1500,-6,3200],[/^(snake\.|goose\.hiss|rise\.(snake|fire)|gasp|sigh|hit\.snake)/,1300,-9,2500],[/^(imp|brute|hexer|boss|dark|knife|cherub|fallen)\./,1700,-6,3200],[/^(leaves|lake)$/,1500,-7,2600],[/^(rise|hit|shot|shock|crack|sting|burst|burnup|torch|splash|oar|flap|sled|scrape|clap|brew|fire\.|spider\.|storm\.|purr|frost|slash|stun|step\.water)/,1900,-6,3600]];
const tame=(name,x,loop)=>{const q=TAME.find(q=>q[0].test(name));if(!q)return x;fil(x,'hs',q[1],.7,q[2],loop);return fil(x,'lp',q[3],.6,0,loop)};
function make(name,i){const q=SND_.find(q=>q.name===name);MORE=null;let h=7;for(const c of name)h=(h*31+c.charCodeAt(0))%2147483000;sd=1+(h*97+i*7919)%2147483000;for(let k=0;k<5;k++)R();
  let l=q.f(i);if(l instanceof Float32Array)l=[l];if(!q.o.loop)l=l.length>1?l:[trim(l[0])];for(const x of l){/* what's below that, nobody hears. It only takes up room */if(!q.o.held)fil(x,'hp',45,.6,0,!!q.o.loop);tame(name,x,!!q.o.loop);if(!q.o.loop)ends(x,q.o.a===undefined?.0015:q.o.a,q.o.b===undefined?.012:q.o.b)}
  const g=pow(10,(q.db-loud(l))/20);let m=0;for(const x of l)for(let j=0;j<x.length;j++){x[j]*=g;m=max(m,abs(x[j]))}/* the very tips of a short, hard one are rounded off */if(m>.7)for(const x of l)for(let j=0;j<x.length;j++)x[j]=.7*tanh(x[j]/.7);return l}
