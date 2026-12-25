  /* ---- small tools ---- */
  function*keep_(secs,every,f){for(let t=0;t<secs;t+=every){f(t);yield every}}
  const back=(d,k)=>{const p=at(d);return[p.x-SN(d.yaw)*k,p.z-CS(d.yaw)*k]},ahead=(d,k)=>back(d,-k);
  const LEAF=[0xe8953a,0xf2b84a,0xc65a34,0xb9b04a],GRASS=[0x9db04c,0xc9b34a,0x7f9a48];
  const drop=(x,y,z,n,c,v=1.2,s=.07)=>{for(let i=0;i<n;i++)art.spark(x+rnd(-.4,.4),y,z+rnd(-.4,.4),any(c),1,v,s)};
  /* a point in the air it can follow with its eyes */
  const fly=(d,a,q=3)=>{const p=at(d);return{x:p.x+SN(d.yaw+a)*q,z:p.z+CS(d.yaw+a)*q,tip:rnd(-.35,.1)}};
  /* lets go of something it was holding */
  const give=(m,o)=>{const i=m.props.indexOf(o);if(i>=0)m.props.splice(i,1);art.give(o)};

  /* ---- habits: how often, and what it does. Each is over after a few seconds, then another one comes along ---- */
  const HABIT={
    imp:[
      /* follows its nose */
      [3.2,function*(d,m){for(let i=0,n=1+(dice()*2.6|0);i<n;i++){const q=place(d,1.6,5);pose(d,POSE.imp.nose);yield*go(d,q.x,q.z,1.05);yield rnd(.5,1.5)}pose(d,null);yield rnd(.3,1.1)}],
      /* digs. Now and then there is something down there */
      [1.7,function*(d,m){const q=place(d,1,4);yield*go(d,q.x,q.z,1.6);pose(d,POSE.imp.nose);yield .8;pose(d,POSE.imp.dig);yield*keep_(rnd(1.6,2.8),.1,()=>{const[x,z]=back(d,.3);puff(x,z,-SN(d.yaw)*rnd(1,2),-CS(d.yaw)*rnd(1,2))});pose(d,POSE.imp.nose);yield .9;if(dice()<.4){mark(d,'!');const[x,z]=ahead(d,.6);art.spark(x,.2,z,0xffd35a,7,1.8,.05);yield*hold(d,POSE.imp.wag,1.6)}else yield*hold(d,POSE.imp.shake,1)}],
      [2,function*(d,m){yield*hold(d,POSE.imp.sit,rnd(2.5,6))}],
      [1.3,function*(d,m){yield*stroll(d,.9,1,4);yield*hold(d,POSE.imp.yawn,1.6);yield*hold(d,POSE.imp.lie,rnd(1,2.5));yield*sleep(d,POSE.imp.nap,rnd(6,13));yield*hold(d,POSE.imp.yawn,1.5);yield*hold(d,POSE.imp.shake,1)}],
      [1,function*(d,m){pose(d,POSE.imp.roll,.2);yield*keep_(rnd(2.4,4),.35,()=>puff(at(d).x+rnd(-.3,.3),at(d).z+rnd(-.3,.3),rnd(-.6,.6),rnd(-.6,.6)));pose(d,null);yield .35;yield*hold(d,POSE.imp.shake,1.1)}],
      /* after its own tail, round and round. Then the world keeps turning */
      [.9,function*(d,m){pose(d,POSE.imp.chase);const w=dice()<.5?1:-1;for(let t=0;t<1.7;t+=.12){m.spin=w*Math.min(11,4+t*9);if(dice()<.4)puff(at(d).x,at(d).z,rnd(-1,1),rnd(-1,1));yield .12}m.spin=0;mark(d,'star');yield*hold(d,POSE.imp.dizzy,2.2);yield*hold(d,POSE.imp.shake,.9)}],
      /* stalks a leaf */
      [1.6,function*(d,m){const q=place(d,2.2,3.4);yield*face_(d,way(at(d),q));pose(d,POSE.imp.scoot);yield*go(d,at(d).x+(q.x-at(d).x)*.3,at(d).z+(q.z-at(d).z)*.3,.5);yield*hold(d,POSE.imp.crouch,rnd(.8,1.5));pose(d,null,.12);yield*leap(d,q.x,q.z,.55,.42);pose(d,POSE.imp.gnaw,.15);drop(q.x,.2,q.z,4,LEAF);yield rnd(1,1.8);if(dice()<.5)yield*hold(d,POSE.imp.shake,.9)}],
      /* is it food? */
      [1.6,function*(d,m){const q=by(d,'pump','shroom','shroom','bush');if(!q)return;pose(d,POSE.imp.nose);yield*go(d,q.x,q.z,1.2);yield*face_(d,way(q,q.s));yield 1;pose(d,dice()<.5?POSE.imp.lick:POSE.imp.gnaw);yield rnd(1.4,2.6);if(dice()<.5){mark(d,'!');yield*hold(d,POSE.imp.shake,1.1);const b=back(d,1.2);yield*leap(d,b[0],b[1],.3,.3,{face:way(at(d),q.s)})}else yield*hold(d,POSE.imp.wag,1.2)}],
      /* zoomies */
      [.9,function*(d,m){pose(d,POSE.imp.scoot);for(let i=0;i<4;i++){const q=place(d,3,6);yield*go(d,q.x,q.z,3.8,.7,2.6)}pose(d,POSE.imp.bow);yield 1.2;yield*hold(d,POSE.imp.beg,1.6)}],
      [.8,function*(d,m){yield*hold(d,POSE.imp.yawn,1.6);yield*hold(d,POSE.imp.shake,1)}]],

    brute:[
      /* looks for something to eat, and sits down with it */
      [3,function*(d,m){const q=by(d,'bush','pump','shroom')||place(d,2,6);pose(d,POSE.brute.four,.5);yield*go(d,q.x,q.z,.95);if(q.s)yield*face_(d,way(q,q.s));pose(d,POSE.brute.sniff);yield rnd(1.4,2.4);if(q.s){pose(d,POSE.brute.paw);yield 1.2;if(q.s.soft)drop(q.s.x,.7,q.s.z,3,LEAF);pose(d,POSE.brute.eat,.6);yield rnd(5,9)}}],
      /* that spot on its back */
      [2.6,function*(d,m){const q=by(d,'tree');if(!q)return;yield*go(d,q.x,q.z,.9);yield*face_(d,q.a,2.4);pose(d,POSE.brute.rub,.5);yield*keep_(rnd(4,6.5),.55,()=>drop(q.s.x+rnd(-1,1),rnd(2.2,2.9),q.s.z+rnd(-1,1),1,LEAF,.4,.085));yield*hold(d,POSE.brute.huff,1.2)}],
      /* whose tree this is */
      [1.6,function*(d,m){const q=by(d,'tree');if(!q)return;yield*go(d,q.x,q.z,.9);yield*face_(d,way(q,q.s),2.2);pose(d,POSE.brute.sniff);yield 1.1;pose(d,POSE.brute.claw,.4);yield*keep_(rnd(2.4,4),.45,()=>{const[x,z]=ahead(d,.75);art.spark(x,1.25,z,0xc08a5a,3,1.3,.05)});yield*hold(d,POSE.brute.huff,1)}],
      [1.8,function*(d,m){yield*hold(d,POSE.brute.sit,rnd(2,4),.5);yield*hold(d,POSE.brute.belly,rnd(1.6,2.8));yield*hold(d,POSE.brute.sit,rnd(1.5,3))}],
      [1.9,function*(d,m){yield*hold(d,POSE.brute.yawn,2);yield*sleep(d,POSE.brute.nap,rnd(9,17),.8);yield*hold(d,POSE.brute.yawn,2)}],
      [1.6,function*(d,m){yield*stroll(d,.85,3,7);yield rnd(.6,1.6)}],
      /* fishing */
      [4,function*(d,m){const l=m.g.spots.water;if(!l.length)return;const s=oneOf(d,l);if(!open_(at(d),s.x,s.z,d.r*.8))return;pose(d,POSE.brute.four,.5);yield*go(d,s.x,s.z,.95,.35);yield*face_(d,s.a,2);for(let i=0;i<4;i++){pose(d,POSE.brute.watch,.4);yield rnd(1.4,3.2);pose(d,POSE.brute.splash,.08);yield .1;const[x,z]=ahead(d,1.15);for(const c of[0x9fdcff,0xd8f3ff,0x6fb8e8])art.spark(x,.1,z,c,5,2.6,.065);yield .55;if(dice()<.42){mark(d,'fish');yield*hold(d,POSE.brute.eat,rnd(4,6),.5);return}if(i===3||dice()<.3){yield*hold(d,POSE.brute.huff,1.2);return}}}],
      [.8,function*(d,m){yield*hold(d,POSE.brute.yawn,2)}],
      /* a fly */
      [1.3,function*(d,m){pose(d,POSE.brute.sit,.5);for(let i=0;i<3;i++){peek(d,fly(d,rnd(-1,1)),2);yield rnd(.5,1);}for(let i=0;i<2;i++){peek(d,fly(d,.3),1);yield*hold(d,POSE.brute.swat,.7,.06);pose(d,POSE.brute.sit,.2);yield rnd(.3,.9)}yield*hold(d,POSE.brute.paw,1.5)}]],

    hexer:[
      /* juggles will-o'-wisps */
      [2.6,function*(d,m){const N_=3,o=[];for(let i=0;i<N_;i++){const q=art.orb([0x2fd0b4,0xffc46b,0x9d7bf5][i],.30,.42);q.visible=true;m.props.push(q);o.push(q)}pose(d,POSE.hexer.juggle);const T0=rnd(5,9);for(let t=0;t<T0;t+=m.dt||.016){const p=at(d),s=SN(d.yaw),c=CS(d.yaw);o.forEach((q,i)=>{const u=(t*.95+i/N_)%1,k=u<.5?u*2:(u-.5)*2,w=u<.5?1:-1,x=w*(.30-.60*k),y=.86+4*k*(1-k)*.92;q.position.set(p.x+c*x+s*.34,p.y+y,p.z-s*x+c*.34)});yield 0}while(m.props.length)give(m,m.props[0]);yield*hold(d,POSE.hexer.ta,1);yield*hold(d,POSE.hexer.bow,1.5)}],
      [2,function*(d,m){pose(d,POSE.hexer.jig);yield*keep_(rnd(3,5),.8,()=>{if(dice()<.5)mark(d,'note')});yield*hold(d,POSE.hexer.ta,.9)}],
      /* there is a wall there. Can't you see it? */
      [1.8,function*(d,m){pose(d,POSE.hexer.wall);yield rnd(2.4,3.6);m.slip=[CS(d.yaw)*.35,-SN(d.yaw)*.35];yield rnd(1.5,2.5);m.slip=null;if(dice()<.4){mark(d,'!');const b=back(d,1);yield*leap(d,b[0],b[1],.25,.3,{face:d.yaw});yield*hold(d,POSE.hexer.off,1)}yield*hold(d,POSE.hexer.bow,1.5)}],
      [1.7,function*(d,m){m.turnWay=dice()<.5?1:-1;for(let i=0,n=1+(dice()*2.4|0);i<n;i++){const p=at(d),x=p.x+CS(d.yaw)*1.9*m.turnWay,z=p.z-SN(d.yaw)*1.9*m.turnWay;if(!open_(p,x,z,d.r))break;pose(d,POSE.hexer.wheel,.16);yield*leap(d,x,z,.12,.62);pose(d,POSE.hexer.ta,.05);yield .5}yield .5}],
      /* somebody lets go of the strings */
      [1.5,function*(d,m){yield*hold(d,POSE.hexer.off,rnd(2,4.5),.1);yield*hold(d,POSE.hexer.snapUp,1.2,.12)}],
      [2.2,function*(d,m){pose(d,POSE.hexer.sneak);yield*stroll(d,.7,3,6);yield*hold(d,null,rnd(.4,1.2))}],
      /* a mushroom is an audience too */
      [1.6,function*(d,m){const q=by(d,'shroom','pump');if(!q)return;yield*go(d,q.x,q.z,1.2);yield*face_(d,way(q,q.s));yield*hold(d,POSE.hexer.bow,1.5);yield*hold(d,POSE.hexer.jig,rnd(2,3));yield*hold(d,POSE.hexer.ta,.9);yield 1;yield*hold(d,POSE.hexer.laugh,1.4)}],
      [1.2,function*(d,m){yield*hold(d,POSE.hexer.sit,rnd(3,6),.4)}],
      [.8,function*(d,m){const o=others(d);if(o.length){const e=at(any(o));peek(d,e,2);yield*face_(d,way(at(d),e))}yield*hold(d,POSE.hexer.wave,1.6)}]],

    fire:[
      [2.6,function*(d,m){for(let i=0,n=1+(dice()*2.5|0);i<n;i++){yield*stroll(d,1.25,1.5,5);yield rnd(.3,1)}}],
      /* oh no, the grass */
      [2.4,function*(d,m){yield*stroll(d,1.25,1.5,4);const[x,z]=ahead(d,.45),o=art.orb(0xff8a2a,.5,.4);o.visible=true;o.position.set(x,.16,z);m.props.push(o);mark(d,'!');peek(d,{x,z,tip:.3},2);const b=back(d,.35);yield*leap(d,b[0],b[1],.18,.26,{face:d.yaw});yield .3;yield*go(d,x,z,1.6,.2,1);pose(d,POSE.fire.stomp,.1);const T0=rnd(1.6,2.4);for(let t=0;t<T0;t+=m.dt||.016){o.scale.setScalar(Math.max(.01,.5*(1-t/T0)*(1+SN(t*22)*.2)));if(dice()<5.4*(m.dt||.016))art.spark(x,.12,z,0xffa53a,2,1.5,.05);yield 0}give(m,o);puff(x,z,.2,.2);puff(x,z,-.2,.1);if(dice()<.6)yield*hold(d,POSE.fire.cheer,1.2);else yield*hold(d,null,.8)}],
      [1.6,function*(d,m){pose(d,POSE.fire.sneeze,.05);yield .85;const[x,z]=ahead(d,.5);for(let i=0;i<9;i++)art.spark(x,.65,z,any([0xffc04a,0xff8a2a,0xfff0b0]),1,3,.07);puff(x,z,SN(d.yaw)*1.4,CS(d.yaw)*1.4);const b=back(d,.4);yield*leap(d,b[0],b[1],.1,.2,{face:d.yaw});yield .7;m.flame=0;pose(d,null);if(dice()<.4){mark(d,'?');yield .8}}],
      /* it only ever wants a hug */
      [2.2,function*(d,m){const q=by(d,'tree','rock','pump','bush','shroom','low');if(!q)return;pose(d,POSE.fire.open);yield*go(d,q.x,q.z,1.7);yield*face_(d,way(q,q.s));pose(d,POSE.fire.hug);yield 1;mark(d,'heart');yield rnd(1.2,2.4);if(dice()<.65){mark(d,'!');for(let i=0;i<3;i++)puff(q.s.x+(q.x-q.s.x)*.6,q.s.z+(q.z-q.s.z)*.6,rnd(-.4,.4),rnd(-.4,.4));const b=back(d,.5);yield*leap(d,b[0],b[1],.15,.24,{face:way(at(d),q.s)});yield*go(d,q.x,q.z,1.4,.3,1);yield*face_(d,way(at(d),q.s));yield*hold(d,POSE.fire.pat,1.6);yield*hold(d,POSE.fire.sad,1.3)}else yield*hold(d,POSE.fire.cheer,1.1)}],
      [1.6,function*(d,m){yield*hold(d,POSE.fire.sit,rnd(3,6),.4)}],
      [1.2,function*(d,m){yield*sleep(d,POSE.fire.nap,rnd(6,12));m.flame=0;yield*hold(d,POSE.fire.sneeze,1.6)}],
      [1,function*(d,m){pose(d,POSE.fire.twirl);for(let t=0;t<1.6;t+=.1){m.spin=9;if(dice()<.6)art.spark(at(d).x,.75,at(d).z,0xffb04a,1,2.4,.055);yield .1}m.spin=0;mark(d,'star');yield*hold(d,POSE.fire.sad,.9)}],
      [.8,function*(d,m){yield*hold(d,POSE.fire.cheer,1.3)}]],

    dark:[
      /* behind a tree, and round the side of it */
      [3,function*(d,m){const l=m.g.spots.tree.filter(s=>gapTo(s,at(d))<8);if(!l.length)return;const s=oneOf(d,l),H=her(),e=gapTo(H,at(d))<24?H:{x:s.x+9,z:s.z+9},q=beside(d,s,way(e,s));if(!open_(at(d),q.x,q.z,d.r*.7))return;yield*go(d,q.x,q.z,1.1);yield*face_(d,way(at(d),e));peek(d,e,8);pose(d,POSE.dark.hide);yield 1;for(let i=0;i<3;i++){pose(d,dice()<.5?POSE.dark.peekL:POSE.dark.peekR);yield rnd(1,2);pose(d,POSE.dark.hide);yield rnd(.4,1)}}],
      [2.2,function*(d,m){yield*stroll(d,.7,3,6);yield rnd(.8,2)}],
      [1.8,function*(d,m){yield*hold(d,POSE.dark.lump,rnd(4,8),.5)}],
      [1.6,function*(d,m){yield*hold(d,POSE.dark.stars,rnd(4,7),.7)}],
      /* everything ought to be asleep by now. It tucks in the mushrooms, and whoever lies under the stones */
      [2.8,function*(d,m){const q=by(d,'grave','grave','shroom','pump');if(!q)return;yield*go(d,q.x,q.z,.9);yield*face_(d,way(q,q.s));pose(d,POSE.dark.tuck,.6);yield 1.6;mark(q.s,'z',.7);yield .8;mark(q.s,'z',.9);yield 1;pose(d,null,.6);yield .8}],
      [1.5,function*(d,m){yield*sleep(d,POSE.dark.nap,rnd(7,14))}],
      [1,function*(d,m){pose(d,POSE.dark.sway);yield rnd(3,5)}]],

    snake:[
      [3,function*(d,m){const q=by(d,'rock','grave','low')||place(d,1,3);yield*go(d,q.x,q.z,.8);yield*face_(d,.785+rnd(-.8,.8));yield*hold(d,POSE.snake.yawn,1.8);pose(d,POSE.snake.bask,.9);m.deaf=.5;yield rnd(7,13);m.deaf=0}],
      [2,function*(d,m){pose(d,POSE.snake.sway,.5);yield*keep_(rnd(4,7),1.3,()=>{if(dice()<.4)mark(d,'note')})}],
      [2.6,function*(d,m){m.weave=.55;for(let i=0,n=1+(dice()*2|0);i<n;i++)yield*stroll(d,.9,2.5,6);m.weave=0;yield rnd(.5,1.2)}],
      /* up like a periscope */
      [1.6,function*(d,m){pose(d,POSE.snake.tall,.4);for(let i=0;i<4;i++){peek(d,fly(d,rnd(-1.3,1.3),5),3);yield rnd(.6,1.3)}}],
      [1.6,function*(d,m){pose(d,POSE.snake.tall,.4);for(let i=0,n=1+(dice()*3|0);i<n;i++){const e=fly(d,rnd(-.8,.8));peek(d,e,2);yield rnd(.6,1.2);yield*face_(d,way(at(d),e),.5);yield*hold(d,POSE.snake.snap,.32,.03);pose(d,POSE.snake.tall,.2);yield .5}}],
      /* once around it, then down */
      [1.4,function*(d,m){const q=by(d,'low','rock','shroom');if(!q)return;yield*go(d,q.x,q.z,.9);const k=gapTo(q,q.s)+.25;m.weave=.3;for(let i=1;i<=6;i++){const a=q.a+i*1.047,x=q.s.x+SN(a)*k,z=q.s.z+CS(a)*k;if(!free(x,z,d.r))break;yield*go(d,x,z,.95,.4,2)}m.weave=0;pose(d,POSE.snake.low);yield rnd(2,4)}],
      [1.2,function*(d,m){yield*sleep(d,POSE.snake.nap,rnd(7,13),.8)}]],

    spider:[
      /* knits, holds it up, has another look */
      [3,function*(d,m){for(let i=0;i<2;i++){pose(d,POSE.spider.knit,.4);yield rnd(3,5.5);pose(d,POSE.spider.show,.3);yield 2}if(dice()<.4)yield*hold(d,POSE.spider.dance,1.8)}],
      /* spins a web on the grass and sits in the middle, waiting */
      [2,function*(d,m){const q=place(d,1.5,4);yield*go(d,q.x,q.z);const c={x:at(d).x,z:at(d).z};pose(d,POSE.spider.spin,.4);for(let i=0;i<=6;i++){const a=d.yaw+i*1.047,x=c.x+SN(a)*.85,z=c.z+CS(a)*.85;if(!free(x,z,d.r))break;yield*go(d,x,z,1.3,.3,1.4)}yield*go(d,c.x,c.z,1.2,.2,1);show('web','c',c.x,c.z,0,1.5,1.5,.12);pose(d,POSE.spider.wait,.4);yield 1.2;yield*hold(d,POSE.spider.wait,rnd(2.5,4))}],
      [2.4,function*(d,m){pose(d,POSE.spider.tiptoe,.4);yield*stroll(d,.75,2.5,6);pose(d,null);yield rnd(.5,1.4)}],
      [1.6,function*(d,m){const q=place(d,2,3.2);yield*face_(d,way(at(d),q));yield*hold(d,POSE.spider.crouch,rnd(.7,1.3));pose(d,POSE.spider.fold,.1);yield*leap(d,q.x,q.z,.85,.5);pose(d,POSE.spider.show,.2);yield 1.6}],
      [1.6,function*(d,m){yield*hold(d,POSE.spider.preen,rnd(2.5,4.5))}],
      [1.3,function*(d,m){yield*sleep(d,POSE.spider.rest,rnd(7,13),.7)}],
      [1.6,function*(d,m){const q=by(d,'tree','bush');if(!q)return;yield*go(d,q.x,q.z,.95);yield*face_(d,way(q,q.s));pose(d,POSE.spider.mend);yield*keep_(rnd(3,5),.6,()=>{const[x,z]=ahead(d,.7);art.spark(x,1.3,z,0xf3e2c8,1,.7,.05)});yield*hold(d,POSE.spider.show,1.1)}],
      [1,function*(d,m){yield*hold(d,POSE.spider.dance,rnd(2,3.5))}]],

    knife:[
      /* somebody has to keep the bushes tidy */
      [3.6,function*(d,m){const q=by(d,'bush');if(!q)return;yield*go(d,q.x,q.z);yield*face_(d,way(q,q.s));for(let i=0;i<2;i++){pose(d,POSE.knife.snip,.2);yield*keep_(rnd(1.6,2.8),.2,()=>{const[x,z]=ahead(d,.7);art.spark(x+rnd(-.3,.3),rnd(.5,.95),z+rnd(-.3,.3),any(GRASS),2,1.4,.06)});pose(d,null,.2);const b=back(d,.5);yield*leap(d,b[0],b[1],.05,.3,{face:way(at(d),q.s),dust:0});yield*hold(d,POSE.knife.judge,1.8);if(!i)yield*go(d,q.x,q.z,1,.25,1)}yield*hold(d,POSE.knife.nod,1)}],
      [2,function*(d,m){const q=by(d,'rock','low');if(q){yield*go(d,q.x,q.z);yield*face_(d,way(q,q.s))}pose(d,POSE.knife.whet,.3);yield*keep_(rnd(2.5,4.5),.42,()=>{const[x,z]=ahead(d,.42);art.spark(x,.95,z,0xfff0c0,3,2,.04)});yield*hold(d,POSE.knife.judge,1.5)}],
      /* the same six moves, every day */
      [2.2,function*(d,m){const a=d.yaw;yield*hold(d,POSE.knife.guard,.9);for(let i=0;i<4;i++){pose(d,null,.1);const f=ahead(d,.55);pose(d,i%2?POSE.knife.thrust:POSE.knife.cut,.05);if(free(f[0],f[1],d.r))yield*leap(d,f[0],f[1],.03,.16,{dust:0});yield .4;pose(d,POSE.knife.guard,.15);yield*face_(d,a+(i+1)*1.571,.5);yield .3}yield*hold(d,POSE.knife.bow,1.7)}],
      [1.8,function*(d,m){yield*hold(d,POSE.knife.stand,rnd(1.5,3));yield*hold(d,POSE.knife.dust,2.4);yield*hold(d,POSE.knife.stand,1)}],
      [1.2,function*(d,m){yield*hold(d,POSE.knife.crane,rnd(3.5,6),.5)}],
      /* only ever straight lines, and square corners */
      [2,function*(d,m){pose(d,POSE.knife.stand);for(let i=0,n=2+(dice()*2|0);i<n;i++){const p=at(d),a=Math.round(d.yaw/1.571)*1.571+any([-1.571,0,1.571]),l=rnd(1.6,3.6),x=p.x+SN(a)*l,z=p.z+CS(a)*l;if(Math.hypot(x-m.g.x,z-m.g.z)>m.g.R||!open_(p,x,z,d.r)){d.yaw+=0;continue}yield*face_(d,a,.8);yield .15;yield*go(d,x,z,1.25);yield .25}}],
      [1.6,function*(d,m){pose(d,POSE.knife.sweep,.3);const q=place(d,2,4);m.go={x:q.x,z:q.z,v:.6,near:.3};for(let t=0;t<5&&m.go;t+=.23){const[x,z]=ahead(d,.6);if(dice()<.7)art.spark(x,.12,z,any(LEAF),2,1.6,.07);yield .23}m.go=null;yield*hold(d,POSE.knife.nod,1)}],
      [1,function*(d,m){m.deaf=.6;yield*sleep(d,POSE.knife.nap,rnd(6,11));yield*hold(d,POSE.knife.stand,1.2)}]],

    storm:[
      [4.6,function*(d,m){for(let i=0,n=2+(dice()*3|0);i<n;i++){pose(d,POSE.storm.graze);yield rnd(1.8,3.6);const a=d.yaw+rnd(-.8,.8),p=at(d),l=rnd(.5,1.2),x=p.x+SN(a)*l,z=p.z+CS(a)*l;if(free(x,z,d.r)&&Math.hypot(x-m.g.x,z-m.g.z)<m.g.R)yield*go(d,x,z,.45,.15,3)}pose(d,POSE.storm.chew);yield rnd(1,2.5)}],
      [2,function*(d,m){pose(d,POSE.storm.loaf,.7);yield rnd(6,12);pose(d,null,.5);yield .5;yield*zap(d)}],
      [1.4,function*(d,m){yield*zap(d);yield .5}],
      /* for no reason at all */
      [1,function*(d,m){for(let i=0,n=2+(dice()*3|0);i<n;i++){const p=at(d),a=d.yaw+rnd(-.7,.7),x=p.x+SN(a)*.9,z=p.z+CS(a)*.9;if(!free(x,z,d.r))break;pose(d,POSE.storm.spring,.06);yield*leap(d,x,z,.42,.36,{face:a});yield .1}pose(d,null);yield .6}],
      [1.4,function*(d,m){const q=by(d,'tree','rock');if(!q)return;yield*go(d,q.x,q.z,1);yield*face_(d,q.a+1.571);pose(d,POSE.storm.rub,.3);yield*keep_(rnd(2.5,4.5),.3,()=>{if(dice()<.5)art.spark(at(d).x+rnd(-.4,.4),rnd(.6,1),at(d).z+rnd(-.4,.4),0xffe25a,1,1.8,.05)});yield*zap(d)}],
      [1.6,function*(d,m){yield*stroll(d,1.5,3,8);yield rnd(.4,1.2)}],
      [1.3,function*(d,m){const q=by(d,'bush','shroom');if(!q)return;yield*go(d,q.x,q.z,.9);yield*face_(d,way(q,q.s));pose(d,POSE.storm.nibble);yield rnd(2,4);pose(d,POSE.storm.chew);yield 1.5}],
      [1.2,function*(d,m){yield*sleep(d,POSE.storm.nap,rnd(7,14),.7)}]],

    boss:[
      /* the lamps at the old gate went out long ago. It keeps going back to see whether one is lit again */
      [3.4,function*(d,m){const q=by(d,'light');if(!q)return;yield*go(d,q.x,q.z,.75,.35,20);yield*face_(d,way(at(d),q.s),2);peek(d,{x:q.s.x,z:q.s.z,tip:-.1},4);yield*hold(d,POSE.boss.lamp,rnd(3,5),.8);if(dice()<.5)mark(d,'?');yield rnd(.8,1.4);yield*hold(d,POSE.boss.sad,rnd(1.8,2.6),.8)}],
      [2,function*(d,m){yield*stroll(d,.7,3,7);yield*hold(d,POSE.boss.stand,rnd(1.5,3.5),.6)}],
      /* counts what grows there. All still here? Good */
      [2.4,function*(d,m){for(let i=0,n=2+(dice()*2|0);i<n;i++){const q=by(d,'shroom','bush','low','grave','pump');if(!q)return;yield*go(d,q.x,q.z,.75);yield*face_(d,way(at(d),q.s));yield*hold(d,POSE.boss.tend,rnd(1.4,2.2),.7);yield*hold(d,POSE.boss.nod,1.2,.3)}}],
      /* a little sun on its wings */
      [1.8,function*(d,m){yield*face_(d,.785+rnd(-.5,.5));m.mood='wind';pose(d,POSE.boss.warm,.6);yield*keep_(rnd(4,7),.35,()=>{const p=at(d);art.spark(p.x+rnd(-.9,.9),rnd(.7,1.4),p.z+rnd(-.9,.9),any([0xa56bff,0xe3c8ff]),1,.5,.04)});m.mood=null;yield*hold(d,null,.8,.5)}],
      [1.6,function*(d,m){yield*sleep(d,POSE.boss.nap,rnd(8,15),.9)}],
      [1.2,function*(d,m){pose(d,POSE.boss.hum,.6);yield*keep_(rnd(4,7),1.5,()=>mark(d,'note'))}],
      [1,function*(d,m){yield*hold(d,POSE.boss.tilt,rnd(2.5,4.5),.5)}]]};
  /* shakes itself, and its wool lets off steam */
  function*zap(d){pose(d,POSE.storm.shake,.05);for(let i=0;i<7;i++){const p=at(d);art.spark(p.x+rnd(-.5,.5),rnd(.5,1.1),p.z+rnd(-.5,.5),0xffe25a,2,2.6,.055);yield .13}pose(d,null)}
