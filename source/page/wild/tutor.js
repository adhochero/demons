/* ================= the first five minutes =================
   You're the new apothecary, and a boat brings you in. The old witch has done this for forty years. She meets you at the docks, walks you home, shows you around, introduces you
   in the village and then sails away on the boat you came with. On the way you learn everything, one thing at a time, and nothing is on the screen before you need it.
   It's a list of parts (PARTS). Each is a script that goes on until you've done what it is about. sv.tut is the one you're in, 99 means it's over. After a reload it starts at the beginning of that part.
   Nothing can go wrong in here: if you go down she helps you up. And if you know your way around you can tell her so, any time.
   It only begins with the first picture of a game that has nothing in it yet, see boot() */
const TUTOR=(()=>{
  const S=Math.sin,C=Math.cos,A=Math.abs,wrap=a=>Math.atan2(S(a),C(a)),lim=(v,a,b)=>v<a?a:v>b?b:v,ease=u=>{u=lim(u,0,1);return u*u*(3-2*u)};
  const xz=(r,f)=>[RT.x*r+F.x*f,RT.z*r+F.z*f],at=(r,f)=>{const[x,z]=xz(r,f);return{x,z}},gap=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z),way=(a,b)=>Math.atan2(b.x-a.x,b.z-a.z),you=P.position;
  const $c=document.body.classList,box=$('shout'),poke=$('poke');
  /* the road from the docks to the coven's door, every two metres: right, up. Where things happen on it, in metres from the docks */
  const ROAD=/*ROAD*/[[52.4,-131],[52.1,-129],[51.7,-127.1],[51.3,-125.1],[50.8,-123.2],[50.3,-121.2],[49.8,-119.3],[49.2,-117.4],[48.5,-115.5],[47.7,-113.7],[46.9,-111.8],[46,-110],[45.1,-108.3],[44.1,-106.5],[43.1,-104.8],[42.1,-103.1],[41.1,-101.3],[40.1,-99.6],[39,-97.9],[38,-96.2],[37,-94.5],[35.9,-92.8],[34.9,-91.1],[33.1,-90.2],[31.3,-89.3],[29.5,-89.1],[27.6,-89.7],[25.7,-90.3],[23.8,-90.9],[21.8,-91.5],[19.9,-92],[18,-92.5],[16,-93],[14.1,-93.4],[12.1,-93.7],[10.1,-93.9],[8.1,-94],[6.1,-93.9],[4.1,-93.7],[2.1,-93.4],[0.2,-93.1],[-1.8,-92.6],[-3.7,-92.2],[-5.6,-91.7],[-7.6,-91.1],[-9.5,-90.6],[-11.4,-90],[-13.4,-89.5],[-15.3,-89],[-17.2,-88.5],[-19.2,-88.1],[-21.2,-87.8],[-23.2,-87.5],[-25.1,-87.3],[-27.1,-87.1],[-29.1,-86.9],[-31.1,-86.7],[-33.1,-86.5],[-35.1,-86.4],[-37.1,-86.3],[-39.1,-86.2],[-41.1,-86.1],[-43.1,-86.2],[-44.5,-87.4],[-46.3,-88.2],[-48.2,-89],[-50,-89.7],[-51.9,-90.5],[-53.7,-91.2],[-55.6,-92],[-57.4,-92.9],[-59.2,-93.6],[-61.2,-94],[-63.1,-94.4],[-65.1,-94.9],[-67.1,-95.2],[-69,-95.6],[-71,-95.8],[-73,-96],[-75,-96],[-77,-95.9],[-79,-95.7],[-81,-95.4],[-83,-95.1],[-84.9,-94.8],[-86.9,-94.5],[-88.4,-93.2],[-89.1,-91.5],[-89.2,-89.6]]/*END*/.map(([r,f])=>at(r,f)),LEN=(ROAD.length-1)*2,FANGS=62,PUMPS=104,BRIDGE=121,DOOR=LEN;
  /* everything there is. While this is on, only what is in `has` is on the screen */
  const ALL=['stick','map','stam','mana','heart','book','s0','s1','s2','s3'],has=new Set();
  let on=false,part=0,run=null,wait=0,hold=false,rides=null,arms=0,rolls=0,talked=null,leaving=null,fresh=false,D=0;
  const no=k=>on&&!has.has(k);
  function dress(){for(const k of['map','stam','mana','heart','book'])$c.toggle('no-'+k,no(k))}
  function give(...l){for(const k of l){if(has.has(k))continue;has.add(k);if(/^s\d/.test(k))pop.t[+k[1]]=1;if(k==='map')nudge('mapw');if(k==='book')nudge('bookb')}dress()}

  /* ================= the old witch ================= */
  let E=null;
  /* how far along the road somebody is. Looks around where they were, and everywhere if that is far off */
  function far(o,p,w=16){let b=0,bd=1e9;const look=(i0,i1)=>{for(let i=Math.max(0,i0);i<=Math.min(ROAD.length-2,i1);i++){const a=ROAD[i],c=ROAD[i+1],x=c.x-a.x,z=c.z-a.z,l=x*x+z*z||1,t=lim(((p.x-a.x)*x+(p.z-a.z)*z)/l,0,1),d=Math.hypot(p.x-a.x-x*t,p.z-a.z-z*t);if(d<bd){bd=d;b=(i+t)*2}}};
    look(Math.floor((o.s-w)/2),Math.ceil((o.s+w)/2));if(bd>9)look(0,ROAD.length);o.s=b;o.d=bd;return b}
  const on_=s=>{const k=lim(s/2,0,ROAD.length-1.001),i=k|0,t=k-i,a=ROAD[i],b=ROAD[i+1];return{x:a.x+(b.x-a.x)*t,z:a.z+(b.z-a.z)*t}};
  const me_={s:0,d:0};
  function old(){if(E)return E;
    E={kind:'elder',i:3,w:{walk:1.5,gait:[.042,.060,4.7],fear:null},day:[{x:0,z:0,at:0,act:'stand',t0:9,t1:9,node:null}],n:0,x:0,z:0,yaw:0,v:0,t:99,path:null,k:0,side:0,act:'stand',since:0,phase:0,look:0,mood:'calm',hi:9,wave:0,stuck:0,scare:0,used:0,near:0,run:null,dodge:0,start:0,sx:0,sz:0,sv:0,shut:0,next:2,a:{ux:0,hx:0,hy:0,rx:0,lx:0,lz:0,y:0},
      led,s:0,to:null,road:null,face:null,gives:null,foot:0,floor:p=>rides&&rides.old?rides.y+.05:room?coven.floor(p.x,p.z,0):art.lift(p.x,p.z),
      /* what her arms do on top of what everybody does */
      wear(W){if(E.gives)W.lx=-.78;if(E.throws)W.lx=-2.5*E.throws;if(E.points){W.rx=-.9;W.hx=0}}};
    E.o=art.folk('elder');E.o.k={h:E.o.tall};scene.add(E.o.g);TOWN.folk.push(E);
    /* what she gives you, in her left hand */
    const h=new THREE.Group();h.position.set(-.080,-.315,.285);E.o.arms[0].add(h);E.hand=h;for(const n of['map','key']){const m=art.prop(n);m.visible=false;h.add(m);E['the_'+n]=m}E.the_map.rotation.set(.1,.1,Math.PI/2-.12);E.the_key.rotation.set(-.2,.35,.12);E.the_key.scale.setScalar(1.7);E.the_key.position.set(-.02,.10,.06);return E}
  const show_=n=>{E.gives=n;E.the_map.visible=n==='map';E.the_key.visible=n==='key'};
  function put(x,z,a){const p=old();Object.assign(p,{x,z,yaw:a,to:null,road:null,face:null,v:0,s:0,path:null,inside:room});far(p,p);p.o.g.position.set(x,p.floor(p),z);p.o.g.rotation.y=a;p.o.g.visible=true}
  const pr=(r,f,a)=>{const[x,z]=xz(r,f);put(x,z,a)};
  /* how she gets about. She's led by the script: to a spot (to), or along the road (road) a few steps ahead of you. She waits when you fall behind, and she's a lot faster than she looks */
  function led(p,dt){const hx=you.x-p.x,hz=you.z-p.z,q=Math.hypot(hx,hz)||1e-3,toHer=Math.atan2(hx,hz),K=TOWN.tools;let want=0,go=null;p.since+=dt;p.hi=p.t=99;p.wave=Math.max(0,p.wave-dt);
    if(p.talk);
    else if(p.to){const x=p.to.x-p.x,z=p.to.z-p.z,l=Math.hypot(x,z);if(l<.12){if(p.to.a!==undefined)p.face=p.to.a;p.to=null}else{go=Math.atan2(x,z);want=Math.min(p.to.v||1.8,.4+l*2.6)}}
    else if(p.road){far(p,p,8);const a=on_(p.s),b=on_(p.s+2),x=b.x-a.x,z=b.z-a.z,l=Math.hypot(x,z)||1,side=A(x*RT.x+z*RT.z)/l,
        /* she stays on the screen: closer when the road goes sideways and the phone is held upright */
        L=lim(lerp(4.6,Math.tan(cam.fov*Math.PI/360)*cam.aspect*DIST*.62,side),2.1,6),lead=p.s-me_.s,hv=Math.max(0,(vel.x*x+vel.z*z)/l);
      let v=lead>L+2.6?0:hv+(L-lead)*1.5+.8;/* almost there: she doesn't wait for you to push her the last few steps */if(p.road-p.s<5.5&&lead<9)v=Math.max(v,2.2);v=p.s>=p.road-.06?0:Math.min(v,8.4,(p.road-p.s)*2.4+.5);want=p.v>.1?(v<.15?0:v):v>.45?v:0;
      if(want){const t=on_(Math.min(p.s+1.5,p.road)),up=(-z*F.x+x*F.z)/l>0?1:-1,o=.55*lim((p.road-p.s)/2,0,1);go=Math.atan2(t.x-z/l*up*o-p.x,t.z+x/l*up*o-p.z)}}
    const f=p.talk?toHer+lim(wrap(YAW-toHer),-.80,.80):p.face!==null?p.face:toHer+lim(wrap(YAW-toHer),-.45,.45);K.turnTo(p,go===null?f:go,go===null?5:8,dt);
    const u=wrap(toHer-p.yaw),n=p.talk?lim(u,-.5,.5)*.6:rides&&rides.old?.25:q<9&&A(u)<2.2?lim(u,-1,1)*(go===null?1:.75):0;p.look+=(n-p.look)*(1-Math.exp(-5*dt));
    p.v+=(want-p.v)*(1-Math.exp(-(want>p.v?6:9)*dt));if(p.v<.02&&!want)p.v=0;p.path=p.v>.3?1:null;if(p.v>.02&&go!==null)K.move(p,go,p.v,dt);
    if(q<.74&&!p.talk&&!rides)K.move(p,toHer+Math.PI,Math.min(2.2,(.74-q)*9),dt);
    if(p.v>4&&(p.foot-=dt)<0){p.foot=.10;puff(p.x-S(p.yaw)*.3,p.z-C(p.yaw)*.3,-S(p.yaw)*.4,-C(p.yaw)*.4)}
    /* you took another way, and she's nowhere to be seen: then she's simply ahead of you again */
    if(p.road&&q>25&&me_.d<14){for(let s=Math.min(p.road,me_.s+5);s<=Math.min(p.road,me_.s+24);s+=1.5){const o=on_(s),[a,b]=onScreen(o.x,.8,o.z);if((a<-50||a>cw+50||b<-70||b>ch+90)&&unseen(p)){p.x=o.x;p.z=o.z;p.s=s;p.v=0;break}}}}
  const unseen=p=>{const[a,b]=onScreen(p.x,.8,p.z);return a<-50||a>cw+50||b<-70||b>ch+90};

  /* ================= what she says ================= */
  let lines=null,sh=null;
  /* in passing, over somebody's head */
  function shout(p,t,T){sh={p,t:0,T:T||1.5+t.length*.052};box.textContent=t;box.hidden=false;sh.w=box.offsetWidth;sh.h=box.offsetHeight;box.classList.remove('off')}
  const hush_=()=>{if(sh){sh=null;box.classList.add('off')}};
  /* a proper talk. Ends when you've heard her out, or when you've had enough and closed it */
  function*chat(l,off_){for(let late=0;;){while(gap(you,E)>3.4){if(off_&&off_())return;if(!me.down){const a=way(you,E);come((S(a)*RT.x+C(a)*RT.z)*1.9,(S(a)*F.x+C(a)*F.z)*1.9,3.4);/* something is in her way */if((late+=.25)>6){late=0;E.x=E.to.x;E.z=E.to.z}}yield .25}lines=l;while(!TALK.ask(E)){if(off_&&off_()){lines=null;return}yield .1}let heard=false;while(TALK.on()){if(TALK.talks())heard=true;yield 0}lines=null;if(heard)return;yield .3}}
  const answer=(t,f)=>[t,()=>{if(f)f();return null}],quit=()=>[['Do you? Then I’ll catch the early boat. The key is under the pumpkin.','happy',[answer('Have a good trip!',skip),['No, stay',()=>[['I thought so.','happy']]]]]];
  /* what they say while this is on. Tap her when she isn't in the middle of something and she'll remind you what you were doing */
  const REMIND=['','Up here, dear!','Follow the lights. Or me, I’m the one with the better hat.','It only wants to play. Go on.','Pumpkins don’t hit back. Take your time.','','Wear it out first. Then we help it.','It isn’t far now.','Make yourself at home. It is your home.','Go on, say hello to somebody.','','' ];
  const HELLO={baker:[['Welcome! If something smells burnt, that’s me.','happy'],['I don’t like to look into the oven.','scared']],seamstress:[['A new hat! I mean, a new witch. Welcome, dear.','happy']],shepherd:[['Welcome. It’s going to rain.','scared'],['No? That’s what they all say.']],
    farmer:[['So you’re the new one. Good. You look like you can run.'],['Somebody took seven pumpkins from my field this morning.','scared']],girl:[['Are you a real witch? Can you fly?','happy'],['No? You should practice.']],digger:[['Welcome! I’ve got a spot for everybody.','happy'],['No hurry.']],
    woodcutter:[['You didn’t run away. That’s nice.','happy']],innkeeper:[['Welcome, love! The first soup is on the house.','happy'],['The second one, too, if you do the dishes.']],priest:[['The new apothecary. I haven’t been here long myself.'],['I’ll pray for you. You’ll need it.','scared']]};
  function say_(p){if(!on)return null;if(p===E)return lines||[[REMIND[part]||'We’re almost there.','happy',[answer('All right'),['I know the rest',quit]]]];return part<9?[['You’re new here, aren’t you?'],['The old witch went down to the docks to meet you.']]:HELLO[p.kind]||null}

  /* ================= what to do next ================= */
  /* a few words, and a hand that shows how. Both are gone as soon as you've done it */
  let tip_=null;
  const hint=(text,g=null)=>{tip_={text,g,t:0,rest:.5,el:null};tipEl.classList.toggle('high',g===SHOW.run);say(text,1e9)},done=()=>{if(!tip_)return;tip_=null;if(sayT>1e6)sayT=.01;tipEl.classList.remove('high')};
  const HAND=new Path2D('M19 31V8.5a5 5 0 0 1 10 0V24c.6-2 2-3.200 4.300-3.200 3 0 4.200 2.300 4.200 2.300s1.700-1.500 4.100-1.200c3 .4 3.600 3.500 3.600 3.500V38.500c0 9.500-6.200 15.500-15 15.500-8.200 0-11.700-3.700-14.700-8.800L8.900 36.400c-2-3.500 2.400-7.200 5.500-4.500z'),FOLD=new Path2D('M29 24v7M37.500 23.500V31');
  function hand(x,y,al,down){ctx.save();ctx.globalAlpha=al;ctx.translate(x,y);const k=down?1:1.10;if(down){ctx.beginPath();ctx.arc(0,0,15,0,6.3);ctx.strokeStyle='#ffd98a';ctx.lineWidth=3.500;ctx.stroke()}else ctx.translate(5,8);ctx.scale(k,k);ctx.translate(-24,-6);ctx.lineJoin=ctx.lineCap='round';ctx.fillStyle='#fff4d8';ctx.fill(HAND);ctx.strokeStyle=INK;ctx.lineWidth=3.200;ctx.stroke(HAND);ctx.lineWidth=2.400;ctx.stroke(FOLD);ctx.restore()}
  /* where the finger has been */
  function trace(p,al){if(p.length<2)return;ctx.save();ctx.globalAlpha=al;ctx.lineCap=ctx.lineJoin='round';for(const[w,c]of[[11,INK],[5.500,'#ffd98a']]){ctx.beginPath();p.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.lineWidth=w;ctx.strokeStyle=c;ctx.stroke()}ctx.restore()}
  /* one stroke from here to there. t0, t1: when it moves, T: when it starts over */
  function stroke(t,a,b,t0,t1,T,out=.25){const u=t%T,k=ease((u-t0)/(t1-t0)),x=a[0]+(b[0]-a[0])*k,y=a[1]+(b[1]-a[1])*k,al=ease(u/.18)*(1-ease((u-T+out)/(out*.8)));trace([a,[x,y]],al*.9);hand(x,y,al,u>t0*.55&&u<T-out)}
  const toward=o=>{const x=o.x-you.x,z=o.z-you.z,l=Math.hypot(x,z)||1;return[(x*RT.x+z*RT.z)/l,-(x*F.x+z*F.z)/l]};
  const SHOW={
    /* the thumb on the stick: push towards her */
    drag(t){const[x,y]=toward(E);stroke(t,[cx,cy],[cx+x*T.R*.74,cy+y*T.R*.74],.45,.95,2.3)},
    run(t){if(pad.id!==null){/* it's down already: this much further */const a=pad.ang,R0=T.R+T.pop,u=(t*1.6)%1;ctx.save();ctx.lineCap='round';for(const[w,c]of[[9,INK],[4.500,'#ffd98a']]){ctx.beginPath();ctx.arc(cx,cy,R0,a-.42,a+.42);ctx.lineWidth=w;ctx.strokeStyle=c;ctx.stroke()}for(let i=0;i<3;i++){const r=T.R+10+((i+u)/3)*(T.pop-16),q=.13;ctx.globalAlpha=S(((i+u)/3)*Math.PI);ctx.beginPath();ctx.moveTo(cx+C(a-q)*(r-7),cy+S(a-q)*(r-7));ctx.lineTo(cx+C(a)*r,cy+S(a)*r);ctx.lineTo(cx+C(a+q)*(r-7),cy+S(a+q)*(r-7));ctx.lineWidth=8;ctx.strokeStyle=INK;ctx.lineJoin='round';ctx.stroke();ctx.lineWidth=4;ctx.strokeStyle='#ffd98a';ctx.stroke()}ctx.restore();return}
      const[x,y]=toward(E),r=T.R+T.pop+12;stroke(t,[cx,cy],[cx+x*r,cy+y*r],.45,1.05,2.4)},
    /* quick, and off. Sideways, out of the way of whatever is coming */
    flick(t){let x=1,y=0;const q=teles.find(q=>q.kind==='r');if(q){const a=q.o.rotation.y,r=C(a)*RT.x-S(a)*RT.z,f=C(a)*F.x-S(a)*F.z;x=r;y=-f;if(x<0){x=-x;y=-y}}const u=t%1.5,k=u<.4?0:lim((u-.4)/.13,0,1),r=T.R*1.25*k+(u>.53?Math.min(26,(u-.53)*150):0),al=ease(u/.16)*(1-ease((u-.60)/.25));trace([[cx+x*Math.max(0,r-70),cy+y*Math.max(0,r-70)],[cx+x*r,cy+y*r]],al);hand(cx+x*r,cy+y*r,al,u>.2&&u<.56)},
    swipe:i=>t=>{const[x,y]=[[0,-1],[1,0],[0,1],[-1,0]][i],[a,b]=wh;stroke(t,[a-x*30,b-y*30],[a+x*36,b+y*36],.35,.62,1.7)},
    /* on something out there */
    tap(f,who){const g=t=>{const p=f();if(!p)return;const[x,y]=onScreen(p.x,(p.y||0)+(p.h||1)*.55,p.z),u=t%1.35,down=u>.38&&u<.62;if(x<20||x>cw-20||y<60||y>ch-60)return;if(u>.38){const k=(u-.38)/.5;if(k<1){ctx.save();ctx.globalAlpha=1-k;ctx.beginPath();ctx.arc(x,y,12+k*24,0,6.3);ctx.lineWidth=7;ctx.strokeStyle=INK;ctx.stroke();ctx.lineWidth=3.500;ctx.strokeStyle='#ffd98a';ctx.stroke();ctx.restore()}}hand(x,y,1,down)};g.who=who;return g},
    /* once around it */
    circle:f=>Object.assign(t=>{const d=f();if(!d)return;const q=riteSpot(d),R=q.R*1.08,u=t%2.7,n=ease((u-.35)/1.35)*6.5,a0=-1.35,al=ease(u/.2)*(1-ease((u-2.2)/.35)),l=[];for(let i=0;i<=30;i++){const a=a0+n*i/30;l.push([q.x+C(a)*R,q.y+S(a)*R*.96])}trace(l,al*.95);hand(...l[30],al,u>.2&&u<2)},{ring:f})};
  /* the hand on a button of the page. f gives [x, y] on the screen */
  const press=f=>{const g=()=>{};g.el=f;return g},mid=id=>{const r=$(id).getBoundingClientRect();return[r.left+r.width/2,r.top+r.height*.62]};
  let poked=false;const showPoke=v=>{if(v!==poked){poked=v;poke.toggleAttribute('hidden',!v)}};
  function draw(dt){if(!on)return;
    if(target&&target.prop&&!TALK.on()){const q=target.at,[x,y]=onScreen(q.x,q.y+.62*target.s,q.z);words('Pumpkin',x,y-15,'700 19px '+TITLE,'#fff1d9')}
    let el=null;if(tip_&&tip_.g&&!TALK.on()&&!trip&&!hold){const g=tip_.g,win=!book.hidden||!chart.hidden,stick=g===SHOW.drag||g===SHOW.flick;
      if(g.el)el=g.el();
      else if(!win){/* it steps aside while your finger is down */const busy_=stick?pad.id!==null&&g!==SHOW.flick:g===SHOW.run?false:gest.size>0;tip_.rest=busy_?.9:Math.max(0,tip_.rest-dt);if(tip_.rest<=0){tip_.t+=dt;ctx.setTransform(dpr,0,0,dpr,0,0);g(tip_.t);ctx.globalAlpha=1}else tip_.t=0}}
    showPoke(!!el);if(el)poke.style.transform=`translate(${(el[0]-24).toFixed(1)}px,${(el[1]-6).toFixed(1)}px)`;
    if(sh){const p=sh.p,[X,Y]=onScreen(p.x,p.o.g.position.y+p.o.tall+.42,p.z),w=sh.w/2+9,x=lim(X,w,cw-w),y=lim(Y,sh.h+(has.has('map')?100:20),ch-250);box.style.transform=`translate(${(x-sh.w/2).toFixed(1)}px,${(y-sh.h-12).toFixed(1)}px)`;box.style.setProperty('--at',lim(50+(X-x)/sh.w*100,12,88).toFixed(1)+'%');box.classList.toggle('far',A(X-x)>sh.w*.5||A(Y-y)>26)}}

  /* ================= the camera ================= */
  /* s: how far it has moved over */
  const s={x:0,z:0};let look=null;
  /* it shows you something, and you stand still for that */
  function*see(o,secs,k=1){look={o,k};hold=true;yield secs;look=null;hold=false;yield .45}

  /* ================= who takes part ================= */
  /* a devil that is only here for this. fear: it's berserk, and that spot is where it stays */
  const mine=[];
  function guest(kind,r,f,fear){const[x,z]=xz(r,f),g={i:-1,n:1,top:1e9,kinds:[kind],x,z,R:7,on:false,spots:null,play:null,t:1e9,meet:0},h={kind,pack:98,g,j:0,x,z,d:null,on:false,back:0};if(fear)berserk[kind]=g.fear={g,h,x,z,r,f,kind,seen:true};WILD.settle(g,[h]);h.d.g.position.set(x,ground(x,z),z);h.d.home={x,z};mine.push(h);return h}
  function away(h){if(h.g.fear){if(berserk[h.kind]===h.g.fear)berserk[h.kind]=null;h.g.fear=null}if(h.d)hush(h);const i=mine.indexOf(h);if(i>=0)mine.splice(i,1)}
  /* the ones that live along the way stay out of it, so nobody runs into the middle of something */
  const shy=[];function clear(v){if(v){for(const h of haunts)if(h.back<1e11&&ROAD.some((q,i)=>i<66&&gap(q,h.g)<23)){h.back=1e12;shy.push(h)}for(const g of packs)if(g.on)for(const h of haunts)if(h.g===g&&h.on&&h.back>1e11)hush(h)}else{for(const h of shy)h.back=0;shy.length=0}}

  /* things she has set up */
  const props={};
  const prop=(k,n,r,f,a=0,y=0)=>{const m=props[k]||(props[k]=art.prop(n));if(!m.parent)scene.add(m);const[x,z]=xz(r,f);m.position.set(x,y,z);m.rotation.set(0,a,0);m.visible=true;return m},drop=k=>{const m=props[k];if(m){scene.remove(m);delete props[k]}};
  /* the boat. It has a mind of its own and no oars. u: how far along its way it is */
  const WATER=-.42,LAND=at(52.45,-141.75),NOSE=Math.PI+YAW;
  function boat(x,z,a){const m=props.boat||(props.boat=art.prop('boat'));if(!m.parent)scene.add(m);m.visible=true;m.position.set(x,WATER,z);m.rotation.set(0,a,0);return m}
  function rock(m,v){m.position.y=WATER+.02*S(now2*1.7)+.012*S(now2*2.9);m.rotation.z=.030*S(now2*1.3)*(1+v*.2);m.rotation.x=.014*S(now2*1.9)-.012*v}
  /* two lines of foam run back from the bow, and now and then something splashes */
  function foamOf(m){const P=[],Q=[],I=[],G=new THREE.BufferGeometry();for(const s of[-1,1]){const b=P.length/3;for(let i=0;i<=16;i++){const t=i/16,z=1.44-t*5.6,x=z>0?.62*Math.sqrt(Math.max(0,1-(z/1.55)**2*.92))+.02:.64-z*.17,w=.06+.13*t;P.push(s*x,.03,z,s*(x+w),.03,z);Q.push(t,0,t,1);if(i){const c=b+i*2;I.push(c-2,c-1,c,c-1,c+1,c)}}}
    G.setAttribute('position',new THREE.Float32BufferAttribute(P,3));G.setAttribute('uv',new THREE.Float32BufferAttribute(Q,2));G.setIndex(I);
    const f=new THREE.Mesh(G,new THREE.ShaderMaterial({transparent:true,depthWrite:false,side:THREE.DoubleSide,uniforms:{t:{value:0},k:{value:0}},vertexShader:'varying vec2 q;void main(){q=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader:'varying vec2 q;uniform float t,k;void main(){float u=q.x,n=sin(u*24.-t*7.)*.5+sin(u*43.-t*12.6+q.y)*.3+sin(u*11.-t*3.2)*.4,a=(1.-smoothstep(.3,1.,abs(q.y*2.-1.)))*smoothstep(-.4,.35,n+.45-u)*smoothstep(0.,.06,u)*(1.-smoothstep(.5,1.,u));if(a*k<.02)discard;gl_FragColor=vec4(.94,.99,.98,a*k);}'}));f.renderOrder=7;m.add(f);return m.userData.foam=f}
  function wake(m,v,dt){const f=(m.userData.foam||foamOf(m)).material.uniforms;f.t.value+=dt*v;f.k.value+=(Math.min(1,v/1.7)*.82-f.k.value)*(1-Math.exp(-4*dt));if(v<.4||dice()>v*16*dt)return;const a=m.rotation.y,s=dice()<.5?-1:1,b=1.1-dice()*.5;art.spark(m.position.x+S(a)*b+C(a)*s*.40,-.34,m.position.z+C(a)*b-S(a)*s*.40,dice()<.5?0xf2fbfa:0xbfe3e4,1,.8+v*.25,.085)}
  /* while the boat has her. Called instead of walking */
  function ride(dt){const q=rides;if(q.old)return;if(q.hop===undefined){const m=props.boat,p=m.position;you.set(p.x,p.y+.06,p.z);yaw=turn(yaw,q.face,1-Math.exp(-4*dt));return}
    q.hop+=dt;const u=Math.min(1,q.hop/.52),b=q.b;you.set(lerp(q.a.x,b.x,u),lerp(q.a.y,ground(b.x,b.z),u)+S(u*Math.PI)*.62,lerp(q.a.z,b.z,u));roll.rotation.x=0;yaw=turn(yaw,Math.atan2(b.x-q.a.x,b.z-q.a.z),1-Math.exp(-14*dt));if(u>=1){for(let i=0;i<5;i++)puff(you.x,you.z,S(i*1.26)*1.2,C(i*1.26)*1.2);vel.set(0,0,0);rides=null}}

  /* ---- something to aim at. For the spells these are devils, only that nobody is scared ---- */
  const aims=[];let drills=false;const used={};
  function pump(n,r,f,y,k){const m=art.prop(n),[x,z]=xz(r,f);m.position.set(x,y,z);m.rotation.y=r*3;m.scale.setScalar(k);scene.add(m);const d={prop:1,kind:'pumpkin',g:m,k:{n:'',h:(y+.27*k)/.55},r:.36*k,dead:0,stun:false,mad:true,fear:0,bye:0,slow:0,y,s:k,wob:0,r0:r,f0:f,at:{x,y,z}};aims.push(d);return d}
  function burst(d){if(d.dead)return;d.dead=1;d.g.visible=false;const p=d.g.position,y=p.y+.25*d.s;for(const[c,n]of[[0xf08a2a,9],[0xffb650,6],[0xf8e6b0,5],[0x7c9a4a,2]])art.spark(p.x,y,p.z,c,n,3.6*Math.sqrt(d.s),.095);for(let i=0;i<5;i++)puff(p.x,p.z,S(i*1.26)*1.8,C(i*1.26)*1.8);if(target===d)target=null}
  /* one of your spells got there. A Blast hits whatever is close by as well, a Hex only slows things down */
  function hit(d,kind){if(d.dead)return;used[kind]=true;if(kind==='hex'){d.slow=4;d.wob=1;float(d.at.x,d.at.z,d.k.h,'Slow','#9bea86');return}
    if(kind==='blast'){const p=d.at;for(let i=0;i<8;i++)puff(p.x,p.z,S(i*.785)*2.5,C(i*.785)*2.5);for(const o of aims)if(o!==d&&!o.dead&&gap(o.at,p)<1.8)burst(o)}burst(d)}
  /* the fence is in the way */
  function wall(p,r){const m=props.fence;if(!m||!m.visible)return;const x=p.x-m.position.x,z=p.z-m.position.z,a=x*RT.x+z*RT.z,b=x*F.x+z*F.z,w=r+.10;if(A(a)<1.95+r*.6&&A(b)<w){const k=(b<0?-w:w)-b;p.x+=F.x*k;p.z+=F.z*k}}
  let thrown=null;
  function toss(){const m=props.ball||(props.ball=art.prop('pumpkin'));if(!m.parent)scene.add(m);m.scale.setScalar(.62);m.visible=true;const h={slow:0,g:E.o.g};thrown={t:0,T:1.15,m,a:{x:E.x+S(E.yaw)*.3,y:E.o.g.position.y+1.5,z:E.z+C(E.yaw)*.3},b:{x:you.x,z:you.z},q:tele(h,'c',you.x,you.z,0,.95,0,1.15,.1),res:null}}

  /* ================= every step ================= */
  function step(dt){if(on)try{step_(dt)}catch(e){/* whatever went wrong in here, the game goes on */oops.push(String(e.stack||e));finish();if(!room&&art.waterAt(you.x,you.z)<.3&&!art.lift(you.x,you.z))goOut()}}
  function step_(dt){D=dt;if(sh&&((sh.t+=dt)>sh.T||TALK.talks()||trip||!sh.p.o))hush_();far(me_,you);
    if(E){if(!room!==!E.inside)E.o.g.visible=false;else if(room){E.o.g.visible=true;TOWN.one(E,dt)}}
    for(let i=mine.length;i--;){const h=mine[i];if(h.d&&(h.d.dead>0||h.gone&&unseen(h.d.g.position)))away(h);else if(h.d&&h.soft&&h.d.max>h.soft){h.d.hp=h.d.hp/h.d.max*h.soft;h.d.max=h.soft}}
    {const k=1-Math.exp(-3*dt),o=look&&look.o?look.o.g?look.o.g.position:look.o:null,/* the camera leans towards what you're aiming at by itself, that counts */l=o?gap(o,you):0,m=o?Math.min(Math.max(0,look.k-(target?.35*zoom:0)),(hold?14:4.6)/(l||1)):0;s.x+=((o?(o.x-you.x)*m:0)-s.x)*k;s.z+=((o?(o.z-you.z)*m:0)-s.z)*k;if(o&&look.k>.7)yaw=turn(yaw,Math.atan2(o.x-you.x,o.z-you.z),1-Math.exp(-5*dt))}
    if(E&&E.throws)E.throws=Math.max(0,E.throws-dt*2.2);
    if(props.boat&&props.boat.visible&&!rides)rock(props.boat,0);
    for(const d of aims){if(d.dead)continue;const m=d.g;d.wob*=Math.exp(-5*dt);d.slow=Math.max(0,d.slow-dt);
      if(d.rolls){d.t=(d.t||0)+dt*(d.slow>0?.4:1);const u=S(d.t*2.1)*1.5,a=-u/(.27*d.s);m.quaternion.setFromAxisAngle(F,a);const[x,z]=xz(d.r0+u,d.f0),h=.24*d.s;d.at.x=x;d.at.z=z;m.position.set(x+RT.x*S(a)*h*-1,d.y+h-C(a)*h+(d.hop||0),z+RT.z*S(a)*h*-1);}
      else m.rotation.z=S(now2*30)*.12*d.wob;if(d.slow>0&&dice()<9*dt)art.spark(d.at.x,d.y+.3,d.at.z,0x7fd36a,1,.7,.05)}
    if(thrown){const q=thrown,m=q.m;q.t+=dt;const u=Math.min(1,q.t/q.T);if(u<.62){const k=1-Math.exp(-9*dt);q.b.x+=(you.x-q.b.x)*k;q.b.z+=(you.z-q.b.z)*k;q.q.o.position.x=q.b.x;q.q.o.position.z=q.b.z}m.position.set(lerp(q.a.x,q.b.x,u),lerp(q.a.y,.55,u)+S(u*Math.PI)*1.5,lerp(q.a.z,q.b.z,u));m.rotation.x+=dt*7;
      if(u>=1){const near=gap(q.b,you)<1.25&&!dg,d={g:m,s:.62,dead:0,k:{h:1}};if(near&&me.ward>0){me.ward=0;q.res='ok';float(you.x,you.z,1.9,'Blocked','#7fd4ff')}else{q.res=near?'bonk':'miss';if(near){float(you.x,you.z,1.9,'Bonk!','#fff1d9');me.hit=.45}}burst(d);m.visible=false;thrown.over=1;last_=q.res;thrown=null}}
    /* somebody else had something to say in between: the hint comes back */
    if(tip_&&!TALK.on()&&!trip&&(sayT<=0||tipEl.classList.contains('gone')))say(tip_.text,1e9);
    /* she's off, and you're home */
    if(leaving&&!TALK.on()&&!trip){const f=leaving;leaving=null;travel(f)}
    wait-=dt;for(let i=0;i<4&&run&&wait<=0;i++){const r=run.next();if(r.done){run=null;break}if(!r.value){wait=0;break}wait=Math.max(0,wait)+r.value}}
  let last_=null;const oops=[];

  /* ================= the parts ================= */
  /* waits for you to get there. She tells you things on the way: [metres from the docks, what] */
  function*along(to,say=[],near=4.6,off_){E.face=null;E.to=null;E.road=to;const l=say.slice();let lost=0;for(;;){if(l.length&&me_.s>l[0][0]&&!sh)shout(E,l.shift()[1]);if(E.s>to-.4&&gap(you,E)<near||off_&&off_())break;
      /* you're off in the woods */
      if(gap(you,E)>15&&me_.s<E.s){if((lost+=D)>5&&!sh){lost=0;shout(E,'This way, dear!')}}else if(Math.hypot(vel.x,vel.z)<.3&&!TALK.on()){if((lost+=D)>7&&!sh){lost=-6;shout(E,'Are you coming, dear?')}}else lost=0;yield 0}E.road=null}
  const lights=()=>TRAIL.road(ROAD,-89.6,-88.6,'the coven');
  /* a jump into the middle of it: where you are, and where she is, metres from the docks */
  function stand(a,b){const p=on_(a),q=on_(b),n=on_(a+1);goOut(p.x,p.z,way(p,n));put(q.x,q.z,way(q,p));E.s=b;me_.s=a;lights();luggage()}
  function luggage(){prop('trunk','trunk',53.3,-129.6,.35,0);boat(LAND.x,LAND.z,NOSE+Math.PI)}
  /* she comes over to you, a little to the side */
  const come=(r,f,v=2.4)=>{const p={x:you.x+RT.x*r+F.x*f,z:you.z+RT.z*r+F.z*f};solid(p,.35);E.road=null;E.face=null;E.to={x:p.x,z:p.z,v}};
  /* a spot just off the screen, that somebody can come from */
  function off(r,f){for(let l=6;l<26;l+=1)for(const a of[2.6,.5,2.2,.9,3.6,-.4]){const p=at(r+C(a)*l,f+S(a)*l),t={x:p.x,z:p.z};solid(t,.5);if(gap(t,p)<.03&&unseen(p))return[r+C(a)*l,f+S(a)*l]}return[r-3,f+16]}
  const K=()=>WILD.POSE.imp,DO=()=>WILD.do;

  /* Fangs waits for you to come closer. If you walk off it comes along, it has all day */
  function*fond(d){const m=d.mind,p=d.g.position;WILD.peek(d,you,1e9);for(let t=0;;t+=m.dt){const q=gap(p,you);if(q>2.3){WILD.pose(d,null);DO().send(d,you.x,you.z,q>5?4.2:q>3.2?2.8:1.7,1.7)}else{m.go=null;m.aim=way(p,you);WILD.pose(d,t%4.4<2.4?K().wag:K().beg)}yield 0}}
  /* and then it jumps at you, over and over, until you've rolled out of the way */
  let caught=0,dodged=false;
  function*tease(d){const m=d.mind,p=d.g.position;WILD.peek(d,you,1e9);for(let n=0;;n++){let b=null,bs=-1e9;
      for(let i=0;i<16;i++){const a=dice()*6.283,l=3.3+dice()*.6,x=you.x+S(a)*l,z=you.z+C(a)*l,[X,Y]=onScreen(x,.6,z),t={x,z};solid(t,.5);if(gap(t,{x,z})>.03||X<46||X>cw-46||Y<150||Y>ch-240)continue;const v=dice()-gap(p,{x,z})*.2;if(v>bs){bs=v;b={x,z}}}
      if(b){WILD.pose(d,null,.15);yield*DO().go(d,b.x,b.z,3.7,.35,2.4)}
      m.go=null;m.aim=way(p,you);WILD.pose(d,K().crouch,.18);yield n?.35:.6;while(gap(p,you)>5.4||me.down||trip){m.aim=way(p,you);if(gap(p,you)>5.4)DO().send(d,you.x,you.z,4,3.6);yield 0}m.go=null;
      /* red, and then it comes. Until shortly before that it keeps turning with you, like all of them do */
      const w=n?1.3:1.8,l=Math.min(5,gap(p,you)+1.1),r0=rolls;let a=d.yaw=way(p,you);const q=tele(d,'r',p.x,p.z,a,1.1,l+d.r,w,.12);for(let t=0;t<w;t+=m.dt){if(t<w-.55){a=way(p,you);d.yaw=m.aim=a;q.o.rotation.y=a}yield 0}
      let got=false;WILD.pose(d,null,.08);DO().jump(d,p.x+S(a)*l,p.z+C(a)*l,.52,.30,{face:a});while(m.leap){if(!got&&!dg&&gap(p,you)<d.r+.5)got=true;yield 0}
      if(got){caught++;float(you.x,you.z,1.95,'Boop!','#ffd98a');WILD.mark(d,'heart');me.hit=.3}else{float(p.x,p.z,1.4,'Missed!','#fff1d9');if(rolls>r0){dodged=true;m.aim=way(p,you);WILD.mark(d,'heart');WILD.pose(d,K().wag,.2);yield 1e9}}
      m.aim=way(p,you);WILD.pose(d,K().wag,.2);yield .8}}
  /* and off it goes */
  function*bye_(d,h){const m=d.mind,p=d.g.position;WILD.mark(d,'heart');WILD.pose(d,K().bow,.2);yield 1;WILD.pose(d,null);const a=way(you,p);yield*DO().go(d,p.x+S(a)*2+F.x*24,p.z+C(a)*2+F.z*24,3.9,.6,9);h.gone=1;yield 1e9}

  const PARTS=[
    /* 0: the boat brings you in, and she's already waiting */
    function*(){const a=at(57.2,-158),b=LAND,T=7.2,dir=way(a,b);goOut(a.x,a.z,dir);TRAIL.clear();pr(51.85,-131.1,YAW-.1);prop('trunk','trunk',53.3,-129.6,.35,0);const m=boat(a.x,a.z,dir);rides={y:WATER,face:dir};hold=true;let v=0;
      for(let t=0,said=0;t<T;t+=D){const u=t/T,k=1-(1-u)*(1-u)*(1+.35*u),o=m.position,x=lerp(a.x,b.x,k),z=lerp(a.z,b.z,k);v=D>0?Math.hypot(x-o.x,z-o.z)/D:0;o.x=x;o.z=z;rock(m,v);wake(m,v,D);if(t>4.3&&!said){said=1;E.wave=1.5;shout(E,'There you are!',2.6)}if(t>5.9&&said<2){said=2;E.wave=1.5}yield 0}
      rides.a={x:you.x,y:you.y,z:you.z};rides.b=at(52.4,-138.9);rides.hop=0;while(rides)yield 0;hold=false},
    /* 1: up the dock to her. She gives you her map */
    function*(){if(fresh){const p=at(52.4,-138.9);goOut(p.x,p.z,YAW+Math.PI);pr(51.85,-131.1,YAW-.1);luggage()}
      give('stick');yield .25;hint('Drag to walk',SHOW.drag);let l=0;while(l<1.8){l+=Math.hypot(vel.x,vel.z)*D;yield 0}done();while(gap(you,E)>3.3)yield 0;
      let took=false;const take=[['This is my map. I’ve marked the coven. The rest is more fun if you find it yourself.','calm',[answer('Take the map',()=>{took=true})]]];
      yield*chat([['There you are! So you’re the new apothecary.','happy'],['I’ve done this for forty years. Now I’d like to look at something other than pumpkins.'],['But first I’ll walk you home. Or do you know your way around here?','calm',[['Show me around',()=>{show_('map');return take}],['I know my way around',()=>[...quit().map(([t,m,c])=>[t,m,[c[0],['No, show me',()=>{show_('map');return take}]]])]]]]]);
      if(!on)return;show_(null);const p=E.hand.getWorldPosition(new THREE.Vector3());art.spark(p.x,p.y,p.z,0xffe2a0,8,2,.06);give('map');lights();yield .5},
    /* 2: the way home. She's faster than she looks */
    function*(){if(fresh)stand(3,7);give('stick','map');lights();shout(E,'Follow the lights. Or me, I’m the one with the better hat.');E.road=FANGS;while(me_.s<13)yield 0;while(sh&&sh.t<sh.T*.7)yield 0;
      give('stam');shout(E,'Keep up, dear! I’m only seventy-nine!');hint('Push past the edge to run',SHOW.run);let t=0;while(t<.8){if(running)t+=D;yield 0}done();yield .5;shout(E,'There you go!')},
    /* 3: somebody wants to play */
    function*(){give('stick','map','stam');if(fresh)stand(FANGS-12,FANGS-8);yield*along(FANGS,[],6);const q=on_(FANGS),r=RT.x*q.x+RT.z*q.z,f=F.x*q.x+F.z*q.z,h=guest('imp',...off(r,f)),d=h.d;WILD.start(d,fond(d),4);WILD.mark(d,'!');shout(E,'Oh, look who’s here!');for(let t=0;t<6&&gap(d.g.position,you)>3;t+=D)yield 0;
      {const o=d.g.position;come((o.x-you.x)*RT.x+(o.z-you.z)*RT.z>0?-2.4:2.4,1.4)}yield .5;shout(E,'Everybody runs from those teeth. You don’t have to. Go on, tap it.',4.5);hint('Tap it for a hug',SHOW.tap(()=>({...d.g.position,h:1.1}),()=>[[d,()=>HUG.ask(d,'wild')]]));
      while(!(emb&&emb.o===d))yield 0;done();while(emb)yield 0;WILD.start(d,fond(d),4);yield .9;
      shout(E,'And now it wants to play. Red means move!',3.4);dodged=false;WILD.start(d,tease(d),4);while(!teles.some(q=>q.d===d))yield 0;hint('Red means move. Flick to roll!',SHOW.flick);let said=false;
      while(!dodged){if(caught>1&&!said&&!sh){said=true;shout(E,'Not with your legs, dear. Roll! Flick the stick.')}yield 0}done();yield .5;shout(E,'It could do that all day.');yield 1.6;WILD.start(d,bye_(d,h),4);yield 1.2},
    /* 4: four spells, one at a time */
    function*(){give('stick','map','stam');if(fresh)stand(PUMPS-14,PUMPS-10);const q=on_(PUMPS),r=RT.x*q.x+RT.z*q.z+.9,f=F.x*q.x+F.z*q.z,fy=f+4.9;prop('fence','fence',r,fy,YAW);for(const d of aims)scene.remove(d.g);aims.length=0;for(const a of[-1.55,1.55])pump('pumpkin',r+a,fy,.75,.72);
      yield*along(PUMPS,[[FANGS+3,'They’re not bad, you know. People are afraid of teeth, so there are teeth.'],[FANGS+22,'Somebody has to be nice to them. That’s the job.']],3.4);
      look={o:at(r-.4,f+3.2),k:.55};E.to={...at(r-2.95,fy+.15),v:3,a:YAW+.12};shout(E,'Now, magic. I’ve put up something to aim at. Don’t tell the farmer.',3);drills=true;yield 1.6;
      const left=()=>aims.filter(d=>!d.dead),on1=()=>!!target&&!!target.prop&&!target.dead,up_=(l,k=.72,y=.75)=>l.map(a=>{const d=pump('pumpkin',r+a,fy,y,k);for(let i=0;i<6;i++)puff(d.at.x,d.at.z,S(i)*1.4,C(i)*1.4);return d});
      /* off for a walk? She calls you, and the hand shows which way */
      let out_=false;const astray=()=>{const q=gap(you,E),v=q>(out_?8.5:11.5);if(v&&!out_){hint('Back to the pumpkins!',SHOW.drag);if(!sh)shout(E,'Over here, dear!',2.4)}return out_=v};
      /* first you lock on, then you cast: the hint is about whichever comes next, and a spell isn't there before there's something to cast it at. If they're all gone and it wasn't with that spell, there are some more */
      const drill=function*(i,first,then,over,more,nag){let was=null,t=0;while(!over()){me.mp=Math.min(100,me.mp+7*D);if(astray()){was=null;yield 0;continue}if(!left().length){done();was=null;yield .7;more();yield .25;continue}const a=on1();
          if(a!==was){was=a;if(a){give('mana','s'+i);hint(then,SHOW.swipe(i))}else hint(first(),SHOW.tap(()=>{const d=left().pop();return d&&{...d.at,h:.49*d.s}}))}if(nag&&!a&&(t+=D)>1.6&&!sh){shout(E,nag,3);nag=null}yield 0}done()};
      yield*drill(0,()=>left().length>1?'Tap a pumpkin to lock on':'Tap the other one','Swipe up for a Bolt',()=>!left().length,null,'Pick one first. Magic goes where you look.');yield .7;
      /* side by side */
      const row=()=>up_([-.60,0,.60]);row();used.blast=false;shout(E,'Three of them, nice and close. One Blast will do.',3);yield .5;yield*drill(1,()=>'Tap one of them','Swipe right for a Blast. It hits everything close by',()=>used.blast,row);yield .9;
      /* this one won't sit still */
      let w;const roll_=()=>{w=up_([0],.86,.60)[0];w.rolls=1};roll_();used.hex=false;shout(E,'That one won’t sit still.',2.6);yield .5;yield*drill(3,()=>'Tap it to lock on','Swipe left for a Hex. It slows things down',()=>used.hex,roll_);
      yield*drill(0,()=>'Tap it to lock on','Now a Bolt',()=>w.dead);drills=false;yield .9;
      /* and now she throws them */
      give('s2');shout(E,'And now I throw them at you.',2.6);E.face=null;hint('Swipe down for a Ward',SHOW.swipe(2));last_=null;let calm_=2.6,went=false;while(last_!=='ok'){me.mp=Math.min(100,me.mp+7*D);if(!thrown&&astray()){went=true;yield 0;continue}if(went){went=false;hint('Swipe down for a Ward',SHOW.swipe(2))}if(!thrown){calm_-=D;if((me.ward>.9||calm_<=0)&&gap(you,E)<12&&!dg){last_=null;E.throws=1;toss();calm_=3.4}}if(last_==='miss'&&!sh){last_=null;shout(E,'Stand still, dear. It’s for practice.')}yield 0}done();yield .6;look=null;shout(E,'You’re better at this than I was.');yield 1.9},
    /* 5: what are you afraid of */
    function*(){give('stick','map','stam','mana','s0','s1','s2','s3');if(fresh)stand(PUMPS-2,PUMPS+1);let k=null;const pick=(n,...l)=>()=>{k=n;return[...l,['Good to know.','happy']]};
      yield*chat([['One more thing, before we cross the bridge.'],['Everybody is afraid of something. What about you?','calm',[['Sharp teeth',pick('imp',['Teeth! Very sensible.','happy'])],['Fire',pick('fire',['Fire. You’ll get along with the baker.'])],['The dark',pick('dark',['The dark. Me too, until I was sixty.'])]]]]);if(!on)return;sv.first=k||'dark'},
    /* 6: and there it is */
    function*(){give('stick','map','stam','mana','s0','s1','s2','s3');if(fresh)stand(BRIDGE-14,BRIDGE-10);const k=sv.first||'dark';
      if(!owns(k)){const h=guest(k,-49.6,-89.6,true);h.soft=k==='imp'?130:150;h.d.easy=true;const d=()=>h.d;let ready=false;h.wakes=()=>ready?30:0;
        /* some don't wait for an explanation */
        const busy_=()=>!h.d||h.d.mad||h.d.stun||h.d.vow>0||owns(k);yield*along(BRIDGE,[],5,busy_);if(!busy_()){shout(E,'Ah.',1.6);E.face=way(E,{x:h.x,z:h.z});E.points=true;yield*see(h.d,2.5,.86);E.points=false;E.face=null;
        yield*chat([['And there it is.','calm'],...(k==='imp'?[['The same teeth that jumped at you for fun a minute ago.']]:[]),['See the smoke? That’s fear. It drifts out of the village, and something out here soaks it up. Only witches can see it.'],['This one has had too much. It isn’t angry. It’s scared out of its mind.','scared'],['Wear it out, and then we help it.','calm',[answer('I’m ready')]]],busy_)}if(!on)return;
        give('heart');ready=true;{const o=on_(BRIDGE-7);E.to={x:o.x+F.x*1.4,z:o.z+F.z*1.4,v:3}}
        /* it has seen you, too */
        if(!busy_()){shout(E,'Here it comes!',1.8);look={o:h.d,k:.45}}let red=false,low=false,st=0,hug=false,told_=false,seen_=0,ago=0;
        while(!owns(k)){const e=h.d;if(!e)break;/* it doesn't start anything before you've seen it, and had a moment to look at it */if(!told_&&e.mad&&!e.run&&(seen_+=D)<9)e.wait=Math.max(e.wait,.25);if(st===0&&!told_&&e.mad){const[X,Y]=onScreen(e.g.position.x,.8,e.g.position.z);if(X>24&&X<cw-24&&Y>80&&Y<ch-80){told_=true;ago=1.1;if(!e.run)e.wait=2.6}}if(st===0&&ago>0&&(ago-=D)<=0)hint('Tap it to lock on',SHOW.tap(()=>h.d&&{...h.d.g.position,h:h.d.k.h},()=>h.d&&!h.d.stun?[[h.d,()=>{target=h.d}]]:[]));if(st===0&&(target===e||e.hp<e.max)){st=1;done();look=null}
          if(e.mad&&!e.stun){if(!red&&!sh&&teles.some(q=>q.d===e)){red=true;shout(E,'Red! Roll!',1.8)}if(!low&&!sh&&me.hp<55){low=true;shout(E,'Swipe down when it gets close!',2.8)}if(st===2){st=1;done();look=null}}
          if(e.stun&&!e.bye&&!e.vow&&st<2){st=2;look={o:e,k:.45};shout(E,'That’s enough. Look, it can hardly stand.',3);hint('Draw a circle around it',SHOW.circle(()=>h.d&&h.d.stun&&!h.d.vow?h.d:null))}
          if(e.vow&&st<3){st=3;done();look=null}if(st===3&&!hug&&HUG.on()){hug=true;shout(E,'See? It was only scared.',2.8)}
          /* you went away, and it went back to its bridge */
          if(st===1&&!e.mad&&!e.stun&&gap(you,h)>17&&!sh){shout(E,'Don’t leave it like that, dear!',2.4);yield .6}yield 0}
        done();look=null;yield 1.2;while(sayT>.6&&!trip)yield 0}},
    /* 7: over the bridge and home */
    function*(){give('stick','map','stam','mana','s0','s1','s2','s3','heart');if(fresh)stand(BRIDGE+12,BRIDGE+16);E.points=false;yield*along(DOOR-3,[[BRIDGE+8,'The new priest calls that devil magic. I call it a hug.']],4);E.to={...at(-88.0,-90.1),a:null};show_('key');
      yield*chat([['Here we are. Forty years, and I never once locked it.','happy'],['Take the key anyway. It’s a nice key.','calm',[answer('Take the key')]]]);if(!on)return;yield 0},
    /* 8: the coven is yours */
    function*(){give('stick','map','stam','mana','s0','s1','s2','s3','heart');let dark=true;const f=()=>{goHome(.4,2.2,0,YAW+.9);TRAIL.clear();put(1.55,1.62,YAW-.5);show_(null);dark=false};if(fresh)f();else travel(f);while(dark||trip)yield 0;yield .3;
      const k=pet?pet.kind:null,n=k&&pet.k.n;yield*chat([['The pot, the books, the cat. All yours now. The cat sees it the other way round.','happy',[['Thank you',()=>[['And this is your grimoire. Everybody you take home gets a page in it.','calm',k?null:[answer('I’ll take care of it')]],...(k?[[n+' can sleep here for now. The village still has to get used to you.','calm',[['Sleep well',()=>{summon(null);return null}]]]]:[])]]]]]);if(!on)return;
      if(pet)summon(null);give('book');yield .5;hint('Open your grimoire',press(()=>book.hidden?mid('bookb'):null));while(book.hidden)yield 0;done();while(!book.hidden)yield 0;yield .4;shout(E,'Call it from there whenever you need it.',3);yield 2.2;
      while(sh)yield 0;shout(E,'Now the village. They’ll want to have a look at you.',3.4);yield 1.6;
      const spot=()=>{const r=$('land').getBoundingClientRect();const q=$('sheet').getBoundingClientRect();/* while it's still unrolling there's nothing to point at */if(q.height<150)return null;return[r.left+CHART.X(2)/CHART.W*r.width,lim(r.top+CHART.Y(-3)/CHART.H*r.height,q.top+24,q.bottom-30)]},/* or you just go there */ok=()=>TRAIL.mark&&Math.hypot(TRAIL.mark.r,TRAIL.mark.f+4)<46||!room&&gap(you,at(0,-8))<75;
      hint('Open the map and tap the village',press(()=>chart.hidden?mid('mapb'):spot()));while(!ok())yield 0;done();while(!chart.hidden)yield 0;hint('Follow the lights. The front door is down the curved stairs');shout(E,'You go ahead. I’m right behind you.',3);while(room)yield 0;done()},
    /* 9: she introduces you */
    function*(){give(...ALL);gather();const front=()=>{const p=at(-.1,-9.4);put(p.x,p.z,YAW)};if(fresh){goOut();TRAIL.set(0,-11,'the village')}front();while(gap(you,E)>13)yield 0;TRAIL.clear();E.wave=1.5;shout(E,'There you are! What took you so long?',2.6);while(gap(you,E)>3.6)yield 0;
      yield*chat([['Everybody, this is your new apothecary!','happy'],['Be nice to her. She knows what goes into your cough syrup.','happy']]);if(!on)return;
      const say1=(k,t,T)=>{const p=TOWN.folk.find(p=>p.kind===k);p.wave=1.5;shout(p,t,T)};for(const k of['baker','girl','seamstress'])TOWN.folk.find(p=>p.kind===k).wave=1.5;yield .2;say1('innkeeper','Welcome, love!',1.9);yield 2;say1('farmer','Has anybody seen my pumpkins?',2.4);yield 2.4;
      talked=null;hint('Tap somebody to talk to them',SHOW.tap(()=>{let b=null,bd=9;for(const p of TOWN.folk){if(p===E||!p.o)continue;const q=gap(p,you);if(q<bd){bd=q;b=p}}return b&&{x:b.x,y:0,z:b.z,h:b.o.tall}},()=>TOWN.folk.filter(p=>p!==E&&p.o&&gap(p,you)<9).map(p=>[p.o,()=>TALK.ask(p)])));
      while(!talked)yield 0;done();while(TALK.on())yield 0;yield .7},
    /* 10: the priest is new here, too */
    function*(){give(...ALL);if(fresh){gather();const a=at(-1.5,-10.4),b=at(-.1,-9.4);goOut(a.x,a.z,YAW+2.6);put(b.x,b.z,YAW)}const p=TOWN.folk.find(p=>p.kind==='priest');
      shout(E,'And that over there is the priest.',2.6);yield 1;look={o:p,k:.92};hold=true;yield 1.5;shout(p,'Devils! In our woods! In our cellars!',2.6);yield 2.7;shout(p,'Fear God, and nothing else!',2.2);yield 2.3;look=null;hold=false;yield .6;
      let walk=false;yield*chat([['He’s new here, too. Before he came, nobody called them devils. They called them “What was THAT?”'],['Now everybody is twice as scared. And you’ve seen where that goes.'],['Well. That’s all I know. Will you walk me to my boat?','calm',[answer('Of course',()=>{walk=true})]]]);if(!on)return},
    /* 11: and off she goes */
    function*(){give(...ALL);const p=at(52.4,-138.7),a=at(53.35,-142.5),b=at(50.6,-166),dir=way(a,b);let dark=true;const m=()=>props.boat,tow=()=>{const o=m().position,w=m().rotation.y;rides.y=o.y;E.x=o.x-S(w)*.05;E.z=o.z-C(w)*.05;/* you want to see her face, too */E.face=YAW-.80;const t=props.trunk;t.position.set(o.x+S(w)*.85,o.y+.10,o.z+C(w)*.85);t.rotation.y=w+Math.PI/2};
      const f=()=>{leave();goOut(p.x,p.z,way(p,a));has.clear();dress();put(a.x,a.z,YAW-.80);const m=boat(a.x,a.z,dir),t=prop('trunk','trunk',0,0);rides={old:1,y:WATER};t.scale.setScalar(.62);dark=false;tow()};hold=true;if(fresh)f();else travel(f);
      let v=0;const drift=function*(T,go){for(let t=0;t<T;t+=D){if(go){v=Math.min(2.3,v+.55*D);const o=m().position;o.x+=S(dir)*v*D;o.z+=C(dir)*v*D;wake(m(),v,D)}rock(m(),v);tow();if(go&&E.wave<=0&&t>1.6)E.wave=1.5;arms=go&&t>2?1:0;yield 0}};
      while(dark||trip){if(!dark){rock(m(),0);tow()}yield 0}yield*drift(.5);shout(E,'Forty years, and I still don’t know what the cat is called.',3.6);yield*drift(3.7);look={o:E,k:.5};shout(E,'Listen to them. They’ll always tell you what it is.',4.2);yield*drift(7.6,true);
      dark=true;travel(()=>{finish();const q=at(.4,-13.3);goOut(q.x,q.z,YAW+Math.PI);const w=TOWN.folk.find(p=>p.kind==='seamstress'),s=w.day[0];if(!sv.mill)Object.assign(w,{n:0,x:s.x,z:s.z,yaw:s.at,path:null,act:s.act,t:40,since:0});dark=false});while(dark)yield 0}];

  /* everybody comes to the square to have a look at you, and the others listen to the priest */
  const PLACE={baker:[-2.95,-7.7,'sell'],innkeeper:[-1.55,-6.5,'chat'],farmer:[-.1,-6.3,'look'],seamstress:[1.15,-6.9,'look'],girl:[1.62,-8.35,'hop'],priest:[6.4,-.4,'preach'],shepherd:[4.4,-2.5,'look'],woodcutter:[5.9,-3.1,'look'],digger:[4.2,-.6,'look']};
  function gather(){const c=at(-1.2,-10.6),q=at(6.4,-.4),l=at(4.7,-2.1);for(const p of TOWN.folk){const o=PLACE[p.kind];if(!o)continue;const[x,z]=xz(o[0],o[1]);TOWN.send(p,x,z,way({x,z},p.kind==='priest'?l:/shepherd|woodcutter|digger/.test(p.kind)?q:c),o[2])}}
  const leave=()=>{for(const p of TOWN.folk)if(p.far)TOWN.back(p)};

  function*play(k){for(;on&&k<PARTS.length;k++){part=k;sv.tut=k;keep();yield*PARTS[k]();fresh=false}}
  /* it's over: everything is there, and she isn't */
  function finish(){if(!on)return;on=false;run=leaving=null;sv.tut=99;keep();hold=false;rides=null;look=null;arms=0;drills=false;thrown=null;lines=null;tip_=null;sayT=0;tipEl.classList.add('gone');tipEl.classList.remove('high');hush_();showPoke(false);dress();
    for(const h of[...mine])away(h);for(const d of aims)scene.remove(d.g);aims.length=0;for(const k in props)drop(k);if(target&&target.prop)target=null;clear(false);leave();const i=TOWN.folk.indexOf(E);if(i>=0)TOWN.folk.splice(i,1);if(E){scene.remove(E.o.g);E=null}if(TRAIL.mark)TRAIL.clear();told=part>5?7:part>3?1:0;fearT=0}
  /* she knows her way around */
  function skip(){const f=()=>{finish();goHome();say('Welcome home. Take the curved stairs down, and the front door is on your left.',7)};if(on){run=null;done();leaving=f}}
  function begin(k){on=true;told=15;tipHide=1;/* it's quiet out there for now */for(const q in berserk){if(berserk[q])berserk[q].g.fear=null;berserk[q]=null}chartFear();fresh=k>0;has.clear();dress();clear(true);old();$('tip').classList.add('gone');sayT=0;run=play(k);wait=0;step(1/60);trip={t:.27,f:null};tripStep(0)}
  return{s,no,step,draw,ride,wall,hit,say:say_,skip,oops,begin,
    get on(){return on},get holds(){return hold||!!rides},get rides(){return!!rides&&!rides.old},get part(){return part},get run(){return run},has,PARTS,get old(){return E},get mine(){return mine},get aims(){return aims},props,me:me_,
    /* with the first picture. Nothing in the grimoire, nothing done yet: then it starts here */
    boot(){if(sv.tut<99&&!on)begin(Math.min(sv.tut,PARTS.length-1))},
    /* somebody jumps somewhere else, for testing */
    stop:finish,
    /* nobody goes in before she has given you the key */
    locked(){if(!on||part>7)return false;if(part<7&&!sh&&E)say('It’s still her house. Better wait for her.',2.6);return true},
    /* a tap goes to what the hint is about first, even if somebody else stands right behind it, and it doesn't have to be a perfect one */
    tap(x,y){if(!on)return false;const near=(l,m)=>{let b=null,bd=m;for(const[p,h,f]of l){const[a,c]=onScreen(p.x,p.y+h,p.z),q=Math.hypot(x-a,y-c);if(q<bd){bd=q;b=f}}return b},g=tip_&&tip_.g&&tip_.g.who;
      const f=g&&near(g().map(([o,f])=>[o.g.position,o.k.h*o.g.scale.x*.5,f]),90)||near(aims.filter(d=>!d.dead).map(d=>[d.at,.27*d.s,()=>{target=d}]),52);if(!f)return false;HUG.stop();f();return true},
    /* in practice you lock on before you cast */
    bare(i){if(!on||!drills)return false;me.bad[i]=.35;float(you.x,you.z,1.9,'Tap one first','#fff1d9');return true},
    /* on a small phone the worn-out devil is often right above the thumbstick. A finger next to it draws, unless it's on the stick itself */
    draws(x,y){const d=on&&tip_&&tip_.g&&tip_.g.ring&&riteAt(x,y);if(!d)return false;const q=riteSpot(d);return Math.hypot(x-q.x,y-q.y)<q.R+60&&Math.hypot(x-cx,y-cy)>T.R*1.15},
    /* she's the one who wants to talk: then your thumb doesn't end it before it has begun */
    keeps(p){return on&&p===E&&!!lines},
    rolled(){if(on)rolls++},talk(p){if(on&&p!==E)talked=p},
    /* nobody is hurt much in here, and nobody goes home beaten */
    get soft(){return on?.5:1},
    down(){if(!on)return false;shout(E||{o:null},'Up you get. That happens to all of us.',3);return true},
    up(){if(!on)return false;me.down=0;me.hp=me.mp=100;me.cd.fill(0);me.ward=0;me.inv=2.2;st.v=100;return true},
    wakes(d){if(on)for(const h of mine)if(h.d===d&&h.wakes)return h.wakes();return-1},
    wave(dt){if(arms>0){const a=hero.arms[0],k=1-Math.exp(-9*dt);a.rotation.x+=(-.4-a.rotation.x)*k*3;a.rotation.z=lerp(a.rotation.z,-2.05-.45*S(now2*9),Math.min(1,k*5));hero.mood='happy'}}}})();
