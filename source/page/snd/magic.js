/* ================= her magic, and what the devils do =================
   Hers is warm and made of glass and breath. Theirs each sound like what they are.
   Nothing here is sharp either: the big ones are big because they're low and wide, not because they're loud */
/* air that is pushed aside: comes up over the first part (up), then it's gone */
const swoosh=(s,f0,f1,q,up=.4,g=1)=>{const x=noise(s*1.9);sv(x,'bp',t=>f0*pow(f1/f0,min(1,t/s)),q);return amp(x,t=>g*(t<s*up?pow(t/(s*up),1.7):exp(-(t-s*up)/(s*.26))))};
/* a small glass, and a harp string */
const glass=(f,g=1,d=.5)=>ring(d*5,[[f,g,d],[f*2.004,g*.26,d*.55],[f*3.01,g*.12,d*.32],[f*4.7,g*.04,d*.16]]);
const harp=(f,g=1,d=.7)=>{const x=ring(d*5,[[f,g,d],[f*2,g*.42,d*.62],[f*3,g*.22,d*.42],[f*4,g*.11,d*.30],[f*5,g*.06,d*.2]]);return add(ends(x,.003),grain(f*2.5,1.2,.004,g*.35))};
/* notes: A3 is 0 */
const nt=n=>220*pow(2,n/12);
const chord=(l,make,gap=0,g=1)=>{let T=0;const a=l.map((n,i)=>{const x=make(nt(n),g);T=max(T,x.length/SR+i*gap);return x});const x=buf(T);a.forEach((y,i)=>add(x,y,i*gap));return x};
/* ---- her spells ----
   Every one of them has a note of its own, all from the same scale. So no two casts in a row sound alike, and none of them is out of tune */
const up=(l,i)=>pow(2,l[i%l.length]/12);
S('bolt',9,-23,i=>{const x=buf(.7),n=[29,24,31,27,34,22,26,32,19][i],k=pow(nt(n)/nt(28),.55)*rr(.99,1.01),w=i%3;add(x,swoosh(rr(.11,.16),w===1?520:680,w===1?2500:1900,1.1,rr(.28,.42)),0,1.1);/* a fall, a hop and a fall, or upwards like a whip */const f=[t=>1050-430*smooth(t/.09),t=>690+330*smooth(t/.075),t=>t<.045?880+190*smooth(t/.045):1070-520*smooth((t-.045)/.10)][w];add(x,tone(.22,t=>k*f(t),t=>ad(t,.004,w===2?.050:.040),p=>sin(p)+.25*sin(2*p)),.015,.34);add(x,glass(nt(n),.15,.11),.03);return lp(x,4200)});
S('bolt.hit',7,-22,i=>{const x=buf(.8),[a,b]=[[24,31],[22,29],[27,34],[19,27],[26,31],[24,29],[22,31]][i];add(x,thump(150*rr(.88,1.12),.020,1,.8),0,.7);add(x,glass(nt(a),.32,.12));add(x,glass(nt(b),.20,.10),rr(.008,.03));const n=noise(.16);sv(n,'bp',u=>mix(2100,700,min(1,u/.07))*rr(.99,1.01),.8);amp(n,u=>ad(u,.002,.028));add(x,n,0,.8);return lp(x,4200)});
/* the big one is wound up first: .7 seconds, and it has to sound like it */
S('charge',4,-27,i=>{const T=.74,k=up([0,-3,4,2],i),x=noise(T);sv(x,'bp',t=>380*pow(k,.6)*pow(5.2,t/T),1.2);each(x,(t,v)=>v*.55*pow(t/T,1.4));const w=[7,5,9,6][i];add(x,tone(T,t=>146.8*k*pow(2.6,pow(t/T,1.3)),t=>.42*pow(t/T,1.1)*(.8+.2*sin(t*TAU*mix(w,24,t/T))),reed(5,i=>1/i/i)));for(let i=0;i<26;i++){const t=T*pow(R(),.6);add(x,grain(rr(1100,2900),1.3,rr(.002,.006),.5*t/T),t)}return lp(x,4000)},{b:.03});
S('blast',6,-19,i=>{const x=buf(.9),k=up([0,-3,3,-5,5,-2],i)*rr(.99,1.01);add(x,swoosh(rr(.25,.35),340*rr(.85,1.2),1250*rr(.85,1.2),.8,.22),0,1.5);add(x,thump(92*pow(k,.6),.050,1,.7),0,.8);add(x,tone(.35,t=>k*mix(520,170,smooth(t/[.22,.16,.27][i%3])),t=>ad(t,.006,.085),reed(3,i=>1/i)),0,.40);return lp(x,3600)});
S('blast.hit',6,-17,i=>{const x=buf(1.3),k=rr(.90,1.10);add(x,thump(64*k,rr(.10,.13),1,.75),0,1);const n=noise(.9);sv(n,'lp',u=>mix(2600,260,smooth(u/.30)),.7);amp(n,u=>ad(u,.004,.120));add(x,n,0,1.25);for(let i=0;i<34;i++){const t=.03+.6*pow(R(),1.6);add(x,grain(rr(900,3000),1.3,rr(.002,.008),pow(R(),1.6)*.9),t)}add(x,chord([[5,12,17],[3,10,15],[7,12,19],[0,7,12],[5,10,14],[2,10,17]][i],(f,g)=>glass(f,g*.16,.20)),.01);return lp(soft(x,1.2),3800)});
/* a bubble around her */
S('ward',6,-23,i=>{const T=.95,x=buf(T+.5),l=[[12,19,24],[10,17,22],[15,19,27],[12,17,24],[7,14,19],[10,15,22]][i],w=rr(6.5,10.5);l.forEach((n,j)=>add(x,tone(T,t=>nt(n)*(1-.10*exp(-t/.05)),t=>[.34,.26,.16][j]*smooth(t/.10)*exp(-max(0,t-.16)/.22)*(1+.22*sin(t*TAU*w)),p=>sin(p)+.12*sin(2*p)),j*rr(.035,.065)));add(x,swoosh(.34,420*rr(.85,1.2),1700*rr(.85,1.15),1.1,.55),0,.75);add(x,bubble(rr(5.8,8.4),.5,.5),.02);return lp(x,3800)});
S('ward.hit',5,-19,i=>{const x=buf(1.0),k=up([0,-3,3,-5,2],i)*rr(.99,1.01);add(x,ring(.9,[[330*k,.6,.10],[495*k,.4,.09],[742*k,.28,.07],[1180*k,.14,.05]]));add(x,bubble(9*k,.7,.8),0);add(x,thump(120*k,.024,1,.6),0,.6);add(x,glass(1318.5*k,.14,.14),.02);const n=noise(.14);bp(n,1500,.8);amp(n,u=>ad(u,.002,.022));add(x,n,0,.55);return lp(ends(x,.002),4000)});
S('ward.end',4,-31,i=>{const k=up([0,-3,3,-5],i),x=tone(.34,t=>k*mix(700,330,smooth(t/.2)),t=>ad(t,.02,.06),p=>sin(p)+.15*sin(2*p));return add(x,swoosh(.18,1500,600,1,.3),0,.4)});
/* cold: a handful of glass, very small, and breath */
S('frost',7,-23,i=>{const x=buf(1.0);add(x,swoosh(rr(.18,.26),2900*rr(.85,1.05),1300*rr(.85,1.15),.9,.25),0,.9);/* down, up, or back and forth */const l=[[31,27,24,29,22,34],[22,24,27,31,34,36],[34,31,29,27,24,22],[27,34,24,31,19,29],[36,29,34,27,31,24],[24,31,22,29,27,36],[29,26,31,22,34,24]][i];l.forEach((n,j)=>add(x,glass(nt(n)*rr(.997,1.003),.17-.012*j,rr(.07,.15)),j*rr(.018,.038)));const k=up([0,-3,3,-5,5,2,-2],i);add(x,tone(.24,t=>k*mix(860,560,t/.2),t=>ad(t,.01,.05)),0,.20);return lp(x,4600)});
S('frost.hit',6,-22,i=>{const x=buf(1.2);add(x,thump(170*rr(.88,1.12),.018,1,.6),0,.55);/* it creeps outward */add(x,crumbs(.55,58,()=>pow(R(),1.5),u=>rr(1300,3600)*(1-.25*u),()=>rr(.0015,.006),2.2),0,1);[[27,22,31,24,34],[24,31,19,27,36],[22,29,34,26,31],[31,24,27,22,29],[29,34,24,31,27],[26,19,31,22,34]][i].forEach((n,j)=>add(x,glass(nt(n)*rr(.997,1.003),.12,.16),[0,.05,.11,.19,.27][j]*rr(.85,1.15)));const n=noise(.5);bp(n,2300*rr(.9,1.1),.8);amp(n,u=>ad(u,.02,.10));add(x,n,0,.35);return lp(x,4600)});
/* she picks one out, and lets go of it */
S('lock',2,-32,()=>{const x=buf(.3);add(x,glass(784,.5,.030));add(x,glass(1174.7,.5,.045),.055);return ends(x,.002)});
S('unlock',2,-36,()=>{const x=buf(.3);add(x,glass(784,.5,.030));add(x,glass(587.3,.45,.040),.055);return ends(x,.002)});
/* it comes back to her: the lights that fly over when one of them goes down */
S('gift',4,-32,i=>glass(nt([24,27,31,34][i]),.4,.10));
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
S('stun',3,-18,()=>{const x=buf(1.5),k=rr(.95,1.05);add(x,tone(.62,t=>k*mix(620,150,smooth(t/.5))*(1+.05*sin(t*TAU*11)),t=>.5*ad(t,.012,.24),reed(3,i=>1/i/i)));add(x,thump(92,.060,1,.9),.46,.85);const n=noise(.3);lp(n,1100);amp(n,u=>ad(u,.004,.05));add(x,n,.46,.8);[19,24,19,26].forEach((q,i)=>add(x,glass(nt(q)*k,.13,.11),.66+i*.13));return lp(x,3600)});
S('slash',6,-24,i=>{const u=i%2,x=swoosh(rr(.12,.15),u?2300:760,u?800:2500,1.0,.45);add(x,swoosh(.16,420,980,1.1,.5),0,.55);return lp(x,3900)});
S('slash.hit',5,-21,i=>{const x=buf(.9);add(x,swoosh(.13,900,2400,.9,.25),0,.95);add(x,thump(176,.014,1,.7),.02,.45);const a=[12,15,17,19,22][i];add(x,glass(nt(a),.24,.16),.02);add(x,glass(nt(a+7),.12,.12),.05);/* they scatter */for(let k=0;k<7;k++)add(x,tone(.10,t=>rr(1,1)*(900+k*170)*(1-.35*t/.1),t=>.055*sin(min(1,t/.1)*Math.PI)),.05+.03*k+.02*R());return lp(x,3900)});
/* a wisp goes out: a breath with a note in it. Six, so a handful of them makes a small tune */
S('wisp',7,-29,i=>{const f=nt([12,15,17,19,22,24,27][i]),x=noise(.42);bp(x,f*2,5);amp(x,t=>.9*ad(t,.02,.08));add(x,tone(.42,t=>f*(1+.12*exp(-t/.05)),t=>.42*ad(t,.012,.10),p=>sin(p)+.10*sin(2*p)));return lp(x,3800)});
/* all of them are off: it can breathe again, and so can she */
S('dispel',1,-18.5,()=>{const x=buf(3.4);const n=noise(1.3);sv(n,'bp',u=>mix(2300,480,smooth(u/.8)),.7);amp(n,u=>ad(u,.05,.24));add(x,n,0,.55);[3,7,10,15,19,22,27,31].forEach((q,i)=>add(x,harp(nt(q),.30,.62),.05+i*.062));add(x,harp(nt(-9),.42,.9),.03);for(const q of[15,19,22])add(x,tone(2.6,t=>nt(q)*(1+.003*sin(t*TAU*5)),t=>.075*smooth(t/.4)*exp(-max(0,t-.7)/.6),reed(3,i=>1/i/i)),.3);return lp(x,4400)});
/* the finger goes round the rim of a glass */
S('circle',1,-27,()=>{const T=3,x=buf(T),d=drift(T,[2,3,5]);for(const[f,g]of[[392,.40],[587.3,.26],[784,.15],[1174.7,.05]]){const k=round_(f*T)/T,e=drift(T,[1,2,4]);each(x,(t,v)=>v+g*(.62+.38*e(t))*sin(t*k*TAU))}const n=noise(T);bp(n,1500,1.4,true);each(n,(t,v)=>v*(.5+.5*d(t)));add(x,n,0,.17);return x},{loop:1});
S('circle.no',2,-28,()=>{const x=tone(.5,t=>mix(520,240,smooth(t/.35)),t=>ad(t,.012,.12),reed(3,i=>1/i/i));add(x,swoosh(.25,1700,500,1,.2),0,.6);return lp(x,3000)});
/* it's hers, and she is its */
S('bind',1,-16,()=>{const x=buf(4.2);add(x,thump(82,.15,1,.55),.02,.75);add(x,swoosh(.55,300,2100,.9,.8),0,.8);const C=[[-9,0],[-2,0],[3,.02],[7,.05],[10,.08],[15,.12],[19,.17],[22,.23],[27,.30],[31,.38]];for(const[n,t]of C)add(x,harp(nt(n),.30,.85),.40+t);for(const n of[3,7,10,15])add(x,tone(3.2,t=>nt(n)*(1+.004*sin(t*TAU*4.8+n)),t=>.10*smooth(t/.35)*exp(-max(0,t-.9)/.7),reed(5,i=>1/i/i)),.42);[27,31,34,39].forEach((n,i)=>add(x,glass(nt(n),.09,.35),.85+i*.11));return lp(soft(x,1.1),4400)});
/* one comes when she calls it, and one goes home */
S('summon',1,-20,()=>{const x=buf(2.2);add(x,swoosh(.42,420,2500,.9,.85),0,.9);[7,12,15,19,24].forEach((n,i)=>add(x,harp(nt(n),.24,.4),.06+i*.06));add(x,bubble(10,.8,.7),.44);add(x,thump(104,.045,1,.7),.44,.6);const n=noise(.4);lp(n,1500);amp(n,u=>ad(u,.006,.06));add(x,n,.44,.6);add(x,glass(nt(27),.14,.3),.48);return lp(x,4200)});
S('dismiss',1,-24,()=>{const x=buf(1.3);[24,19,15,12].forEach((n,i)=>add(x,harp(nt(n),.2,.26),i*.055));add(x,swoosh(.36,1900,420,.9,.25),.08,.9);return lp(x,3800)});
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
rise('hexer',-27,()=>add(tone(1.42,t=>300*pow(2.1,t/1.3)*(1+.045*sin(t*TAU*mix(6,13,t/1.3))),()=>.6,reed(4,i=>i%2?1/i/i:.1/i)),swoosh(1.3,600,1900,1.2,.98),0,.3));
rise('boss',-24,()=>{const x=buf(1.42);for(const n of[-12,-5,-4,3])add(x,tone(1.42,t=>nt(n)*(1+.006*sin(t*31+n)),()=>.3,reed(6,i=>1/i)));const w=pink(1.42);sv(w,'bp',t=>380+620*t,2.2);add(x,w,0,1.5);return lp(x,1700)});
rise('fire',-25,()=>{const x=pink(1.42);sv(x,'bp',t=>240+800*t,.8);for(let i=0;i<90;i++){const t=1.3*pow(R(),.7);add(x,grain(rr(900,3000),1.2,rr(.001,.005),pow(R(),1.6)*1.5),t)}return x});
rise('dark',-25,()=>{const x=pink(1.42);sv(x,'bp',t=>200+330*t,1.8);add(x,tone(1.42,t=>87.3+12*t,()=>.35,reed(5,i=>1/i)));return lp(x,1200)});
rise('snake',-28,()=>{const x=noise(1.42);bp(x,2500,.8);lp(x,3900);/* and the rattle in it */each(x,(t,v)=>v*(.35+.65*pow(abs(sin(t*TAU*mix(7,17,t/1.3))),3)));return x});
rise('spider',-27,()=>{const x=buf(1.42);let t=.05;while(t<1.3){add(x,ring(.05,[[rr(620,760),.6,.007],[rr(1250,1500),.34,.004]],1,1,1),t,rr(.6,1));t+=mix(.11,.028,t/1.3)}const n=noise(1.42);bp(n,900,1.4);add(x,n,0,.10);return x});
rise('knife',-29,()=>{const x=buf(1.42);for(const[f,g]of[[1187,.4],[1782,.26],[2390,.16],[3170,.06]])add(x,tone(1.42,t=>f*(1+.012*t),t=>g*(.75+.25*sin(t*TAU*mix(9,22,t/1.3)+f))));const n=noise(1.42);bp(n,2600,1.6);add(x,n,0,.28);return lp(x,4000)});
rise('storm',-25,()=>{const x=buf(1.42);let p=0;each(x,t=>{p+=mix(58,116,t/1.3)*(1+.18*N())/SR;p%=1;return(p<.12?1:-.13)*rr(.5,1)});bp(x,1300,.6);for(let i=0;i<50;i++)add(x,grain(rr(1400,3300),1.3,.0014,pow(R(),1.5)*2),1.3*pow(R(),.6));return lp(x,3600)});
rise('fallen',-22,()=>{const x=buf(1.42);for(const n of[-9,-2,3,4,10,15])add(x,tone(1.42,t=>nt(n)*(1+.012*t+.004*sin(t*TAU*5+n)),()=>.22,reed(6,i=>1/i/i)));const w=pink(1.42);sv(w,'bp',t=>500+1100*t,1.4);add(x,w,0,.7);return lp(x,2800)});
/* and lands */
S('hit.imp',4,-18,()=>{const x=buf(.4),k=rr(.93,1.07);add(x,swoosh(.09,700,1900,1,.5),0,.8);for(const[t,g]of[[.055,1],[.085,.7]]){add(x,ring(.12,[[640*k,.6,.012],[1040*k,.42,.008],[1710*k,.16,.005]],1,1,1),t,g);add(x,thump(150,.014,1,.8),t,.6*g)}return lp(x,3400)});
S('hit.brute',4,-15.5,()=>{const x=buf(1.0),k=rr(.95,1.05);add(x,thump(56*k,.120,1,.8),0,1.1);const n=noise(.7);sv(n,'lp',u=>mix(1700,240,smooth(u/.25)),.7);amp(n,u=>ad(u,.004,.10));add(x,n,0,1.3);add(x,crumbs(.7,40,()=>pow(R(),1.6),()=>rr(420,1900),()=>rr(.004,.014),1.1),.03,.9);return lp(soft(x,1.2),2900)});
S('hit.hexer',4,-19,i=>{const x=buf(.7),k=rr(.95,1.06);add(x,tone(.26,t=>k*(i%2?mix(420,1250,smooth(t/.12)):mix(1300,430,smooth(t/.14))),t=>.6*ad(t,.004,.055),reed(4,q=>q%2?1/q/q:.1)));add(x,swoosh(.16,800,2300,1,.3),0,.8);add(x,thump(170,.018,1,.7),.02,.5);[24,28,31,36].forEach((n,j)=>add(x,glass(nt(n),.07,.06),.05+j*.032));return lp(x,3900)});
S('hit.boss',4,-16.5,()=>{const x=buf(1.5),k=rr(.96,1.04);add(x,swoosh(.20,1900,420,.9,.3),0,1.1);add(x,thump(70*k,.11,1,.85),.03,.8);add(x,ring(1.4,[[146.8*k,.14,.32],[174.6*k,.10,.28],[293.7*k,.26,.24],[349.2*k,.22,.22],[415*k,.18,.18],[587*k,.14,.14],[830*k,.07,.09]]),.03,.9);const n=noise(.6);sv(n,'lp',u=>mix(1500,220,smooth(u/.3)),.8);amp(n,u=>ad(u,.006,.11));add(x,n,.03,.8);return lp(soft(x,1.2),2900)});
S('hit.fire',4,-17,()=>{const x=buf(1.0),n=noise(.9);sv(n,'bp',u=>mix(1500,360,smooth(u/.35)),.55);amp(n,u=>ad(u,.018,.13)*(.8+.2*sin(u*TAU*19)));add(x,n,0,1.5);add(x,thump(86,.055,1,.6),0,.7);add(x,crumbs(.75,44,()=>pow(R(),1.3),()=>rr(900,3000),()=>rr(.0015,.006),1.2),.02,.75);return lp(x,3700)});
S('hit.dark',4,-17,()=>{const x=buf(1.4),n=pink(1.3);sv(n,'bp',u=>mix(640,150,smooth(u/.5)),1.0);amp(n,u=>ad(u,.05,.20));add(x,n,0,2.2);add(x,tone(1.1,t=>mix(150,82,smooth(t/.4)),t=>.7*ad(t,.02,.22),reed(5,i=>1/i/i)));add(x,thump(74,.075,1,.65),.01,.6);return lp(x,1700)});
S('hit.snake',4,-18,()=>{const x=buf(.6);const n=noise(.2);sv(n,'bp',u=>mix(1500,2900,u/.1),.9);amp(n,u=>ad(u,.02,.030));add(x,n,0,1);add(x,thump(140,.024,1,.8),.075,.9);add(x,ring(.1,[[720,.5,.010],[1240,.26,.007]],1,1,1),.075,.8);return lp(x,3600)});
S('hit.venom',4,-21,()=>{const x=buf(1.3),n=noise(.2);sv(n,'bp',u=>mix(1300,420,u/.1),1.1);amp(n,u=>ad(u,.004,.032));add(x,n,0,1.2);for(let i=0;i<9;i++)add(x,bubble(rr(4,11),.2,rr(.12,.4)),.01+.3*pow(R(),1.4));const h=noise(1.2);bp(h,2500,.9);lp(h,3800);amp(h,u=>.32*ad(u,.06,.30)*(.7+.3*N()));add(x,h);return lp(x,3900)});
S('hit.spider',4,-17,()=>{const x=buf(.7),k=rr(.95,1.06);add(x,thump(88*k,.050,1,.8),0,1);for(let i=0;i<8;i++)add(x,ring(.06,[[rr(560,760),.6,.008],[rr(1150,1500),.3,.005]],1,1,1),i<4?rr(0,.03):.05+.16*R(),i<4?.7:.35);const n=noise(.2);lp(n,1300);amp(n,u=>ad(u,.003,.035));add(x,n,0,.8);return lp(x,3200)});
S('hit.web',4,-21,()=>{const x=buf(.8);add(x,swoosh(.13,2100,700,1.3,.2),0,1);add(x,tone(.4,t=>rr(1,1)*(210+240*exp(-t/.05))*(1+.10*sin(t*TAU*15)*exp(-t/.14)),t=>.5*ad(t,.006,.085),reed(4,i=>1/i/i)),.05);for(let i=0;i<10;i++)add(x,grain(rr(700,1700),1.6,rr(.004,.010),rr(.2,.6)),.04+.3*R());return lp(x,3400)});
S('hit.knife',5,-20,i=>{const x=buf(.8),k=[1,1.06,.94,1.12,.98][i];add(x,swoosh(.11,1100,2600,1,.45),0,1.1);add(x,ring(.6,[[1187*k,.24,.085],[1782*k,.15,.060],[2389*k,.09,.045],[3170*k,.03,.03]]),.04);add(x,thump(190,.012,1,.6),.045,.4);return lp(x,3900)});
S('hit.storm',5,-17,()=>{const x=buf(1.25);/* it cracks, and then it rolls */const n=noise(.12);bp(n,1500,.5);amp(n,u=>ad(u,.0015,.018));add(x,n,0,1.4);for(let i=0;i<7;i++)add(x,grain(rr(700,2200),.8,rr(.004,.012),rr(.4,1)),.004+.05*R());const b=pink(1.2),d=drift(1.2,[3,5,8]);sv(b,'bp',t=>mix(560,230,smooth(t/.6)),.8);each(b,(t,v)=>v*ad(t,.012,.19)*(.45+.55*d(t)));add(x,b,.01,3.4);add(x,thump(84,.060,1,.9),0,.6);return lp(hp(soft(x,1.3),80),3300)});
S('hit.fallen',3,-16,()=>{const x=buf(2.2),k=rr(.98,1.02);add(x,thump(55,.16,1,.75),0,1);const n=noise(1);sv(n,'lp',u=>mix(2400,260,smooth(u/.4)),.7);amp(n,u=>ad(u,.006,.15));add(x,n,0,.95);for(const q of[-9,-2,3,10,15,19])add(x,tone(2,t=>nt(q)*k*(1+.004*sin(t*TAU*5+q)),t=>.12*ad(t,.03,.42),reed(5,i=>1/i/i)));return lp(soft(x,1.15),3300)});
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
