<script type="text/plain" id="snd-src">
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
const TAME=[[/^room\./,1500,-6,3200],[/^(snake\.|goose\.hiss|rise\.(snake|fire)|gasp|sigh|hit\.snake)/,1300,-9,2500],[/^(imp|brute|hexer|boss|dark|knife|cherub|fallen)\./,1700,-6,3200],[/^(leaves|lake|rustle)$/,1500,-7,2600],[/^(rise|hit|shot|shock|crack|sting|burst|burnup|torch|splash|oar|flap|sled|scrape|clap|brew|fire\.|spider\.|storm\.|purr|frost|slash|stun|step\.water)/,1900,-6,3600]];
const tame=(name,x,loop)=>{const q=TAME.find(q=>q[0].test(name));if(!q)return x;fil(x,'hs',q[1],.7,q[2],loop);return fil(x,'lp',q[3],.6,0,loop)};
function make(name,i){const q=SND_.find(q=>q.name===name);MORE=null;let h=7;for(const c of name)h=(h*31+c.charCodeAt(0))%2147483000;sd=1+(h*97+i*7919)%2147483000;for(let k=0;k<5;k++)R();
  let l=q.f(i);if(l instanceof Float32Array)l=[l];if(!q.o.loop)l=l.length>1?l:[trim(l[0])];for(const x of l){/* what's below that, nobody hears. It only takes up room */if(!q.o.held)fil(x,'hp',45,.6,0,!!q.o.loop);tame(name,x,!!q.o.loop);if(!q.o.loop)ends(x,q.o.a===undefined?.0015:q.o.a,q.o.b===undefined?.012:q.o.b)}
  const g=pow(10,(q.db-loud(l))/20);let m=0;for(const x of l)for(let j=0;j<x.length;j++){x[j]*=g;m=max(m,abs(x[j]))}/* the very tips of a short, hard one are rounded off */if(m>.7)for(const x of l)for(let j=0;j<x.length;j++)x[j]=.7*tanh(x[j]/.7);return l}
/* Paper, cloth, leather and wood aren't in here: those are recordings, see rec/list.py */
/* ================= footsteps =================
   A step is two small things: the heel comes down, and a moment later the rest of the foot. What it comes down on does the rest.
   They're played all the time, so none of them has anything sharp in it: no hard click, not much above 4000 Hz, and six of each so they never repeat */
const thud=(f,d,g=1)=>tone(d*5,t=>f*(1+.9*exp(-t/.012)),t=>g*ad(t,.003,d));
/* a bigger one, with something in the middle, so the small speaker of a phone has something to play too */
const thump=(f,d,g=1,m=.5)=>add(thud(f,d,g),ring(d*5,[[f*2.3,.9*m,d*.60],[f*3.7,.75*m,d*.42],[f*5.6,.5*m,d*.28]],1,1,1),.001,g);
const heel=(x,at,g,f=88)=>add(x,thud(f*rr(.92,1.08),rr(.026,.034)),at,g);
/* the second half of the step */
const toe=()=>rr(.062,.088);
S('step.grass',6,-33.5,()=>{const x=buf(.30),T=toe();for(const[t,g]of[[0,1],[T,.62]]){const n=noise(.16);sv(n,'bp',u=>mix(2900,1500,min(1,u/.10))*rr(.96,1.04),.9);lp(n,3500);amp(n,u=>g*ad(u,.016,.030)*(.72+.28*sin(u*rr(170,230)+R()*6)));add(x,n,t,.9)}
  /* single blades */add(x,crumbs(.20,14,()=>pow(R(),1.3),()=>rr(1700,3600),()=>rr(.0025,.007),1.6),0,.75);heel(x,.002,.34,82);heel(x,T,.16,96);return lp(x,4200)});
/* something moves in the bushes: twice, and then it's out */
S('rustle',3,-27,()=>{const x=buf(1.08);for(const[a,l,g]of[[0,.34,1],[.31,.25,.55],[.57,.42,.9]])add(x,crumbs(l,36,()=>pow(R(),1.25),u=>rr(650,2500)*(1-.15*u),()=>rr(.004,.014),1.0),a,g);const w=pink(1.08);bp(w,850,.6);add(x,amp(w,t=>.11*(ad(t,.08,.15)+.6*ad(t-.33,.06,.12)+.9*ad(t-.60,.08,.2))),0,1);return x});
/* milk, and most of it goes next to the cup */
S('pour',2,-31,()=>{const x=buf(1.3);for(let i=0;i<34;i++){const t=.05+1.05*R();add(x,bubble(rr(2.2,5.5),.15,.5+.5*R()),t,.55)}const w=pink(1.3);bp(w,1100,.8);add(x,amp(w,t=>.05*smooth(t/.1)*(1-smooth((t-.95)/.3))),0,1);return x});
S('step.leaves',7,-34,()=>{const x=buf(.34),T=toe();add(x,crumbs(.26,30,()=>pow(R(),1.55),u=>rr(1100,3900)*(1-.2*u),()=>rr(.003,.012),1.1),0,1.1);add(x,crumbs(.15,16,()=>pow(R(),1.2),()=>rr(900,3100),()=>rr(.003,.010),1.2),T,.8);
  const n=noise(.2);bp(n,1900,.7);amp(n,u=>.30*ad(u,.010,.045));add(x,n);heel(x,.002,.30,84);heel(x,T,.14,92);return lp(x,4600)});
S('step.dirt',6,-33,()=>{const x=buf(.24),T=toe();for(const[t,g]of[[0,1],[T,.5]]){const n=noise(.12);lp(n,rr(900,1200),.8);hp(n,220);amp(n,u=>g*ad(u,.004,.020));add(x,n,t,1.7);heel(x,t+.001,g*.40,rr(96,112))}add(x,crumbs(.13,9,()=>pow(R(),1.3),()=>rr(1500,3000),()=>rr(.0015,.004),1.4),.004,.42);return lp(x,3600)});
/* two small notes in the stone, short and dull */
S('step.stone',6,-35.5,()=>{const x=buf(.22),T=toe(),k=rr(.90,1.10);for(const[t,g,q]of[[0,1,1],[T,.46,1.16]]){const n=noise(.07);bp(n,1050*k*q,.8);amp(n,u=>g*ad(u,.0045,.0095));add(x,n,t,1.15);add(x,ring(.10,[[560*k*q,.30,.011],[905*k*q,.24,.008],[1480*k*q,.13,.006]],1,1,1),t+.0008,g);heel(x,t,g*.24,rr(110,126))}
  const s=noise(.09);bp(s,2300,.9);amp(s,u=>.075*ad(u,.022,.020));add(x,s,.018);return lp(x,3900)});
/* boards with nothing under them */
S('step.wood',6,-34,()=>{const x=buf(.34),T=toe(),k=rr(.90,1.10);for(const[t,g,q]of[[0,1,1],[T,.5,1.09]]){add(x,ring(.30,[[132*k*q,.34,.040],[214*k*q,.44,.034],[338*k*q,.50,.026],[512*k*q,.40,.018],[790*k*q,.20,.010]],1,1,1),t,g);const n=noise(.05);bp(n,900*k,.9);amp(n,u=>g*ad(u,.002,.008));add(x,n,t,.95)}return lp(ends(x,.002),3000)});
S('step.rug',5,-35.5,()=>{const x=buf(.24),T=toe();for(const[t,g]of[[0,1],[T,.5]]){const n=noise(.12);lp(n,rr(420,560),.8);amp(n,u=>g*ad(u,.010,.026));add(x,n,t,1.6);heel(x,t,g*.30,98)}return x});
/* it sticks to the foot, and lets go again */
S('step.mud',6,-33.5,()=>{const x=buf(.36),T=toe()+.03;heel(x,0,.5,84);const n=noise(.16);sv(n,'bp',u=>mix(950,330,min(1,u/.07)),2.2);amp(n,u=>ad(u,.008,.030));add(x,n,0,1.1);const m=noise(.18);sv(m,'bp',u=>mix(380,1250,smooth(u/.085)),3.6);amp(m,u=>.55*smooth(u/.07)*(u<.085?1:exp(-(u-.085)/.012)));add(x,m,T);
  for(let i=0;i<3;i++)add(x,bubble(rr(3.2,6.5),.14),T+rr(.05,.13),rr(.10,.24));return lp(x,3400)});
S('step.water',6,-33,()=>{const x=buf(.42),n=noise(.26);sv(n,'bp',u=>mix(2600,1100,min(1,u/.12)),.8);amp(n,u=>.8*ad(u,.010,.045));add(x,n);for(let i=0;i<16;i++)add(x,bubble(rr(1.3,5.2),.12),.02+.26*pow(R(),1.4),rr(.05,.24));heel(x,.001,.30,90);return lp(x,4600)});
/* fine and dry, like flour with crumbs in it */
S('step.ash',6,-34,()=>{const x=buf(.28),T=toe();for(const[t,g]of[[0,1],[T,.6]]){const n=noise(.14);lp(n,1700,.7);hp(n,260);amp(n,u=>g*ad(u,.012,.032));add(x,n,t)}add(x,crumbs(.18,22,()=>pow(R(),1.2),()=>rr(900,2600),()=>rr(.0015,.004),1.5),0,.5);heel(x,.002,.32,80);return lp(x,3200)});
/* the same feet, somebody else's: only used for people further away */
S('step.soft',4,-38,()=>{const x=buf(.16),n=noise(.1);lp(n,1100,.8);amp(n,u=>ad(u,.005,.020));add(x,n,0,1.3);heel(x,.001,.30,108);return x});
/* The Bear */
S('step.heavy',4,-24,()=>{const x=buf(.55);add(x,thump(60,.066,1,.55),0,.9);add(x,thud(112,.045),.004,.5);const n=noise(.3);lp(n,820,.7);amp(n,u=>ad(u,.008,.055));add(x,n,0,1.7);add(x,crumbs(.3,26,()=>pow(R(),1.4),()=>rr(500,1900),()=>rr(.003,.010),1.2),.01,.55);return x});
/* ---- small things in her hands ---- */
/* a soft mallet on wood: it comes up gently, and there's hardly anything above the note itself */
const mallet=(s,f,d)=>ends(lp(add(ring(s,[[f,.5,d],[f*2,.10,d*.5]]),ring(.06,[[f*3.9,.035,.012]]),0,1),2200),.009,.03);
/* something tapped: a small wooden sound, soft like a fingertip */
S('tap',4,-32,()=>{const k=rr(.97,1.04),x=ring(.12,[[520*k,.55,.014],[780*k,.26,.010],[1290*k,.10,.006]]);return ends(add(x,thud(170,.010),0,.35),.0025)});
/* an answer that pops in, and the one she picks */
S('pop',4,-34,()=>{const k=rr(.96,1.05);return tone(.09,t=>k*(430+520*smooth(t/.035)),t=>ad(t,.004,.016))});
S('pick.yes',2,-33,i=>{const x=buf(.45),k=i?1.0595:1;add(x,mallet(.3,392*k,.06),0,.8);add(x,mallet(.36,587.3*k,.075),.085,.6);return x});
S('pick.no',2,-33,i=>{const x=buf(.45),k=i?1.0595:1;add(x,mallet(.3,440*k,.05),0,.7);add(x,mallet(.36,349.2*k,.07),.095,.7);return x});
S('deny',2,-30,()=>{const x=buf(.24);add(x,ring(.2,[[392,.6,.030],[588,.2,.018],[196,.3,.030]]),0);add(x,ring(.2,[[311,.6,.036],[466,.2,.020],[155,.3,.034]]),.085,.9);return ends(x,.003)});
/* ---- picking things ---- */
/* what you can use glimmers, and it goes into the bag */
S('glint',5,-40,i=>{const f=[659.3,784,880,987.8,1174.7][i];return ends(lp(ring(.6,[[f,.5,.12],[f*2,.06,.05]]),2400),.012)});
S('got',5,-35,i=>{const f=[349.2,392,440,493.9,587.3][i],x=buf(.5);add(x,mallet(.34,f,.075),0,.8);add(x,mallet(.40,f*1.5,.085),.095,.42);return x});
S('allgot',1,-32,()=>{const x=buf(1.2);[349.2,440,523.3,698.5].forEach((f,i)=>add(x,mallet(.8,f,.15),i*.105,[.8,.7,.62,.55][i]));return x});
/* ---- what people do all day ---- */
S('clink',4,-32,()=>{const x=buf(.5),k=rr(.94,1.08);add(x,ring(.3,[[1240*k,.4,.035],[2090*k,.2,.024],[2870*k,.07,.014]],1,1,1));add(x,ring(.2,[[1390*k,.3,.028],[2310*k,.12,.018]],1,1,1),rr(.05,.09),.6);add(x,thump(210,.012,1,.8),0,.5);return lp(ends(x,.002),3800)});
S('scrape',3,-31,()=>{const x=noise(.6);sv(x,'bp',t=>620+420*sin(min(1,t/.55)*Math.PI),1.2);amp(x,t=>pow(sin(min(1,t/.55)*Math.PI),.9)*(.7+.3*sin(t*190)));add(x,ring(.2,[[260,.5,.03],[430,.3,.02]],1,1,1),.42,.3);return lp(x,2600)});
/* somebody claps: soft hands */
S('clap',4,-31,()=>{const k=rr(.9,1.12),x=noise(.12);bp(x,1150*k,1);amp(x,t=>ad(t,.0015,.012)+.4*ad(t-.011,.0015,.018));return lp(x,3200)});
/* oars, and the boat that bumps into the dock */
S('oar',4,-30,()=>{const x=buf(1.1);for(let i=0;i<22;i++)add(x,bubble(rr(1.8,8),.12,rr(.08,.34)),.05+.55*pow(R(),1.3));const n=noise(.7);sv(n,'bp',t=>mix(700,1300,sin(min(1,t/.6)*Math.PI)),.8);amp(n,t=>.8*pow(sin(min(1,t/.62)*Math.PI),1.5));add(x,n);add(x,ring(.2,[[170,.5,.03],[282,.4,.024],[460,.2,.016]],1,1,1),.02,.35);return lp(x,3200)});
S('bump',2,-26,()=>{const x=buf(.8);add(x,thump(84,.06,1,.9),0,.8);add(x,ring(.4,[[142,.6,.05],[236,.5,.04],[388,.3,.028]],1,1,1),0,.7);for(let i=0;i<10;i++)add(x,bubble(rr(2,8),.12,rr(.08,.25)),.05+.5*R());return lp(x,2400)});
/* ================= the world around her =================
   The loops go round without a seam. Everything in them is made of the same few things water, wind and fire really are made of: thousands of bubbles, moving air, and small things that burst */
/* slow and irregular, but back where it started after s seconds. Between 0 and 1 */
const drift=(s,ks)=>{const q=ks.map(k=>[k,R()*TAU,rr(.6,1)]);let m=0;for(const[,,a]of q)m+=a;return t=>{let v=0;for(const[k,p,a]of q)v+=a*sin(t/s*TAU*k+p);return.5+.5*v/m}};
S('wind',1,-34,()=>{const T=9,x=pink(T),a=drift(T,[1,2,3,5]),b=drift(T,[1,3,4,7]);sv(x,'bp',t=>210+430*pow(a(t),1.6),.55,true);const y=pink(T);sv(y,'bp',t=>620+620*b(t),1.5,true);for(let i=0;i<x.length;i++){const t=i/SR;x[i]=x[i]*(.30+.70*a(t))+y[i]*.22*pow(b(t),2)}return lp(x,1900,.7,true)},{loop:1});
/* leaves in the wind. It comes and goes with it */
S('leaves',1,-40,()=>{const T=9,x=noise(T),a=drift(T,[1,2,4,7]);bp(x,2500,.6,true);const g=drift(T,[23,31,47]);each(x,(t,v)=>v*(.10+.90*pow(a(t),2.2))*(.55+.45*g(t)));const n=170;for(let i=0;i<n;i++){const u=R();wrap(x,grain(rr(1500,3900),1.5,rr(.003,.010),pow(R(),1.8)*.75*pow(a(u*T),1.5)),u*T)}return lp(x,4800,.7,true)},{loop:1});
/* a brook: a few hundred bubbles every second, most of them tiny */
const brook=(T,n,r0,r1,k,hiss,hf)=>{const x=buf(T);for(let i=0;i<n*T;i++){const r=r0*pow(r1/r0,pow(R(),k));wrap(x,bubble(r,.1*rr(.4,1.7),rr(.15,1)*pow(r/3,.7)),R()*T)}const h=pink(T),d=drift(T,[2,3,5,9]);bp(h,hf,.6,true);each(h,(t,v)=>v*(.7+.3*d(t)));return add(x,h,0,hiss)};
S('stream',1,-38,()=>{const x=brook(8,230,1.1,7.5,.9,.55,900);hp(x,200,.7,true);return lp(x,4200,.7,true)},{loop:1});
S('falls',1,-32,()=>{const T=8,x=pink(T),d=drift(T,[1,3,5,8]);fil(x,'hs',2600,.7,-7,true);each(x,(t,v)=>v*(.86+.14*d(t)));const r=brown(T);lp(r,170,.7,true);add(x,r,0,.55);add(x,brook(T,120,1.6,9,.8,0,800),0,.35);hp(x,70,.7,true);return lp(x,4600,.7,true)},{loop:1});
/* small waves on the shore */
S('lake',1,-38,()=>{const T=10,x=buf(T);for(const[at,g]of[[.4,1],[3.1,.7],[5.2,.95],[7.9,.75]]){const n=noise(3);sv(n,'bp',t=>380+720*sin(min(1,t/2.2)*Math.PI),.7);amp(n,t=>g*pow(sin(min(1,t/2.4)*Math.PI),2.2));wrap(x,n,at,1);for(let i=0;i<26;i++)wrap(x,bubble(rr(1.8,7),.1,rr(.05,.24)*g),at+.7+1.5*R())}return lp(x,3000,.7,true)},{loop:1});
/* fire: a soft breath underneath, and wood that crackles, a little at a time */
S('fire',1,-31,()=>{const T=8,x=pink(T),d=drift(T,[2,3,7,11]),e=drift(T,[1,2,3]);bp(x,340,.6,true);each(x,(t,v)=>v*(.45+.55*d(t))*.62);let t=0;while(t<T){t+=-Math.log(R()+1e-6)*.060/(.35+1.3*pow(e(t%T),2));/* the loud ones come from ears.js, or you'd hear that it goes round */wrap(x,grain(rr(900,3200),1.2,rr(.0010,.0042),pow(R(),2)*.62),t)}return lp(x,4200,.7,true)},{loop:1});
/* the pot at home. Thick, and in no hurry */
S('pot',1,-32,()=>{const T=8,x=buf(T);for(let i=0;i<58;i++){const r=4.2+13*pow(R(),1.7);wrap(x,bubble(r,.30,rr(.35,1)),R()*T);if(R()<.4)wrap(x,bubble(r*.55,.2,rr(.12,.3)),R()*T)}const n=pink(T),d=drift(T,[2,5,9]);bp(n,520,.8,true);each(n,(t,v)=>v*(.4+.6*d(t)));add(x,n,0,.34);return lp(x,2600,.7,true)},{loop:1});
/* stirring it: round and round, with the spoon along the side */
S('stir',1,-31,()=>{const T=2.4,x=noise(T);sv(x,'bp',t=>430+260*sin(t/T*TAU*2),1.3,true);each(x,(t,v)=>v*(.62+.38*sin(t/T*TAU*2-.6)));for(let i=0;i<26;i++)wrap(x,bubble(rr(5,13),.22,rr(.10,.42)),R()*T);for(const a of[.35,1.55]){const w=noise(.34);bp(w,760,2.6);amp(w,t=>.55*pow(sin(min(1,t/.32)*Math.PI),1.4));wrap(x,w,a)}return lp(x,2600,.7,true)},{loop:1});
S('crickets',1,-46,()=>{const T=6.4,x=buf(T);for(const[f,d,n,g,o]of[[2480,.0375,3,1,0],[2260,.041,4,.6,.27]]){const m=round_(T/(o?.80:.64));for(let k=0;k<m;k++){const a=k*T/m+o+rr(-.02,.02);if(R()<.14)continue;for(let i=0;i<n;i++)wrap(x,tone(d*.9,t=>f*(1-.02*t/d),t=>g*pow(sin(min(1,t/(d*.9))*Math.PI),1.2)*(.6+.4*i/n)),a+i*d)}}return x},{loop:1});

/* where something has gone wild: the air itself is uneasy. Hardly there, only when you're close */
S('dread',1,-36,()=>{const T=8,x=pink(T),a=drift(T,[1,2,3]),b=drift(T,[2,3,5]);sv(x,'bp',t=>300+520*a(t),3.2,true);const y=pink(T);sv(y,'bp',t=>820+620*b(t),5,true);for(let i=0;i<x.length;i++){const t=i/SR;x[i]=x[i]*(.5+.5*b(t))+y[i]*.8*pow(a(t),2)}for(const[f,g]of[[73.5,.16],[110,.12],[116.5,.08]]){const k=round_(f*T)/T,q=drift(T,[1,2]);each(x,(t,v)=>v+g*.35*sin(t*k*TAU)*q(t))}return lp(x,1800,.7,true)},{loop:1});
/* a big stone room with nobody saying a word */
S('hall',1,-41,()=>{const T=5,x=brown(T),a=drift(T,[1,2,3]);bp(x,150,.5,true);each(x,(t,v)=>v*(.7+.3*a(t)));const n=pink(T);bp(n,620,.6,true);add(x,n,0,.35);return lp(x,1100,.7,true)},{loop:1});
/* the sled behind the Bear */
S('sled',1,-31,()=>{const T=3.2,x=noise(T),d=drift(T,[3,5,8,13]);bp(x,760,.6,true);each(x,(t,v)=>v*(.6+.4*d(t)));for(let i=0;i<60;i++)wrap(x,grain(rr(500,1700),1.1,rr(.003,.010),pow(R(),1.6)),R()*T);for(let i=0;i<7;i++)wrap(x,ring(.2,[[rr(150,175),.6,.03],[rr(260,290),.4,.022],[rr(430,470),.2,.014]],1,1,1),R()*T,.5);return lp(x,2600,.7,true)},{loop:1});
/* ---- single things ---- */
S('splash',4,-26,()=>{const x=buf(.8),n=noise(.6);sv(n,'bp',u=>mix(2100,700,min(1,u/.3)),.7);amp(n,u=>ad(u,.012,.085));add(x,n,0,1);for(let i=0;i<34;i++)add(x,bubble(rr(1.5,7),.12,rr(.08,.34)),.03+.6*pow(R(),1.5));return lp(x,4400)});
/* something drops into the pot */
S('plop',6,-24,i=>{const x=buf(.7),r=[11,9.5,8.4,12.5,7.6,10.2][i];add(x,bubble(r,.55,1),.030);add(x,bubble(r*.52,.4,.45),.085);add(x,bubble(r*.36,.35,.22),.15);const n=noise(.2);sv(n,'bp',u=>mix(1500,600,u/.1),.8);amp(n,u=>ad(u,.004,.022));add(x,n,0,.42);for(let k=0;k<7;k++)add(x,bubble(rr(2,5),.12,rr(.05,.16)),.06+.35*R());return lp(x,3600)});
S('blub',5,-31,()=>{const x=buf(.4),r=rr(9,18);add(x,bubble(r,.38,1),0);if(R()<.5)add(x,bubble(r*.6,.3,.4),rr(.05,.10));return x});
/* a loud pop, and the sparks that follow */
S('crack',4,-28,()=>{const x=buf(.4);add(x,grain(rr(700,1100),.8,.010,1));add(x,thud(150,.018),0,.5);for(let i=0;i<9;i++)add(x,grain(rr(1400,3200),1.3,rr(.001,.004),pow(R(),1.5)*.6),.02+.28*pow(R(),1.4));return lp(x,3800)});
/* the bell in the tower. A long way up, and it hums for a while */
S('bell',1,-21,()=>{const f=262,x=ring(6.5,[[f*.5,.30,2.4],[f*.503,.12,2.2],[f,.50,1.9],[f*1.004,.24,1.8],[f*1.19,.46,1.4],[f*1.5,.26,1.0],[f*2,.72,1.25],[f*2.51,.26,.60],[f*2.66,.24,.55],[f*3.01,.30,.50],[f*4.03,.14,.28],[f*5.2,.06,.14]],1,1,1),n=noise(.06);bp(n,1100,.8);amp(n,u=>ad(u,.002,.012));add(x,n,0,.35);return lp(ends(x,.004,.6),3000)},{b:.8});
/* ---- birds and what sings at night. All of it from a little way off ---- */
const whistle=(l,vib=0)=>{let T=0;for(const[a,d]of l)T=max(T,a+d);const x=buf(T+.05);for(const[a,d,f0,f1,g=1,bend=0]of l)add(x,tone(d,t=>{const u=t/d;return mix(f0,f1,u)*(1+bend*sin(u*Math.PI)+vib*sin(t*TAU*28))},t=>g*pow(sin(min(1,t/d)*Math.PI),.75)),a);return x};
S('bird.robin',6,-36,()=>{const l=[];let t=0,f=rr(2300,2900);for(let i=0,n=3+floor(R()*3);i<n;i++){const d=rr(.07,.17);f=lim(f*rr(.80,1.26),2000,3700);l.push([t,d,f*rr(.9,1.1),f*rr(.9,1.12),rr(.6,1),rr(-.12,.14)]);t+=d+rr(.015,.07)}return lp(whistle(l,.012),4600)});
S('bird.tit',3,-37,()=>{const k=rr(.95,1.05);return whistle([[0,.27,3050*k,2990*k,1],[.36,.32,2560*k,2520*k,.85]])});
S('bird.sparrow',4,-37,()=>{const l=[];let t=0;for(let i=0,n=2+floor(R()*4);i<n;i++){const f=rr(2700,3300);l.push([t,rr(.045,.07),f*1.16,f*.86,rr(.6,1),.10]);t+=rr(.13,.24)}return lp(whistle(l),4600)});
S('bird.trill',3,-39,()=>{const l=[],f=rr(2500,3100),n=9+floor(R()*6);for(let i=0;i<n;i++)l.push([i*.062,.045,f*1.08,f*.92,sin((i+.8)/(n+.6)*Math.PI),0]);return whistle(l)});
S('bird.dove',2,-35,()=>{const k=rr(.96,1.04),x=buf(2.5);for(const[a,d,f,g]of[[0,.24,430,.55],[.34,.52,505,1],[.98,.44,470,.8],[1.60,.20,440,.6],[1.92,.32,450,.6]]){const q=tone(d,t=>f*k*(1+.05*sin(t/d*Math.PI)),t=>g*pow(sin(min(1,t/d)*Math.PI),.8),p=>sin(p)+.14*sin(2*p)+.05*sin(3*p)),n=noise(d);bp(n,f*1.6,1.2);amp(n,t=>.05*g*sin(min(1,t/d)*Math.PI));add(x,q,a);add(x,n,a)}return lp(x,1500)});
S('bird.pecker',2,-38,()=>{const x=buf(1.2),n=13;for(let i=0;i<n;i++)add(x,ring(.10,[[620,.5,.012],[1010,.35,.008],[1640,.12,.005]],1,1,1),i*.052*(1-.006*i),(.6+.4*sin(i/n*3.1))*(1-.35*i/n));return lp(x,2300)});
S('owl',2,-34,()=>{const k=rr(.95,1.04),x=buf(2.6);for(const[a,d,f,g]of[[0,.34,342,.9],[.62,.14,350,.55],[.86,.15,350,.6],[1.12,.72,336,1]]){add(x,tone(d,t=>f*k*(1-.05*pow(t/d,2)+.012*sin(t*TAU*6)),t=>g*pow(sin(min(1,t/d)*Math.PI),.7),p=>sin(p)+.10*sin(2*p)+.04*sin(3*p)),a);const n=noise(d);bp(n,f*2,1);amp(n,t=>.05*g*sin(min(1,t/d)*Math.PI));add(x,n,a)}return lp(x,1300)});
/* ---- how the place around her answers: the woods, a room full of wood and books, a cellar, a church ---- */
const answer=(T,d,f,early,start)=>{const l=[];for(let c=0;c<2;c++){const x=buf(T);const n=noise(T);each(n,(t,v)=>t<start?0:v*exp(-(t-start)/d)*min(1,(t-start)/.012));/* the high ones are gone sooner */const h=n.slice();lp(h,f,.6);const m=n.slice();sv(m,'lp',t=>mix(f*2.2,f*.5,min(1,t/(T*.6))),.7);add(x,h,0,.6);add(x,m,0,.55);for(const[t,g]of early)add(x,grain(rr(700,1500),.6,.0022,g*(R()<.5?-1:1)),t*rr(.92,1.08));hp(x,170);l.push(x)}return l};
S('room.out',1,-20,()=>answer(1.5,.26,1500,[[.019,.3],[.034,.24],[.052,.2],[.083,.14]],.030));
S('room.wood',1,-20,()=>answer(.6,.095,2100,[[.006,.8],[.011,.6],[.017,.5],[.026,.35]],.008));
S('room.stone',1,-20,()=>answer(1.1,.22,1500,[[.007,.7],[.013,.6],[.022,.5],[.036,.3]],.012));
S('room.church',1,-20,()=>answer(3.2,.72,1900,[[.017,.5],[.029,.45],[.041,.4],[.058,.3],[.079,.2]],.026));
/* ================= her magic, and what the devils do =================
   Hers is dark and wide: air that's torn, something heavy underneath, and a glow that hums instead of ringing. Theirs each sound like what they are.
   Nothing here is sharp either: the big ones are big because they're low and wide, not because they're loud */
/* air that is pushed aside: comes up over the first part (up), then it's gone */
const swoosh=(s,f0,f1,q,up=.4,g=1)=>{const x=noise(s*1.9);sv(x,'bp',t=>f0*pow(f1/f0,min(1,t/s)),q);return amp(x,t=>g*(t<s*up?pow(t/(s*up),1.7):exp(-(t-s*up)/(s*.26))))};
/* a small glass, and a harp string */
const glass=(f,g=1,d=.5)=>ring(d*5,[[f,g,d],[f*2.004,g*.26,d*.55],[f*3.01,g*.12,d*.32],[f*4.7,g*.04,d*.16]]);
const harp=(f,g=1,d=.7)=>{const x=ring(d*5,[[f,g,d],[f*2,g*.42,d*.62],[f*3,g*.22,d*.42],[f*4,g*.11,d*.30],[f*5,g*.06,d*.2]]);return add(ends(x,.003),grain(f*2.5,1.2,.004,g*.35))};
/* notes: A3 is 0 */
const nt=n=>220*pow(2,n/12);
const chord=(l,make,gap=0,g=1)=>{let T=0;const a=l.map((n,i)=>{const x=make(nt(n),g);T=max(T,x.length/SR+i*gap);return x});const x=buf(T);a.forEach((y,i)=>add(x,y,i*gap));return x};
/* ---- what her magic is made of ---- */
const ct=c=>pow(2,c/1200);
/* a lot of air, further down than a swoosh */
const rush=(s,f0,f1,q=.9,k=.35,g=1)=>{const x=pink(s*2.1);sv(x,'bp',t=>f0*pow(f1/f0,min(1,t/s)),q);return amp(x,t=>2.6*g*(t<s*k?pow(t/(s*k),1.8):exp(-(t-s*k)/(s*.30))))};
/* something very big, far down */
const whoomp=(f,d,g=1)=>{const x=tone(d*6,t=>f*(1+1.5*exp(-t/.030)),t=>g*ad(t,.004,d),p=>sin(p)+.40*sin(2*p)+.22*sin(3*p)+.10*sin(5*p)),n=noise(d*3);sv(n,'lp',t=>mix(1500,180,smooth(t/(d*1.2))),.7);amp(n,t=>.8*g*ad(t,.003,d*.42));return add(x,n)};
/* a glow: some voices on almost the same notes. It comes slowly and hangs in the air. a: how long it takes to come, d: how long it stays */
const glow=(T,l,g,a,d,cut=1500)=>{const x=buf(T);for(const n of l)for(const c of[-8,7]){const f=nt(n)*ct(c),v=rr(3.5,6.5),p=R()*TAU;add(x,tone(T,t=>f*(1+.004*sin(t*TAU*v+p)),t=>g*(t<a?smooth(t/a):exp(-(t-a)/d)),reed(6,i=>1/pow(i,1.2))),0,.5)}return lp(x,cut)};
/* ---- her spells ----
   Every version has a note of its own, so no two casts in a row sound alike. Minor, and low */
const up=(l,i)=>pow(2,l[i%l.length]/12);
S('bolt',9,-23,i=>{const x=buf(.75),n=[5,0,7,3,10,-2,2,8,-4][i],k=pow(2,n/24)*rr(.99,1.01),w=i%3;add(x,rush(rr(.12,.17),w===1?420:820,w===1?1500:520,1.0,rr(.25,.40)),0,1.1);/* a fall, a hop and a fall, or a longer fall */const f=[t=>430-250*smooth(t/.10),t=>250+190*smooth(t/.05)-260*smooth((t-.05)/.12),t=>520-360*smooth(t/.07)][w];add(x,tone(.26,t=>k*f(t),t=>ad(t,.004,.055),reed(6,i=>1/i)),.008,.62);add(x,whoomp(92*pow(k,.5),.030,.5),.004);add(x,glow(.6,[n-7,n],.10,.03,.13,1300),.03);return lp(x,3000)});
S('bolt.hit',7,-21.5,i=>{const x=buf(.9),k=rr(.90,1.10),n=[0,3,-2,5,-4,2,-5][i];add(x,whoomp(78*k,.045,1),0,.9);const c=noise(.2);sv(c,'bp',u=>mix(1700,380,min(1,u/.06))*k,.8);amp(c,u=>ad(u,.0015,.024));add(x,c,0,1.25);add(x,ring(.3,[[287*k,.34,.040],[431*k,.24,.030],[668*k,.15,.020],[1010*k,.07,.012]],1,1,1),.002);add(x,rush(.22,900,260,.8,.10),.02,.55);add(x,glow(.8,[n-12,n-5,n],.06,.02,.18,1100),.01);pk(x,680,5,.6);return lp(soft(x,1.2),3000)});
/* the big one is wound up first: .7 seconds, and it has to sound like it */
S('charge',4,-26,i=>{const T=.74,k=up([0,-2,3,-4],i),x=buf(T);for(const c of[-9,0,11])add(x,tone(T,t=>73.4*k*ct(c)*pow(2.05,pow(t/T,1.5)),t=>.34*(t/T)*(.72+.28*sin(t*TAU*mix(5,20,t/T)+c)),reed(9,i=>1/i)));sv(x,'lp',t=>300+1500*pow(t/T,1.6),1.1);const n=pink(T);sv(n,'bp',t=>240*pow(5.5,t/T),1.1);each(n,(t,v)=>v*2.2*pow(t/T,1.5));add(x,n);return lp(x,2600)},{b:.03});
S('blast',6,-18.5,i=>{const x=buf(1.0),k=up([0,-2,3,-4,1,-5],i)*rr(.99,1.01);add(x,rush(rr(.28,.38),700*rr(.85,1.15),230,.7,.12),0,1.6);add(x,whoomp(54*pow(k,.6),.075,1));add(x,tone(.4,t=>k*mix(310,84,smooth(t/.2)),t=>ad(t,.005,.10),reed(6,i=>1/i)),0,.5);return lp(soft(x,1.2),2800)});
S('blast.hit',6,-16.5,i=>{const x=buf(1.9),k=rr(.90,1.10);add(x,whoomp(46*k,.15,1));const n=noise(1.1);sv(n,'lp',u=>mix(2100,200,smooth(u/.34)),.7);amp(n,u=>ad(u,.004,.15));add(x,n,0,1.3);for(let i=0;i<30;i++){const t=.04+.7*pow(R(),1.5);add(x,grain(rr(420,1700),1.1,rr(.004,.014),pow(R(),1.6)*.9),t)}add(x,glow(1.8,[[-12,-5,3],[-7,0,8],[-14,-7,1],[-7,0,5],[-12,-7,0],[-10,-4,5]][i],.10,.03,.42,1200),.01);return lp(soft(x,1.2),3000)});
/* a bubble around her */
S('ward',6,-22.5,i=>{const T=1.25,x=buf(T),l=[[-12,-5,0],[-14,-7,-2],[-7,0,5],[-9,-2,3],[-12,-7,0],[-10,-3,2]][i],n=pink(.9);sv(n,'bp',t=>170+620*smooth(t/.30),2.6);amp(n,t=>ad(t,.16,.20));add(x,n,0,3.0);add(x,glow(T,l,.22,.13,.30,1250));add(x,whoomp(62,.060,.5),.015);return lp(x,2600)});
S('ward.hit',5,-18,i=>{const x=buf(1.3),k=up([0,-2,2,-4,1],i)*rr(.99,1.01);add(x,ring(1.2,[[181*k,.30,.20],[288*k,.34,.16],[422*k,.44,.13],[637*k,.36,.095],[911*k,.22,.060],[1333*k,.09,.028]],1,1,1));add(x,whoomp(66,.060,1),0,.6);const n=noise(.2);bp(n,900,.6);amp(n,u=>ad(u,.0018,.030));add(x,n,0,1.3);add(x,rush(.30,500,1100,.9,.2),.02,.4);return lp(soft(ends(x,.002),1.15),3000)});
S('ward.end',4,-31,i=>{const k=up([0,-3,2,-5],i),x=tone(.45,t=>k*mix(310,150,smooth(t/.28)),t=>.6*ad(t,.03,.09),reed(4,i=>1/i/i));return lp(add(x,rush(.30,800,260,.9,.3),0,.8),2200)});
/* cold: a handful of glass, very small, and breath */
S('frost',7,-22.5,i=>{const x=buf(1.3),a=[-5,-7,-2,0,-9,-4,3][i],n=noise(.7);sv(n,'bp',u=>mix(1900,620,smooth(u/.30)),.7);amp(n,u=>ad(u,.07,.13));add(x,n);add(x,whoomp(70,.055,.8),.05,.8);add(x,crumbs(.5,34,()=>pow(R(),1.3),()=>rr(900,2500),()=>rr(.001,.005),2.4),.03,.9);/* cold: notes that are a little too close to each other */add(x,glow(1.2,[a,a+1,a+7,a+13],.085,.05,.24,1700),.02);return lp(x,3200)});
S('frost.hit',6,-21.5,i=>{const x=buf(1.3),a=[-5,-9,-2,-7,0,-4][i];add(x,whoomp(84,.040,.9),0,.8);/* it creeps outward */add(x,crumbs(.6,60,()=>pow(R(),1.6),u=>rr(700,2600)*(1-.3*u),()=>rr(.0015,.008),2.0),0,1.25);/* and creaks */for(let j=0;j<5;j++){const f=rr(300,620);add(x,tone(.07,t=>f*(1+.5*t/.07),t=>.22*ad(t,.003,.016),reed(5,i=>1/i)),.03+.10*j+.05*R())}const n=noise(.6);bp(n,1500,.7);amp(n,u=>ad(u,.02,.10));add(x,n,0,.34);add(x,glow(1.2,[a,a+6],.05,.05,.25,1300),.03);return lp(x,3200)});
/* she picks one out, and lets go of it */
S('lock',3,-32,i=>{const k=[1,.94,1.06][i],x=buf(.3);add(x,ring(.1,[[410*k,.5,.014],[655*k,.3,.010],[1180*k,.10,.005]],1,1,1));add(x,ring(.14,[[307*k,.5,.026],[461*k,.3,.018]],1,1,1),.055,.9);add(x,rush(.07,700,1300,1,.4),0,.35);return lp(ends(x,.0015),2600)});
S('unlock',3,-36,i=>{const k=[1,.94,1.06][i],x=buf(.3);add(x,ring(.14,[[307*k,.5,.022],[461*k,.3,.015]],1,1,1));add(x,ring(.14,[[230*k,.5,.026],[345*k,.3,.018]],1,1,1),.055,.9);return lp(ends(x,.0015),2200)});
/* it comes back to her: the lights that fly over when one of them goes down */
S('gift',4,-36,i=>ends(lp(glass(nt([5,8,12,15][i]),.45,.15),2000),.010));
/* two notes for the slider of the music */
S('taste',1,-24,()=>{const x=buf(1.6);add(x,glass(nt(15),.5,.34));add(x,glass(nt(22),.42,.40),.13);return x});
/* ---- what happens to her ---- */
S('hurt',4,-19,()=>{const x=buf(.45),k=rr(.94,1.07);add(x,thump(138*k,.030,1,1),0,.8);const n=noise(.2);sv(n,'lp',u=>mix(2100,500,min(1,u/.07)),.8);amp(n,u=>ad(u,.002,.036));add(x,n,0,1.7);return lp(x,2800)});
S('sting',3,-29,()=>{const x=noise(.2);bp(x,1700,1);amp(x,u=>ad(u,.004,.03));add(x,thump(180,.014,1,.7),0,.5);return lp(x,3400)});
/* the heart, when there isn't much left */
S('heart',2,-25,i=>{const x=buf(.5);add(x,thump(92,.036,1,.95),0,1);add(x,thump(112,.027,1,.85),.21,.62);return lp(x,1300)});
S('down',1,-20,()=>{const x=buf(3.0);for(const[n,t,g]of[[15,0,.5],[12,.20,.46],[7,.42,.44],[3,.70,.5]])add(x,tone(2.2,u=>nt(n)*(1-.018*u),u=>g*ad(u,.03,.55),reed(4,i=>1/i/i)),t);add(x,thump(70,.10,1,.5),.02,.8);const n=noise(2);sv(n,'lp',u=>mix(1400,120,smooth(u/1.2)),.7);amp(n,u=>ad(u,.03,.45));add(x,n,0,.55);return lp(x,1900)});
/* she gets up after all */
S('mercy',1,-18,()=>{const x=buf(3.0);[0,7,12,16,19,24,28,31].forEach((n,i)=>add(x,harp(nt(n),.34,.55),i*.075));for(const n of[12,16,19])add(x,tone(2.6,t=>nt(n)*(1+.004*sin(t*TAU*5.2)),t=>.13*smooth(t/.5)*exp(-max(0,t-.9)/.55),reed(3,i=>1/i/i)),.1);return lp(x,4200)});
/* ---- wisps, slashing and drawing the circle ---- */
/* one goes down: it's dizzy, and it sits */
S('stun',3,-17.5,i=>{const x=buf(1.6),k=rr(.94,1.06);add(x,tone(.6,t=>k*mix(330,74,smooth(t/.46))*(1+.035*sin(t*TAU*9)),t=>.55*ad(t,.015,.22),reed(6,i=>1/i)));add(x,rush(.46,900,240,.9,.15),0,.9);add(x,whoomp(52,.085,1),.46);const n=noise(.35);lp(n,800);amp(n,u=>ad(u,.004,.06));add(x,n,.46,.9);add(x,glow(1.0,[-12,-6,0],.06,.05,.24,900),.48);pk(x,620,9,.6);return lp(soft(x,1.15),2500)});
S('slash',6,-23.5,i=>{const u=i%2,x=rush(rr(.13,.17),u?1500:480,u?480:1600,.9,.42);add(x,rush(.20,260,620,1,.5),0,.7);add(x,ring(.25,[[523*rr(.95,1.05),.05,.05],[787*rr(.95,1.05),.035,.04]]),.04);return lp(x,3000)});
S('slash.hit',5,-20.5,i=>{const x=buf(1.1),n=[-7,-4,0,-2,3][i];add(x,rush(.16,420,1300,.8,.2),0,1.1);add(x,whoomp(96,.030,.8),.02,.9);/* torn apart, and it drifts off */const c=noise(.9),d=drift(.9,[4,7,11]);sv(c,'bp',u=>mix(1100,420,smooth(u/.5)),1.1);each(c,(t,v)=>v*ad(t,.05,.18)*(.4+.6*d(t)));add(x,c,.04,.7);add(x,glow(1.0,[n,n+7],.07,.05,.22,1400),.03);return lp(x,3000)});
/* a wisp goes out: a breath with a note in it. Six, so a handful of them makes a small tune */
S('wisp',7,-29.5,i=>{const f=nt([-12,-9,-7,-5,-2,0,3][i]),x=pink(.6);bp(x,f*3,2.2);amp(x,t=>3.2*ad(t,.05,.12));add(x,tone(.6,t=>f*(1+.10*exp(-t/.06)),t=>.36*ad(t,.03,.15),reed(4,i=>1/i/i)));return lp(x,2600)});
/* all of them are off: it can breathe again, and so can she */
S('dispel',3,-19,i=>{const x=buf(3.8),c=[[-9,0,3,7,14],[-12,-5,3,7,10],[-7,0,3,8,12]][i],n=pink(1.8);sv(n,'bp',u=>mix(300,1500,smooth(u/.35))*(u<.35?1:exp(-(u-.35)/.9)),.7);amp(n,u=>ad(u,.25,.40));add(x,n,0,2.0);add(x,whoomp(48,.12,.8),.05,.8);add(x,glow(3.6,c,.13,.35,.95,2000),.05);/* one small light rises out of it */add(x,tone(2.2,t=>nt(c[4])*(1+.335*smooth(t/1.6))*(1+.006*sin(t*TAU*5)),t=>.10*smooth(t/.4)*exp(-max(0,t-.6)/.5)),.35);return lp(x,3200)});
/* the finger goes round the rim of a glass */
S('circle',1,-27,()=>{const T=3,x=buf(T),d=drift(T,[2,3,5]);for(const[f,g]of[[196,.40],[293.7,.28],[392,.17],[587.3,.07]]){const k=round_(f*T)/T,e=drift(T,[1,2,4]);each(x,(t,v)=>v+g*(.62+.38*e(t))*(sin(t*k*TAU)+.22*sin(2*t*k*TAU)))}const n=noise(T);bp(n,900,1.2,true);each(n,(t,v)=>v*(.5+.5*d(t)));add(x,n,0,.22);return x},{loop:1});
S('circle.no',2,-28,()=>{const x=tone(.5,t=>mix(270,110,smooth(t/.35)),t=>ad(t,.012,.12),reed(5,i=>1/i));add(x,rush(.28,900,260,1,.2),0,.7);return lp(x,2200)});
/* it's hers, and she is its */
S('bind',1,-16.5,()=>{const x=buf(4.6);add(x,rush(.62,180,1500,.8,.85),0,1.3);add(x,whoomp(44,.22,1),.58);add(x,glow(4,[-19,-7,0,3,8],.15,.10,1.2,1900),.58);add(x,glow(3.6,[12,15,20],.05,.5,1.0,2600),.7);[12,15,19,24].forEach((n,i)=>add(x,glass(nt(n),.06,.5),.95+i*.17));return lp(soft(x,1.15),3600)});
/* one comes when she calls it, and one goes home */
/* the wind takes her home: soft air, closer and closer, and a few small bells in it. And where it sets her down */
S('whisk',2,-29,()=>{const x=buf(1.9),n=pink(1.7);sv(n,'bp',t=>240+760*pow(min(1,t/1.2),1.5),.75);amp(n,t=>.9*pow(min(1,t/1.15),1.4)*(t<1.2?1:max(0,1-(t-1.2)/.42)));add(x,n,0,1);[0,4,7,11,14].forEach((s,i)=>add(x,ring(.55,[[660*2**(s/12),.5,.17],[1320*2**(s/12),.10,.08]],.004),.30+i*.17,.07+.022*i));return lp(x,3200,.7)});
S('whisk.in',2,-29,()=>{const x=buf(1.5),n=pink(1.1);sv(n,'bp',t=>820-560*min(1,t/.8),.75);amp(n,t=>.8*min(1,t/.06)*pow(max(0,1-t/1.0),1.5));add(x,n,0,1);[14,11,7,0].forEach((s,i)=>add(x,ring(.6,[[660*2**(s/12),.5,.20],[1320*2**(s/12),.09,.09]],.004),.28+i*.09,.11));return lp(x,3200,.7)});
S('summon',3,-19.5,i=>{const x=buf(2.6),c=[[-12,-5,3],[-7,0,5],[-9,-2,7]][i],n=noise(.5);add(x,rush(.46,240,1700,.9,.9),0,1.3);add(x,whoomp(58,.10,1),.44);sv(n,'lp',u=>mix(1800,300,smooth(u/.25)),.7);amp(n,u=>ad(u,.005,.08));add(x,n,.44,.9);add(x,glow(2.1,c,.11,.08,.5,1600),.42);return lp(soft(x,1.1),3200)});
S('dismiss',3,-24,i=>{const x=buf(1.5),n=[-5,-7,-2][i];add(x,rush(.42,1300,240,.9,.2),.04,1.2);add(x,glow(1.3,[n,n+7],.12,.06,.26,1400));return lp(x,2800)});
/* a new page: the picture draws itself */
S('inked',1,-23,()=>{const x=buf(2.4);for(let i=0;i<5;i++){const s=rr(.12,.24),n=noise(s);sv(n,'bp',u=>mix(1500,2400,abs(sin(u*22))),1.5);amp(n,u=>pow(sin(min(1,u/s)*Math.PI),.7)*(.6+.4*sin(u*420)));add(x,n,i*.20,.45)}[15,19,22,27].forEach((n,i)=>add(x,harp(nt(n),.28,.5),.95+i*.09));return lp(x,4000)});
/* ---- the pot ---- */
S('brewed',1,-19,()=>{const x=buf(2.6);for(let i=0;i<16;i++)add(x,bubble(mix(12,3,i/16)*rr(.9,1.1),.4,.34),i*.030);const n=noise(1);sv(n,'lp',u=>mix(500,2600,smooth(u/.18))*(u<.18?1:exp(-(u-.18)/.3)),.8);amp(n,u=>ad(u,.12,.20));add(x,n,.35,.85);[3,10,15,19,22,27].forEach((n,i)=>add(x,harp(nt(n),.30,.6),.52+i*.075));return lp(x,4200)});
S('brew.no',1,-22,()=>{const x=buf(1.4);for(let i=0;i<7;i++)add(x,bubble(rr(9,15),.25,.5),i*.07);const n=noise(.7);sv(n,'bp',u=>mix(900,300,u/.6),.8);amp(n,u=>ad(u,.02,.16));add(x,n,.2,.7);add(x,tone(.5,t=>mix(466,311,smooth(t/.4)),t=>.35*ad(t,.02,.15),reed(3,i=>1/i/i)),.3);return x});
/* out comes the cork, and down it goes */
S('drink',2,-22,()=>{const x=buf(1.7);add(x,tone(.06,t=>420+700*t/.05,t=>ad(t,.002,.012)),0,.9);add(x,grain(1300,1,.006,.6),0);for(const[t,r]of[[.32,11.5],[.56,10.4],[.79,9.3]]){add(x,bubble(r,.9,.8),t);add(x,bubble(r*.7,.7,.35),t+.05);const n=noise(.12);bp(n,620,1.6);amp(n,u=>ad(u,.02,.025));add(x,n,t-.03,.4)}[12,19,24].forEach((n,i)=>add(x,glass(nt(n),.16,.24),1.05+i*.07));return lp(x,3800)});
/* ---- what the devils do. rise: it winds up, and it's loudest right when it lands, 1.3 seconds in ---- */
const RISE=1.3,rise=(n,db,f)=>S('rise.'+n,1,db,i=>{const x=f(i);return each(x,(t,v)=>v*pow(min(1,t/RISE),1.7)*(t>RISE?exp(-(t-RISE)/.022):1))},{b:.02});
const rough=(T,f,d,cut)=>{const x=tone(T,f,()=>1,reed(9,i=>1/i));each(x,(t,v)=>v*(1-d+d*abs(sin(t*Math.PI*mix(21,33,t/T)))));return lp(x,cut)};
rise('imp',-26,()=>{const x=rough(1.42,t=>150+90*t,.85,1900);bp(x,760,.6);return add(x,noise(1.42),0,.02)});
rise('brute',-23,()=>{const x=rough(1.42,t=>66+20*t,.6,900);const n=pink(1.42);sv(n,'bp',t=>260+260*t,1.2);add(x,n,0,.9);pk(x,420,6);return x});
/* a fairground organ that gets faster and higher. Two of its pipes don't agree */
rise('hexer',-26,()=>{const x=buf(1.42);for(const q of[1,1.06,1.498])add(x,tone(1.42,t=>147*q*pow(2.0,t/1.3)*(1+.03*sin(t*TAU*mix(4,12,t/1.3))),()=>.34,reed(5,i=>i%2?1/i:.15/i)));add(x,rush(1.3,300,1300,1.1,.98),0,.25);return lp(x,2400)});
rise('boss',-24,()=>{const x=buf(1.42);for(const n of[-12,-5,-4,3])add(x,tone(1.42,t=>nt(n)*(1+.006*sin(t*31+n)),()=>.3,reed(6,i=>1/i)));const w=pink(1.42);sv(w,'bp',t=>380+620*t,2.2);add(x,w,0,1.5);return lp(x,1700)});
rise('fire',-25,()=>{const x=pink(1.42);sv(x,'bp',t=>240+800*t,.8);for(let i=0;i<90;i++){const t=1.3*pow(R(),.7);add(x,grain(rr(900,3000),1.2,rr(.001,.005),pow(R(),1.6)*1.5),t)}return x});
rise('dark',-25,()=>{const x=pink(1.42);sv(x,'bp',t=>200+330*t,1.8);add(x,tone(1.42,t=>87.3+12*t,()=>.35,reed(5,i=>1/i)));return lp(x,1200)});
rise('snake',-28,()=>{const x=noise(1.42);bp(x,2500,.8);lp(x,3900);/* and the rattle in it */each(x,(t,v)=>v*(.35+.65*pow(abs(sin(t*TAU*mix(7,17,t/1.3))),3)));return x});
rise('spider',-27,()=>{const x=buf(1.42);let t=.05;while(t<1.3){add(x,ring(.05,[[rr(620,760),.6,.007],[rr(1250,1500),.34,.004]],1,1,1),t,rr(.6,1));t+=mix(.11,.028,t/1.3)}const n=noise(1.42);bp(n,900,1.4);add(x,n,0,.10);return x});
rise('knife',-29,()=>{const x=buf(1.42);for(const[f,g]of[[593,.4],[890,.26],[1195,.16],[1585,.06]])add(x,tone(1.42,t=>f*(1+.012*t),t=>g*(.75+.25*sin(t*TAU*mix(9,22,t/1.3)+f))));const n=noise(1.42);bp(n,1700,1.4);add(x,n,0,.28);return lp(x,3000)});
rise('storm',-25,()=>{const x=buf(1.42);let p=0;each(x,t=>{p+=mix(58,116,t/1.3)*(1+.18*N())/SR;p%=1;return(p<.12?1:-.13)*rr(.5,1)});bp(x,1300,.6);for(let i=0;i<50;i++)add(x,grain(rr(1400,3300),1.3,.0014,pow(R(),1.5)*2),1.3*pow(R(),.6));return lp(x,3600)});
rise('fallen',-22,()=>{const x=buf(1.42);for(const n of[-9,-2,3,4,10,15])add(x,tone(1.42,t=>nt(n)*(1+.012*t+.004*sin(t*TAU*5+n)),()=>.22,reed(6,i=>1/i/i)));const w=pink(1.42);sv(w,'bp',t=>500+1100*t,1.4);add(x,w,0,.7);return lp(x,2800)});
/* and lands */
S('hit.imp',4,-18,()=>{const x=buf(.45),k=rr(.93,1.07);add(x,rush(.10,420,1300,1,.5),0,.8);for(const[t,g]of[[.055,1],[.085,.7]]){add(x,ring(.14,[[430*k,.6,.016],[705*k,.42,.011],[1160*k,.16,.007]],1,1,1),t,g);add(x,whoomp(84,.022,.8),t,.7*g)}return lp(x,2800)});
S('hit.brute',4,-15.5,()=>{const x=buf(1.0),k=rr(.95,1.05);add(x,thump(56*k,.120,1,.8),0,1.1);const n=noise(.7);sv(n,'lp',u=>mix(1700,240,smooth(u/.25)),.7);amp(n,u=>ad(u,.004,.10));add(x,n,0,1.3);add(x,crumbs(.7,40,()=>pow(R(),1.6),()=>rr(420,1900),()=>rr(.004,.014),1.1),.03,.9);return lp(soft(x,1.2),2900)});
S('hit.hexer',4,-18.5,i=>{const x=buf(.9),k=rr(.93,1.07);add(x,tone(.34,t=>k*(i%2?mix(150,430,smooth(t/.13)):mix(470,130,smooth(t/.16)))*(1+.05*sin(t*TAU*17)),t=>.6*ad(t,.004,.075),reed(6,q=>q%2?1/q:.2/q)));add(x,rush(.18,400,1500,.9,.3),0,.9);add(x,whoomp(82,.045,.9),.02,.8);add(x,glow(.8,[-6,0,6],.07,.02,.16,1300),.03);return lp(x,3000)});
S('hit.boss',4,-16.5,()=>{const x=buf(1.5),k=rr(.96,1.04);add(x,swoosh(.20,1900,420,.9,.3),0,1.1);add(x,thump(70*k,.11,1,.85),.03,.8);add(x,ring(1.4,[[146.8*k,.14,.32],[174.6*k,.10,.28],[293.7*k,.26,.24],[349.2*k,.22,.22],[415*k,.18,.18],[587*k,.14,.14],[830*k,.07,.09]]),.03,.9);const n=noise(.6);sv(n,'lp',u=>mix(1500,220,smooth(u/.3)),.8);amp(n,u=>ad(u,.006,.11));add(x,n,.03,.8);return lp(soft(x,1.2),2900)});
S('hit.fire',4,-17,()=>{const x=buf(1.1),n=noise(1);sv(n,'bp',u=>mix(1050,240,smooth(u/.35)),.55);amp(n,u=>ad(u,.018,.15)*(.8+.2*sin(u*TAU*19)));add(x,n,0,1.6);add(x,whoomp(58,.075,1),0,.8);add(x,crumbs(.8,44,()=>pow(R(),1.3),()=>rr(600,2200),()=>rr(.002,.008),1.2),.02,.75);return lp(x,2900)});
S('hit.dark',4,-17,()=>{const x=buf(1.4),n=pink(1.3);sv(n,'bp',u=>mix(640,150,smooth(u/.5)),1.0);amp(n,u=>ad(u,.05,.20));add(x,n,0,2.2);add(x,tone(1.1,t=>mix(150,82,smooth(t/.4)),t=>.7*ad(t,.02,.22),reed(5,i=>1/i/i)));add(x,thump(74,.075,1,.65),.01,.6);return lp(x,1700)});
S('hit.snake',4,-18,()=>{const x=buf(.6);const n=noise(.2);sv(n,'bp',u=>mix(1500,2900,u/.1),.9);amp(n,u=>ad(u,.02,.030));add(x,n,0,1);add(x,thump(140,.024,1,.8),.075,.9);add(x,ring(.1,[[720,.5,.010],[1240,.26,.007]],1,1,1),.075,.8);return lp(x,3600)});
S('hit.venom',4,-21,()=>{const x=buf(1.3),n=noise(.2);sv(n,'bp',u=>mix(1300,420,u/.1),1.1);amp(n,u=>ad(u,.004,.032));add(x,n,0,1.2);for(let i=0;i<9;i++)add(x,bubble(rr(4,11),.2,rr(.12,.4)),.01+.3*pow(R(),1.4));const h=noise(1.2);bp(h,2500,.9);lp(h,3800);amp(h,u=>.32*ad(u,.06,.30)*(.7+.3*N()));add(x,h);return lp(x,3900)});
S('hit.spider',4,-17,()=>{const x=buf(.7),k=rr(.95,1.06);add(x,thump(88*k,.050,1,.8),0,1);for(let i=0;i<8;i++)add(x,ring(.06,[[rr(560,760),.6,.008],[rr(1150,1500),.3,.005]],1,1,1),i<4?rr(0,.03):.05+.16*R(),i<4?.7:.35);const n=noise(.2);lp(n,1300);amp(n,u=>ad(u,.003,.035));add(x,n,0,.8);return lp(x,3200)});
S('hit.web',4,-21,()=>{const x=buf(.8);add(x,swoosh(.13,2100,700,1.3,.2),0,1);add(x,tone(.4,t=>rr(1,1)*(210+240*exp(-t/.05))*(1+.10*sin(t*TAU*15)*exp(-t/.14)),t=>.5*ad(t,.006,.085),reed(4,i=>1/i/i)),.05);for(let i=0;i<10;i++)add(x,grain(rr(700,1700),1.6,rr(.004,.010),rr(.2,.6)),.04+.3*R());return lp(x,3400)});
S('hit.knife',5,-19.5,i=>{const x=buf(.9),k=[1,1.06,.94,1.12,.98][i];add(x,rush(.12,500,1700,1,.45),0,1.1);add(x,ring(.7,[[623*k,.24,.11],[987*k,.17,.080],[1480*k,.11,.055],[2170*k,.04,.03]]),.04);add(x,whoomp(92,.030,.8),.045,.7);return lp(x,3200)});
S('hit.storm',5,-17,()=>{const x=buf(1.25);/* it cracks, and then it rolls */const n=noise(.12);bp(n,1500,.5);amp(n,u=>ad(u,.0015,.018));add(x,n,0,1.4);for(let i=0;i<7;i++)add(x,grain(rr(700,2200),.8,rr(.004,.012),rr(.4,1)),.004+.05*R());const b=pink(1.2),d=drift(1.2,[3,5,8]);sv(b,'bp',t=>mix(560,230,smooth(t/.6)),.8);each(b,(t,v)=>v*ad(t,.012,.19)*(.45+.55*d(t)));add(x,b,.01,3.4);add(x,thump(84,.060,1,.9),0,.6);return lp(hp(soft(x,1.3),80),3300)});
S('hit.fallen',3,-16,()=>{const x=buf(2.4),k=rr(.98,1.02);add(x,whoomp(44,.19,1));const n=noise(1);sv(n,'lp',u=>mix(2200,230,smooth(u/.4)),.7);amp(n,u=>ad(u,.006,.16));add(x,n,0,.95);add(x,glow(2.2,[-12,-5,-4,3,8],.17*k,.03,.48,1700));pk(x,640,5,.6);return lp(soft(x,1.15),3000)});
/* somebody is stunned by a bolt */
S('shock',2,-21,()=>{const x=buf(.7);let p=0;const z=each(buf(.5),t=>{p+=94*(1+.25*N())/SR;p%=1;return(p<.13?1:-.15)*ad(t,.003,.12)*rr(.4,1)});bp(z,1300,.7);add(x,z);for(let i=0;i<16;i++)add(x,grain(rr(1300,3200),1.3,.0014,1.1),.35*pow(R(),1.4));return lp(x,3400)});
/* what's left when a wild one is wounded to half: dark wisps burst out of it. Its voice does the rest */
S('burst',2,-17,()=>{const x=buf(1.4),n=noise(1.2);sv(n,'lp',u=>mix(1500,260,smooth(u/.5)),.8);amp(n,u=>ad(u,.03,.20));add(x,n,0,1.4);add(x,thump(60,.11,1,.7),.02,.8);add(x,n,.27,.5);return lp(soft(x,1.2),2400)});
/* the first one, dead: it burns up */
S('burnup',1,-19,()=>{const x=buf(3.6),n=pink(3.4),d=drift(3.4,[5,9,14]);sv(n,'bp',u=>300+900*smooth(u/1.2),.6);each(n,(t,v)=>v*ad(t,.25,.9)*(.6+.4*d(t)));add(x,n,0,1.6);add(x,crumbs(3.2,120,()=>pow(R(),.9),()=>rr(800,3000),()=>rr(.0015,.006),1.2),0,.7);[22,19,15,10].forEach((q,i)=>add(x,tone(1.6,t=>nt(q)*(1-.03*t),t=>.10*ad(t,.12,.4)),.7+i*.36));return lp(x,3600)});
/* a crossbow, and a blunt thing you don't want to know about */
S('shot',2,-17,()=>{const x=buf(.7);add(x,ring(.3,[[220,.6,.035],[331,.42,.028],[512,.24,.018],[880,.1,.010]],1,1,1));add(x,thump(110,.03,1,.8),0,.7);add(x,swoosh(.16,2300,900,1,.12),.01,.9);return lp(x,3300)});
S('blunt',1,-15,()=>{const x=buf(1.2);add(x,thump(98,.050,1,1),0,1.1);const n=noise(.2);lp(n,1000);amp(n,u=>ad(u,.002,.022));add(x,n,0,1.1);return lp(x,1300)});
S('torch',3,-22,()=>lp(swoosh(.5,300,1100,.7,.35),2600));
/* ================= a throat =================
   For the devils and the animals (beings.js): a buzz from the throat goes through a mouth that keeps changing its shape.
   How people talk isn't in here: those are recordings, see vox/ */
/* the shapes of a man's mouth: where the three strongest tones are. voice, breath, through the nose */
const MOUTH={a:[740,1180,2520,1,.0,0],A:[620,1160,2480,1,.0,0],o:[500,870,2440,1,0,0],u:[340,900,2300,.95,0,0],e:[520,1720,2520,1,0,0],i:[310,2150,2900,.92,0,0],E:[500,1380,2480,.9,0,0],
  m:[270,980,2300,.42,0,1],n:[275,1480,2520,.40,0,1],b:[230,820,2250,.10,0,0],d:[230,1640,2600,.09,0,0],g:[240,1420,2050,.09,0,0],l:[350,1080,2650,.58,0,0],w:[310,690,2200,.60,0,0],y:[290,2080,2900,.60,0,0],r:[350,1120,1620,.58,0,0],h:[0,0,0,.10,1,0],'.':[500,1400,2480,0,0,0]};
/* two poles: one tone of the mouth */
const pole=()=>{let a=1,b=0,c=0,p=0,q=0;return{set(f,w){f=min(f,SR*.46);const r=exp(-Math.PI*w/SR);c=-r*r;b=2*r*cos(TAU*f/SR);a=1-b-c},run(x){const y=a*x+b*p+c*q;q=p;p=y;return y}}};
/* o: T how long, f(t) how high, shape(t) the mouth. oq: how open the throat is, tilt: how bright, jit/shim: how uneven, breath, growl: every other push of the throat is weaker */
function throat(o){const n=ceil(o.T*SR),x=new Float32Array(n),sc=o.sc||1,F=[pole(),pole(),pole(),pole(),pole()],oq=o.oq||.62,ta=1-exp(-TAU*(o.tilt||2200)/SR);let ph=0,f0=100,j=1,sh=1,odd=0,ty=0,S=null,nh=0,nz=0;
  F[3].set(3450*sc,420);F[4].set(4350*sc,520);
  for(let i=0;i<n;i++){if(!(i%48)){const t=i/SR;f0=o.f(t);S=o.shape(t);const w=S[5];F[0].set(S[0]*sc*.94,(118+50*w)*(o.wide||1));F[1].set(S[1]*sc*.96,(165+170*w)*(o.wide||1));F[2].set(S[2]*sc,(270+200*w)*(o.wide||1))}
    const d=f0*j/SR;ph+=d;if(ph>=1){ph-=1;odd^=1;j=1+(o.jit||.008)*N()*1.2;sh=(1+(o.shim||.05)*N()*1.1)*(odd?1-(o.growl||0)*.7:1)}
    /* one push of the throat: it opens slowly and closes at once */
    const u=ph/oq;let g=u<1?2*u-3*u*u:0,c=(ph-oq)/d;if(c>=0&&c<1)g+=.5*(c+c-c*c-1);else if(c<0&&c>-1)g+=.5*(c*c+c+c+1);
    ty+=ta*(g*sh-ty);const r=N();nh+=.12*(r-nh);const air=(r-nh)*(u<1?1:.4)*(S[4]*.34+(o.breath||.02)*S[3]);
    let v=ty*S[3]+air;for(let k=0;k<5;k++)v=F[k].run(v);x[i]=v}
  return x}
/* ---- breath: a sigh and a gasp. Nobody hears them unless it's quiet ---- */
const puff_=(T,f0,f1,g)=>{const x=noise(T);sv(x,'bp',t=>mix(f0,f1,t/T),1.5);const y=noise(T);bp(y,2100,1.2);add(x,y,0,.28);return amp(x,t=>g*pow(sin(min(1,t/T)*Math.PI),1.3))};
S('sigh',2,-31,()=>{const x=buf(1.2);add(x,puff_(.42,500,950,.5));add(x,puff_(.72,1000,420,1),.44);return lp(x,2800)});
/* light rain on ash and leaves: a soft bed, and single drops in it. Nothing in it hisses */
S('rain',1,-34,()=>{const T=7,x=pink(T),a=drift(T,[1,2,3]);lp(x,1350,.6,true);hp(x,170,.6,true);amp(x,t=>.72+.28*a(t));for(let i=0;i<250;i++){const f=rr(420,1150),g=ring(.05,[[f,.5,.008],[f*1.7,.18,.005]]);wrap(x,g,R()*T,pow(R(),2)*.55)}return lp(x,2100,.6,true)},{loop:1});
/* somebody behind a door: in, held, and slowly out. Muffled by the wood */
/* her own fist on the church door, and she's standing right there. Most of it is what a phone's speaker can play: the whole door hums, the lock rattles, and behind it there's a big empty room. Not so the one further down, that one is far away or on the other side */
S('fist',5,-15,()=>{const x=buf(1),k=rr(.95,1.05),n=noise(.06),h=pink(.5);add(x,thump(68*k,.075,1,1),0,.85);add(x,ring(.6,[[101*k,.7,.090],[166*k,1,.078],[249*k,1,.064],[368*k,1.05,.050],[512*k,.80,.038],[690*k,.50,.027],[915*k,.24,.017]],1,1,1),0,1);bp(n,640,.9);amp(n,t=>ad(t,.001,.013));add(x,n,0,1.5);
  add(x,ring(.25,[[418,.5,.040],[652,.34,.030],[1015,.14,.018]],1,1,1),.050,.20*rr(.7,1.3));sv(h,'bp',t=>330-120*t,1.1);amp(h,t=>min(1,t/.02)*exp(-t/.11));add(x,h,.012,.30);return lp(x,2300)});
/* two fists on a heavy door */
S('pound',4,-18,()=>{const x=buf(.9),k=rr(.94,1.06),n=noise(.09);add(x,thump(60*k,.08,1,1),0,1);add(x,ring(.7,[[76*k,1,.085],[121*k,.7,.06],[190*k,.42,.045],[305*k,.20,.03],[470*k,.09,.02]],1,1,1),0,.9);lp(n,650);amp(n,t=>ad(t,.001,.016));add(x,n,0,.7);/* the hinges give a little */add(x,ring(.25,[[236,.3,.03],[388,.16,.018]],1,1,1),.05,.28);return lp(x,1400)});
S('breath',1,-33,()=>{const x=buf(2.4),a=pink(.7),b=pink(1.25);sv(a,'bp',t=>260+190*smooth(t/.6),.8);amp(a,t=>smooth(t/.30)*smooth((.68-t)/.16));sv(b,'bp',t=>400-190*smooth(t/1.1),.8);amp(b,t=>smooth(t/.14)*exp(-t/.42)*smooth((1.22-t)/.3));add(x,a,.02,.8);add(x,b,.98,1);return lp(x,900,.6)});
S('gasp',3,-30,()=>{const k=rr(.94,1.1),x=puff_(.30,700*k,1500*k,1);return lp(x,3400)});
/* ================= everything that isn't a person =================
   The same throat as in voice.js, with a different head on it. Every devil has a calm voice, one for when it's furious, a short one when it's hurt, and one for when she hugs it */
/* a line through a few points: [when, what] */
const line=(...p)=>t=>{if(t<=p[0][0])return p[0][1];for(let i=1;i<p.length;i++)if(t<p[i][0]){const u=(t-p[i-1][0])/(p[i][0]-p[i-1][0]);return mix(p[i-1][1],p[i][1],smooth(u))}return p[p.length-1][1]};
const M=(c,a=1,h=0,w=0)=>{const m=MOUTH[c];return[m[0],m[1],m[2],a,h,w]};
/* from one mouth to the next: [when, mouth, voice, breath] */
const lips=(...p)=>{const S=[0,0,0,0,0,0],K=[0,1,2,3,4,5].map(j=>line(...p.map(q=>[q[0],j===3?(q[2]===undefined?1:q[2]):j===4?(q[3]||0):MOUTH[q[1]][j]])));return t=>{for(let j=0;j<6;j++)S[j]=K[j](t);return S}};
const cry=(T,f,shape,o={})=>throat({T,f,shape,jit:.012,shim:.08,tilt:2400,...o});
const trem=(x,hz,d,ph=0)=>each(x,(t,v)=>v*(1-d+d*abs(sin(t*Math.PI*(typeof hz==='function'?hz(t):hz)+ph))));
const hiss=(T,f,q,env)=>amp(bp(noise(T),f,q),env);
const bell_=(T,d,u=.02)=>t=>t<u?smooth(t/u):exp(-(t-u)/d)*min(1,(T-t)/.03);
const beast=(k,o)=>{const L={calm:[3,-28],mad:[2,-19],hurt:[2,-21],hug:[2,-24]};for(const n in o)S(k+'.'+n,k==='fallen'&&n!=='mad'?1:L[n][0],L[n][1],o[n],{b:.03})};
/* ---- Fangs: small, and a big mouth ---- */
beast('imp',{
  calm:i=>i===0?trem(cry(.30,line([0,390],[.12,430],[.26,640]),lips([0,'m',.3],[.07,'e',1],[.26,'i',.6],[.30,'i',0]),{sc:1.5,tilt:2600}),27,.45):i===1?add(add(buf(.42),cry(.12,line([0,560],[.04,690],[.12,520]),lips([0,'y',.4],[.04,'a',1],[.12,'E',0]),{sc:1.5})),cry(.14,line([0,600],[.05,760],[.14,560]),lips([0,'y',.4],[.05,'a',1],[.14,'E',0]),{sc:1.5}),.19):cry(.46,line([0,470],[.10,560],[.20,470],[.30,540],[.46,430]),lips([0,'n',.4],[.07,'e',1],[.19,'n',.4],[.27,'e',1],[.42,'E',.5],[.46,'E',0]),{sc:1.5}),
  mad:i=>lp(add(trem(cry(.60,line([0,250],[.18,360+40*i],[.60,230]),lips([0,'E',.3,.3],[.10,'e',1,.8],[.45,'a',.9,.6],[.60,'E',0]),{sc:1.42,growl:.5,jit:.05,shim:.2,tilt:3000}),34,.55),hiss(.5,1500,.8,bell_(.5,.16,.05)),0,.10),3600),
  hurt:i=>cry(.19,line([0,640],[.03,900-60*i],[.19,470]),lips([0,'a',.6],[.03,'e',1,.2],[.15,'i',.7],[.19,'i',0]),{sc:1.45,jit:.02}),
  hug:i=>add(trem(cry(1.0,line([0,210],[.5,240],[1,200]),lips([0,'m',0],[.12,'m',1],[.8,'m',.9],[1,'m',0]),{sc:1.5,tilt:1700}),25,.7),cry(.26,line([0,520],[.18,760+40*i],[.26,700]),lips([0,'m',.2],[.08,'i',.9],[.26,'i',0]),{sc:1.5}),.66,.6)});
/* ---- The Bear: a very big chest ---- */
beast('brute',{
  calm:i=>i===0?add(cry(.62,line([0,82],[.2,90],[.62,68]),lips([0,'m',0],[.08,'m',1],[.40,'o',.5],[.62,'o',0]),{sc:.74,tilt:1700,growl:.2}),hiss(.4,560,.8,bell_(.4,.09,.03)),.36,.55):i===1?add(buf(.7),add(hiss(.26,520,.8,bell_(.26,.06,.03)),hiss(.4,440,.8,bell_(.4,.10,.05)),.24,.9)):cry(.9,line([0,74],[.35,86],[.9,64]),lips([0,'m',0],[.1,'m',1],[.3,'o',.8],[.7,'m',.8],[.9,'m',0]),{sc:.74,tilt:1800,growl:.25}),
  mad:i=>{const T=1.35,x=cry(T,line([0,72],[.28,126+8*i],[.75,112],[T,62]),lips([0,'o',.2,.3],[.18,'a',1,.8],[.8,'a',1,.8],[1.15,'o',.6,.5],[T,'u',0]),{sc:.72,growl:.5,jit:.05,shim:.22,tilt:3200,breath:.10,wide:1.3});trem(x,t=>27+8*sin(t*5),.42);const n=pink(T);sv(n,'bp',line([0,320],[.3,760],[T,280]),.8);amp(n,line([0,0],[.2,1],[.9,.8],[T,0]));return lp(add(x,n,0,.8),3000)},
  hurt:i=>add(cry(.34,line([0,96],[.05,118-8*i],[.34,70]),lips([0,'A',.7,.4],[.05,'A',1,.4],[.28,'o',.4],[.34,'o',0]),{sc:.74,growl:.35,jit:.03,breath:.08}),hiss(.3,620,.8,bell_(.3,.06,.01)),0,.25),
  hug:i=>cry(1.35,line([0,70],[.4,84],[.8,74+4*i],[1.35,66]),lips([0,'m',0],[.15,'m',1],[.6,'o',.7],[1.0,'m',.8],[1.35,'m',0]),{sc:.76,tilt:1700,growl:.12,vib:.01})});
/* ---- The Clown: laughs about everything ---- */
const hah=c=>{const m=MOUTH[c],S=[m[0],m[1],m[2],0,0,0],a=line([0,.05],[.026,.1],[.045,1],[.095,.7],[.13,0]),h=line([0,.5],[.02,1],[.05,.12],[.13,0]);return t=>{S[3]=a(t);S[4]=h(t);return S}};
const giggle=(l,c,sc=1.2,o={})=>{const x=buf(l.length*.125+.2);l.forEach((f,i)=>add(x,cry(.13,line([0,f*.94],[.03,f*1.06],[.13,f*.86]),hah(c),{sc,breath:.06,...o}),i*.125,1-.05*i));return x};
beast('hexer',{
  calm:i=>i===0?giggle([420,470,440,400],'i'):i===1?giggle([330,300],'u',1.15):add(giggle([500,540,500],'e'),cry(.2,line([0,420],[.2,620]),lips([0,'u',0],[.05,'u',1],[.2,'u',0]),{sc:1.2}),.42,.6),
  mad:i=>trem(giggle(i?[620,560,520,470,430,390]:[380,440,500,560,520,470],'a',1.12,{growl:.25,jit:.03,tilt:3000}),19,.3),
  hurt:i=>cry(.3,line([0,420],[.06,700-50*i],[.30,300]),lips([0,'a',.8],[.08,'a',1],[.20,'u',.9],[.30,'u',0]),{sc:1.18}),
  hug:i=>add(add(buf(1.0),cry(.34,line([0,400],[.22,640+30*i],[.34,600]),lips([0,'m',.2],[.10,'u',1],[.26,'i',.8],[.34,'i',0]),{sc:1.2})),giggle([520,480,440],'i'),.40,.7)});
/* ---- Death: hollow, and mostly breath. Two of them at once, never quite the same ---- */
const hollow=(T,f,l,b,o={})=>{const x=cry(T,f,l,{sc:.86,breath:b,tilt:1500,vib:.01,...o}),y=cry(T,t=>f(t)*1.505,l,{sc:.80,breath:b,tilt:1300,...o});return add(x,y,0,.55)};
beast('boss',{
  calm:i=>lp(add(hollow(1.25,line([0,98],[.5,[104,116,92][i]],[1.25,84]),lips([0,'u',0,0],[.25,'o',.8,.9],[.8,'u',.6,.8],[1.25,'u',0,0]),.16),hiss(1.2,740,2.2,line([0,0],[.4,1],[1.2,0])),0,.35),1900),
  mad:i=>{const T=1.5,x=hollow(T,line([0,70],[.35,118-6*i],[.9,104],[T,58]),lips([0,'u',.2,.5],[.25,'a',1,1],[.9,'o',1,1],[T,'u',0]),.22,{growl:.35,jit:.03,tilt:2400});const n=pink(T);sv(n,'bp',line([0,500],[.4,1100],[T,300]),1.6);amp(n,line([0,0],[.3,1],[T,0]));return lp(add(x,n,0,1),2500)},
  hurt:i=>lp(hollow(.55,line([0,132],[.08,150-10*i],[.55,84]),lips([0,'a',.7,.8],[.08,'o',1,.8],[.55,'u',0]),.16,{growl:.2}),2200),
  hug:i=>lp(hollow(1.7,line([0,92],[.5,110],[1.1,98+6*i],[1.7,88]),lips([0,'m',0,0],[.3,'m',1,.3],[.8,'u',.8,.6],[1.7,'u',0]),.10),1700)});
/* ---- Fire: it flutters ---- */
const flutter=(T,f,hz,env,q=.8)=>amp(trem(bp(noise(T),f,q),hz,.85),env);
beast('fire',{
  calm:i=>add(add(flutter(.55,820+140*i,[21,17,25][i],bell_(.55,.17,.04)),cry(.22,line([0,430],[.14,[640,560,720][i]],[.22,600]),lips([0,'u',0],[.06,'e',.9,.4],[.22,'i',0]),{sc:1.35,breath:.12}),.12,.9),crumbs(.5,10,R,()=>rr(1100,2700),()=>rr(.0015,.004),1.3),0,.5),
  mad:i=>{const T=.95,x=trem(cry(T,line([0,190],[.2,330+40*i],[T,170]),lips([0,'u',.3,.6],[.16,'a',1,1],[.6,'e',.9,1],[T,'u',0]),{sc:1.25,growl:.45,jit:.05,shim:.2,breath:.2,tilt:3200}),31,.4),n=pink(T);sv(n,'bp',line([0,400],[.25,1500],[T,380]),.6);amp(n,line([0,0],[.16,1],[.5,.7],[T,0]));return lp(add(add(x,n,0,1.3),crumbs(T,30,()=>pow(R(),1.2),()=>rr(900,2800),()=>rr(.0015,.005),1.2),0,.8),3600)},
  hurt:i=>add(cry(.24,line([0,520],[.05,760-60*i],[.24,360]),lips([0,'a',.8,.4],[.05,'e',1,.4],[.24,'u',0]),{sc:1.3,breath:.12}),hiss(.4,1900,.9,bell_(.4,.09,.01)),0,.35),
  hug:i=>add(add(flutter(1.2,560,16,bell_(1.2,.5,.12)),cry(.4,line([0,400],[.26,560+40*i],[.4,520]),lips([0,'m',0],[.12,'u',1,.2],[.4,'u',0]),{sc:1.35,breath:.1}),.42,.7),crumbs(1.1,16,R,()=>rr(900,2300),()=>rr(.0015,.005),1.3),0,.5)});
/* ---- The Dark: sleepy ---- */
beast('dark',{
  calm:i=>lp(i===0?cry(1.05,line([0,190],[.35,262],[1.05,150]),lips([0,'u',0,.2],[.3,'a',.9,.6],[.7,'o',.6,.6],[1.05,'u',0]),{sc:1.08,breath:.12,tilt:1500}):i===1?cry(.55,line([0,176],[.2,200],[.55,164]),lips([0,'m',0],[.1,'m',1],[.55,'m',0]),{sc:1.08,tilt:1500}):cry(.6,line([0,180],[.22,232],[.6,190]),lips([0,'u',0],[.12,'u',1,.3],[.6,'u',0]),{sc:1.08,breath:.08,tilt:1500}),2100),
  mad:i=>{const T=1.5,x=cry(T,line([0,210],[.4,150],[1.0,104-8*i],[T,86]),lips([0,'u',.2,.9],[.4,'o',.9,1],[1.0,'u',1,1],[T,'u',0]),{sc:.92,growl:.3,jit:.03,breath:.25,tilt:1700}),n=pink(T);sv(n,'bp',line([0,900],[.5,420],[T,180]),1.3);amp(n,line([0,0],[.35,1],[1.1,.8],[T,0]));return lp(add(x,n,0,1.6),1900)},
  hurt:i=>lp(cry(.42,line([0,250],[.08,300-30*i],[.42,180]),lips([0,'m',.5],[.07,'u',1,.3],[.42,'m',0]),{sc:1.1,breath:.1}),2400),
  hug:i=>lp(cry(1.4,line([0,168],[.4,212],[.8,182],[1.1,204+8*i],[1.4,176]),lips([0,'m',0],[.18,'m',1],[1.1,'m',.8],[1.4,'m',0]),{sc:1.08,tilt:1600,vib:.012}),2000)});
/* ---- The Snake: breath, and a tongue ---- */
const lick=n=>{const x=buf(.09*n+.1);for(let i=0;i<n;i++)add(x,hiss(.05,rr(1300,1800),1.4,bell_(.05,.010,.004)),i*rr(.06,.085),rr(.6,1));return x};
beast('snake',{
  calm:i=>i===0?lick(3):i===1?lp(add(add(buf(.8),lick(2)),hiss(.5,2300,.9,bell_(.5,.13,.10)),.22,.6),3700):lp(hiss(.7,2100,.9,line([0,0],[.2,1],[.7,0])),3600),
  mad:i=>{const T=1.15,x=hiss(T,2300,.7,line([0,0],[.10,1],[.7,.85],[T,0]));trem(x,t=>13+9*t,.45);const y=cry(T,line([0,150],[.2,190+10*i],[T,120]),lips([0,'E',0,1],[.15,'e',.8,1],[T,'E',0]),{sc:1.0,growl:.45,jit:.05,breath:.3,tilt:2400});return lp(add(x,y,0,.55),3700)},
  hurt:i=>lp(add(hiss(.22,1700,.8,bell_(.22,.05,.006)),cry(.2,line([0,300],[.2,190]),lips([0,'e',.8,.8],[.2,'E',0]),{sc:1.05,breath:.2,growl:.2}),0,.6),3400),
  hug:i=>lp(add(hiss(1.3,1700,.9,line([0,0],[.4,.6],[.8,1],[1.3,0])),cry(1.2,line([0,140],[.5,166],[1.2,136]),lips([0,'m',0],[.2,'m',1],[1.2,'m',0]),{sc:1.0,tilt:1600}),.05,.9),3200)});
/* ---- The Spider: eight little feet, and a voice like a bow on a string ---- */
const ticks=(n,a,b)=>{const x=buf(n*b+.1);let t=0;for(let i=0;i<n;i++){add(x,ring(.06,[[rr(640,780),.6,.007],[rr(1280,1560),.32,.004]],1,1,1),t,rr(.5,1));t+=rr(a,b)}return x};
beast('spider',{
  calm:i=>i===0?ticks(5,.05,.10):i===1?add(add(buf(.75),ticks(3,.05,.08)),cry(.4,line([0,330],[.12,392],[.40,349]),lips([0,'n',0],[.09,'u',.9],[.4,'u',0]),{sc:1.2,vib:.012,tilt:2000}),.26,.8):cry(.5,line([0,349],[.12,440],[.24,392],[.5,370]),lips([0,'n',0],[.09,'u',.9],[.3,'o',.8],[.5,'u',0]),{sc:1.2,vib:.012}),
  mad:i=>{const T=.85,x=trem(cry(T,line([0,420],[.18,760+60*i],[.5,690],[T,430]),lips([0,'i',.3,.4],[.12,'e',1,.6],[.6,'i',.9,.6],[T,'i',0]),{sc:1.18,growl:.3,jit:.04,breath:.12,tilt:2600}),29,.5);return lp(add(x,ticks(16,.028,.05),0,.8),3300)},
  hurt:i=>add(cry(.24,line([0,560],[.05,820-70*i],[.24,470]),lips([0,'i',.7],[.05,'e',1,.2],[.24,'i',0]),{sc:1.18}),ticks(3,.02,.04),.04,.6),
  hug:i=>add(add(buf(1.4),cry(1.1,line([0,330],[.3,392],[.6,349],[.85,415+20*i],[1.1,392]),lips([0,'m',0],[.15,'u',.9],[.6,'m',.8],[.85,'u',.8],[1.1,'u',0]),{sc:1.2,vib:.014})),ticks(5,.09,.16),.35,.35)});
/* ---- Knives: polite. Metal that has been put away neatly ---- */
const steel=(f,d,g=1)=>ring(d*5,[[f,.5*g,d],[f*1.502,.26*g,d*.7],[f*2.01,.15*g,d*.5],[f*2.68,.05*g,d*.3]]);
beast('knife',{
  calm:i=>i===0?add(add(buf(1.1),steel(784,.18)),steel(988,.16),.13,.7):i===1?add(cry(.55,line([0,247],[.2,294],[.55,262]),lips([0,'n',0],[.1,'n',1],[.55,'n',0]),{sc:1.0,tilt:2600}),steel(1175,.14),.1,.18):add(swoosh(.12,1200,2300,1.6,.4),steel(1047,.14),.08,.5),
  mad:i=>{const x=buf(1.1);add(x,swoosh(.34,900,2700,1.6,.8),0,1);for(const[f,t]of[[1187,.18],[1262,.24],[1760,.28]])add(x,trem(steel(f*(1+.04*i),.20),23,.35),t,.8);add(x,cry(.7,line([0,170],[.2,262],[.7,150]),lips([0,'e',.2,.4],[.15,'i',1,.6],[.7,'e',0]),{sc:1.02,growl:.4,jit:.03,breath:.14,tilt:2800}),.05,.9);return lp(x,3700)},
  hurt:i=>add(add(ring(.4,[[540+40*i,.5,.05],[873,.4,.04],[1391,.25,.03],[2110,.1,.02]],1,1,1),thump(170,.014,1,.7),0,.5),cry(.2,line([0,330],[.05,400],[.2,240]),lips([0,'e',.8],[.2,'E',0]),{sc:1.02,breath:.05}),.01,.7),
  hug:i=>add(add(buf(1.6),cry(1.0,line([0,247],[.3,294],[.7,262],[1,277+10*i]),lips([0,'n',0],[.15,'n',1],[1,'n',0]),{sc:1.0,vib:.01})),steel(1175,.30),.25,.22)});
/* ---- Lightning: a sheep, more or less ---- */
const bleat=(T,f,o={},e='e')=>{const x=cry(T,t=>f(t)*(1+.035*sin(t*TAU*(o.hz||8.5))),lips([0,'m',.2],[.05,e,1,.15],[T*.8,'a',.8,.2],[T,'E',0]),{sc:1,jit:.02,tilt:2600,...o});return each(x,(t,v)=>v*(.72+.28*sin(t*TAU*(o.hz||8.5)+.8)))};
const spit=(T,n,g=1)=>{const x=buf(T);for(let i=0;i<n;i++)add(x,grain(rr(1500,3200),1.4,.0013,g*pow(R(),1.4)),T*R());return x};
beast('storm',{
  calm:i=>lp(add(bleat([.62,.8,.5][i],line([0,150],[.1,[186,172,208][i]],[.8,150]),{sc:.92,hz:7.6}),spit(.5,8),.04,.35),3300),
  mad:i=>{const T=1.0,x=bleat(T,line([0,170],[.18,300-20*i],[.7,270],[T,170]),{sc:.88,hz:11,growl:.4,jit:.04,breath:.1,tilt:3200},'a'),b=pink(1.4);bp(b,240,.6);amp(b,bell_(1.4,.35,.05));const y=buf(1.4);add(y,x);add(y,b,.05,2);add(y,spit(.9,34),0,.8);return lp(y,3400)},
  hurt:i=>add(bleat(.26,line([0,250],[.05,340-30*i],[.26,210]),{sc:.92}),spit(.2,8),0,.5),
  hug:i=>lp(add(bleat(1.0,line([0,150],[.2,178],[.6,160],[1,144]),{sc:.92,hz:6.8,tilt:1700},'m'),spit(.8,7),.1,.22),2600)});
/* ---- The Angel. Three voices in one, and all of them very young ---- */
const choir=(T,l,v,env,o={})=>{const x=buf(T);for(const[n,g,d]of l)add(x,cry(T-d,t=>nt(n)*(1+.0045*sin(t*TAU*5.1+n)),(m=>{const S=[m[0],m[1],m[2],0,0,0];return t=>{S[3]=env(t);S[4]=.25*S[3];return S}})(MOUTH[v]),{sc:1.18,tilt:2000,breath:.05,jit:.004,shim:.03,...o}),d,g);return x};
beast('cherub',{
  calm:i=>lp(add(choir(.95,[[[24,.6,0]],[[27,.6,0]],[[22,.6,0]]][i],'a',line([0,0],[.12,1],[.4,.7],[.95,0])),choir(.8,[[[31,.5,0]],[[34,.5,0]],[[27,.5,0]]][i],'a',line([0,0],[.12,1],[.35,.7],[.8,0])),.15,.8),3800),
  mad:i=>choir(.8,[[24,.6,0],[25,.5,0]],'a',line([0,0],[.1,1],[.8,0])),hurt:i=>choir(.4,[[27,.6,0]],'o',line([0,0],[.04,1],[.4,0])),
  hug:i=>lp(add(choir(1.8,[[24,.5,0],[31,.4,.12],[36,.25,.26]],'a',line([0,0],[.2,1],[.9,.7],[1.8,0])),harp(nt(24),.5,.5),0,.5),3800)});
beast('fallen',{
  calm:i=>lp(choir(2.2,[[3,.5,0],[10,.5,0],[15,.35,.1]],'o',line([0,0],[.7,1],[2.2,0]),{sc:.95}),2600),
  mad:i=>{const T=2.6,x=choir(T,[[-9,.6,0],[-2,.6,0],[3,.5,.03],[4,.42,.05],[10,.4,.02],[15,.3,.05],[16,.22,.05]],'a',line([0,0],[.35,1],[1.6,.85],[T,0]),{sc:.92,growl:.15,tilt:2700,jit:.012}),b=pink(T);bp(b,210,.6);amp(b,line([0,0],[.3,1],[T,0]));add(x,b,0,1.6);const w=pink(T);sv(w,'bp',line([0,500],[.5,1500],[T,400]),.9);amp(w,line([0,0],[.4,.7],[T,0]));return lp(add(x,w,0,.7),3300)},
  hurt:i=>lp(choir(.95,[[3,.5,0],[10,.5,0],[11,.35,0],[22,.25,0]],i?'o':'a',line([0,0],[.05,1],[.4,.6],[.95,0]),{sc:.98,growl:.12}),3000),
  hug:i=>lp(choir(2.6,[[3,.5,0],[10,.45,.08],[15,.35,.16],[19,.3,.26],[22,.2,.36]],'o',line([0,0],[.4,1],[1.4,.8],[2.6,0]),{sc:1.0}),3000)});
/* ---- animals ---- */
S('sheep',6,-29,i=>{const k=[1,.9,1.12,.96,1.06,1.2][i],T=[.72,.9,.6,.8,.66,.54][i];return bleat(T,line([0,190*k],[.09,248*k],[T*.7,228*k],[T,190*k]),{sc:.98+.05*(k-1),hz:8.2+1.4*(k-1),tilt:2500})});
S('goose',5,-28,i=>{const x=buf(.75),k=[1,1.08,.94,1.03,.98][i],h=t0=>{const T=.20,q=cry(T,line([0,340*k],[.03,455*k],[.12,430*k],[T,330*k]),t=>[860,1380,2500,line([0,.1],[.018,1],[.14,.9],[T,0])(t),.12,0],{sc:1,tilt:3000,jit:.02,breath:.05,wide:1.5});add(x,q,t0)};h(0);if(i!==2)h(.27);if(i===3)h(.52);return lp(x,3600)});
S('goose.hiss',2,-31,()=>lp(add(hiss(.8,1900,.8,line([0,0],[.12,1],[.5,.8],[.8,0])),cry(.7,()=>105,lips([0,'E',0,1],[.2,'E',.25,1],[.7,'E',0]),{sc:1.1,breath:.3}),0,.8),3400));
S('duck',5,-30,i=>{const n=[3,2,4,1,2][i],x=buf(n*.2+.1);for(let j=0;j<n;j++){const k=(1-.045*j)*rr(.97,1.03),T=.13;add(x,trem(cry(T,line([0,205*k],[.02,236*k],[T,186*k]),t=>[1080,1880,2700,line([0,.1],[.012,1],[.085,.8],[T,0])(t),.15,0],{sc:1,growl:.35,jit:.03,tilt:3000,wide:1.5}),62,.35),j*rr(.17,.20),1-.12*j)}return lp(x,3500)});
S('hen',6,-31,i=>{const x=buf(1.3),b=(t,k,T=.075,up=0)=>add(x,cry(T,line([0,330*k],[.018,430*k*(1+up)],[T,300*k]),t=>[760,1500,2700,line([0,.1],[.010,1],[T*.6,.7],[T,0])(t),.10,0],{sc:1.1,tilt:2600,jit:.02,wide:1.4}),t);let t=0;const n=[2,3,4,3,5,2][i];for(let j=0;j<n;j++){b(t,rr(.94,1.06));t+=rr(.13,.24)}if(i>3){add(x,cry(.42,line([0,340],[.1,590],[.28,560],[.42,380]),t=>[820,1500,2750,line([0,.1],[.04,1],[.3,.9],[.42,0])(t),.15,0],{sc:1.1,tilt:2800,jit:.02,growl:.15,wide:1.4}),t)}return lp(x,3500)});
S('cat',4,-29,i=>{const k=[1,1.1,.94,1.22][i],T=[.62,.48,.80,.34][i];return lp(cry(T,line([0,430*k],[T*.35,680*k],[T*.7,610*k],[T,430*k]),lips([0,'m',.15],[T*.14,'i',.7,.1],[T*.42,'a',1,.12],[T*.8,'u',.6,.1],[T,'u',0]),{sc:1.32,tilt:2700,jit:.012,breath:.04}),4000)});
S('purr',1,-31,()=>{const T=2.4,x=pink(T);bp(x,230,.6,true);const y=pink(T);bp(y,640,.8,true);add(x,y,0,.7);each(x,(t,v)=>v*pow(abs(sin(t*Math.PI*24.5833)),2)*(.55+.45*sin(t/T*TAU-1.2)));return x},{loop:1});
S('crow',4,-31,i=>{const n=[2,3,1,2][i],x=buf(n*.42+.2);for(let j=0;j<n;j++){const T=rr(.24,.32),k=rr(.94,1.06);add(x,cry(T,line([0,360*k],[.05,470*k],[T,340*k]),t=>[1050,1650,2550,line([0,.1],[.03,1],[T*.7,.9],[T,0])(t),.5,0],{sc:1,growl:.45,jit:.07,shim:.25,breath:.2,tilt:3000,wide:1.6}),j*.40)}return lp(x,3200)});
S('frog',4,-32,i=>{const x=buf(.7),c=(t,T,hz,f)=>{const n=floor(T*hz);for(let j=0;j<n;j++)add(x,ring(.05,[[f,.5,.007],[f*2.1,.28,.005]],1,1,1),t+j/hz,sin((j+.7)/(n+.4)*Math.PI))};const f=[620,540,700,480][i];c(0,.16,[58,46,64,40][i],f);if(i%2===0)c(.22,.20,[66,0,74,0][i],f*1.16);return lp(x,2600)});
/* wings: a hen that jumps up, a goose that shows how big it is, and something larger */
S('flap',4,-30,i=>{const n=[4,6,3,5][i],x=buf(n*.11+.25);for(let j=0;j<n;j++)add(x,swoosh(.075,rr(420,520),rr(900,1200),.8,.45),j*rr(.085,.11),1-.1*j);return lp(x,2600)});
S('flap.big',3,-24,()=>{const x=buf(.8);add(x,swoosh(.30,190,520,.7,.45),0,1);add(x,swoosh(.24,420,900,.8,.5),.04,.35);return lp(x,1800)});
/* the god devil's look when it doesn't let go: low and wide, like a choir from far away, with something burning under it */
S('beam4',2,-25,i=>{const T=2.7,x=buf(T),q=drift(T,[1,2,3]);for(const[f,g]of[[73.4,1],[110,.7],[146.8,.55],[155.6,.28],[220,.16]])add(x,tone(T,()=>f*(1+.002*i),.5),0,g*.5);const n=pink(T);sv(n,'bp',t=>420+260*q(t/T),.9);for(let k=0;k<x.length;k++){const t=k/SR;x[k]=x[k]*(.75+.25*Math.sin(t*TAU*5.2))+(n[k]||0)*.9}amp(x,t=>Math.min(1,t/.12)*Math.min(1,(T-t)/.5));return lp(x,1500)});
const about=()=>[],flow=()=>()=>null;
</script>
<script type="text/plain" id="snd-rec">@@DATA:snd.rec.json@@</script>
<script type="text/plain" id="snd-vox">@@DATA:snd.vox.json@@</script>
<script type="text/plain" id="snd-say">@@DATA:snd.say.json@@</script>
