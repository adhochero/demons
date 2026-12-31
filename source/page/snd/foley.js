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
/* ---- clothes, rolls and falls ---- */
S('cloth',5,-36,()=>{const x=noise(.26);sv(x,'bp',u=>650+950*sin(min(1,u/.2)*3.1),.9);lp(x,3200);return amp(x,u=>smooth(u/.05)*exp(-max(0,u-.05)/.055)*(.8+.2*sin(u*140)))});
S('roll',4,-27,()=>{const x=buf(.62),n=noise(.44);sv(n,'bp',u=>420+1250*sin(min(1,u/.36)*Math.PI),.9);amp(n,u=>.95*pow(sin(min(1,u/.42)*Math.PI),1.6));add(x,n);
  /* shoulder, and back on her feet */add(x,thud(96,.030),.12,.42);add(x,thud(84,.036),.335,.62);const d=noise(.14);lp(d,900);amp(d,u=>ad(u,.004,.030));add(x,d,.335,.55);return lp(x,3200)});
S('stumble',3,-28,()=>{const x=buf(.5);for(const[t,g]of[[0,1],[.13,.7],[.24,.5]]){add(x,thump(rr(92,108),.026,1,.7),t,g*.6);const n=noise(.12);lp(n,1200);amp(n,u=>g*ad(u,.006,.026));add(x,n,t,.7)}return x});
S('fall',2,-22,()=>{const x=buf(.8);add(x,thump(74,.065,1,.6),0,1);add(x,thump(98,.040,1,.6),.15,.5);const n=noise(.4);lp(n,900);amp(n,u=>ad(u,.010,.080));add(x,n,0,.8);add(x,crumbs(.4,20,()=>pow(R(),1.3),()=>rr(700,2200),()=>rr(.004,.012),1.2),.02,.4);return x});
/* up a ladder: a rung under the foot */
S('rung',5,-31,()=>{const k=rr(.94,1.08),x=ring(.24,[[236*k,.5,.030],[388*k,.40,.024],[610*k,.20,.014],[930*k,.08,.008]],1,1,1),n=noise(.05);bp(n,1100,.9);amp(n,u=>ad(u,.002,.007));return lp(add(ends(x,.002),n,0,.4),3000)});
/* old wood that gives way a little */
S('creak',5,-34,()=>{const T=rr(.28,.55),a=rr(38,64),b=a*rr(1.2,1.8),x=buf(T+.1);let p=0,k=1;for(let i=0;i<x.length;i++){const t=i/SR,u=t/T;if(u>1)break;p+=mix(a,b,sin(u*Math.PI))*(1+.10*sin(t*43))/SR;if(p>=1){p-=1;k=rr(.55,1);add(x,ring(.03,[[rr(430,470),.5,.0045],[rr(800,860),.42,.0036],[rr(1340,1420),.22,.0024]],1,1,1),t,k*sin(u*Math.PI))}}return lp(x,2600)});
S('door',2,-26,()=>{const x=buf(1.05);/* the latch, the hinges, and shut */add(x,ring(.12,[[640,.4,.010],[1180,.24,.007],[1900,.12,.005]],1,1,1),.0,.8);const c=buf(.5);let p=0;for(let i=0;i<c.length;i++){const t=i/SR,u=t/.42;if(u>1)break;p+=mix(46,78,u)/SR;if(p>=1){p-=1;add(c,ring(.03,[[380,.5,.005],[720,.4,.004],[1180,.2,.003]],1,1,1),t,.5*sin(u*3.1)*rr(.5,1))}}add(x,c,.10,.55);add(x,thump(80,.050,1,.7),.62,1);add(x,ring(.3,[[118,.7,.05],[196,.4,.035],[311,.24,.022]],1,1,1),.62,.9);const n=noise(.1);lp(n,1300);amp(n,u=>ad(u,.002,.016));add(x,n,.62,.6);return lp(x,3400)});
/* two knuckles, twice */
S('knock',3,-23,()=>{const x=buf(.95),k=rr(.96,1.05);for(const[t,g]of[[0,1],[.17,.85],[.46,1],[.62,.8]]){add(x,ring(.2,[[174*k,.75,.038],[262*k,.6,.030],[418*k,.36,.020],[690*k,.16,.011]],1,1,1),t+rr(0,.008),g*rr(.9,1));const n=noise(.04);bp(n,1100,.9);amp(n,u=>ad(u,.0015,.006));add(x,n,t,.5*g)}return lp(x,2800)});
/* ---- paper, leather and small things in her hands ---- */
const rustle=(s,f0,f1,n,g=1)=>{const x=noise(s);sv(x,'bp',u=>mix(f0,f1,u/s),.8);amp(x,u=>.45*pow(sin(min(1,u/s)*Math.PI),.8)*(.55+.45*abs(sin(u*rr(60,90)))));add(x,crumbs(s,n,()=>R(),()=>rr(f0*.8,f1*1.2),()=>rr(.002,.007),1.3),0,.8);return amp(x,()=>g)};
S('page',4,-31,()=>{const x=buf(.42);add(x,rustle(.24,1100,2700,12));const n=noise(.16);sv(n,'bp',u=>mix(700,2300,smooth(u/.11)),1.1);amp(n,u=>smooth(u/.09)*exp(-max(0,u-.09)/.016));add(x,n,.13,.75);add(x,thud(150,.012),.245,.18);return lp(x,4600)});
S('book.open',2,-29,()=>{const x=buf(.75);add(x,thud(104,.034),0,.65);const n=noise(.12);lp(n,900);amp(n,u=>ad(u,.004,.022));add(x,n,0,.7);add(x,rustle(.34,900,2500,16),.05,.8);add(x,rustle(.22,1300,2900,8),.28,.5);return lp(x,4400)});
S('book.close',2,-28,()=>{const x=buf(.5);add(x,rustle(.16,2300,1100,8),0,.6);add(x,thump(98,.036,1,.8),.13,.75);const n=noise(.14);lp(n,1000);amp(n,u=>ad(u,.003,.024));add(x,n,.13,.9);return lp(x,4000)});
S('map.open',2,-30,()=>{const x=buf(.85);add(x,rustle(.52,800,2300,30));const n=noise(.5);sv(n,'bp',u=>mix(500,1500,u/.45),1.2);amp(n,u=>.55*pow(sin(min(1,u/.46)*Math.PI),1.3));add(x,n);add(x,ring(.14,[[420,.4,.014],[760,.2,.009]],1,1,1),.50,.5);return lp(x,4200)});
S('map.close',2,-31,()=>{const x=buf(.6);add(x,rustle(.34,2100,800,20));add(x,ring(.14,[[380,.5,.016],[690,.24,.010]],1,1,1),.33,.6);return lp(x,4000)});
S('bag.open',2,-30,()=>{const x=buf(.55);/* a buckle, and leather */add(x,ring(.10,[[1240,.16,.012],[2060,.08,.008],[640,.2,.010]],1,1,1),0,.8);const n=noise(.3);sv(n,'bp',u=>mix(380,1000,u/.25),1);amp(n,u=>ad(u,.05,.070)*(.7+.3*sin(u*88)));add(x,n,.03,1.1);add(x,rustle(.2,700,1500,8),.12,.35);return lp(x,3600)});
S('bag.close',2,-31,()=>{const x=buf(.4);const n=noise(.2);sv(n,'bp',u=>mix(900,380,u/.16),1);amp(n,u=>ad(u,.02,.045));add(x,n,0,1.1);add(x,ring(.10,[[1100,.16,.010],[590,.24,.012]],1,1,1),.13,.8);add(x,thud(110,.022),.12,.5);return lp(x,3400)});
/* something tapped: a small wooden sound, soft like a fingertip */
S('tap',4,-32,()=>{const k=rr(.97,1.04),x=ring(.12,[[520*k,.55,.014],[780*k,.26,.010],[1290*k,.10,.006]]);return ends(add(x,thud(170,.010),0,.35),.0025)});
/* an answer that pops in, and the one she picks */
S('pop',4,-34,()=>{const k=rr(.96,1.05);return tone(.09,t=>k*(430+520*smooth(t/.035)),t=>ad(t,.004,.016))});
S('pick.yes',2,-27,()=>{const x=buf(.4);add(x,ring(.3,[[523.3,.5,.06],[1046.5,.16,.035],[2093,.04,.02]]),0,.8);add(x,ring(.36,[[784,.5,.08],[1568,.13,.04]]),.075,.8);return ends(x,.003)});
S('pick.no',2,-28,()=>{const x=buf(.4);add(x,ring(.26,[[440,.5,.05],[880,.14,.03]]),0,.8);add(x,ring(.34,[[349.2,.5,.07],[698.5,.12,.035]]),.085,.8);return ends(x,.003)});
S('deny',2,-30,()=>{const x=buf(.24);add(x,ring(.2,[[392,.6,.030],[588,.2,.018],[196,.3,.030]]),0);add(x,ring(.2,[[311,.6,.036],[466,.2,.020],[155,.3,.034]]),.085,.9);return ends(x,.003)});
/* a pencil. Something on the list is done */
S('scratch',3,-34,()=>{const x=buf(.34);for(const[t,s,a,b]of[[0,.07,1700,2300],[.10,.14,2300,1500]]){const n=noise(s);sv(n,'bp',u=>mix(a,b,u/s),1.6);amp(n,u=>pow(sin(min(1,u/s)*Math.PI),.7)*(.7+.3*sin(u*600)));add(x,n,t)}return lp(x,4200)});
/* ---- picking things ---- */
S('snap',6,-28,()=>{const x=buf(.36),k=rr(.9,1.12);const n=noise(.02);bp(n,1700*k,1.1);amp(n,u=>ad(u,.0012,.0032));add(x,n,.045,1);add(x,ring(.05,[[680*k,.4,.007],[1120*k,.22,.005]],1,1,1),.045,.8);
  /* the leaves it brushes against, before and after */add(x,rustle(.10,1200,2300,7),0,.35);add(x,rustle(.20,2300,1300,10),.055,.42);return lp(x,4600)});
S('berry',5,-30,()=>{const x=buf(.28);add(x,tone(.06,t=>rr(.99,1.01)*(300+640*smooth(t/.028)),t=>ad(t,.003,.011)),.04,.75);add(x,rustle(.18,1400,2500,8),.045,.5);return lp(x,4200)});
S('mushroom',5,-29,()=>{const x=buf(.3);add(x,tone(.08,t=>240+230*smooth(t/.03),t=>ad(t,.004,.016)),.03,.85);const n=noise(.08);lp(n,900);amp(n,u=>ad(u,.006,.016));add(x,n,.03,.7);add(x,rustle(.14,900,1700,6),.05,.3);return x});
/* what you can use glimmers: one tiny bell, and it goes into the bag */
S('glint',5,-36,i=>{const f=[1318.5,1568,1760,2093,2349.3][i];return ends(ring(.7,[[f,.5,.13],[f*2.01,.10,.06],[f*3.0,.03,.03]]),.006)});
S('got',5,-29,i=>{const f=[523.3,587.3,659.3,784,880][i],x=buf(.62);add(x,ring(.4,[[f,.5,.09],[f*2,.16,.05],[f*5.4,.03,.015]]),0,.7);add(x,ring(.5,[[f*1.5,.5,.12],[f*3,.12,.06]]),.085,.75);return ends(x,.003)});
S('allgot',1,-26,()=>{const x=buf(1.3);[523.3,659.3,784,1046.5].forEach((f,i)=>add(x,ring(1,[[f,.5,.20],[f*2,.14,.09],[f*5.4,.02,.02]]),i*.085,.7));return ends(x,.003)});
/* ---- what people do all day ---- */
S('dig',4,-28,()=>{const x=buf(.7),n=noise(.3);sv(n,'bp',t=>mix(1900,700,min(1,t/.12)),.8);amp(n,t=>ad(t,.012,.05));add(x,n,0,1);add(x,ring(.14,[[820,.16,.02],[1370,.10,.014]],1,1,1),.01,.6);add(x,thump(110,.022,1,.7),.03,.5);/* and off the shovel again */add(x,crumbs(.3,26,()=>pow(R(),1.3),()=>rr(700,2600),()=>rr(.002,.007),1.2),.36,.75);return lp(x,3600)});
S('clink',4,-32,()=>{const x=buf(.5),k=rr(.94,1.08);add(x,ring(.3,[[1240*k,.4,.035],[2090*k,.2,.024],[2870*k,.07,.014]],1,1,1));add(x,ring(.2,[[1390*k,.3,.028],[2310*k,.12,.018]],1,1,1),rr(.05,.09),.6);add(x,thump(210,.012,1,.8),0,.5);return lp(ends(x,.002),3800)});
S('log',4,-29,()=>{const k=rr(.9,1.12),x=ring(.4,[[196*k,.6,.040],[318*k,.5,.032],[487*k,.32,.022],[760*k,.16,.014]],1,1,1);add(x,ring(.2,[[230*k,.5,.030],[372*k,.36,.022]],1,1,1),.09,.5);const n=noise(.06);bp(n,1000,.8);amp(n,t=>ad(t,.002,.008));add(x,n,0,.6);return lp(ends(x,.002),2700)});
S('scrape',3,-31,()=>{const x=noise(.6);sv(x,'bp',t=>620+420*sin(min(1,t/.55)*Math.PI),1.2);amp(x,t=>pow(sin(min(1,t/.55)*Math.PI),.9)*(.7+.3*sin(t*190)));add(x,ring(.2,[[260,.5,.03],[430,.3,.02]],1,1,1),.42,.3);return lp(x,2600)});
/* somebody claps: soft hands */
S('clap',4,-31,()=>{const k=rr(.9,1.12),x=noise(.12);bp(x,1150*k,1);amp(x,t=>ad(t,.0015,.012)+.4*ad(t-.011,.0015,.018));return lp(x,3200)});
/* oars, and the boat that bumps into the dock */
S('oar',4,-30,()=>{const x=buf(1.1);for(let i=0;i<22;i++)add(x,bubble(rr(1.8,8),.12,rr(.08,.34)),.05+.55*pow(R(),1.3));const n=noise(.7);sv(n,'bp',t=>mix(700,1300,sin(min(1,t/.6)*Math.PI)),.8);amp(n,t=>.8*pow(sin(min(1,t/.62)*Math.PI),1.5));add(x,n);add(x,ring(.2,[[170,.5,.03],[282,.4,.024],[460,.2,.016]],1,1,1),.02,.35);return lp(x,3200)});
S('bump',2,-26,()=>{const x=buf(.8);add(x,thump(84,.06,1,.9),0,.8);add(x,ring(.4,[[142,.6,.05],[236,.5,.04],[388,.3,.028]],1,1,1),0,.7);for(let i=0;i<10;i++)add(x,bubble(rr(2,8),.12,rr(.08,.25)),.05+.5*R());return lp(x,2400)});
