/* ================= how people talk =================
   Nobody says real words. A buzz from the throat goes through a mouth that keeps changing its shape, the way it does for real, and what comes out is
   bla na, hm, hu, na na. Who it is you hear from how high it is, how big the head is, and how they talk.
   Every one of them has a handful of small words: some for the middle of a sentence, some that end it, some that ask */
/* the shapes of a man's mouth: where the three strongest tones are. voice, breath, through the nose */
const MOUTH={a:[740,1180,2520,1,.0,0],A:[620,1160,2480,1,.0,0],o:[500,870,2440,1,0,0],u:[340,900,2300,.95,0,0],e:[520,1720,2520,1,0,0],i:[310,2150,2900,.92,0,0],E:[500,1380,2480,.9,0,0],
  m:[270,980,2300,.42,0,1],n:[275,1480,2520,.40,0,1],b:[230,820,2250,.10,0,0],d:[230,1640,2600,.09,0,0],g:[240,1420,2050,.09,0,0],l:[350,1080,2650,.58,0,0],w:[310,690,2200,.60,0,0],y:[290,2080,2900,.60,0,0],r:[350,1120,1620,.58,0,0],h:[0,0,0,.10,1,0],'.':[500,1400,2480,0,0,0]};
/* how long each of them takes */
const LONG={m:.070,n:.062,b:.052,d:.046,g:.052,l:.058,w:.060,y:.055,r:.052,h:.070,'.':.07};
/* two poles: one tone of the mouth */
const pole=()=>{let a=1,b=0,c=0,p=0,q=0;return{set(f,w){f=min(f,SR*.46);const r=exp(-Math.PI*w/SR);c=-r*r;b=2*r*cos(TAU*f/SR);a=1-b-c},run(x){const y=a*x+b*p+c*q;q=p;p=y;return y}}};
/* o: T how long, f(t) how high, shape(t) the mouth. oq: how open the throat is, tilt: how bright, jit/shim: how uneven, breath, growl: every other push of the throat is weaker */
function throat(o){const n=ceil(o.T*SR),x=new Float32Array(n),sc=o.sc||1,F=[pole(),pole(),pole(),pole(),pole()],oq=o.oq||.62,ta=1-exp(-TAU*(o.tilt||2200)/SR);let ph=0,f0=100,j=1,sh=1,odd=0,ty=0,S=null,nh=0,nz=0;
  F[3].set(3450*sc,280);F[4].set(4350*sc,360);
  for(let i=0;i<n;i++){if(!(i%48)){const t=i/SR;f0=o.f(t);S=o.shape(t);const w=S[5];F[0].set(S[0]*sc,(66+60*w)*(o.wide||1));F[1].set(S[1]*sc,(92+190*w)*(o.wide||1));F[2].set(S[2]*sc,(150+260*w)*(o.wide||1))}
    const d=f0*j/SR;ph+=d;if(ph>=1){ph-=1;odd^=1;j=1+(o.jit||.008)*N()*1.7;sh=(1+(o.shim||.05)*N()*1.7)*(odd?1-(o.growl||0):1)}
    /* one push of the throat: it opens slowly and closes at once */
    const u=ph/oq;let g=u<1?2*u-3*u*u:0,c=(ph-oq)/d;if(c>=0&&c<1)g+=.5*(c+c-c*c-1);else if(c<0&&c>-1)g+=.5*(c*c+c+c+1);
    ty+=ta*(g*sh-ty);const r=N();nh+=.12*(r-nh);const air=(r-nh)*(u<1?1:.4)*(S[4]*.34+(o.breath||.02)*S[3]);
    let v=ty*S[3]+air;for(let k=0;k<5;k++)v=F[k].run(v);x[i]=v}
  return x}
/* a small word: "bla na". Big letters and ' for the one that's stressed. shape: how the voice moves, end: down at the end, up, or neither */
function word(v,w,how='mid'){const L=[];let T=.012;const syl=w.split(' ').filter(Boolean),V='aAouieE';syl.forEach((s,i)=>{const hit=s.endsWith("'"),last=i===syl.length-1;for(const c of s.replace("'",'')){const vow=V.includes(c);let d=vow?/* a second one right after it is only a turn of the mouth */L.length&&L[L.length-1].i===i&&L[L.length-1].vow?.075:(hit?.140:.100)*(last?1.30:1):LONG[c]*(last&&'mnl'.includes(c)&&s.length===1?3.2:1);if(s.replace("'",'')===c&&!vow)d=max(d,.24);d*=rr(.93,1.07)/v.rate;L.push({c,t:T,d,i,hit,vow});T+=d}});const TT=T+.07;
  /* the h has the shape of what comes after it */L.forEach((q,k)=>{q.m=MOUTH[q.c].slice();if(q.c==='h'){const z=L[k+1]?MOUTH[L[k+1].c]:MOUTH.A;q.m[0]=z[0];q.m[1]=z[1];q.m[2]=z[2]}});
  const H=.002,n=ceil(TT/H)+2,C=[...Array(6)].map(()=>new Float32Array(n));for(let k=0;k<n;k++){const t=k*H,q=L.find(q=>t>=q.t&&t<q.t+q.d)||null,m=q?q.m:t<L[0].t?L[0].m:L[L.length-1].m;for(let j=0;j<6;j++)C[j][k]=(j===3||j===4)&&!q?0:m[j]}
  /* the mouth is never in two places at once: it glides from one to the next */
  const glide=(a,s)=>{const k=1-exp(-H/s);for(let p=0;p<2;p++){let y=a[0];for(let i=0;i<n;i++)a[i]=y+=k*(a[i]-y);y=a[n-1];for(let i=n;i--;)a[i]=y+=k*(a[i]-y)}return a};
  for(let j=0;j<3;j++)glide(C[j],.0095);glide(C[3],.0052);glide(C[4],.007);glide(C[5],.008);
  /* the tune of it */
  const P=new Float32Array(n),m=syl.length;for(let k=0;k<n;k++){const t=k*H,u=t/TT;let c=0;for(let i=0;i<m;i++){const a=L.filter(q=>q.i===i),t0=a[0].t,t1=a[a.length-1].t+a[a.length-1].d,z=(t-t0)/(t1-t0);if(z>-.4&&z<1.4)c+=(a[0].hit?1:.42)*exp(-pow((z-.42)/.42,2))}
    let q=1+v.mel*.25*c+.06*(1-u);if(how==='end')q*=1-.27*pow(u,1.5);else if(how==='ask')q*=.95+.50*pow(smooth((u-.35)/.6),1.3);else if(how==='sad')q*=.97-.16*u;P[k]=q}
  glide(P,.012);const at=(a,t)=>{const p=min(n-1.001,t/H),i=floor(p);return a[i]+(a[i+1]-a[i])*(p-i)},vib=R()*TAU,S=[0,0,0,0,0,0];
  const x=throat({T:TT,sc:v.sc,oq:v.oq,tilt:v.tilt*1.28,jit:v.jit,shim:v.shim,breath:v.breath,growl:v.growl,f:t=>v.f*at(P,t)*(1+(v.vib||.004)*sin(t*TAU*(v.vr||5.3)+vib)),shape:t=>{for(let j=0;j<6;j++)S[j]=at(C[j],t);return S}});
  /* lips and tongue let go: a tiny puff */
  for(const q of L){const f={b:620,d:2300,g:1350}[q.c];if(f)add(x,grain(f*v.sc,1.1,.0035,v.pop||.030),q.t+q.d-.002)}
  hs(x,4200,-4);return ends(x,.006,.03)}
const VOICES={
  /* old friends with God, he thinks. Never in a hurry */
  priest:{f:112,sc:.97,oq:.60,tilt:2300,breath:.018,jit:.006,rate:.80,mel:.75,vib:.008,mid:["mou' na","o' ma na","lu' no","na wo' nai","do' ma","ho' na lu"],end:["no' ma","mo'","na lo'"],ask:["hu' no","mo na'"],oh:"o'"},
  hunter:{f:97,sc:.95,oq:.52,tilt:2700,breath:.03,jit:.018,shim:.10,growl:.16,rate:1.02,mel:.55,mid:["ba' na","da bo'","hA' na","gA' da","na ba' da","wA' na"],end:["na'","bo'","da na'"],ask:["hA'","na ba'"],oh:"hA'"},
  woodcutter:{f:88,sc:.90,oq:.60,tilt:2100,breath:.02,jit:.009,rate:.92,mel:.85,mid:["bou' ma","dA' ba","wo' na bo","ho' na","ba lou' ma","mai' na"],end:["bo'","na mo'","ba'"],ask:["ho' na","wo'"],oh:"o'"},
  baker:{f:134,sc:1.0,oq:.60,tilt:2600,breath:.015,jit:.007,rate:1.10,mel:1.35,mid:["blai' na","ba ba' lo","ma' na ba","la' bla","you' ba na","bla bla' na"],end:["bla'","na ma'","ba la'"],ask:["bla' na","e na'"],oh:"a'"},
  shepherd:{f:152,sc:1.03,oq:.66,tilt:2300,breath:.03,jit:.008,rate:1.02,mel:.95,mid:["mei' na","ba le' na","nau' ma","la wa' na","be' ma na","ya' na"],end:["na'","me na'","la'"],ask:["e' na","ma'"],oh:"e'"},
  digger:{f:92,sc:.96,oq:.48,tilt:2400,breath:.045,jit:.026,shim:.13,growl:.10,rate:.80,mel:.65,mid:["mo' na","hA mA'","na' wo","dA' na mo","ho' ma","lo na'"],end:["mo'","na'","hA mo'"],ask:["mo' na","hA'"],oh:"o'"},
  /* she has seen a lot of summers: it trembles a little */
  farmer:{f:202,sc:1.11,oq:.62,tilt:2500,breath:.045,jit:.012,shim:.08,rate:.94,mel:1.15,vib:.026,vr:5.9,mid:["na nei' na","wa' na","la' no ma","ya mai' na","ne' wo na","mo' na la"],end:["na na'","wa'","ne ma'"],ask:["na ne'","la wa'"],oh:"o'"},
  seamstress:{f:226,sc:1.15,oq:.68,tilt:2300,breath:.03,jit:.006,rate:1.02,mel:1.05,mid:["lai' ne","mi na'","la mou' na","ne' la","li' na ma","na lai' mi"],end:["la'","ne na'","mo la'"],ask:["mi' na","la ne'"],oh:"o'"},
  innkeeper:{f:208,sc:1.10,oq:.58,tilt:2900,breath:.018,jit:.008,rate:1.10,mel:1.30,mid:["yau' na ba","ba lo' na","hai' na","ma ba' la","nau' lo ba","wa' la na"],end:["ba'","na lo'","ya na'"],ask:["ya' na","ba na'"],oh:"a'"},
  girl:{f:318,sc:1.30,oq:.66,tilt:3000,breath:.03,jit:.008,rate:1.12,mel:1.25,mid:["ni nai'","la' la","mi' na na","yau' na","na ni' na","wi' na lai"],end:["na'","ni na'","la la'"],ask:["na ni'","mi'"],oh:"o'"},
  /* her. She doesn't talk much */
  witch:{f:252,sc:1.18,oq:.70,tilt:2400,breath:.04,jit:.006,rate:1.04,mel:1.0,mid:["la' na","mo na'","ne' ma","na wa'"],end:["na'","la na'"],ask:["na'","hu' na"],oh:"o'"},
  /* before all this. An old man who was never in a hurry either, but a kind one */
  old:{f:126,sc:.98,oq:.64,tilt:2000,breath:.05,jit:.016,shim:.09,rate:.88,mel:1.05,vib:.012,mid:["na' mo","lo na' ma","wa' na","ma' no la","ho na'","me' na lo"],end:["na'","mo na'","lo'"],ask:["na ma'","hu'"],oh:"a'"}};
for(const k in VOICES){const v=VOICES[k],lv=v.lv||-20.5;
  S(k+'.mid',v.mid.length,lv,i=>word(v,v.mid[i]),{b:.02});S(k+'.end',v.end.length,lv,i=>word(v,v.end[i],'end'),{b:.03});S(k+'.ask',v.ask.length,lv,i=>word(v,v.ask[i],'ask'),{b:.02});
  /* hm. And: oh! */
  S(k+'.hm',2,lv-3.5,i=>word({...v,mel:v.mel*1.1},i?"m'":"h m'",i?'end':'ask'),{b:.04});S(k+'.oh',1,lv-1,()=>word({...v,f:v.f*1.22,rate:v.rate*.95,mel:v.mel*1.6},v.oh,'end'),{b:.05})}
/* laughing, for the ones who do */
for(const k of['baker','girl','innkeeper','farmer','woodcutter','old']){const v=VOICES[k];S(k+'.ha',1,-21.5,()=>{const x=buf(1.1);const c=k==='girl'?'hi':'ha';[0,.17,.33,.48].forEach((t,i)=>add(x,word({...v,f:v.f*(1.30-.09*i),rate:v.rate*1.5,breath:v.breath*2.2,mel:.5},c+(i?'':"'"),'end'),t,1-.17*i));return x})}
/* what she says without words: she's hit, she jumps, she's out of breath, she puts her arms around somebody */
S('witch.ow',4,-20,i=>word({...VOICES.witch,f:[300,326,282,310][i],rate:[1.5,1.35,1.6,1.4][i],mel:1.5,breath:.09},["A'","o'","e'","hA'"][i],'end'),{b:.03});
S('witch.hup',4,-26,i=>word({...VOICES.witch,f:[262,280,250,272][i],rate:1.7,breath:.13},["hA'","A'","h E'","ha'"][i],i%2?'end':'mid'),{b:.03});
S('witch.aw',2,-24,i=>word({...VOICES.witch,f:246,rate:.62,mel:1.3,breath:.08},i?"m'":"a' u",'end'),{b:.06});
const puff_=(T,f0,f1,g)=>{const x=noise(T);sv(x,'bp',t=>mix(f0,f1,t/T),1.5);const y=noise(T);bp(y,2100,1.2);add(x,y,0,.28);return amp(x,t=>g*pow(sin(min(1,t/T)*Math.PI),1.3))};
/* out of breath. No voice in it, only air, in and out. It's the shape of an open mouth that makes it sound like somebody and not like the wind */
const breath_=(T,F0,F1,air,env)=>{const n=noise(T),x=buf(T),d=drift(T,[2,3,5,7]);[[.36,2.4],[1,2.8],[.62,3.6],[.30,3.6]].forEach(([g,q],i)=>add(x,sv(n.slice(),'bp',t=>mix(F0[i],F1[i],smooth(t/T)),q),0,g));add(x,lp(hp(n.slice(),1100),5000),0,air);hs(x,3600,-4);return lp(amp(x,t=>env(t)*(1+.20*d(t))),6200)};
S('witch.in',5,-37,i=>{const k=rr(.95,1.05),T=[.46,.42,.50,.44,.48][i];return breath_(T,[720,1950,3300,4600].map(f=>f*k),[860,1720,3150,4500].map(f=>f*k),.30,t=>pow(smooth(t/(T*.72)),1.25)*(1-smooth((t-T*.80)/(T*.20))))},{a:.01,b:.02});
S('witch.out',5,-35.5,i=>{const k=rr(.95,1.05),T=[.74,.68,.80,.72,.76][i];return breath_(T,[960,1640,3050,4250].map(f=>f*k),[730,1380,2820,4050].map(f=>f*k),.20,t=>t<.12?smooth(t/.12):exp(-(t-.12)/.20)*(1-smooth((t-T*.75)/(T*.25))))},{a:.01,b:.03});
S('sigh',2,-31,()=>{const x=buf(1.2);add(x,puff_(.42,500,950,.5));add(x,puff_(.72,1000,420,1),.44);return lp(x,2800)});
S('gasp',3,-24,()=>{const k=rr(.94,1.1),x=puff_(.30,700*k,1500*k,1);return lp(x,3400)});
/* a few people at once, some way off */
S('murmur',1,-37,()=>{const T=9,x=buf(T),who=['baker','seamstress','shepherd','innkeeper','woodcutter','farmer'];let t=0;while(t<T-.2){const v=VOICES[pick(who)],w=word({...v,mel:v.mel*rr(.8,1.2),f:v.f*rr(.94,1.06)},pick(v.mid),pick(['mid','end','mid','ask']));wrap(x,w,t,rr(.35,1));t+=rr(.12,.5)}lp(x,1150,.7,true);return x},{loop:1});
