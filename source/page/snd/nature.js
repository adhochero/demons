/* ================= the world around her =================
   The loops go round without a seam. Everything in them is made of the same few things water, wind and fire really are made of: thousands of bubbles, moving air, and small things that burst */
/* slow and irregular, but back where it started after s seconds. Between 0 and 1 */
const drift=(s,ks)=>{const q=ks.map(k=>[k,R()*TAU,rr(.6,1)]);let m=0;for(const[,,a]of q)m+=a;return t=>{let v=0;for(const[k,p,a]of q)v+=a*sin(t/s*TAU*k+p);return.5+.5*v/m}};
S('wind',1,-34,()=>{const T=9,x=pink(T),a=drift(T,[1,2,3,5]),b=drift(T,[1,3,4,7]);sv(x,'bp',t=>210+430*pow(a(t),1.6),.55,true);const y=pink(T);sv(y,'bp',t=>620+620*b(t),1.5,true);for(let i=0;i<x.length;i++){const t=i/SR;x[i]=x[i]*(.30+.70*a(t))+y[i]*.22*pow(b(t),2)}return lp(x,1900,.7,true)},{loop:1});
/* leaves in the wind. It comes and goes with it */
S('leaves',1,-37,()=>{const T=9,x=noise(T),a=drift(T,[1,2,4,7]);bp(x,2500,.6,true);const g=drift(T,[23,31,47]);each(x,(t,v)=>v*(.10+.90*pow(a(t),2.2))*(.55+.45*g(t)));const n=170;for(let i=0;i<n;i++){const u=R();wrap(x,grain(rr(1500,3900),1.5,rr(.003,.010),pow(R(),1.8)*.75*pow(a(u*T),1.5)),u*T)}return lp(x,4800,.7,true)},{loop:1});
/* a brook: a few hundred bubbles every second, most of them tiny */
const brook=(T,n,r0,r1,k,hiss,hf)=>{const x=buf(T);for(let i=0;i<n*T;i++){const r=r0*pow(r1/r0,pow(R(),k));wrap(x,bubble(r,.1*rr(.4,1.7),rr(.15,1)*pow(r/3,.7)),R()*T)}const h=pink(T),d=drift(T,[2,3,5,9]);bp(h,hf,.6,true);each(h,(t,v)=>v*(.7+.3*d(t)));return add(x,h,0,hiss)};
S('stream',1,-38,()=>{const x=brook(8,230,1.1,7.5,.9,.55,900);hp(x,200,.7,true);return lp(x,4200,.7,true)},{loop:1});
S('fountain',1,-37,()=>{const x=brook(7,420,.9,4.2,1.0,.55,1500);hp(x,320,.7,true);return lp(x,4600,.7,true)},{loop:1});
S('falls',1,-32,()=>{const T=8,x=pink(T),d=drift(T,[1,3,5,8]);fil(x,'hs',2600,.7,-7,true);each(x,(t,v)=>v*(.86+.14*d(t)));const r=brown(T);lp(r,170,.7,true);add(x,r,0,.55);add(x,brook(T,120,1.6,9,.8,0,800),0,.35);hp(x,70,.7,true);return lp(x,4600,.7,true)},{loop:1});
/* small waves on the shore */
S('lake',1,-38,()=>{const T=10,x=buf(T);for(const[at,g]of[[.4,1],[3.1,.7],[5.2,.95],[7.9,.75]]){const n=noise(3);sv(n,'bp',t=>380+720*sin(min(1,t/2.2)*Math.PI),.7);amp(n,t=>g*pow(sin(min(1,t/2.4)*Math.PI),2.2));wrap(x,n,at,1);for(let i=0;i<26;i++)wrap(x,bubble(rr(1.8,7),.1,rr(.05,.24)*g),at+.7+1.5*R())}return lp(x,3000,.7,true)},{loop:1});
/* fire: a soft breath underneath, and wood that crackles, a little at a time */
S('fire',1,-31,()=>{const T=8,x=pink(T),d=drift(T,[2,3,7,11]),e=drift(T,[1,2,3]);bp(x,340,.6,true);each(x,(t,v)=>v*(.45+.55*d(t))*.62);let t=0;while(t<T){t+=-Math.log(R()+1e-6)*.060/(.35+1.3*pow(e(t%T),2));/* the loud ones come from ears.js, or you'd hear that it goes round */wrap(x,grain(rr(900,3200),1.2,rr(.0010,.0042),pow(R(),2)*.62),t)}return lp(x,4200,.7,true)},{loop:1});
/* the pot at home. Thick, and in no hurry */
S('pot',1,-32,()=>{const T=8,x=buf(T);for(let i=0;i<58;i++){const r=4.2+13*pow(R(),1.7);wrap(x,bubble(r,.30,rr(.35,1)),R()*T);if(R()<.4)wrap(x,bubble(r*.55,.2,rr(.12,.3)),R()*T)}const n=pink(T),d=drift(T,[2,5,9]);bp(n,520,.8,true);each(n,(t,v)=>v*(.4+.6*d(t)));add(x,n,0,.34);return lp(x,2600,.7,true)},{loop:1});
/* stirring it: round and round, with the spoon along the side */
S('stir',1,-31,()=>{const T=2.4,x=noise(T);sv(x,'bp',t=>430+260*sin(t/T*TAU*2),1.3,true);each(x,(t,v)=>v*(.62+.38*sin(t/T*TAU*2-.6)));for(let i=0;i<26;i++)wrap(x,bubble(rr(5,13),.22,rr(.10,.42)),R()*T);for(const a of[.35,1.55]){const w=noise(.34);bp(w,760,2.6);amp(w,t=>.55*pow(sin(min(1,t/.32)*Math.PI),1.4));wrap(x,w,a)}return lp(x,2600,.7,true)},{loop:1});
/* the wheel of the mill: every paddle goes into the water, the axle groans, and the gears knock inside. Twelve paddles, once around */
S('wheel',1,-32.5,()=>{const n=12,D=.92,T=n*D,x=buf(T);for(let k=0;k<n;k++){const t=k*D+rr(-.03,.03),g=rr(.75,1),s=noise(.8);sv(s,'bp',u=>mix(1500,560,min(1,u/.35)),.7);amp(s,u=>g*ad(u,.045,.17));wrap(x,s,t,.95);wrap(x,thud(rr(74,92),.07),t+.02,.5*g);for(let i=0;i<34;i++)wrap(x,bubble(rr(1.8,8.5),.1,rr(.06,.32)*g),t+.03+.62*pow(R(),1.5));
      /* what runs off it again */for(let i=0;i<16;i++)wrap(x,bubble(rr(1.2,3.4),.1,rr(.03,.12)),t+.45+.45*R());
      /* wood on wood */const q=rr(.95,1.06);for(const[a,b]of[[.30,.42],[.76,.28]])wrap(x,ring(.25,[[148*q,.7,.045],[236*q,.5,.034],[391*q,.34,.022],[640*q,.14,.012]],1,1,1),t+a,b*g)}
    for(const[a,l]of[[1.1,1.1],[4.9,.8],[7.6,1.3]]){const c=buf(l+.1);let p=0;for(let i=0;i<c.length;i++){const u=i/SR/l;if(u>1)break;p+=mix(26,41,sin(u*3.1))/SR;if(p>=1){p-=1;add(c,ring(.04,[[290,.5,.007],[540,.42,.005],[910,.18,.003]],1,1,1),i/SR,sin(u*3.1)*rr(.6,1))}}wrap(x,c,a,.36)}
    const w=brook(T,90,1.6,8,.8,.45,700);add(x,w,0,.30);return lp(x,3600,.7,true)},{loop:1});
S('crickets',1,-41,()=>{const T=6.4,x=buf(T);for(const[f,d,n,g,o]of[[3350,.0375,3,1,0],[3090,.041,4,.6,.27]]){const m=round_(T/(o?.80:.64));for(let k=0;k<m;k++){const a=k*T/m+o+rr(-.02,.02);if(R()<.14)continue;for(let i=0;i<n;i++)wrap(x,tone(d*.9,t=>f*(1-.02*t/d),t=>g*pow(sin(min(1,t/(d*.9))*Math.PI),1.2)*(.6+.4*i/n)),a+i*d)}}return x},{loop:1});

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
