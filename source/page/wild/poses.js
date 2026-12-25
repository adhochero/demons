  /* set(limb, tilt, turn, lean, height). For the whole body ('b') there is one more: how high up the point is it turns around. t: seconds since the pose began.
     A pose may return a face: 0 calm, 1 eyes shut, 2 fierce, 3 dizzy */
  /* goes from -1 to 1 and back every T seconds, and rests at both ends */
  const turns=(t,T,soft=.12)=>{const u=(t/T)%1;return u<.5?1-2*ease(u/soft):2*ease((u-.5)/soft)-1};
  const POSE={
    /* FANGS: all dog */
    imp:{
      nose(s,t){s('up',.13);s('head',.40+SN(t*13)*.05,SN(t*2.1)*.28);s('tail',.2,SN(t*7)*.35)},
      sit(s,t){s('up',-.44,0,0,-.03);s('hind',-1.15,0,0,-.04);s('fore',.16);s('head',.30);s('tail',.55,SN(t*6)*.45)},
      beg(s,t){s('up',-.46,0,SN(t*9)*.03,-.03);s('hind',-1.15,0,0,-.04);s('fore',.16);s('head',.10+SN(t*4.5)*.05,0,SN(t*2)*.14);s('top',-.12);s('tail',.55,SN(t*17)*.6)},
      lie(s,t){s('up',.02,0,0,-.17);s('fore',-1.3);s('hind',1.25);s('head',.16);s('tail',.5,SN(t*3)*.3)},
      nap(s,t){s('up',.02,.10,.05,-.175+SN(t*1.7)*.012);s('fore',-1.3);s('hind',1.25);s('head',.42,.38,.10);s('tail',.6,.7);return 1},
      bow(s,t){s('up',.40);s('fore',-1.0);s('head',-.52,0,SN(t*3)*.12);s('tail',-.5,SN(t*18)*.65);s('top',-.16)},
      dig(s,t){s('up',.28,SN(t*11)*.05);s('head',.34);s('fore',-.55+SN(t*24)*.75);s('tail',-.35,SN(t*12)*.4)},
      shake(s,t){const k=Math.max(0,1-t/.9);s('up',0,0,SN(t*46)*.17*k);s('head',0,SN(t*46+1)*.2*k,-SN(t*46+.7)*.30*k);s('tail',0,SN(t*46)*.5*k);return 1},
      roll(s,t){s('b',0,0,Math.PI*ease(t/.35)+SN(t*6)*.28,0,.34);s('fore',SN(t*10)*.5);s('hind',SN(t*10+1.7)*.5);s('head',-.25,SN(t*5)*.3);s('top',-.42);s('tail',0,SN(t*9)*.6);return 1},
      chase(s){s('up',0,.12,.14);s('head',.1,.85);s('tail',.1,-1.0)},
      dizzy(s,t){s('up',-.40,0,SN(t*3.4)*.12,-.03);s('hind',-1.15,0,0,-.04);s('fore',.16);s('head',.22,CS(t*4.2)*.22,SN(t*4.2)*.34);return 3},
      crouch(s,t){s('up',.20,SN(t*15)*.13,0,-.06);s('head',-.24);s('tail',-.25,SN(t*15)*.5)},
      snap(s,t){const k=SN(Math.min(1,t/.22)*Math.PI);s('up',.18*k);s('head',.22*k);s('top',-.9*k);s('jaw',.3*k);return 2},
      gnaw(s,t){s('up',.20);s('head',.30+SN(t*9)*.10,0,SN(t*4.5)*.25);s('top',-.35-.25*SN(t*9));s('tail',-.2,SN(t*10)*.45)},
      lick(s,t){s('up',.16);s('head',.28-.20*AB(SN(t*4)));s('top',-.2);s('tail',-.2,SN(t*8)*.4)},
      howl(s,t){const k=ease(t/.5);s('up',-.44,0,0,-.03);s('hind',-1.15,0,0,-.04);s('fore',.16);s('head',-.62*k,SN(t*1.4)*.08);s('top',-.48*k+SN(t*22)*.03);s('tail',.5);return 1},
      yawn(s,t){const k=SN(Math.min(1,t/1.5)*Math.PI);s('up',.22*k);s('fore',-.65*k);s('head',-.35*k);s('top',-1.0*k);s('jaw',.3*k);s('tail',-.4*k);return 1},
      wag(s,t){s('up',0,SN(t*14)*.05);s('head',-.05,0,SN(t*2.4)*.16);s('top',-.08);s('tail',-.1,SN(t*14)*.6)},
      scoot(s,t){s('up',.08,0,0,-.03);s('head',-.10);s('tail',.75)}},
    /* THE BEAR: heavy, sleepy, set in its ways */
    brute:{
      four(s){s('up',.40,0,0,-.15);s('head',-.38);s('al',-.62,0,-.08);s('ar',-.62,0,.08)},
      sniff(s,t){s('up',.46,0,0,-.17);s('head',-.18+SN(t*9)*.05,SN(t*1.5)*.25);s('al',-.70,0,-.1);s('ar',-.70,0,.1)},
      sit(s,t){s('up',-.07,0,SN(t*1.1)*.02,-.17);s('ll',-1.25,0,-.22);s('lr',-1.25,0,.22);s('al',-.30,0,.10);s('ar',-.30,0,-.10)},
      belly(s,t){s('up',-.10,0,0,-.17);s('ll',-1.25,0,-.22);s('lr',-1.25,0,.22);s('al',-.25,0,.10);s('ar',-.95+SN(t*8)*.16,0,-.42);s('head',.08,0,.08);return 1},
      eat(s,t){const c=t%1.7,k=ease(c/.35)*(1-ease((c-1.1)/.4));s('up',-.04,0,0,-.17);s('ll',-1.25,0,-.22);s('lr',-1.25,0,.22);s('al',-.70,0,.22);s('ar',-.55-1.10*k,0,-.46*k);s('head',.12*k+(k>.5?SN(t*15)*.05:0))},
      nap(s,t){s('up',.16,0,.05,-.18+SN(t*1.1)*.012);s('ll',-1.25,0,-.22);s('lr',-1.25,0,.22);s('al',-.35,0,.12);s('ar',-.35,0,-.12);s('head',.40+SN(t*1.1)*.03,0,.16);return 1},
      rub(s,t){s('up',-.10,0,SN(t*3.1)*.07,SN(t*6.2)*.07-.04);s('head',-.24,0,SN(t*3.1)*.10);s('al',-.30,0,.1);s('ar',-.30,0,-.1);return 1},
      claw(s,t){const f=u=>{u%=1;return u<.3?ease(u/.3):1-(u-.3)/.7},a=f(t*1.1),b=f(t*1.1+.5);s('up',.05,0,(a-b)*.05);s('head',-.18);s('al',-1.2-1.5*a,0,.10);s('ar',-1.2-1.5*b,0,-.10)},
      yawn(s,t){const k=SN(Math.min(1,t/2)*Math.PI);s('up',-.20*k);s('head',-.40*k);s('al',-2.3*k,0,-.45*k);s('ar',-2.3*k,0,.45*k);return 1},
      warn(s,t){const k=ease(t/.25);s('up',-.18*k,0,0,.02*k);s('head',-.04);s('al',-2.35*k+SN(t*19)*.05,0,-.30*k);s('ar',-2.35*k-SN(t*19)*.05,0,.30*k);return 2},
      swat(s,t){const k=t<.22?ease(t/.22):1-ease((t-.22)/.16);s('up',-.05+.12*(1-k),0,-.06);s('ar',-2.0*k,0,.25*k);s('head',-.14);return t>.2&&t<.6?2:0},
      watch(s,t){s('up',.24);s('head',.02);s('al',-.75);s('ar',-.95)},
      splash(s,t){const k=t<.16?ease(t/.16):1-ease((t-.16)/.35);s('up',.24+.24*k);s('head',-.05);s('al',-.75);s('ar',-.95-.9*k+.8*(t<.1?1:0));return 2},
      paw(s,t){s('up',.12);s('head',.20,.22);s('ar',-1.35+SN(t*3)*.06,0,-.25)},
      huff(s,t){s('up',.06*SN(t*7),0,0,-.02);s('head',.10+SN(t*7)*.05)}},
    /* THE CLOWN: always on stage */
    hexer:{
      bow(s,t){const k=SN(Math.min(1,t/1.5)*Math.PI);s('up',.64*k);s('head',.20*k);s('al',.9*k,0,-.5*k);s('ar',-1.0*k,0,-.7*k);s('ll',-.25*k)},
      juggle(s,t){const a=t*7;s('up',-.05,0,SN(a*.5)*.05);s('head',-.34,SN(a*.5)*.18);s('al',-1.15+SN(a)*.28,0,-.12);s('ar',-1.15-SN(a)*.28,0,.12)},
      jig(s,t){const a=t*6.5,k=AB(SN(a));s('b',0,0,0,k*.10);s('up',0,SN(a)*.12,SN(a)*.15);s('head',-.05,0,-SN(a)*.20);s('ll',-.95*Math.max(0,SN(a)),0,-.1);s('lr',-.95*Math.max(0,-SN(a)),0,.1);s('al',-.4,0,-1.0-SN(a)*.35);s('ar',-.4,0,1.0-SN(a)*.35)},
      wall(s,t){const u=t*1.3,i=Math.floor(u),k=ease((u-i)/.35),x=(i%2?1-k:k)*2-1;s('up',.08,x*.10,0);s('head',.02,x*.22);s('al',-1.50-.22*Math.max(0,x),0,.10+x*.22);s('ar',-1.50-.22*Math.max(0,-x),0,-.10+x*.22)},
      off(s,t){const k=ease(t/.3);s('up',.62*k,0,SN(t*1.6)*.05*k,-.03*k);s('head',.58*k,0,SN(t*1.6+.6)*.10*k);s('al',-.62*k+SN(t*2)*.10*Math.exp(-t*.8),0,.05);s('ar',-.62*k-SN(t*2)*.10*Math.exp(-t*.8),0,-.05);return 1},
      snapUp(s,t){const k=Math.exp(-t*5)*SN(t*26),a=ease(t/.14)*Math.exp(-t*3.6)*1.3;s('up',-.10*k);s('head',-.16*k,0,.16*k);s('al',0,0,-a);s('ar',0,0,a)},
      wave(s,t){s('up',0,0,-.06);s('head',-.05,0,.12);s('ar',-2.55,0,.30+SN(t*11)*.38);s('al',.1,0,-.35)},
      sneak(s,t){s('up',.30,0,SN(t*4)*.05);s('head',-.20,SN(t*1.8)*.5);s('al',-1.05+SN(t*4)*.2,0,.15);s('ar',-1.05-SN(t*4)*.2,0,-.15)},
      sit(s,t){s('up',.02,0,SN(t*1.3)*.04,-.25);s('ll',-1.4,0,.25,-.12);s('lr',-1.4,0,-.25,-.12);s('al',-.45,0,.05);s('ar',-.45,0,-.05);s('head',.05,0,SN(t*.9)*.12)},
      clap(s,t){const k=AB(SN(t*8));s('up',0,0,SN(t*4)*.05);s('head',-.10);s('al',-1.35,0,.42-.50*k);s('ar',-1.35,0,-.42+.50*k)},
      wheel(s,t,m){const k=m.leap?ease(m.leap.t/m.leap.T):1;s('b',0,0,-6.283*k*(m.turnWay||1),0,.78);s('al',-.2,0,-1.9);s('ar',-.2,0,1.9);s('ll',0,0,-.5);s('lr',0,0,.5)},
      ta(s,t){const k=ease(t/.16);s('up',-.12*k);s('head',-.12*k);s('al',-1.1*k,0,-1.25*k);s('ar',-1.1*k,0,1.25*k);s('ll',0,0,-.12*k);s('lr',0,0,.22*k)},
      bonk(s,t){const k=t<.18?ease(t/.18):1-ease((t-.18)/.1);s('up',.16*(1-k));s('ar',-2.4*k-.6*(1-k),0,.1);return 2},
      laugh(s,t){s('up',-.18,0,0,SN(t*22)*.02);s('head',-.30+SN(t*22)*.05,0,.08);s('al',-.75,0,.35);s('ar',-.75,0,-.35);return 1}},
    /* FIRE: a toddler made of flames */
    fire:{
      stomp(s,t){const a=t*11,l=Math.max(0,SN(a)),r=Math.max(0,-SN(a));s('b',0,0,SN(a)*.06,.03*AB(SN(a)));s('ll',-.95*l);s('lr',-.95*r);s('al',-.3,0,-.75);s('ar',-.3,0,.75);s('head',.30)},
      open(s,t){s('up',.05,0,SN(t*9)*.05);s('head',-.12);s('al',-.95,0,-1.05);s('ar',-.95,0,1.05)},
      cuddle(s,t){s('up',.10,0,SN(t*1.8)*.05);s('head',.06,.10,.16);s('al',-1.50,0,.14);s('ar',-1.50,0,-.14);return 1},
      sneeze(s,t,m){if(t<.85){const k=ease(t/.8);s('up',-.16*k);s('head',-.42*k,0,SN(t*30)*.03*k);s('al',-.5*k,0,-.3*k);s('ar',-.5*k,0,.3*k);m.flame=-.6*k;return 1}const q=ease((t-.85)/.09),k=q*Math.exp(-(t-.94)*3)-(1-q)*.45;s('up',.50*k);s('head',.35*k);s('al',.7*k,0,-.5*k);s('ar',.7*k,0,.5*k);m.flame=1.7*Math.max(0,k);return t<1.15?1:0},
      sit(s,t){s('up',-.12,0,0,-.10);s('ll',-1.35+SN(t*5)*.20,0,-.12);s('lr',-1.35-SN(t*5)*.20,0,.12);s('al',.55,0,-.10);s('ar',.55,0,.10);s('head',-.05,0,SN(t*1.2)*.10)},
      nap(s,t,m){m.flame=-1.5;s('up',.06,0,.10,-.11+SN(t*1.8)*.01);s('ll',-1.35,0,-.1);s('lr',-1.35,0,.1);s('al',-.5,0,.12);s('ar',-.5,0,-.12);s('head',.36,0,.20);return 1},
      twirl(s,t){s('up',0,0,.08);s('head',-.14);s('al',-.5,0,-1.25);s('ar',-.5,0,1.25)},
      cheer(s,t){const k=AB(SN(t*8));s('b',0,0,0,k*.14);s('al',-.35,0,-1.75-SN(t*8)*.2);s('ar',-.35,0,1.75+SN(t*8)*.2);s('head',-.16);return 1},
      pat(s,t){s('up',.22);s('head',.28);s('al',-.95+SN(t*16)*.25,0,.2);s('ar',-.95-SN(t*16)*.25,0,-.2)},
      sad(s,t){const k=ease(t/.6);s('up',.20*k);s('head',.50*k,0,SN(t*1.5)*.05);s('al',.05,0,.05);s('ar',.05,0,-.05)},
      puff(s,t){const k=SN(Math.min(1,t/.35)*Math.PI);s('up',.22*k);s('head',-.2*k);s('al',.4*k,0,-.4*k);s('ar',.4*k,0,.4*k);return 2},
      wave(s,t){s('up',0,0,SN(t*9)*.05);s('ar',-.35,0,1.65+SN(t*11)*.42);s('head',-.10,0,-.10)}},
    /* THE DARK: shy. It looks after things that ought to be asleep */
    dark:{
      lump(s,t){s('up',.10,0,0,-.13);s('head',.34,0,0,-.03);s('ll',-.9);s('lr',-.9);return t%4>3.2?0:1},
      nap(s,t){s('up',.08,0,.06,-.12+SN(t*1.3)*.01);s('head',.42,0,.18);s('ll',-.9);s('lr',-.9);return 1},
      peekL(s,t){const k=ease(t/.5);s('b',0,0,.34*k);s('head',-.05,0,.10*k)},
      peekR(s,t){const k=ease(t/.5);s('b',0,0,-.34*k);s('head',-.05,0,-.10*k)},
      hide(s,t){s('up',.05,0,SN(t*44)*.012,-.05);s('head',.22);return 1},
      stars(s,t){s('up',-.14,0,0,-.10);s('ll',-1.0);s('lr',-1.0);s('head',-.46,SN(t*.5)*.25,SN(t*.7)*.06)},
      tuck(s,t){s('up',.52+SN(t*3.2)*.05);s('head',.06,0,SN(t*1.6)*.08);return t%2.6<.5?1:0},
      sway(s,t){s('up',0,0,SN(t*1.9)*.13);s('head',0,0,SN(t*1.9-.5)*.14);return 1},
      creep(s,t){s('up',.14,0,SN(t*3)*.03);s('head',-.10)},
      lean(s,t,m){s('up',.02,0,.17*(m.turnWay||1),-.12);s('ll',-.9);s('lr',-.9);s('head',.16,0,.22*(m.turnWay||1));return t%5>4.4?0:1},
      boo(s,t){s('up',-.06)}},
    /* THE SNAKE: slow, warm and a bit vain */
    snake:{
      bask(s,t){s('rise',1.02+SN(t*1.2)*.02,0,SN(t*.6)*.04);s('head',-.62,.15,.06);return 1},
      nap(s,t){s('rise',1.10+SN(t*1.1)*.02,0,.18);s('head',-.55,.5,.12);return 1},
      sway(s,t){s('rise',-.06,0,SN(t*1.9)*.30);s('head',.02,0,-SN(t*1.9-.35)*.34);s('coil',0,SN(t*1.9)*.12);s('al',-.3,0,-.3);s('ar',-.3,0,.3);return t%5<2.4?1:0},
      tall(s,t){s('rise',-.16,0,0,.05);s('head',.10)},
      hiss(s,t){s('rise',.16+SN(t*30)*.012);s('head',-.10);s('al',-.5,0,-.7);s('ar',-.5,0,.7);return 2},
      snap(s,t){const k=SN(Math.min(1,t/.24)*Math.PI);s('rise',.62*k);s('head',-.40*k);return 2},
      yawn(s,t){const k=SN(Math.min(1,t/1.8)*Math.PI);s('rise',-.30*k);s('head',-.45*k);s('al',-1.2*k,0,-.8*k);s('ar',-1.2*k,0,.8*k);return 1},
      low(s,t){s('rise',.55);s('head',-.45+SN(t*2)*.03)}},
    /* THE SPIDER: busy with her hands */
    spider:{
      knit(s,t){s('up',0,0,0,-.10);for(let i=0;i<6;i++)s('r'+i,.05,0,0,-.10);s('head',.30,SN(t*.9)*.06);s('al',-1.15+SN(t*13)*.20,0,.30);s('ar',-1.15-SN(t*13)*.20,0,-.30);s('rump',SN(t*13)*.02)},
      show(s,t){s('up',-.06,0,0,-.10);for(let i=0;i<6;i++)s('r'+i,.05,0,0,-.10);s('head',-.04,0,turns(t,2.2)*.20);s('al',-1.95,0,.16);s('ar',-1.95,0,-.16)},
      rest(s,t){s('up',.05,0,0,-.24+SN(t*1.2)*.012);for(let i=0;i<6;i++)s('r'+i,-.24,0,0,-.18);s('head',.26,0,.10);s('al',-.35,0,.2);s('ar',-.35,0,-.2);return 1},
      wait(s,t){s('up',.05,0,0,-.22);for(let i=0;i<6;i++)s('r'+i,-.22,0,0,-.17);s('head',-.06);s('al',-.5,0,.2);s('ar',-.5,0,-.2)},
      preen(s,t){const u=turns(t+.36,3),a=Math.max(0,-u),b=Math.max(0,u);s('head',.10,0,-u*.26);s('ar',-.3-(1.9-SN(t*9)*.28)*a,0,.20*a);s('al',-.3-(1.9-SN(t*9)*.28)*b,0,-.20*b);return 1},
      spin(s,t){s('up',-.10,0,0,-.04);s('rump',.62+SN(t*9)*.06,SN(t*4.5)*.22);s('head',-.05,.5);s('al',-.4,0,-.3);s('ar',-.4,0,.3)},
      mend(s,t){s('up',-.10);s('head',-.24);s('al',-2.1+SN(t*8)*.22,0,.10);s('ar',-2.1-SN(t*8)*.22,0,-.10)},
      crouch(s,t){s('up',.14,0,0,-.16);for(let i=0;i<6;i++)s('r'+i,-.16,0,0,-.13);s('rump',.30+SN(t*17)*.03,SN(t*17)*.12);s('head',-.18)},
      fold(s){for(let i=0;i<6;i++)s('r'+i,.42);s('up',.20);s('al',.4);s('ar',.4)},
      tiptoe(s,t,m){const k=Math.min(1,m.v/.6);s('up',.10,0,0,.03);for(let i=0;i<6;i++)s('r'+i,-.42*k*Math.max(0,SN(now2*7+i*2.1)));s('head',-.08,SN(t*1.3)*.4);s('al',-.8,0,.25);s('ar',-.8,0,-.25)},
      threat(s,t){s('up',-.18);s('r1',-.85+SN(t*17)*.04,.30);s('r4',-.85-SN(t*17)*.04,-.30);s('al',-1.0,0,-.7);s('ar',-1.0,0,.7);return 2},
      dance(s,t){s('up',0,SN(t*5)*.14,SN(t*5)*.06);s('rump',SN(t*10)*.10,SN(t*5)*.35);s('al',-1.9,0,-.3+SN(t*5)*.3);s('ar',-1.9,0,.3+SN(t*5)*.3);for(let i=0;i<6;i++)s('r'+i,-.18*Math.max(0,SN(t*10+i*3.14)));return 1}},
    /* KNIVES: spotless manners, spotless hedges */
    knife:{
      bow(s,t){const k=SN(Math.min(1,t/1.7)*Math.PI),h=Math.min(1,k*1.5);s('up',.50*h);s('head',.12*h);s('ar',-.95*h,0,-.62*h);s('al',.75*h,0,-.1*h)},
      stand(s){s('up',-.03);s('head',.10);s('al',.06,0,.20);s('ar',.06,0,-.20)},
      dust(s,t){const u=turns(t,2.4),a=(1-u)/2,b=1-a,k=SN(t*10)*.18;s('head',.18,-u*.5);s('al',-1.0*a+(-1.15+k)*b,0,.05*a+.55*b);s('ar',-1.0*b+(-1.15+k)*a,0,-.05*b-.55*a)},
      snip(s,t){const k=AB(SN(t*8));s('up',.16);s('head',.10);s('al',-1.52,0,.30-.34*k);s('ar',-1.52,0,-.30+.34*k);s('b0',0,0,0,-.30);s('b1',0,0,0,-.30)},
      judge(s,t){s('up',-.10);s('head',-.04,0,turns(t,1.8)*.24);s('ar',-1.9,0,-.55);s('al',.2)},
      whet(s,t){const k=SN(t*7.5);s('up',.10);s('head',.24);s('al',-1.15,0,.30);s('ar',-1.15+k*.28,0,-.42-k*.10);s('b0',0,0,0,-.30);s('b1',0,0,0,-.30)},
      crane(s,t){s('up',0,0,SN(t*1.7)*.04);s('ll',-1.45,0,0,.04);s('al',-.2,0,-1.25);s('ar',-.2,0,1.25);s('head',-.05);return t%4<1.6?1:0},
      guard(s,t){s('up',.04,-.45,0,-.04);s('head',0,.42);s('ar',-1.50,0,.05);s('al',-.5,0,-1.35);s('ll',-.32);s('lr',.32);s('b1',0,0,0,-.30)},
      cut(s,t){const k=t<.14?ease(t/.14):1;s('up',.22*k,-.5+1.0*k,0,-.05);s('head',-.05,.4-.7*k);s('ar',-2.5+2.1*k,0,.35-.7*k);s('al',.5*k,0,-.5);s('lr',.45*k);s('ll',-.45*k);s('b0',0,0,0,-.30);s('b1',0,0,0,-.30);return 2},
      thrust(s,t){const k=SN(Math.min(1,t/.34)*Math.PI);s('up',.28*k,-.45,0,-.06*k);s('head',-.1*k,.42);s('ar',-1.55,0,.02);s('al',-.5,0,-1.35);s('ll',-.7*k-.2);s('lr',.7*k+.2);s('b1',0,0,0,-.30);return 2},
      block(s,t){const k=Math.exp(-t*6);s('up',-.10*k,-.45);s('head',0,.42);s('ar',-1.9,0,-.45);s('al',-.5,0,-1.35);s('lr',.3);s('ll',-.3);s('b1',0,0,0,-.30)},
      sweep(s,t){const k=SN(t*3.4);s('up',.34,k*.35);s('head',.05,-k*.2);s('al',-1.0,0,.35);s('ar',-1.0,0,-.35)},
      nod(s,t){const k=SN(Math.min(1,t/.9)*Math.PI);s('head',.34*k);s('up',.10*k)},
      nap(s,t){const c=t%3.4,k=c<2.7?ease(c/2.7):1-ease((c-2.7)/.22);s('up',.16*k);s('head',.42*k,0,.10*k);s('al',.05,0,.2);s('ar',.05,0,-.2);return 1},
      usher(s,t){const k=ease(t/.35);s('up',.20*k,.12*k);s('head',.05*k,-.1*k);s('ar',-.95*k,0,.95*k);s('al',-.8*k,0,.55*k)}},
    /* LIGHTNING: sheep, with static */
    storm:{
      graze(s,t){const k=ease(t/.6);s('up',.12*k);s('head',.92*k+SN(t*8)*.05,SN(t*.9)*.28);s('el',0,0,-Math.max(0,SN(t*2.3)-.8)*2);s('er',0,0,Math.max(0,SN(t*1.9+2)-.8)*2)},
      chew(s,t){s('head',.04+SN(t*7)*.035,0,SN(t*7)*.05);s('el',0,0,-Math.max(0,SN(t*2.1)-.7)*1.6)},
      loaf(s,t){s('up',.03,0,0,-.235);s('fl',-1.35);s('fr',-1.35);s('hl',1.25,0,0,-.20);s('hr',1.25,0,0,-.20);s('head',.02+SN(t*5)*.03,0,SN(t*5)*.03);return t%6>4?1:0},
      nap(s,t){s('up',.05,0,.03,-.24+SN(t*1.4)*.01);s('fl',-1.35);s('fr',-1.35);s('hl',1.25,0,0,-.20);s('hr',1.25,0,0,-.20);s('head',.62,.30,.10);return 1},
      shake(s,t){const k=Math.max(0,1-t/1.1);s('up',0,0,SN(t*44)*.13*k);s('head',0,SN(t*44+1)*.2*k,-SN(t*44+.6)*.22*k);s('tail',0,0,SN(t*44)*.6*k);return 1},
      rub(s,t){s('b',0,0,.10+SN(t*5)*.05);s('up',0,SN(t*5)*.07,0);s('head',-.10,-.3);return 1},
      butt(s,t){s('up',.10);s('head',.52)},
      stare(s){s('up',-.05);s('head',-.10);s('el',0,0,-.35);s('er',0,0,.35)},
      spring(s,t,m){s('fl',-.45);s('fr',-.45);s('hl',.45);s('hr',.45);s('head',-.2);s('tail',0,0,.5)},
      paw(s,t){s('up',.05);s('head',.42);s('fr',-.5+Math.max(0,SN(t*9))*.9)},
      nibble(s,t){s('up',.02);s('head',.30+SN(t*9)*.06,SN(t*3)*.12)}}};
  /* ---- too much fear, a hug, and saying thank you. held: she carries it */
  const shiver=(t,k=1)=>SN(t*47)*.035*k,EXTRA={
    imp:{panic(s,t){s('up',.12,0,shiver(t),-.06);s('head',.36,SN(t*39)*.09,shiver(t,1.4));s('top',-.05);s('tail',.95);s('fore',.18);return 2},
      hug(s,t,m){const k=ease(t/.3);s('up',-.42*k,0,SN(t*8)*.035,-.02);s('hind',-.35*k);s('fore',-.95*k);s('head',.16*k,.55*k*m.side,(.24*k+SN(t*5)*.05)*m.side);s('tail',-.1,SN(t*19)*.7);return 1},thanks(s,t){POSE.imp.wag(s,t)}},
    brute:{panic(s,t){s('up',.20,0,shiver(t),-.08);s('head',.34,SN(t*37)*.06,shiver(t));s('al',-2.45,0,-.52);s('ar',-2.45,0,.52);return 2},
      hug(s,t,m){const k=ease(t/.45),q=ease((t-.45)/.3)*(1-ease((t-2.45)/.2));s('up',.14*k+SN(t*30)*.008*q,0,SN(t*3.1)*.05*q);s('al',-1.35*k,0,.30*k+.20*q);s('ar',-1.35*k,0,-.30*k-.20*q);s('head',.10*k,.45*k*m.side,.20*k*m.side);return 1},thanks(s,t){POSE.brute.huff(s,t)}},
    hexer:{panic(s,t){s('up',.22,0,shiver(t),-.05);s('head',.30,SN(t*41)*.08,shiver(t,1.5));s('al',-2.15,0,.34);s('ar',-2.15,0,-.34);return 2},
      hug(s,t,m){const o=1-ease((t-.45)/.25),k=ease(t/.25);s('up',.10*k,0,SN(t*2)*.03);s('head',.02,.5*k*m.side,.20*k*m.side);s('al',-1.40*k,0,(-.24-.8*o)*k);s('ar',-1.40*k,0,(.24+.8*o)*k);return t>.6?1:0},thanks(s,t){POSE.hexer.bow(s,t)}},
    fire:{panic(s,t,m){m.flame=.9+SN(t*23)*.35;s('up',.16,0,shiver(t),-.04);s('head',.30,SN(t*41)*.08);s('al',-2.5,0,.30);s('ar',-2.5,0,-.30);return 2},
      hug(s,t,m){const c=m.side,k=ease(t/.3);if(!c)return POSE.fire.cuddle(s,t);s('up',.10*k,0,SN(t*1.8)*.05);s('head',.06*k,.5*k*c,.20*k*c);s('al',-1.50*k,0,-.22*k);s('ar',-1.50*k,0,.22*k);return 1},thanks(s,t){return POSE.fire.cheer(s,t)}},
    dark:{panic(s,t){s('up',.16,0,shiver(t,1.3),-.12);s('head',.36,SN(t*43)*.07,0,-.03);s('ll',-.9);s('lr',-.9);return 2},
      hug(s,t,m){const k=ease((t-.7)/.4);s('up',.16*k,0,SN(t*1.5)*.06*k);s('head',.10*k,.5*k*m.side,.22*k*m.side);return t>.9?1:0},thanks(s,t){return POSE.dark.tuck(s,t)}},
    snake:{panic(s,t){s('rise',.62+shiver(t),0,shiver(t,1.4));s('head',-.10,SN(t*41)*.10);s('al',-1.5,0,.4);s('ar',-1.5,0,-.4);return 2},
      hug(s,t,m){const k=ease(t/.5);s('rise',.26*k,0,SN(t*2.2)*.08*k);s('head',.02,.5*k*m.side,.34*k*m.side);s('al',-1.35*k,0,-.24*k);s('ar',-1.35*k,0,.24*k);s('coil',0,SN(t*2.2)*.10);return 1},thanks(s,t){return POSE.snake.sway(s,t+2.6)}},
    spider:{panic(s,t){s('up',.16,0,shiver(t),-.18);for(let i=0;i<6;i++)s('r'+i,-.18+SN(t*39+i)*.03,0,0,-.14);s('head',.24,SN(t*41)*.07);s('al',-2.1,0,.4);s('ar',-2.1,0,-.4);return 2},
      hug(s,t,m){const k=ease(t/.55);s('up',.06*k,0,SN(t*2)*.03);s('head',.08*k,.5*k*m.side,.20*k*m.side);s('al',-1.45*k,0,-.26*k);s('ar',-1.45*k,0,.26*k);s('r1',-.95*k,-.45*k);s('r4',-.95*k,.45*k);return 1},thanks(s,t){POSE.spider.show(s,t)}},
    knife:{panic(s,t){s('up',.20,0,shiver(t),-.05);s('head',.34,SN(t*41)*.06);s('al',-2.2,0,.52);s('ar',-2.2,0,-.52);s('b0',0,0,0,-.24);s('b1',0,0,0,-.24);return 2},
      /* it keeps its blades up its sleeves, and pats her very carefully */
      hug(s,t,m){const k=ease(t/.4),p=t>1&&t<2.2?AB(SN((t-1)*7.8))*.30:0;s('up',.10*k);s('head',-.02,.5*k*m.side,.18*k*m.side);s('al',-1.50*k,0,-.10*k);s('ar',-1.50*k,0,(.12-p)*k);return t>.6?1:0},thanks(s,t){POSE.knife.bow(s,t)}},
    storm:{panic(s,t){s('up',.05,0,shiver(t,1.3));s('head',.40,SN(t*43)*.08);s('el',0,0,-.5);s('er',0,0,.5);s('tail',.4);return 2},
      hug(s,t,m){const k=ease(t/.4),z=t>1&&t<1.5?SN(t*60)*.06:0;s('up',0,0,z);s('head',.06*k,.4*k*m.side,.26*k*m.side+z);s('el',0,0,-.25*k);s('er',0,0,.25*k);s('tail',0,SN(t*9)*.4);return z?0:1},thanks(s,t){POSE.storm.chew(s,t)}}};
  for(const k in EXTRA)Object.assign(POSE[k],EXTRA[k]);
  /* DEATH: a moth in a long coat, and in no hurry at all */
  POSE.boss={
    stand(s,t){s('up',.02,0,SN(t*.9)*.02);s('head',.12)},
    /* is it lit again? */
    lamp(s,t){const k=ease(t/.9);s('up',-.10*k,0,SN(t*.8)*.02);s('head',-.40*k,SN(t*.7)*.12*k);s('fl',.18*k+SN(t*5)*.05);s('fr',.18*k+SN(t*5+1)*.05)},
    sad(s,t){const k=ease(t/.9);s('up',.10*k,0,0,-.03*k);s('head',.42*k,0,SN(t*1.1)*.05);s('fl',-.30*k);s('fr',-.30*k);return 1},
    tilt(s,t){const w=turns(t,3.4,.16);s('up',.06,0,w*.05);s('head',.04,w*.10,w*.36);s('fl',SN(t*6)*.05);s('fr',SN(t*6+2)*.05)},
    bow(s,t){const k=ease(t/.9)*(1-ease((t-2.1)/.9));s('up',.44*k,0,0,-.04*k);s('head',.30*k);s('fl',-.2*k);s('fr',-.2*k);return k>.5?1:0},
    nod(s,t){s('up',.10);s('head',.10+Math.max(0,SN(t*5.2))*.26)},
    tend(s,t){const k=ease(t/.8);s('up',.38*k,0,SN(t*1.3)*.03,-.04*k);s('head',.24*k,0,SN(t*1.3)*.10)},
    /* wings out in the sun, a little more shut, a little more open */
    warm(s,t){const w=SN(t*1.6)*.28;s('head',-.14,0,SN(t*1.1)*.04);s('wl',0,w);s('wr',0,-w);return 1},
    hum(s,t){s('up',.02,0,SN(t*1.9)*.06);s('head',-.04,0,-SN(t*1.9)*.12);return 1},
    nap(s,t){s('up',.10,0,SN(t*.9)*.04,-.05+SN(t*1.2)*.012);s('head',.48,0,SN(t*.9)*.06);s('fl',-.35);s('fr',-.35);return 1},
    panic(s,t){s('up',.16,0,shiver(t),-.06);s('head',.36,SN(t*39)*.08,shiver(t,1.4));s('fl',.2+SN(t*45)*.08);s('fr',.2+SN(t*45+1)*.08);return 2},
    thanks(s,t){return POSE.boss.bow(s,t)},
    /* both wings, all the way round her */
    hug(s,t,m){const k=ease((t-.8)/.5);s('up',.10*k,0,SN(t*1.4)*.03);s('head',.14*k,.4*k*m.side,.14*k*m.side);s('wl',0,-.75*k);s('wr',0,.75*k);return 1}};
  /* in her arms: its face to the front, feet off the ground */
  const HELD={
    imp(s,t){s('up',-.10,0,SN(t*8)*.03);s('hind',-.55+SN(t*7)*.14);s('fore',-.60+SN(t*7+1)*.10);s('head',-.04,0,-.14+SN(t*5)*.05);s('tail',-.1,SN(t*19)*.7)},
    brute(s,t){s('al',-.75,0,.16);s('ar',-.75,0,-.16);s('head',-.08,0,-.14+SN(t*2)*.03)},
    hexer(s,t){s('al',-1.15,0,.34);s('ar',-1.15,0,-.34);s('head',-.05,0,-.16+SN(t*2.2)*.05)},
    fire(s,t,m){const c=t>.5&&t<1.5?1:0;s('al',-.55-1.9*c+SN(t*15)*.2*c,0,-.18);s('ar',-.55-1.9*c-SN(t*15)*.2*c,0,.18);s('head',-.05,0,-.14+SN(t*4)*.05)},
    dark(s,t){s('head',-.02,0,-.18+SN(t*1.5)*.04)},
    snake(s,t){s('rise',-.05,0,SN(t*2.2)*.10);s('head',-.05,SN(t*2.2)*.12,-.18);s('al',-.8,0,.2);s('ar',-.8,0,-.2)},
    spider(s,t){for(let i=0;i<6;i++)s('r'+i,.22+SN(t*5+i*1.3)*.08);s('head',-.03,0,-.14+SN(t*2)*.04);s('al',-1.0,0,.24);s('ar',-1.0,0,-.24)},
    knife(s,t){s('al',-.45,0,.10);s('ar',-.45,0,-.10);s('head',-.03,0,-.14+SN(t*2)*.03)},
    boss(s,t){s('up',-.04,0,SN(t*1.5)*.03);s('head',.02,0,-.16+SN(t*1.5)*.03);s('fl',-.10);s('fr',-.10)},
    storm(s,t){const z=t>1&&t<1.5?SN(t*60)*.06:0;s('up',-.08,0,z);s('head',-.05,0,-.14+z);s('el',0,0,-.2);s('er',0,0,.2);s('tail',0,SN(t*9)*.5)}};
  for(const k in HELD){const f=HELD[k];POSE[k].held=(s,t,m)=>{f(s,t,m);return 1}}
