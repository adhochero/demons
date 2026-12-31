/* ================= the band =================
   The players for the music. Unlike the small instruments from before, each of these plays whole notes: it knows how long one lasts, where it comes from and how hard it's played. Most of them are a group of people, a little apart and never quite together, because that's what makes it wide and alive.
   Everything comes back as two lists, for left and right */
const TN=2048,hz=m=>440*pow(2,(m-69)/12),cents=c=>pow(2,c/1200);
const st2=s=>[buf(s),buf(s)];
/* one round of a wave, drawn from its overtones. k(j,f): how strong overtone j is, at f Hz. Kept, three half steps share one */
const TABS=new Map();
function tab(name,f,k,rough=false){const q=round_(4*Math.log2(f/55)),id=name+q;let t=TABS.get(id);if(t)return t;const F=55*pow(2,q/4),n=max(1,min(70,floor(SR*.46/(F*1.1))));t=new Float32Array(TN+1);let m=0;
  for(let j=1;j<=n;j++){const a=k(j,F*j);if(abs(a)<1e-4)continue;const p=rough?R()*TAU:0;for(let i=0;i<TN;i++)t[i]+=a*sin(TAU*((i*j)%TN)/TN+p)}let e=0;for(let i=0;i<TN;i++)e+=t[i]*t[i];m=1/sqrt(e/TN+1e-12);for(let i=0;i<TN;i++)t[i]*=m*.5;t[TN]=t[0];TABS.set(id,t);return t}
/* one player: goes round that wave. vib: how far it trembles (in cents), from: slides here from that pitch, scoop: starts a little too low */
function osc(x,t,f,g,{at=0,n=x.length,vib=0,vr=5.5,vd=.22,from=0,gl=.05,scoop=0,st=.05,drift=5,ph=R()}={}){let p=ph*TN,d0=N(),d1=N(),dk=0;const K=TN/SR,vp=R()*TAU,e=min(x.length,at+n);
  for(let i=at;i<e;i+=32){const s=(i-at)/SR;if((dk+=32/SR/.35)>=1){dk-=1;d0=d1;d1=N()}let c=drift*mix(d0,d1,dk);if(vib)c+=vib*smooth((s-vd*.4)/vd)*sin(s*vr*TAU+vp);if(scoop)c-=scoop*exp(-s/st);let F=f*cents(c);if(from&&s<gl*2.2)F=F*pow(from/f,1-smooth(s/gl/2.2));const D=F*K,m=min(e,i+32);
    for(let j=i;j<m;j++){const q=p|0,v=t[q]+(t[q+1]-t[q])*(p-q);x[j]+=v*g;p+=D;if(p>=TN)p-=TN}}return x}
/* comes up, stays, goes: a, d (down to s), and r after the end of the note */
const env=(l,D,{a=.01,d=.2,s=.8,r=.08,k=1}={})=>{for(const x of l)for(let i=0;i<x.length;i++){const t=i/SR;let v=t<a?pow(t/a,k):s+(1-s)*exp(-(t-a)/d);if(t>D)v*=exp(-(t-D)/r*2.3);x[i]*=v}return l};
const both=(l,f)=>{for(const x of l)f(x);return l};
/* a group: so many players spread from left to right */
function group(sec,f,t,{n=5,wide=.8,det=9,vib=10,vr=5.6,...o}={}){const l=st2(sec),g=1/sqrt(n);for(let i=0;i<n;i++){const p=n>1?(i/(n-1)*2-1)*wide*(i%2?1:-1):0,c=det*(n>1?(i/(n-1)*2-1):0)+N()*2,x=osc(buf(sec),typeof t==='function'?t(i):t,f*cents(c),g,{vib:vib*rr(.7,1.25),vr:vr*rr(.9,1.1),at:floor(R()*.012*SR*(n>1?1:0)),...o}),a=(p+1)*Math.PI/4;add(l[0],x,0,cos(a)*1.41);add(l[1],x,0,sin(a)*1.41)}return l}
/* what stands in one place needs only one list, and where that is */
const place=(x,p=0)=>{const l=[x];l.p=p;return l};
/* a real string: a pluck that runs round and round and loses a little every time. t60: how long until it's gone, bright: how hard it's plucked, pos: where */
function string(f,T,t60,bright,pos=.21){const N_=SR/f-.5,n0=floor(N_-.3),fr=N_-n0,ap=(1-fr)/(1+fr),x=buf(T),d=new Float32Array(n0+1),g=pow(.001,1/(f*t60));
  let e=noise(d.length/SR+.01).subarray(0,d.length).slice();for(let p=0;p<2;p++){let y=0;const a=1-exp(-TAU*bright/SR);for(let i=0;i<e.length;i++)e[i]=y+=a*(e[i]-y)}const q=max(1,round_(pos*n0)),c=e.slice();let m=0;for(let i=0;i<e.length;i++){c[i]=e[i]-e[(i-q+e.length)%e.length];m+=c[i]}m/=e.length;for(let i=0;i<e.length;i++)d[i]=c[i]-m;
  let i=0,z=0,ax=0,ay=0;for(let k=0;k<x.length;k++){const v=d[i],l=.5*(v+z);z=v;const y=ap*l+ax-ap*ay;ax=l;ay=y;x[k]=v;d[i]=y*g;if(++i>=n0)i=0}return x}
/* a bump at some pitch */
const hill=(f,c,w)=>1/(1+pow((f-c)/w,2));

const BAND={
  /* ---- things you hit ---- */
  xyl(m,D,v){const f=hz(m),d=.30*pow(440/f,.6),x=ring(min(1.4,d*5),[[f,.8,d],[f*3.0,.30*v,d*.42],[f*6.1,.16*v,d*.20],[f*10.2,.06*v,.012]]);const n=noise(.02);bp(n,min(5200,f*4),1);amp(n,t=>.55*v*ad(t,.0005,.0022));add(x,n);add(x,ring(.06,[[430,.12*v,.010],[760,.10*v,.007]]));return place(ends(x,.0008),lim((m-76)/40,-.5,.5))},
  mar(m,D,v){const f=hz(m),d=.62*pow(262/f,.7),x=ring(min(2.6,d*5),[[f,.9,d],[f*3.97,.17*v,d*.26],[f*9.6,.05*v,.018],[f*1.004,.12,d*1.1]]);const n=noise(.03);lp(n,900);amp(n,t=>.35*v*ad(t,.001,.005));add(x,n);return place(ends(x,.0016),lim((m-66)/34,-.55,.55))},
  kal(m,D,v){const f=hz(m),d=.85*pow(392/f,.55),x=ring(min(2.8,d*4.5),[[f,.80,d],[f*2.01,.20*v,d*.45],[f*3.02,.12*v,d*.28],[f*5.98,.26*v,.045],[f*8.7,.08*v,.016],[f*.997,.18,d*.9]]);const n=noise(.03);bp(n,820,.9);amp(n,t=>.5*v*ad(t,.0012,.0045));add(x,n);add(x,ring(.18,[[212,.20*v,.030]]));return place(ends(x,.0014),lim((m-72)/30,-.5,.5))},
  cel(m,D,v){const f=hz(m),d=1.15*pow(523/f,.55),l=st2(min(3.6,d*4.4));l.forEach((x,c)=>{const k=cents(c?2.2:-2.2);add(x,ring(x.length/SR,[[f*k,.72,d],[f*2.003*k,.05,d*.5],[f*3.01*k,.10*v,d*.30],[f*4.24*k,.10*v,d*.16],[f*6.9*k,.05*v,.05]]));const n=noise(.02);bp(n,2300,.9);amp(n,t=>.16*v*ad(t,.0006,.0028));add(x,n);ends(x,.0012)});return l},
  glo(m,D,v){const f=hz(m),d=1.3*pow(1046/f,.5),l=st2(min(4,d*4));l.forEach((x,c)=>{const k=cents(c?1.5:-1.5);add(x,ring(x.length/SR,[[f*k,.6,d],[f*2.756*k,.24*v,d*.36],[f*5.40*k,.10*v,d*.14],[f*8.93*k,.04*v,.03]]));ends(x,.0008)});return l},
  /* a bell that hangs in a tower */
  bel(m,D,v){const f=hz(m),l=st2(5.5);l.forEach((x,c)=>{const k=c?1.0012:.9988;add(x,ring(5.5,[[f*.5*k,.28,2.2],[f*k,.5,1.5],[f*1.19*k,.30,1.1],[f*1.5*k,.16,.8],[f*2*k,.34,.7],[f*2.52*k,.12,.4],[f*3.01*k,.10,.3],[f*4.17*k,.06,.16]],1,1,1));ends(x,.003)});return l},
  /* ---- strings ---- */
  piz(m,D,v){const f=hz(m),t=lim(.58*pow(220/f,.42),.26,.95),l=st2(min(1.5,t*1.7));for(let i=0;i<4;i++){const x=string(f*cents(N()*7),min(1.4,t*1.6),t*rr(.85,1.15),mix(1700,4300,v),rr(.22,.32)),a=((i/3*2-1)*.6+1)*Math.PI/4,o=i*rr(.002,.0048);add(l[0],x,o,cos(a)*.62);add(l[1],x,o,sin(a)*.62)}return both(l,x=>{pk(x,285,4,1.2);pk(x,520,3,1.2);pk(x,1150,2.5,1);pk(x,2700,3,1);const n=noise(.02);bp(n,1500,.8);amp(n,t=>.10*v*ad(t,.0008,.003));add(x,n);ends(x,.0012)})},
  /* a big one, plucked with a finger */
  bas(m,D,v,o={}){const f=hz(m),T=min(2.2,D+.22),x=string(f,T,1.9,mix(520,1500,v),.30);const y=osc(buf(T),tab('sub',f,j=>[1,.34,.16,.05][j-1]||0),f,1.1,{from:o.from?hz(o.from):0,gl:.035,drift:2,ph:0});env([y],D,{a:.008,d:.5,s:.35,r:.07});env([x],D,{a:.001,d:9,s:1,r:.07});add(x,y);each(x,(t,v)=>tanh(v*1.5)*.72);pk(x,700,4,.9);const n=noise(.03);bp(n,1300,.8);amp(n,t=>.10*v*ad(t,.001,.004));add(x,n);lp(x,2600);return place(ends(x,.002),0)},
  /* the same, but for something darker: round, and it slides */
  sub(m,D,v,o={}){const f=hz(m),T=D+.16,x=osc(buf(T),tab('sb2',f,j=>[1,.5,.26,.12,.06,.03][j-1]||0),f,1.2,{from:o.from?hz(o.from):0,gl:.05,drift:1.5,ph:0});env([x],D,{a:.006,d:.24,s:.62,r:.05});each(x,(t,v)=>tanh(v*2.1)*.62);const c=noise(.02);bp(c,1000,.8);amp(c,t=>.14*v*ad(t,.0008,.004));add(x,c);pk(x,420,3,.8);return place(lp(ends(x,.003),1900),0)},
  /* bows: long ones */
  str(m,D,v,{a=.16,r=.34,br=1}={}){const f=hz(m),B=x=>.35+1.0*hill(x,300,130)+.8*hill(x,560,190)+.5*hill(x,1150,300)+.55*hill(x,2700,800),t=i=>tab('st'+i%3,f,(j,x)=>pow(j,-1.02)*B(x*(1+.03*(i%3-1)))/(1+pow(x/(2600+3400*v*br),2.4)),true),l=group(D+r*1.6,f,t,{n:7,wide:.95,det:11,vib:11,vr:5.5});env(l,D,{a,d:1,s:.94,r,k:1.3});const n=st2(D+r);both(n,x=>{each(x,()=>N());bp(x,2900,.7);each(x,(t,q)=>q*.020*v*min(1,t/a)*(t>D?0:1))});return l.map((x,i)=>add(hp(x,110),n[i]))},
  /* and short ones */
  spi(m,D,v){const f=hz(m),B=x=>.4+1.0*hill(x,320,140)+.8*hill(x,600,200)+.6*hill(x,1200,320)+.7*hill(x,2800,800),t=i=>tab('sp'+i%3,f,(j,x)=>pow(j,-.92)*B(x)/(1+pow(x/(3000+3200*v),2.2)),true),l=group(.42,f,t,{n:6,wide:.9,det:10,vib:0,drift:8});return both(l,x=>{amp(x,t=>t<.009?smooth(t/.009):exp(-(t-.009)/(.062+.05*(D>.16?1:0)))+.0);const n=noise(.05);bp(n,2400,.8);amp(n,t=>.26*v*ad(t,.002,.009));add(x,n);hp(x,120)})},
  /* one or two fiddles. They slide into the notes, and tremble only on the long ones */
  fid(m,D,v,o={}){const f=hz(m),B=x=>.25+1.0*hill(x,285,70)+1.1*hill(x,480,110)+.7*hill(x,720,130)+.35*hill(x,1150,260)+1.0*hill(x,2600,650)+.4*hill(x,3700,600),l=st2(D+.10),T=tab('fi',f,(j,x)=>pow(j,-.86)*B(x)/(1+pow(x/5600,4)));for(const[c,p,at]of[[-5,-.22,0],[6,.26,.011]]){const x=osc(buf(D+.10),T,f*cents(c),.8,{vib:D>.22?17:0,vr:rr(5.4,6),vd:.16,from:o.from?hz(o.from):0,gl:.028,scoop:o.from?0:34,st:.020,drift:4,at:floor(at*SR)}),n=noise(D+.10);bp(n,3100,.8);add(x,n,0,.05*v);const a=(p+1)*Math.PI/4;add(l[0],x,0,cos(a));add(l[1],x,0,sin(a))}return env(l,D,{a:.022,d:.12,s:.80,r:.05})},
  /* ---- blown ---- */
  whi(m,D,v,o={}){const f=hz(m),x=osc(buf(D+.09),tab('wh',f,j=>[1,.13,.06,.018][j-1]||0),f,1,{vib:D>.26?13:0,vr:5.2,vd:.24,from:o.from?hz(o.from):0,gl:.022,scoop:o.from?0:40,st:.012,drift:3});env([x],D,{a:.016,d:.10,s:.86,r:.045});const n=noise(D+.09),c=n.slice();bp(n,f,7);bp(c,f*2.02,4);env([n,c],D,{a:.012,d:.03,s:.34,r:.04});add(x,n,0,.42);add(x,c,0,.20);const k=noise(.03);bp(k,f*3,1.2);amp(k,t=>.20*v*ad(t,.002,.007));add(x,k);return place(x,o.p||0)},
  cla(m,D,v,o={}){const f=hz(m),H=[1,.025,.55,.035,.30,.06,.17,.06,.10,.05,.06,.035,.03,.02],x=osc(buf(D+.08),tab('cl'+(v>.6?1:0),f,(j,x)=>(H[j-1]||0)*pow(j,v>.6?0:-.35)/(1+pow(x/4200,4))),f,1,{vib:D>.4?7:0,vr:4.9,from:o.from?hz(o.from):0,gl:.026,scoop:o.from?0:20,st:.014,drift:3});env([x],D,{a:.020,d:.12,s:.86,r:.045});const n=noise(D+.08);bp(n,1900,.7);env([n],D,{a:.01,d:.05,s:.4,r:.03});add(x,n,0,.035);return place(x,o.p===undefined?-.18:o.p)},
  /* a bassoon. Short and dry, it can't help being funny */
  bsn(m,D,v,o={}){const f=hz(m),x=osc(buf(D+.08),tab('bn',f,(j,x)=>pow(j,-.35)*(1.0*hill(x,480,150)+.42*hill(x,1180,260)+.10+.12*hill(x,2700,500))/(1+pow(x/3600,4))),f,1,{vib:D>.4?9:0,vr:5,from:o.from?hz(o.from):0,gl:.025,scoop:26,st:.012,drift:3});env([x],D,{a:.014,d:.10,s:.80,r:.04});const n=noise(.03);bp(n,900,.9);amp(n,t=>.10*v*ad(t,.001,.005));add(x,n);return place(x,o.p===undefined?.16:o.p)},
  /* the big one at the back that says oom */
  tub(m,D,v){const f=hz(m),l=st2(D+.12);const x=osc(buf(D+.12),tab('tu',f,(j,x)=>pow(j,-.75)*(1+.8*hill(x,330,160))/(1+pow(x/(700+900*v),2.4))),f,1.1,{scoop:55,st:.016,drift:3});env([x],D,{a:.018,d:.09,s:.62,r:.05});const n=noise(.04);lp(n,500);amp(n,t=>.22*v*ad(t,.003,.010));add(x,n);return l.map((y,i)=>add(y,x,i*.0004,1))},
  hor(m,D,v,o={}){const f=hz(m),t=i=>tab('ho'+(v>.6?1:0),f,(j,x)=>pow(j,-.5)*(1+.9*hill(x,420,200)+.3*hill(x,1100,350))/(1+pow(x/(v>.6?1700:1050),3))),l=group(D+.35,f,t,{n:3,wide:.5,det:6,vib:0,scoop:22,st:.03,drift:5,from:o.from?hz(o.from):0,gl:.045});return env(l,D,{a:.055,d:.5,s:.88,r:.20,k:1.4})},
  /* a squeezebox: two tongues for every note, not quite the same */
  sqz(m,D,v){const f=hz(m),t=tab('sq',f,(j,x)=>(j===1?.8:pow(j,-.72))*(1+.5*hill(x,900,400)+.5*hill(x,2300,700))/(1+pow(x/4600,3))),l=group(D+.09,f,t,{n:3,wide:.55,det:13,vib:0,drift:1.5});return env(l,D,{a:.028,d:.3,s:.86,r:.055})},
  /* ---- people ---- */
  /* a choir. vow: what they sing */
  cho(m,D,v,{vow='o',a=.22,r=.42,n=8}={}){const f=hz(m),man=m<57,V=(man?{a:[[650,90,1],[1080,110,.50],[2650,170,.30],[2900,180,.24]],o:[[400,70,1],[800,90,.32],[2600,180,.16],[2800,200,.12]],u:[[340,60,1],[620,80,.12],[2700,200,.09]],m:[[260,70,1],[1150,160,.05],[2300,200,.03]]}:{a:[[820,110,1],[1200,130,.52],[2900,220,.20],[3700,260,.16]],o:[[480,90,1],[840,110,.30],[2830,220,.12],[3600,240,.07]],u:[[370,80,1],[720,100,.16],[2750,220,.06]],m:[[290,80,1],[1300,180,.05],[2500,220,.03]]})[vow],
      t=i=>{const k=1+.05*(i%3-1);return tab('c'+vow+(man?1:0)+i%3,f,(j,x)=>{let g=.012;for(const[c,w,q]of V)g+=q*hill(x/k,c,w*1.25);return g*pow(j,-.42)},true)},l=group(D+r*1.7,f,t,{n,wide:.95,det:13,vib:man?14:22,vr:5.3,vd:.35,scoop:30,st:.07,drift:9});env(l,D,{a,d:1,s:.94,r,k:1.2});
      const b=st2(D+r);both(b,x=>{each(x,()=>N());const y=x.slice();bp(x,V[0][0],2);bp(y,V[1][0]*1.1,2);add(x,y,0,.8);each(x,(t,q)=>q*.10*(t<a?smooth(t/a):t>D?exp(-(t-D)/r*3):1))});return l.map((x,i)=>add(x,b[i]))},
  /* one voice, from somewhere far away. It slides from note to note */
  gho(m,D,v,o={}){const f=hz(m),T=D+.5,l=st2(T),F=[[430,95,1],[880,120,.42],[2850,260,.13],[3700,300,.07]],t=tab('gh',f,(j,x)=>{let g=.01;for(const[c,w,q]of F)g+=q*hill(x,c,w*1.3);return g*pow(j,-.35)});for(const[c,p,g,at]of[[0,0,.8,0],[-9,-.6,.34,.017],[8,.6,.34,.024]]){const x=osc(buf(T),t,f*cents(c),g,{vib:26,vr:5.2,vd:.45,from:o.from?hz(o.from):0,gl:.085,scoop:o.from?0:70,st:.06,drift:7,at:floor(at*SR)}),a=(p+1)*Math.PI/4;add(l[0],x,0,cos(a));add(l[1],x,0,sin(a))}env(l,D,{a:o.from?.05:.13,d:1,s:.92,r:.36,k:1.2});const b=noise(T);bp(b,1500,.8);env([b],D,{a:.08,d:.2,s:.5,r:.2});return both(l,x=>add(x,b,0,.045))},
  /* a few of them shout: hey! hah! */
  sho(m,D,v,{w='a'}={}){const l=st2(.62),V={a:[[760,110,1],[1250,130,.6],[2700,220,.25]],e:[[500,90,1],[1850,160,.5],[2600,200,.3]],o:[[460,90,1],[820,110,.45],[2700,220,.10]]}[w];for(let i=0;i<7;i++){const man=i%2,f=hz(m+[0,-12,0,-12,7,-5,0][i])*rr(.985,1.02),k=man?.94:1.12,t=tab('s'+w+man,f,(j,x)=>{let g=.02;for(const[c,b,q]of V)g+=q*hill(x/k,c,b*1.3);return g*pow(j,-.3)},true),T=.42,x=buf(T);let p=R()*TN;for(let j=0;j<x.length;j++){const s=j/SR,F=f*(1+.16*exp(-pow((s-.07)/.06,2))-.16*smooth((s-.12)/.16));const q=p|0;x[j]=(t[q]+(t[q+1]-t[q])*(p-q))*(s<.035?0:1)*ad(s-.030,.018,.070*(D>.2?1.8:1));p+=F*TN/SR;if(p>=TN)p-=TN}const h=noise(.12);bp(h,V[0][0]*1.5,.9);amp(h,s=>.55*ad(s,.018,.020));add(x,h);const a=((i/6*2-1)*.85+1)*Math.PI/4,o=rr(0,.022);add(l[0],x,o,cos(a)*.5);add(l[1],x,o,sin(a)*.5)}return l},
  /* ---- drums. m: which one of a few ---- */
  kik(m,D,v){const x=buf(.42);let p=0;each(x,t=>{const f=50+92*exp(-t/.022);p+=f/SR;return sin(p*TAU)*ad(t,.0015,.105)*1.1});const n=noise(.03);lp(n,1500);amp(n,t=>.5*v*ad(t,.0006,.0045));add(x,n);add(x,ring(.1,[[178,.26,.020],[262,.12,.013]]));each(x,(t,q)=>tanh(q*1.35)*.8);return place(ends(x,.001),0)},
  /* a big drum in a big room */
  bom(m,D,v){const k=[1,.94,1.06][m%3],x=ring(1.3,[[58*k,.9,.24],[93*k,.6,.16],[134*k,.45,.10],[181*k,.34,.07],[247*k,.24,.045],[338*k,.15,.03]],1,1,1),n=noise(.25);sv(n,'lp',t=>mix(2600,300,smooth(t/.08)),.7);amp(n,t=>ad(t,.0015,.032));add(x,n,0,1.0);return place(ends(x,.0015),0)},
  /* a drum you hold in one hand: low, and near the edge */
  bod(m,D,v){const hi=m%2,k=rr(.97,1.03),x=buf(.5);let p=0;each(x,t=>{p+=(hi?(205+46*exp(-t/.018)):(88+38*exp(-t/.020)))*k/SR;return sin(p*TAU)*ad(t,.0012,hi?.055:.095)*.95});add(x,ring(.2,hi?[[388*k,.32,.026],[585*k,.20,.016],[910*k,.12,.010]]:[[176*k,.36,.045],[262*k,.22,.028],[401*k,.12,.018]],1,1,1));const n=noise(.03);bp(n,hi?2400:1500,.9);amp(n,t=>(hi?.75:.55)*v*ad(t,.0006,.0035));add(x,n);return place(ends(x,.001),hi?.12:-.05)},
  rim(m,D,v){const k=[1,1.12,.92][m%3],x=ring(.14,[[820*k,.5,.014],[1290*k,.36,.010],[2210*k,.20,.006],[3400*k,.10,.003]],1,1,1),n=noise(.02);bp(n,2600,.8);amp(n,t=>.4*ad(t,.0005,.0025));add(x,n);return place(ends(x,.0006),.35)},
  /* bones: two of them, knocked together */
  bon(m,D,v){const k=[1,1.19,.84,1.07][m%4],x=buf(.2);for(const[t,g,q]of[[0,1,1],[.013,.5,1.05]])add(x,ring(.12,[[1080*k*q,.55,.016],[1760*k*q,.40,.010],[2890*k*q,.22,.006],[4300*k*q,.08,.003]],1,1,1),t,g);return place(ends(x,.0006),m%2?.5:-.45)},
  snp(m,D,v){const l=st2(.2);for(let i=0;i<3;i++){const f=rr(1750,2500),x=buf(.16);for(const[t,g]of[[0,.45],[.007+.003*R(),1]]){const n=noise(.08);bp(n,f,1.6);amp(n,u=>g*(ad(u,.0007,.0075)+.12*ad(u,.004,.026)));add(x,n,t,1.6)}const a=((i-1)*.6+1)*Math.PI/4,o=i*rr(.001,.006);add(l[0],x,o,cos(a)*.75);add(l[1],x,o,sin(a)*.75)}return l},
  clp(m,D,v){const l=st2(.42);for(let i=0;i<7;i++){const f=rr(950,1700),n=noise(.12);bp(n,f,1.1);amp(n,u=>ad(u,.0008,.011));const a=((i/6*2-1)*.8+1)*Math.PI/4,o=.002+rr(0,.020);add(l[0],n,o,cos(a)*.62);add(l[1],n,o,sin(a)*.62)}both(l,x=>{const n=noise(.3);bp(n,1300,.7);amp(n,u=>.20*ad(u,.012,.050));add(x,n)});return l},
  brs(m,D,v){const l=st2(.36);both(l,x=>{const n=noise(.34);hp(n,700);lp(n,7200);amp(n,u=>ad(u,.004+.006*(1-v),.030+.028*v));add(x,n,0,.8)});const b=ring(.16,[[186,.55,.030],[331,.30,.018]]);return both(l,x=>{add(x,b,0,.55);ends(x,.0015)})},
  shk(m,D,v){const n=noise(.12),k=[1,.9,1.1,.96][m%4];hp(n,3600);pk(n,6300*k,7,1.1);amp(n,t=>pow(sin(min(1,t/.030)*Math.PI/2),2)*exp(-max(0,t-.030)/(.012+.010*v)));return place(n,.32)},
  tam(m,D,v){const l=st2(.5);both(l,x=>{for(let i=0;i<13;i++){const t=.002+pow(R(),1.8)*.075;add(x,ring(.34,[[rr(4200,9800),.30,rr(.015,.075)],[rr(6000,10800),.18,rr(.01,.04)]],1,1,1),t,rr(.4,1))}const n=noise(.08);hp(n,4200);amp(n,t=>.5*ad(t,.0015,.014));add(x,n)});return l},
  /* sleigh bells */
  slb(m,D,v){const l=st2(.5);both(l,x=>{for(let i=0;i<22;i++)add(x,ring(.3,[[rr(4300,8200),.22,rr(.02,.06)],[rr(7000,10500),.10,rr(.01,.03)]],1,1,1),pow(R(),1.5)*.09,rr(.3,1))});return l},
  tim(m,D,v){const f=hz(m),x=ring(1.8,[[f,.9,.42],[f*1.5,.5,.30],[f*1.99,.34,.20],[f*2.44,.22,.14],[f*2.9,.12,.10]],1,1,1),n=noise(.12);lp(n,900);amp(n,t=>ad(t,.0015,.020));add(x,n,0,.9);return place(ends(x,.0016),-.15)},
  /* it comes, and comes, and is there. D: how long it takes */
  swl(m,D,v){const l=st2(D+.7);return both(l,x=>{each(x,()=>N());hp(x,2600);pk(x,5200,5,.8);const a=[];for(let i=0;i<9;i++)a.push([rr(3100,9200),rr(.05,.12)]);each(x,(t,q)=>{let s=q*.6;for(const[f,g]of a)s+=g*sin(t*f*TAU);return s*(t<D?pow(t/D,2.6):exp(-(t-D)/.20))})})},
  /* something in the pot */
  blu(m,D,v){const r=[5.2,6.8,4.3,8.4,6.0][m%5],l=place(bubble(r,.55,1),N()*.6);return l},
};
/* no two of them hit it the same way: a few versions of each. What was played is kept for a while, but not more than so many numbers: a phone doesn't have that much room */
const KEPT=new Map(),DRUM=/^(kik|bom|bod|rim|bon|snp|clp|brs|shk|tam|slb|blu)$/,ROOM=3.2e6;let kept=0;
function played(i,m,D,v,o){const pl=/^(xyl|mar|kal|cel|glo|bel|piz|tim|spi)$/.test(i),dr=DRUM.test(i),V=v>.72?.9:v>.42?.6:.35,d=pl||dr?(i==='spi'?(D>.16?.2:.1):0):round_(D*48)/48,ver=dr?floor(R()*4):pl?floor(R()*2):0,id=[i,m,d,V,ver,o&&o.from||0,o&&o.vow||o&&o.w||'',o&&o.a||''].join();
  let l=KEPT.get(id);if(l){KEPT.delete(id);KEPT.set(id,l);return l}
  l=BAND[i](m,d||.2,V,o);const p=l.p;/* the end, once nobody hears it any more */let M=0;for(const x of l)for(let j=0;j<x.length;j+=3)M=max(M,abs(x[j]));let n=l[0].length;while(n>200&&l.every(x=>abs(x[n-1])<M*.0015&&abs(x[n-40])<M*.0015))n-=40;l=l.map(x=>{const y=x.slice(0,n);for(let j=0;j<200&&j<n;j++)y[n-1-j]*=j/200;return y});l.p=p||0;
  KEPT.set(id,l);kept+=n*l.length;for(const[k,q]of KEPT){if(kept<ROOM)break;KEPT.delete(k);kept-=q[0].length*q.length}return l}
