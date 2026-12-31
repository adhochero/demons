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
