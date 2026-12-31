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
