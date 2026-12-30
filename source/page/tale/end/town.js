  /* ================= in town =================
     After the end they hang out with people (TOWNIES). Each has its spot, and most of the time the two of them are up to something. As soon as the other one leaves it goes on by itself.
     both: s seconds in which the devil takes one pose and the other one does something (ACT in town.js). It's false when they've gone */
  const with__=(p,g)=>!!p&&!!p.o&&p.o.g.visible&&!p.path&&!p.led&&!p.run&&!p.talk&&Math.hypot(p.x-g.x,p.z-g.z)<(g.pal.far||3.2);
  const plays=(p,act,e)=>{const q=p.pal||(p.pal={});if(q.act!==act||!(q.t>now2)){q.act=act;q.at=now2}q.t=now2+.3;q.eyes=e||null};
  function*both(d,p,g,f,act,s,o={}){const m=d.mind;pose(d,f,o.dur||.3);if(o.aim!==undefined)m.aim=o.aim;for(let t=0;t<s;t+=m.dt||.016){if(!with__(p,g))return false;plays(p,act,o.eyes===undefined?at(d):o.eyes);peek(d,o.sees||p,1);if(o.each)o.each(t);yield 0}return true}
  const thing=(m,k)=>{const o=art.take('t_'+k,()=>art.prop(k));o.rotation.set(0,0,0);o.scale.setScalar(1);m.props.push(o);return o};
  /* where something sits when they have it in their mouth */
  const MOUTH={imp:[0,-.02,.46],snake:[0,.02,.40]};
  /* somebody throws it something, and it jumps for it */
  const HELD=/shepherd|hunter/,hand=(p,act)=>act+(HELD.test(p.kind)?'L':'');
  function*catches(d,p,g,k){const m=d.mind,D=at(d),T_=hand(p,'throws');if(!(yield*both(d,p,g,POSE[d.kind][d.kind==='imp'?'beg':'tall'],T_,.50)))return false;const o=thing(m,k),l=gapTo(p,D)||1;o.scale.setScalar(1.3);const x0=p.x+(D.x-p.x)/l*.30,z0=p.z+(D.z-p.z)/l*.30,y0=p.o.g.position.y+1.18,y1=D.y+d.k.h*.62,T=.56;let up_=false;
    for(let t=0;t<T;t+=m.dt||.016){const u=t/T;o.position.set(x0+(D.x-x0)*u,y0+(y1-y0)*u+SN(u*Math.PI)*.62,z0+(D.z-z0)*u);o.rotation.z+=m.dt*11;if(u>.42&&!up_){up_=true;pose(d,d.kind==='snake'?POSE.snake.snap:POSE.imp.crouch,.08);jump(d,D.x,D.z,d.kind==='snake'?.06:.34,.34,{dust:0})}if(!with__(p,g)){give(m,o);return false}plays(p,T_,D);yield 0}
    d.w.head.add(o);o.position.set(...MOUTH[d.kind]);o.rotation.set(0,d.kind==='imp'?-1.571:0,0);return o}
  const crumbs=(d,c)=>{let n=0;return()=>{if((n-=d.mind.dt)<0){n=.24;const[x,z]=ahead(d,.45);art.spark(x,at(d).y+d.k.h*.45,z,c,1,1.1,.045)}}};
  const PLAYS={
    /* a carrot. And then another one, tomorrow */
    *imp(d,m,p,g){if(!(yield*both(d,p,g,POSE.imp.beg,'looks',rnd(1.2,2.4))))return;const o=yield*catches(d,p,g,'carrot');if(!o)return;const ok=yield*both(d,p,g,POSE.imp.gnaw,'looks',rnd(2,2.8),{each:crumbs(d,0xf08a34)});give(m,o);if(!ok)return;mark(d,'heart');yield*both(d,p,g,POSE.imp.wag,dice()<.6?'pets':'looks',1.9)},
    /* both of them have their hands full. Then she holds it up: what do you think? */
    *spider(d,m,p,g){if(!(yield*both(d,p,g,POSE.spider.knit,'sew',rnd(4,6.5),{eyes:null})))return;const o=thing(m,'knit');d.w.up.add(o);o.position.set(0,1.16,.56);let ok=yield*both(d,p,g,POSE.spider.show,'looks',1.5);if(ok){mark(p,'heart');ok=yield*both(d,p,g,POSE.spider.show,'claps',1.5)}give(m,o);if(ok)yield*both(d,p,g,POSE.spider.dance,'looks',1.9)},
    /* the oven needs a little help */
    *fire(d,m,p,g){const[x,z]=[RT.x*g.pal.see[0]+F.x*g.pal.see[1],RT.z*g.pal.see[0]+F.z*g.pal.see[1]],O={x,z},D=at(d);if(!(yield*both(d,p,g,POSE.fire.sit,'oven',rnd(2.8,3.8),{eyes:O})))return;let n=0;
      if(!(yield*both(d,p,g,POSE.fire.open,'looks',.6,{aim:way(D,O)})))return;for(let i=0;i<2;i++)if(!(yield*both(d,p,g,POSE.fire.puff,'looks',.62,{dur:.06,each(t){if(t>.10&&t<.5&&(n-=m.dt)<0){n=.035;const u=dice();art.spark(D.x+(x-D.x)*u,D.y+.72+.12*SN(u*3),D.z+(z-D.z)*u,any([0xffc04a,0xff8a2a,0xfff0b0]),1,.9,.06)}}})))return;
      m.aim=g.pal.yaw;if(!(yield*both(d,p,g,POSE.fire.cheer,'claps',1.5)))return;mark(d,'heart');yield*both(d,p,g,POSE.fire.sit,'oven',rnd(2.4,4),{eyes:O})},
    /* the wool is very soft. And then there's what is in it */
    *storm(d,m,p,g){if(!(yield*both(d,p,g,POSE.storm.graze,'sky2',rnd(2.5,4.5),{eyes:null})))return;if(!(yield*both(d,p,g,POSE.storm.chew,hand(p,'pets'),rnd(1.8,2.8))))return;pose(d,POSE.storm.shake,.05);float(p.x,p.z,1.9,'Bzzt!','#ffe88a');let n=0;if(!(yield*both(d,p,g,POSE.storm.shake,'zapped',1.6,{dur:.05,each(t){if(t<.8&&(n-=m.dt)<0){n=.09;const D=at(d);art.spark((D.x+p.x)/2+rnd(-.3,.3),rnd(.6,1.2)+D.y,(D.z+p.z)/2+rnd(-.3,.3),0xffe25a,2,2.6,.055)}}})))return;mark(d,'heart');yield*both(d,p,g,POSE.storm.chew,'looks',1.4)},
    /* where's the dark? There it is! */
    *dark(d,m,p,g){for(let i=0;i<2;i++){if(!(yield*both(d,p,g,POSE.dark.hide,'looks',rnd(1.1,2))))return;m.mood='wind';const ok=yield*both(d,p,g,POSE.dark.boo,'jumps',1.35,{dur:.1});m.mood=null;if(!ok)return;mark(d,'heart')}
      /* her turn */if(!(yield*both(d,p,g,POSE.dark.sway,'hides',1.9)))return;mark(d,'!');const D=at(d);jump(d,D.x,D.z,.16,.26);if(!(yield*both(d,p,g,POSE.dark.lump,'jumps',1.4)))return;yield*both(d,p,g,POSE.dark.sway,'looks',2)},
    /* they look after his grave. There isn't much to say */
    *boss(d,m,p,g){const[a,b]=g.pal.see,O={x:RT.x*a+F.x*b,z:RT.z*a+F.z*b};if(!(yield*both(d,p,g,POSE.boss.tend,'flower',rnd(4,6.5),{eyes:O,sees:O,aim:way(at(d),O)})))return;if(!(yield*both(d,p,g,POSE.boss.nod,'looks',1.5)))return;if(!(yield*both(d,p,g,POSE.boss.stand,'flower',rnd(2,3.5),{eyes:O,sees:O})))return;m.aim=g.pal.yaw;mark(d,'note');yield*both(d,p,g,POSE.boss.hum,'looks',2.6)},
    /* a good scratch, and then a nap. He stacks very quietly */
    *brute(d,m,p,g){if(!(yield*both(d,p,g,POSE.brute.sit,'pets',rnd(2.4,3.6),{dur:.5})))return;mark(d,'heart');if(!(yield*both(d,p,g,POSE.brute.belly,'looks',1.7)))return;if(!(yield*both(d,p,g,POSE.brute.yawn,'looks',2)))return;let n=.6;m.deaf=1;yield*both(d,p,g,POSE.brute.nap,'stack2',rnd(7,11),{dur:.8,eyes:null,each(){if((n-=m.dt)<0){n=1.5;mark(d,'z',1.1)}}});m.deaf=0},
    /* with her good plates */
    *hexer(d,m,p,g){const N_=3,o=Array.from({length:N_},()=>thing(m,'plate')),T0=rnd(5,7.5),drop_=dice()<.38?T0-.35:99;let fell=-1;const put=t=>{const D=at(d),s=SN(d.yaw),c=CS(d.yaw);o.forEach((q,i)=>{if(!q)return;const u=(t*.95+i/N_)%1,k=u<.5?u*2:(u-.5)*2,w=u<.5?1:-1,x=w*(.32-.64*k),y=.88+4*k*(1-k)*.95;q.position.set(D.x+c*x+s*.36,D.y+y,D.z-s*x+c*.36);q.rotation.set(.35,t*5+i,.2);if(t>drop_&&fell<0&&k>.45&&k<.55&&w>0)fell=i})};
      let ok=yield*both(d,p,g,POSE.hexer.juggle,'looks',T0,{each:put});
      if(ok&&drop_<99){/* oops */const q=o[fell<0?0:fell],D=at(d),x=q.position.x,z=q.position.z;let y=q.position.y,v=.6;for(;y>D.y+.03;y+=v*m.dt){v-=11*m.dt;q.position.y=y;q.rotation.x+=7*m.dt;o.forEach(e=>{if(e!==q)e.position.y=Math.max(D.y+.9,e.position.y-m.dt*.8)});plays(p,'looks',D);yield 0}
        for(let i=0;i<9;i++)art.spark(x,D.y+.08,z,i%3?0xfff8ec:0x7fa8d8,1,2.6,.06);float(x,z,.7,'Crash!','#fff1d9');mark(d,'!')}
      while(m.props.length)give(m,m.props[0]);if(!ok)return;
      if(drop_<99){if(!(yield*both(d,p,g,POSE.hexer.off,'oops',1.5,{dur:.1})))return;yield*both(d,p,g,POSE.hexer.laugh,'laughs',2)}
      else{if(!(yield*both(d,p,g,POSE.hexer.ta,'claps',1.1)))return;mark(p,'heart');yield*both(d,p,g,POSE.hexer.bow,'claps',1.5)}},
    /* he has something to say. And something to eat, in case that isn't enough */
    *snake(d,m,p,g){if(!(yield*both(d,p,g,POSE.snake.tall,'sorry',2.9,{dur:.4})))return;if(!(yield*both(d,p,g,POSE.snake.sway,'looks',1.5)))return;const o=yield*catches(d,p,g,'sausage');if(!o)return;const ok=yield*both(d,p,g,POSE.snake.tall,'looks',1.5);give(m,o);if(!ok)return;mark(d,'heart');yield*both(d,p,g,POSE.snake.sway,'looks',2.6)}};
  /* by itself. The last number: it's asleep */
  const ALONE={imp:[['sit',3,6],['lie',3,5],['nap',6,10,1],['beg',1.5,2.5]],spider:[['knit',4,7],['preen',3,5],['rest',6,10,1],['wait',3,5]],fire:[['sit',4,7],['cheer',1.2,1.6],['sit',3,6]],storm:[['graze',4,8],['loaf',6,10],['chew',2,4],['nap',7,11,1]],dark:[['stars',4,7],['lump',4,7],['sway',3,5],['nap',7,11,1]],boss:[['warm',4,7],['hum',3,6],['tilt',2.5,4],['stand',3,5]],brute:[['sit',4,7],['belly',2,3],['nap',8,14,1],['yawn',2,2]],hexer:[['sit',4,7],['wave',1.5,2],['jig',2.5,4],['off',2,4]],snake:[['bask',7,12],['sway',4,6],['nap',7,12,1],['tall',2,3]],knife:[['snip',0,0]]};
  function*alone(d,m,g){
    /* spotless manners, spotless hedges */
    if(d.kind==='knife'){pose(d,POSE.knife.snip);yield*keep_(rnd(2.6,4.4),.2,()=>{const[x,z]=ahead(d,rnd(.6,1));art.spark(x,rnd(.5,1.2),z,any(GRASS),1,1.5,.06)});yield*hold(d,POSE.knife.judge,rnd(1.8,2.8));if(dice()<.5)yield*hold(d,POSE.knife.dust,2.4);yield*hold(d,POSE.knife.nod,1);yield rnd(.3,1);return}
    const[k,a,b,z]=any(ALONE[d.kind]);if(z)yield*sleep(d,own(d,k),rnd(a,b),.7);else yield*hold(d,own(d,k),rnd(a,b),.5);pose(d,null);yield rnd(.3,.9)}
  /* over to its spot, around whatever is in between */
  function*thereBy(d,g){const m=d.mind,D=at(d),v=gapTo(D,g)>4?m.N.walk*1.7:m.N.walk,l=gapTo(D,g)>2.5&&TRAIL.way(D.x,D.z,g.x*RT.x+g.z*RT.z,g.x*F.x+g.z*F.z);if(l)for(const q of l.slice(0,-1))if(gapTo(D,q)>.7)yield*go(d,q.x,q.z,v,.5,12);yield*go(d,g.x,g.z,v,.16,12)}
  /* its day: back to its spot, and then whatever comes to mind */
  function*inTown(d,m,g){const S=g.pal,D=at(d),p=S.w&&TOWN.folk.find(o=>o.kind===S.w);if(gapTo(D,g)>.28)yield*thereBy(d,g);yield*face_(d,S.yaw,1.6);
    if(p&&PLAYS[d.kind]&&with__(p,g)&&dice()<.82)yield*PLAYS[d.kind](d,m,p,g);else yield*alone(d,m,g);m.aim=S.yaw;pose(d,null,.3);yield rnd(.3,1)}
  const HELLO={imp:'wag',spider:'preen',fire:'wave',storm:'stare',dark:'sway',boss:'bow',brute:'huff',hexer:'bow',snake:'sway',knife:'bow'};
  /* she's back! */
  function*hello(d){const m=d.mind,H=her();pose(d,null,.2);peek(d,H,5);m.aim=way(at(d),H);if(dice()<.5)mark(d,'heart');yield .2;yield*hold(d,own(d,HELLO[d.kind]),rnd(1.5,2.2))}
