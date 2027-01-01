
    /* ================= Part 4: the last night =================
       One evening, from the last bell to the morning. It only starts when she goes to the church.
       'lastBell': he rings it for the last time. 'last': everybody has heard him, and it's dark. 'girlIn': the little girl is with her mother. 'steps': all of them are at the door.
       'stood': now they all know what she is. 'heard': he has said it, through the door. 'opened': he has opened it. 'lost': he's gone. 'small': it's over.
       Everybody in here is only there for this night (hire). The ones from the village stay away */
    const NIGHT_=()=>sv.ch===11&&did('last')&&!did('small'),ALL_=['baker','shepherd','innkeeper','girl','woodcutter','seamstress','farmer','hunter','digger'];
    const HORDE=[],mob_=(kind,r,f,o={})=>{const h=devil(kind,r,f,{fear:1,hp:o.hp||0,wakes:o.wakes===undefined?12:o.wakes});h.keeps_=true;HORDE.push(h);return h};
    /* nobody moves for a moment: as long as one of them is after her no scene can begin. And on it goes */
    const halts_=(l=HORDE)=>{for(const h of l)if(alive(h)&&wild(h)){const d=h.d;if(h.sees!==0)h.was_=h.sees;d.mad=false;d.run=null;d.wind=0;d.dash=d.rush=null;d.later.length=0;clearOf(d);unhop(d);h.sees=0}},goes_on=(l=HORDE)=>{for(const h of l)if(wild(h)){h.sees=h.was_;h.d.wait=.9}};
    const noHorde=()=>{for(const h of HORDE)drop_h(h);HORDE.length=0};
    /* who is there, by what they do in the village */
    const M4={};const who4=k=>M4[k]&&cast.includes(M4[k])?M4[k]:null;
    const RAKE_=(p,up)=>{const m=STAGE().rake();p.o.arms[1].add(m);m.position.set(.02,-.36,.05);m.rotation.set(1.3,0,0);p.tool=m;p.hold_=up},SPEAR_=p=>{const m=did('spear')?STAGE().spear():STAGE().fork();p.o.arms[1].add(m);m.position.set(.02,did('spear')?-1.15:-.42,.10);m.rotation.set(.16,0,0);p.tool=m};
    /* hands: a few things everybody does tonight. h: how much of it. fists: against the door, ears: over the ears, up: both arms, arm: what she or he holds goes up */
    const HANDS4=p=>{const w0=p.wear;p.h={fists:0,ears:0,up:0,arm:0,run:0,bow:0,low:0};const k={...p.h},i=cast.length;p.wear=W=>{w0&&w0(W);for(const n in k)k[n]+=(p.h[n]-k[n])*(1-Math.exp(-8*(D||.016)));const s=now2*9+i*1.7;
      if(k.fists>.01){W.rx=lerp(W.rx,-1.95-.42*Math.max(0,S(s)),k.fists);W.lx=lerp(W.lx,-1.95-.42*Math.max(0,S(s+2.6)),k.fists);W.ux+=.10*k.fists}
      if(k.ears>.01){W.rx=lerp(W.rx,-2.42,k.ears);W.lx=lerp(W.lx,-2.42,k.ears);W.lz=lerp(W.lz,-.30,k.ears);W.hx=lerp(W.hx,.42,k.ears);W.ux+=.10*k.ears;/* around that big collar of his */if(p.kind==='priest'){W.rx=lerp(W.rx,-2.72,k.ears);W.lx=lerp(W.lx,-2.72,k.ears);W.lz=-.52*k.ears;p.o.arms[1].rotation.z=.52*k.ears}}
      if(k.run>.01){W.ux+=.14*k.run;W.rx=lerp(W.rx,-1.5-.35*S(now2*17+i),k.run*.8);W.lx=lerp(W.lx,-1.5+.35*S(now2*17+i),k.run*.8)}
      if(k.arm>.01)W.rx=lerp(W.rx,-1.75,k.arm);if(k.up>.01){W.rx=lerp(W.rx,-2.5,k.up);W.lx=lerp(W.lx,-2.5,k.up)}if(k.bow>.01){W.ux+=.55*k.bow;W.rx=lerp(W.rx,-1.0,k.bow)}if(k.low>.01){W.hx+=.42*k.low;W.ux+=.08*k.low}if(p.arm_)W.mood=p.arm_}};
    const comes4=(k,q,a=0,mood='scared')=>{if(who4(k))return M4[k];const p=hire(k,...RF(q),a,mood,'free');M4[k]=p;p.face=p.yaw;p.still=true;if(k==='girl')STAGE().nolamp(p);HANDS4(p);if(k==='farmer')RAKE_(p);if(k==='hunter')SPEAR_(p);return p};
    /* where they stand. At the door, and later on both sides of it, so that there's a way through the middle */
    const AT_IT={woodcutter:[1.00,5.42],seamstress:[1.72,5.52],baker:[.36,5.58],shepherd:[2.36,5.86],hunter:[-.28,6.02],digger:[2.90,6.62],farmer:[.88,6.52],innkeeper:[-.95,6.86],girl:[-.36,7.05]},
      ASIDE4={woodcutter:[-1.15,5.75],baker:[-2.10,6.05],hunter:[-1.65,7.05],farmer:[-.55,7.75],innkeeper:[3.15,7.60],girl:[2.72,8.05],seamstress:[3.55,6.55],shepherd:[4.45,6.20],digger:[4.95,7.35]},
      FRONT_=STEP_(.9,11.2),DOOR_Y=()=>ground(DOOR_O.x,DOOR_O.z);
    const settle4=(at_=AT_IT,toDoor=true)=>{for(const k of ALL_){const q=STEP_(...at_[k]),p=comes4(k,q);p.to=p.then=null;p.x=q.x;p.z=q.z;p.v=0;p.still=true;p.h.run=0;p.h.ears=0;p.face=p.yaw=toDoor?way(q,STEP_(1.2,4.6)):way(q,FRONT_);p.o.g.position.set(q.x,ground(q.x,q.z),q.z);p.o.g.visible=true}},
      step4=(k,u,v,V=1.6,to=null)=>{const p=M4[k],q=STEP_(u,v);p.still=false;p.to={x:q.x,z:q.z,v:V,a:to?way(q,to):undefined};return p},
      see4=(p,k=.3)=>{p.face=way(p,you)+wrap(YAW-way(p,you))*k;return p.face};
    /* close to somebody, and a talk */
    const on4=(p,k=.46,v=2,o={})=>SCENE.shot({x:p.x,z:p.z,y:ground(p.x,p.z)+.95,k:cw<ch?k:k*.86,v,...o}),wide4=(k=1,v=1.5,u=1.1,w=9.2,y=.7)=>SCENE.shot({...STEP_(u,w),y,k:(cw<ch?1.12:.86)*k,v});
    /* he has nailed boards over the round window */let nailed=null;const boardStep=()=>{const on=sv.ch===11&&did('lastBell')&&!did('burst')&&!room&&gap(you,DOOR_C)<60;if(on&&!nailed)nailed=STAGE().batch(()=>STAGE().boards(0));else if(!on&&nailed&&(room||sv.ch!==11||did('burst')||gap(you,DOOR_C)>70)){nailed.drop();nailed=null}};
    const gloom=v=>{$('gloom').style.opacity=v};
    /* the village can be heard from here: wood, glass, somebody far away. n: how much of it */
    /* where she comes running from: the lower end of the main street */const START4=()=>{const q=at(-1.4,-36.5);goOut(q.x,q.z,way(q,at(0,-20)))};
    let din_=0,dinT=0;function dinStep(){if(!din_||(dinT-=D)>0)return;dinT=(.9+dice()*1.7)/din_;const a=dice()*6.283,x=you.x+S(a)*26,z=you.z+C(a)*26,k=dice();SND.play(k<.30?'crack':k<.52?'log':k<.72?'clink':k<.86?'gasp':'bump',{x,z,far:60,v:.5+dice()*.4,r:k<.30?.72:k<.72&&k>=.52?1.5+dice()*.4:k>=.72&&k<.86?.72:.8,gap:0})}

    /* ================= scene 15: the last sermon ================= */
    function*lastBell_(){let n=0,t=.6,l=null,said=false;enters=k=>{};for(const k of['priest','farmer','girl','digger','hunter'])gone.add(k);away_to=[NAVE.DOOR.or,NAVE.DOOR.of];
      while(!NAVE.in){/* it rings for a while, and then again every now and then, until she comes */if((t-=D)<=0&&!acts){n++;t=n<8?2.5:n%4?2.5:16;EARS.toll(1)}
        if(!l&&!room){l=into_(['shepherd','seamstress','woodcutter','baker','innkeeper'],6,2.2,1.9);for(const k of people)if(!l.some(p=>p.kind===k))gone.add(k)}if(l)inside_(l);
        if(!said&&n>1&&quietly()){said=true;say('This is the last night. Finish what you still want to do first.',6.5)}
        if(!trip&&!acts){if(!aim)goto_(...RF(DOOR_O),'the church');else keepUp()}yield 0}
      for(const p of l||[])if(crew[p.kind]===p){release(p.kind);gone.add(p.kind)}unaim();enters=null}
    function*lastSermon(){const C_=NAVE.C,FL=C_.y,L={},smoke_=new Map();let pr=null,E=null;const ear={y:0,x:0};
      const set_=()=>{for(const k of ALL_){if(k==='farmer')continue;const[x,z]=PEW_[k],p=STAGE().inn(k,x,z,Math.PI,'scared',FL,'free');p.nave=p.still=true;cast.push(p);L[k]=p;if(k==='girl')STAGE().nolamp(p);p.face=p.yaw=Math.atan2(C_.px-x,C_.pz-z)}
        E=L.farmer=STAGE().inn('farmer',C_.cx+1.22,6.02,Math.PI+.1,'scared',FL,'free');E.nave=E.still=true;cast.push(E);E.face=E.yaw=Math.atan2(C_.px-E.x,C_.pz-E.z);
        pr=STAGE().preacher({mood:'scared',yaw:.46,down:.16});cast.push(pr);pr.nave=pr.still=true;const w0=pr.wear;pr.wear=W=>{w0(W);W.hy=ear.y;W.hx=(pr.mouth>0?.05*Math.abs(S(now2*4.6)):0)+ear.x};put_('boards',()=>STAGE().boards(1));gloom(.36)};
      set_();while(trip)yield 0;
      const at_=(k,o={})=>{const p=L[k];SCENE.shot({x:p.x+.10,y:FL+1.05,z:p.z+.15,k:cw<ch?.36:.30,v:1.9,...o})},him=(k=1,v=1.6)=>SCENE.shot({x:C_.px+.45,y:FL+2.75,z:C_.pz+1.0,k:(cw<ch?.54:.44)*k,v});
      /* he stops in the middle of it, and listens. There's something, very quietly */const hears=function*(T=1.1,v=.13){ear.y=.85;ear.x=-.10;for(let i=0;i<3;i++)SND.play('pound',{v,r:.70,at:.10+i*.17,gap:0});yield T;ear.y=0;ear.x=0;yield .25};
      yield*staged(function*(){SCENE.shot({x:-.25,y:FL+.55,z:2.35,k:cw<ch?.94:.80,cut:1});yield*goes(C_.cx+.35,5.98,1.8,2);for(let t=0;t<.5;t+=D){turnsTo({x:C_.px,z:C_.pz},5);yield 0}yield 1.1;
        him(1,1.3);yield 1.2;yield*says(by(pr,['It’s coming tonight.']),true);
        SCENE.shot({x:lerp(you.x,E.x,.55),y:FL+1.0,z:5.95,k:cw<ch?.44:.36,v:2.1});yield .8;yield*says(by(E,['What’s coming?','scared']),true);
        him(.92,1.9);yield .5;yield*hears(1.2);yield*says(by(pr,['Lock your doors. Put something in front of them. Don’t look out.'],['And if it knocks, don’t open. It’ll call your name. It’ll beg. It’ll sound like somebody you know.']),true);
        /* up, to the boards */SCENE.shot({x:C_.cx-.35,y:FL+3.15,z:C_.wz+.9,k:cw<ch?.62:.52,v:1.2});ear.y=.5;ear.x=-.34;for(let i=0;i<5;i++)SND.play('pound',{v:.15+.03*i,r:.72,at:.35+i*.17,gap:0});yield 2.5;ear.x=ear.y=0;him(.84,1.6);yield .7;
        yield*says(by(pr,['It isn’t. He’s dead. It isn’t one of us.']),true);at_('seamstress');yield .7;yield*says(by(L.seamstress,['Who’s dead, Father?','scared']),true);
        him(.72,4.2);yield .30;kick=1.3;SND.play('bump',{v:.8,r:.7});pr.nod=.1;yield*says(by(pr,['GO HOME!']),true);pr.nod=0;
        /* it comes out of all of them at once, and there's so much of it that the candles go out */
        SCENE.shot({x:-.1,y:FL+1.1,z:2.7,k:cw<ch?1.06:.90,v:1.5});const from_=Object.values(L),N=36,b=STAGE().birds(N,(i,t)=>{const p=from_[i%from_.length],d=i*.03,u=(t-d)/3.6;if(u<0||u>1)return null;const e=Math.min(1,u*2.2),w=i*2.399+t*(2.0+.1*(i%5)),R_=.5+2.3*e*(.6+.4*S(i)),h=FL+1.1+e*2.9+S(i*1.3+t*2)*.5,g=ease(e);return[lerp(p.x-.2,C_.cx+S(w)*R_,g),h,lerp(p.z-.2,1.6+C(w)*R_*.9,g),(1.15+(i%3)*.2)*(u>.85?(1-u)/.15:1)]}),fly=b.userData.fly;cast.push({o:{g:b},x:0,z:0,asleep:true,nave:true});
        for(let i=0;i<12;i++)SND.play('flap',{v:.36,r:.55+dice()*.2,at:i*.16+dice()*.06,gap:0});SND.play('wind',{v:.8,r:.8,at:.1});SND.play('dread',{v:.7,at:.2});let out=false;
        for(let t=0,w=0;t<3.9;t+=D){fly(D);w+=D*(t<2.4?46:10);while(w>1){w--;const p=from_[dice()*from_.length|0];art.smoke(p.x-.2+(dice()-.5)*.4,FL+.7+dice()*.5,p.z-.2+(dice()-.5)*.4,(C_.cx-p.x)*.25,1.2+dice()*.8,(1.5-p.z)*.25,.46+dice()*.3,1.5+dice()*.7,.85)}
          if(t>1.5&&!out){out=true;gloom(.80);for(let i=0;i<6;i++)SND.play('pop',{v:.35,r:.55+.05*i,at:i*.09,gap:0})}if(t>2.2&&t-D<=2.2)MIND.think('He isn’t talking to them. He’s talking to himself.',3.6);yield 0}yield 1.9})}

    /* ================= scene 16: the church =================
       The first ones walk down the main street. She runs through the village, and everybody runs past her */
    const WELL=[-3.75,.55],GO_=(k,q,text,v=4.7,by_=[])=>{const p=comes4(k,q,0),z0=by_.length?at(...by_[by_.length-1]):q,l=[{},...by_.map(w=>at(...w)),...(TRAIL.way(z0.x,z0.z,...RF(STEP_(.3,9.6)))||[]).slice(1)],e=STEP_(...AT_IT[k]);p.still=false;p.h.run=1;p.then=[...l.slice(1).map(w=>({x:w.x,z:w.z,v})),{...STEP_(lerp(AT_IT[k][0],.9,.4),8.9),v},{...e,v:3,a:way(e,STEP_(1.2,4.6))}];p.to=p.then.shift();p.says_=text;RUN4.push(p);return p},RUN4=[];
    /* they run past, and call out when she can see them */
    function runStep(){for(let i=RUN4.length;i--;){const p=RUN4[i];if(!cast.includes(p)){RUN4.splice(i,1);continue}if(p.says_&&!sh&&!acts&&!room&&gap(p,you)<11.5&&!unseen(p)){shout(p,p.says_,2.8);p.says_=null}if(!p.to){p.h.run=0;p.still=true;RUN4.splice(i,1)}}}
    function*village16(){const Q0=at(-2.5,-3),A3=at(-29.2,-37),W_=at(...WELL);let g2=null,g3=null,girl=null,inn=null,got=false,bk=false;revive=()=>'Get up!';din_=1;
      const fresh_=l=>l.map(([k,r,f,hp,w])=>mob_(k,r,f,{hp,wakes:w})),tidy=()=>{for(let i=HORDE.length;i--;){const h=HORDE[i];if(!alive(h)){HORDE.splice(i,1);continue}if(h.friend&&!h.d.fear){if(!h.off_){h.off_=true;h.keeps_=true;fades(h)}}else if(wild(h)&&h.d.mad&&h.sees!==60)h.sees=60;/* once it has seen her it doesn't lose her again */if(alive(h)&&!h.friend&&gap(h.d.g.position,you)>48&&unseen(h.d.g.position)){drop_h(h);HORDE.splice(i,1)}else hot(h)}};
      try{
        if(!did('girlIn')){const kid=()=>{girl=comes4('girl',W_,YAW+.3);girl.h.ears=1;girl.face=YAW+.3};
          /* the main street */
          yield*staged(function*(){const l=fresh_([['imp',.3,-19.5,80,0],['hexer',1.5,-16.7,110,0],['imp',-.9,-15.5,80,0]]);l.forEach((h,i)=>{h.d.yaw=way(at(0,-12),at(-.5,-36));WILD.start(h.d,(function*(){yield i*.3;yield*WILD.do.go(h.d,...Object.values(at(-.4+i*.9-.5,-31+i)),1.15,.3,20)})(),6)});
            SCENE.shot({...at(.2,-22.5),y:.6,k:cw<ch?1.10:.84,cut:1});for(let t=0;t<4.6;t+=D){SCENE.at(.1,-23.5-t*.8,cw<ch?1.10:.84,{v:1.5});if(t>1.1&&t-D<=1.1)SND.play('crack',{v:.9,r:.7});if(t>1.9&&t-D<=1.9)for(let i=0;i<4;i++)SND.play('clink',{v:.6,r:1.5+.14*i,at:i*.05,gap:0});if(t>2.7&&t-D<=2.7)SND.play('gasp',{v:1,r:.74});if(t>3.5&&t-D<=3.5)SND.play('gasp',{v:1,r:.90});yield 0}for(const h of l)h.sees=13});
          for(;;){yield 0;if(room||trip||acts)continue;tidy();runStep();if(!aim)goto_(...(got?[4.0,7.6]:WELL),'the village');else keepUp();
            if(!girl||!cast.includes(girl))kid();if(!bk&&gap(you,at(-1,-9))<11){bk=true;GO_('baker',at(-15.95,-5.5),'They’re in my kitchen!',4.7,[[-9.5,-5.6],[-3.2,-8.4],[-.6,-15],[-1.5,-24],[-9,-34]])}
            if(!g2&&gap(you,Q0)<22)g2=fresh_([['hexer',-5.4,4.4,120],['imp',2.6,-5.4,90]]);
            if(!got&&gap(you,girl)<2.3){got=true;unaim();SND.play('pop',{v:.3,r:1.3});girl.still=false}
            if(got){const q=follows(girl,.95);girl.to=q.l>.22?{x:q.x,z:q.z,v:lim(q.l*2.4,.8,6.6)}:null;if(!girl.to)girl.face=null}
            /* her mother comes out of the inn */if(got&&!inn){inn=comes4('innkeeper',at(4.3,10.0),YAW);inn.still=false;inn.h.run=1}
            if(inn){inn.to={x:you.x+S(way(you,inn))*1.5,z:you.z+C(way(you,inn))*1.5,v:4.6};if(gap(inn,you)<3.0){halts_();if(free_())break}}}
          halts_();unaim();yield*staged(function*(){/* next to each other, so that all three of them can be seen */const Y_=at(-7.25,1.55),I_=at(-5.25,1.60),K_=at(-6.35,.62);SCENE.shot({...at(-6.25,1.35),y:.85,k:cw<ch?.56:.46,v:2.4});girl.still=inn.still=false;girl.to={...K_,v:4.2};inn.to={...I_,v:4};yield*goes(Y_.x,Y_.z,4.4,2.6);for(let t=0;t<1.6&&(inn.to||girl.to);t+=D){turnsTo(inn,8);yield 0}inn.h.run=0;see4(inn,.35);for(let t=0;t<.3;t+=D){turnsTo(inn,8);yield 0}girl.face=way(girl,inn)+wrap(YAW-way(girl,inn))*.4;
            yield*says([...by(inn,['My girl! Has anybody got my girl?','scared',[['I’ve got her!',()=>by(girl,['It’s too loud.','scared'])]]])],true);
            /* by the hand, and off they go */girl.h.ears=.8;for(const[p,k]of[[inn,0],[girl,.5]]){const k_=p.kind,l=TRAIL.way(p.x,p.z,...RF(STEP_(.3,9.6)))||[],e=STEP_(...AT_IT[k_]);p.still=false;p.h.run=k?0:1;p.then=[...l.slice(1).map(w=>({x:w.x+k*.6,z:w.z+k*.3,v:5.2})),{...STEP_(-.6+k,8.9),v:5},{...e,v:3,a:way(e,STEP_(1.2,4.6))}];p.to=p.then.shift();RUN4.push(p)}yield .7});note('girlIn');goes_on()}
        /* and back. Everybody runs to the church now */
        /* the shepherd comes running right across the square and tells everybody */const late=[['shepherd',[-19.5,2.4],'To the church! Everybody to the church!',[[-9.4,-.6],[-9.2,-5.6]]],['seamstress',[-17.5,8.5]],['woodcutter',[10.5,-9]],['baker',[-15.95,-5.5]],['hunter',[7.6,-14]]];let n=0,w=.1;g3=null;
        for(;;){yield 0;if(room||trip||acts)continue;tidy();runStep();if(!aim)goto_(...RF(FRONT_),'the church');else keepUp();if((w-=D)<0&&n<late.length){const[k,q,t,by_]=late[n],p=at(...q);if(who4(k))n++;else if(unseen(p)||gap(p,you)>15){n++;w=.55;GO_(k,p,t||null,4.9,by_||[])}else w=.3}
          if(!g3&&gap(you,A3)<27)g3=fresh_([['imp',-30.5,-36.0,95],['brute',-27.4,-39.5,170],['imp',-31.4,-41.0,95]]);
          if(gap(you,STEP_(.9,8.6))<7.5){halts_();if(free_())break}}
        unaim()}finally{din_=0;revive=null}}

    /* ---- all of them on the steps, pressed against the green door. And then it gets dark under it ---- */
    const slit_=()=>put_('slit',()=>{const q=STEP_(1.2,5.24),h=STAGE().halo(scene,q.x,DOOR_Y()+.10,q.z,1,.9);h.scale.set(2.0,.44,1);return h});
    /* where it's coming from: three sides */const SIDES4=[[-9.5,11.5],[-1.5,21.5],[9.6,16.5]],reap4=(i,hp,o={})=>{const[u,v]=SIDES4[i],h=mob_('boss',...RF(STEP_(u+(o.u||0),v+(o.v||0))),{hp,wakes:0});h.d.yaw=way(STEP_(u,v),FRONT_);return h};
    const ramming=function*(a=.9){/* they try to break it down: two with their shoulders, the others with their fists */let t=.6,n=0;for(;;){for(const k of['seamstress','baker','shepherd'])if(who4(k))M4[k].h.fists=a;if((t-=D)<0){t=1.9+dice()*.7;n++;const k=n%2?'woodcutter':'hunter',p=who4(k);if(p){const q=STEP_(...AT_IT[k]),b=STEP_(AT_IT[k][0],AT_IT[k][1]+.75);p.still=false;p.then=[{...STEP_(AT_IT[k][0]*.6+.48,5.28),v:4.4},{...q,v:1.4,a:way(q,STEP_(1.2,4.6))}];p.to={...b,v:1.8}}for(let i=0;i<1;i++){SND.play('pound',{x:DOOR_C.x,z:DOOR_C.z,far:44,v:.95,r:.66,at:.62,gap:0});SND.play('log',{x:DOOR_C.x,z:DOOR_C.z,far:40,v:.6,r:.7,at:.64,gap:0})}}yield 0}};
    function*atDoor4(){noHorde();settle4();CANDLE.s.out=false;CANDLE.s.who=CANDLE.s.to=3;slit_();const q=STEP_(.35,10.2);
      yield*staged(function*(){for(const k of ALL_)if(M4[k])M4[k].h.run=0;const M=M4,ram=ramming(.9);wide4(.86,1.8,.9,7.4,1.0);yield*together_until(goes(q.x,q.z,3.4,4),ram);for(let t=0;t<.3;t+=D){turnsTo(DOOR_C,8);ram.next();yield 0}
        const sp=(k,t,s,u,w=.44)=>{on4(M[k],w,2.2);return together_until(speaks(M[k],t,s),ram)};
        yield*sp('woodcutter','Father! Let us in!',2.1);yield*sp('seamstress','Please! They’re right behind us!',2.5);yield*sp('baker','I can see your candle! OPEN THE DOOR!',2.9);
        /* and the light goes out */SCENE.shot({...STEP_(1.9,5.6),y:DOOR_Y()+.9,k:cw<ch?.52:.44,v:2.2});yield*together_until(pause_(1.1),ram);for(const k of ALL_)M[k].h.fists=0;CANDLE.s.out=true;drop('slit');SND.play('pop',{v:.5,r:.6});yield 1.6;
        const E=M.farmer;on4(E,.42,1.9);E.face=way(E,FRONT_);yield .7;yield*speaks(E,'He isn’t going to open.',2.5);
        /* from three sides */MIST.over(...Object.values(STEP_(.6,14)),19);SND.play('dread',{v:.9});for(let i=0;i<3;i++)reap4(i,0);SND.play('boss.calm',{v:.7,r:.7,at:.4});
        for(const[u,v,k]of[[-6.6,12.2,.86],[6.2,15.2,.96]]){SCENE.shot({...STEP_(u,v),y:.9,k:cw<ch?k:k*.8,v:1.25});yield 2.2}
        /* and everybody turns around */for(const k of ALL_){const p=M[k];p.still=false;p.face=way(p,FRONT_)+(dice()-.5)*.5;p.arm_='scared';if(k==='girl')p.h.ears=.9}wide4(1.16,1.5,.6,10.4);for(let t=0;t<2.4;t+=D){turnsTo(STEP_(-1,20),4);yield 0}});
      note('steps')}

    /* ================= scene 17: the witch =================
       Everybody's looking, and there's only one thing left to do */
    let GUARD_4=[];const SPOT4=[[-2.9,9.9],[4.9,9.7],[-4.7,8.8],[6.6,8.6],[-1.2,10.9],[3.2,10.8]];
    const lamp4=()=>put_('lamp4',()=>{const q=STEP_(-.45,8.95),l=STAGE().lantern();scene.add(l);STAGE().mine.push(l);l.position.set(q.x,ground(q.x,q.z)+.02,q.z);l.lit(1);return l});let lampOff=false;
    /* all the ones she has taken home. They come out of her shadow one after the other and stand between the steps and whatever comes. now: they're there already */
    function guards4(now){for(const h of GUARD_4)drop_h(h);GUARD_4=[];const first=sv.active||'imp',l=sv.bound.filter(k=>k!==first&&k!=='cherub').slice(0,6);if(pet)summon(null);return l.map((k,i)=>()=>{const q=STEP_(...SPOT4[i]),h=devil(k,...RF(now?q:you));h.friend=h.keeps_=true;h.spot=q;GUARD_4.push(h);h.d.yaw=way(q,STEP_(.6,16));h.idle_=(function*(){const d=h.d,m=d.mind;if(!now){yield*WILD.do.leap(d,q.x,q.z,.9,.55,{face:way(you,q)});puff(q.x,q.z,0,0)}for(;;){const g=Math.hypot(d.g.position.x-q.x,d.g.position.z-q.z);if(g>.5)yield*WILD.do.go(d,q.x,q.z,3.4,.25,4);m.aim=way(d.g.position,STEP_(.6,17))+.3*S(now2*.7+i);WILD.pose(d,WILD.POSE[k].warn||WILD.POSE[k].stand||null,.4);yield .5}})();WILD.start(h.d,h.idle_,6);return h})}
    /* every few seconds one of them jumps at somebody who comes too close */
    let helpT=0;function helps4(){if((helpT-=D)>0)return;helpT=1.5+dice()*1.3;const l=GUARD_4.filter(h=>alive(h)&&!h.busy4);if(!l.length)return;let b=null,bd=8.5;for(const h of l)for(const o of HORDE)if(wild(o)&&!o.wait4){const q=gap(h.d.g.position,o.d.g.position);if(q<bd){bd=q;b=[h,o]}}if(!b)return;const[h,o]=b,d=h.d,t=o.d;h.busy4=true;
      WILD.start(d,(function*(){const p=d.g.position,q=t.g.position,a=way(p,q);yield*WILD.do.leap(d,q.x-S(a)*(t.r+.3),q.z-C(a)*(t.r+.3),.8,.34,{face:a});if(wild(o)){SND.play(h.kind+'.mad',{x:q.x,z:q.z,far:26,v:.6,gap:0});harm(t,15);for(let i=0;i<4;i++)art.spark(q.x,.9,q.z,0xe3c8ff,1,2.2,.06)}yield .25;yield*WILD.do.leap(d,h.spot.x,h.spot.z,.9,.45,{face:a});h.busy4=false;WILD.start(d,(function*(){for(;;){d.mind.aim=way(d.g.position,STEP_(.6,17));WILD.pose(d,WILD.POSE[h.kind].warn||WILD.POSE[h.kind].stand||null,.4);yield 1}})(),6)})(),7)}
    function*stands17(){if(did('stood'))return;const M=M4;/* after a reload */if(!who4('baker')){settle4();MIST.over(...Object.values(STEP_(.6,14)),19);CANDLE.s.out=true}for(const k of ALL_){const p=M[k];p.still=false;p.face=way(p,FRONT_);p.arm_='scared'}noHorde();
      const first=[0,1,2].map(i=>reap4(i,[225,175,175][i]));for(const h of first){h.wait4=true;h.keeps_=true}
      yield*staged(function*(){const q=STEP_(.55,7.55);wide4(1.0,1.6,.6,9.6);yield*goes(q.x,q.z,2.8,5);for(let t=0;t<.5;t+=D){turnsTo(STEP_(.2,16),7);yield 0}
        SCENE.shot({x:q.x,z:q.z,y:ground(q.x,q.z)+.95,k:cw<ch?.40:.34,v:1.2});for(let t=0;t<1;t+=D){turnsTo(STEP_(-.6,16),4);yield 0}yield*thinks('I like it here.',2.6);yield .5;yield*thinks('I would have liked to stay.',2.9);
        let hit=false;swipe_=()=>{hit=true};open__=true;hint('Cast',SHOW.swipe[0]);while(!hit)yield 0;done();swipe_=null;
        /* down the steps. She puts the lantern down, and rolls up her sleeves, just like on the first day */const q1=STEP_(.35,9.35),q2=STEP_(.75,11.0);SCENE.shot({x:q2.x,z:q2.z,y:.8,k:cw<ch?.62:.50,v:1.2});yield*goes(q1.x,q1.z,1.9,3);DOES.set({bow:1});yield .4;lampOff=true;LAMP.drop();lamp4();EVE.lights([{...STEP_(-.45,8.95),R:5,k:.9}]);SND.play('clink',{v:.5,r:.8});yield .3;DOES.set({bow:0});yield .3;yield*goes(q2.x,q2.z,1.7,3);DOES.set({sleeves:1});for(let t=0;t<1.9;t+=D){turnsTo(STEP_(.2,18),5);yield 0}DOES.set({sleeves:0});yield .2;
        /* and out of her shadow they come */wide4(1.02,1.5,.8,10.6);DOES.set({reach:1});for(const f of guards4(false)){SND.play('summon',{v:.8});const h=f();SND.play(h.kind+'.calm',{x:you.x,z:you.z,v:.9,at:.15,gap:0});for(let i=0;i<8;i++){const a=i*.785;puff(you.x+S(a)*.4,you.z+C(a)*.4,S(a)*1.4,C(a)*1.4)}yield .52}DOES.set({reach:0});SHADE.drop();summon(sv.active||'imp');yield .9});
      /* three waves. While the people try to break the door down */
      const W4=[[first[0]],[first[1],first[2]],null];revive=()=>'Get up! It’s still there!';const ram=ramming(.9);let left=0;
      const call=l=>{for(const h of l){h.wait4=false;h.sees=70;wake(h.d);h.d.wait=.6+dice()*1.5}};
      try{for(let n=0;n<3;n++){const l=W4[n]||[0,1,2].map(i=>reap4(i,135,{u:i===1?3:0}));yield n?1.5:.3;call(l);left=l.length;let sting=0;
        while(left){yield 0;ram.next();helps4();if(room||trip)continue;left=0;for(const h of l){if(!alive(h))continue;if(h.friend&&!h.d.fear){if(!h.sat){h.sat=true;h.keeps_=true;sits4(h)}continue}left++;hot(h);
            /* nothing may get to the steps: their fear goes straight into it, and the others push it back */const p=h.d.g.position,S0=STEP_(1.2,7.9);if((h.push4=(h.push4||0)-D)<0&&wild(h)&&gap(p,S0)<3.1){h.push4=2.6;const b=STEP_(lerp(RFU(p)[0],1.2,.3),12.6),from=head(M[['baker','seamstress','shepherd'][dice()*3|0]],1.0);h.d.run=null;clearOf(h.d);h.d.wait=1.1;h.d.hp=Math.min(h.d.max,h.d.hp+h.d.max*.16);later_.push(...shoves_(h,b));for(let i=0;i<8;i++)art.smoke(...from(),(p.x-from()[0])*.8,.5,(p.z-from()[2])*.8,.4,1.1,.9);for(const k of ALL_)M[k].panic=1;sting=.9}}
          if((sting-=D)<0)for(const k of ALL_)if(M[k].panic)M[k].panic=Math.max(0,M[k].panic-D*2)}}}finally{revive=null}
      for(const k of ALL_){M[k].h.fists=0;M[k].panic=0}while(!free_()&&!room)yield .1;note('stood')}
    const RFU=p=>art.atChurch(p.x,p.z),shoves_=(h,b)=>{const g=(function*(){const p=h.d.g.position,x=p.x,z=p.z;for(let t=0;t<.35;t+=D){if(!alive(h))return;const u=ease(t/.35);p.x=lerp(x,b.x,u);p.z=lerp(z,b.z,u);yield 0}})();const f=()=>{if(!g.next().done)later_.push(f)};SND.play('ward.hit',{x:b.x,z:b.z,r:.8});return[f]};
    /* calm again, and a bit confused. They sit down where nobody stands */
    const SEATS4=[[-5.6,13.2],[2.6,15.6],[7.3,13.4],[-2.2,16.8],[5.4,17.8],[-8.0,15.8]];let seat4=0;const sits4=h=>{const[u,v]=SEATS4[seat4++%6],q=STEP_(u,v);h.sat=true;h.keeps_=true;WILD.start(h.d,(function*(){const d=h.d;yield .8;yield*WILD.do.go(d,q.x,q.z,1.5,.3,8);d.mind.aim=way(q,STEP_(1,6));WILD.pose(d,(WILD.POSE[h.kind].sit||WILD.POSE[h.kind].nap||WILD.POSE[h.kind].stand),.5);for(;;){yield 2.5+dice()*3;if(dice()<.3)WILD.mark(d,'?')}})(),6)};
