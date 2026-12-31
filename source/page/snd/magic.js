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
