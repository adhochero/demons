/* ---- THE ANGEL, now that nobody is afraid any more: small, and curious about everything it has only ever seen from above ---- */
  LIMBS.cherub=w=>({up:w.up,head:w.head,vl:w.veil[0],vr:w.veil[1],bl:w.back[0],br:w.back[1],ll:w.legs[0],lr:w.legs[1]});
  POSE.cherub={
    /* down on the ground, legs out in front */
    sit(s,t){const k=ease(t/.5);s('b',0,0,0,-.16*k);s('ll',-1.35*k,-.25*k);s('lr',-1.35*k,.25*k);s('head',.05,SN(t*.8)*.24,SN(t*1.1)*.09);s('bl',0,0,.22*k);s('br',0,0,-.22*k)},
    nap(s,t,m,d){d.w.shy=1;s('b',0,0,0,-.18);s('ll',-1.35,-.25);s('lr',-1.35,.25);s('up',.10+SN(t*1.3)*.02);s('head',.34+SN(t*1.3)*.03,0,.12);s('bl',0,-.55,.10);s('br',0,.55,-.10);return 1},
    /* what's that? */
    look(s,t){const u=turns(t,1.9);s('up',.10);s('head',.10,-u*.12,u*.30)},
    /* for so long everybody hid from it. Now it plays at hiding */
    peek(s,t,m,d){d.w.shy=1;s('up',.08,0,SN(t*31)*.010);s('head',.16)},
    boo(s,t,m,d){d.w.shy=-1;const k=SN(Math.min(1,t/.30)*Math.PI);s('b',0,0,0,.12*k);s('up',-.10);s('head',-.10,0,SN(t*7)*.06);s('bl',0,-.20,-.34);s('br',0,.20,.34)},
    cheer(s,t,m,d){d.w.shy=-1;s('b',0,0,SN(t*8.6)*.05,AB(SN(t*8.6))*.13);s('head',-.10,0,-SN(t*8.6)*.07);s('bl',0,0,-.30-.24*AB(SN(t*8.6)));s('br',0,0,.30+.24*AB(SN(t*8.6)));return 1},
    /* that's where it used to be */
    stars(s,t){s('up',-.12);s('head',-.40,SN(t*.5)*.28,SN(t*.8)*.05)},
    sway(s,t){s('up',0,0,SN(t*2.1)*.09);s('head',.02,0,-SN(t*2.1-.4)*.13);return t%4<1.4?1:0},
    ask(s,t,m,d){d.w.shy=-1;s('up',.05,0,SN(t*3)*.04);s('head',-.10+SN(t*3)*.03,0,turns(t,2.4)*.18);s('bl',0,0,-.22-SN(t*7)*.10);s('br',0,0,.22+SN(t*7)*.10)},
    bow(s,t){const k=SN(Math.min(1,t/1.5)*Math.PI);s('up',.42*k);s('head',.22*k);s('bl',0,-.3*k,-.20*k);s('br',0,.3*k,.20*k);return k>.4?1:0},
    shake(s,t){const k=Math.max(0,1-t/.8);s('up',0,0,SN(t*40)*.10*k);s('head',0,SN(t*40+1)*.24*k,-SN(t*40)*.12*k);s('bl',0,SN(t*46)*.3*k);s('br',0,-SN(t*46)*.3*k);return 1},
    panic(s,t,m,d){d.w.shy=1;s('up',.16,0,shiver(t));s('head',.26,SN(t*41)*.07);return 2},
    thanks(s,t,m,d){if(t<1.5)return POSE.cherub.bow(s,t);return POSE.cherub.cheer(s,t-1.5,m,d)},
    /* all four wings go around her */
    hug(s,t,m,d){d.w.shy=-1;const k=ease((t-.35)/.5);s('b',0,0,0,.05*k);s('up',.14*k,0,SN(t*1.7)*.05*k);s('head',.02,.46*k*m.side,.20*k*m.side);s('vl',0,.95*k);s('vr',0,-.95*k);s('bl',0,1.25*k,.12*k);s('br',0,-1.25*k,-.12*k);return t>.7?1:0}};
