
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
        /* it comes out of all of them at once: the same dark wisps as everywhere. They go up, and round and round over the benches, and there's so much of it that the candles go out */
        SCENE.shot({x:-.1,y:FL+1.55,z:2.6,k:cw<ch?1.06:.90,v:1.5});const from_=Object.values(L),N=Math.min(20,from_.length*3),MID={x:C_.cx-.15,z:2.0},
          W_=WSP(N,(i,t)=>{const p=from_[i%from_.length],u=t-(i%from_.length)*.07-(i/from_.length|0)*.42;if(u<0)return null;const up=ease(u/1.5),in_=ease((u-.45)/1.5),a0=Math.atan2(p.x-MID.x,p.z-MID.z),a=a0+u*u/(u+1.2)*1.75,r0=Math.hypot(p.x-MID.x,p.z-MID.z),r=lerp(r0,1.35+.42*(i%4),in_),b=i*2.1+u*3.1,w=.30*(1-in_*.55);
            return[MID.x+S(a)*r+S(b)*w,FL+.95+up*(2.15+.36*(i%5))+.16*S(u*2.2+i),MID.z+C(a)*r+C(b)*w]},.27);
        for(let i=0;i<8;i++)SND.play('wisp',{v:.55,r:.5+i*.035,i:i%5,at:i*.21,gap:0});SND.play('wind',{v:.8,r:.8,at:.1});SND.play('dread',{v:.7,at:.2});let out=false;
        try{for(let t=0,w=0;t<5.9;t+=D){W_.step(t,D);w+=D*(t<2.6?30:13);while(w>1){w--;if(t<2.6&&dice()<.6){const p=from_[dice()*from_.length|0];art.smoke(p.x-.2+(dice()-.5)*.4,FL+.7+dice()*.5,p.z-.2+(dice()-.5)*.4,(MID.x-p.x)*.25,1.2+dice()*.8,(MID.z-p.z)*.25,.50+dice()*.35,1.5+dice()*.7,.85)}
            /* and up there it gets thicker and thicker */else{const a=dice()*6.283,r=.5+dice()*1.9,q=Math.min(1,t/2.4);art.smoke(MID.x+S(a)*r,FL+3.1+dice()*1.3,MID.z+C(a)*r,C(a)*1.5,.15,-S(a)*1.5,(.7+dice()*.7)*q,1.7+dice()*.8,.72)}}
          if(t>1.5&&!out){out=true;gloom(.80);for(let i=0;i<6;i++)SND.play('pop',{v:.35,r:.55+.05*i,at:i*.09,gap:0})}if(t>2.2&&t-D<=2.2)MIND.think('He’s scared all of them at once. Now they’ll all come.',3.8);yield 0}}finally{W_.off()}})}

    /* ================= scene 16: the church =================
       The first ones walk down the main street. She runs through the village, and everybody runs past her */
    const WELL=[-3.75,.55],GO_=(k,q,text,v=4.7,by_=[])=>{const p=comes4(k,q,0),z0=by_.length?at(...by_[by_.length-1]):q,l=[{},...by_.map(w=>at(...w)),...(TRAIL.way(z0.x,z0.z,...RF(STEP_(.3,9.6)))||[]).slice(1)],e=STEP_(...AT_IT[k]);p.still=false;p.h.run=1;p.then=[...l.slice(1).map(w=>({x:w.x,z:w.z,v})),{...STEP_(lerp(AT_IT[k][0],.9,.4),8.9),v},{...e,v:3,a:way(e,STEP_(1.2,4.6))}];p.to=p.then.shift();p.says_=text;RUN4.push(p);return p},RUN4=[];
    /* they run past, and call out when she can see them */
    function runStep(){for(let i=RUN4.length;i--;){const p=RUN4[i];if(!cast.includes(p)){RUN4.splice(i,1);continue}if(p.says_&&!sh&&!acts&&!room&&gap(p,you)<11.5&&!unseen(p)){shout(p,p.says_,2.8);p.says_=null}if(!p.to){p.h.run=0;p.still=true;RUN4.splice(i,1)}}}
    function*village16(){const Q0=at(-2.5,-3),A3=at(-29.2,-37),W_=at(...WELL);let g2=null,g3=null,girl=null,inn=null,got=false,bk=false;revive=falls4;din_=1;const anew_=function*(){yield*again4(()=>{noHorde();g2=g3=null;START4();DAY.back();EVE.now(1,1);if(act4())summon(act4())},'They need me. Once more.')};
      const fresh_=l=>l.map(([k,r,f,hp,w])=>mob_(k,r,f,{hp,wakes:w})),tidy=()=>{for(let i=HORDE.length;i--;){const h=HORDE[i];if(!alive(h)){HORDE.splice(i,1);continue}if(h.friend&&!h.d.fear){if(!h.off_){h.off_=true;h.keeps_=true;fades(h)}}else if(wild(h)&&h.d.mad&&h.sees!==60)h.sees=60;/* once it has seen her it doesn't lose her again */if(alive(h)&&!h.friend&&gap(h.d.g.position,you)>48&&unseen(h.d.g.position)){drop_h(h);HORDE.splice(i,1)}else hot(h)}};
      try{
        if(!did('girlIn')){const kid=()=>{girl=comes4('girl',W_,YAW+.3);girl.h.ears=1;girl.face=YAW+.3};
          /* the main street */
          yield*staged(function*(){const l=fresh_([['imp',.3,-19.5,80,0],['hexer',1.5,-16.7,110,0],['imp',-.9,-15.5,80,0]]);l.forEach((h,i)=>{h.d.yaw=way(at(0,-12),at(-.5,-36));WILD.start(h.d,(function*(){yield i*.3;yield*WILD.do.go(h.d,...Object.values(at(-.4+i*.9-.5,-31+i)),1.15,.3,20)})(),6)});
            SCENE.shot({...at(.2,-22.5),y:.6,k:cw<ch?1.10:.84,cut:1});for(let t=0;t<4.6;t+=D){SCENE.at(.1,-23.5-t*.8,cw<ch?1.10:.84,{v:1.5});if(t>1.1&&t-D<=1.1)SND.play('crack',{v:.9,r:.7});if(t>1.9&&t-D<=1.9)for(let i=0;i<4;i++)SND.play('clink',{v:.6,r:1.5+.14*i,at:i*.05,gap:0});if(t>2.7&&t-D<=2.7)SND.play('gasp',{v:1,r:.74});if(t>3.5&&t-D<=3.5)SND.play('gasp',{v:1,r:.90});yield 0}for(const h of l)h.sees=13});
          for(;;){yield 0;if(over4){yield*anew_();continue}if(room||trip||acts)continue;tidy();runStep();if(!aim)goto_(...(got?[4.0,7.6]:WELL),'the village');else keepUp();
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
        for(;;){yield 0;if(over4){yield*anew_();continue}if(room||trip||acts)continue;tidy();runStep();if(!aim)goto_(...RF(FRONT_),'the church');else keepUp();if((w-=D)<0&&n<late.length){const[k,q,t,by_]=late[n],p=at(...q);if(who4(k))n++;else if(unseen(p)||gap(p,you)>15){n++;w=.55;GO_(k,p,t||null,4.9,by_||[])}else w=.3}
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
    function guards4(now){for(const h of GUARD_4)drop_h(h);GUARD_4=[];const first=act4(),l=fit_().filter(k=>k!==first).slice(0,6);if(pet)summon(null);return l.map((k,i)=>()=>{const q=STEP_(...SPOT4[i]),h=devil(k,...RF(now?q:you));h.friend=h.keeps_=true;h.spot=q;GUARD_4.push(h);h.d.yaw=way(q,STEP_(.6,16));h.idle_=(function*(){const d=h.d,m=d.mind;if(!now){yield*WILD.do.leap(d,q.x,q.z,.9,.55,{face:way(you,q)});puff(q.x,q.z,0,0)}for(;;){const g=Math.hypot(d.g.position.x-q.x,d.g.position.z-q.z);if(g>.5)yield*WILD.do.go(d,q.x,q.z,3.4,.25,4);m.aim=way(d.g.position,STEP_(.6,17))+.3*S(now2*.7+i);WILD.pose(d,WILD.POSE[k].warn||WILD.POSE[k].stand||null,.4);yield .5}})();WILD.start(h.d,h.idle_,6);return h})}
    /* every few seconds one of them jumps at somebody who comes too close */
    let helpT=0;function helps4(){if((helpT-=D)>0)return;helpT=1.5+dice()*1.3;const l=GUARD_4.filter(h=>alive(h)&&!h.busy4);if(!l.length)return;let b=null,bd=8.5;for(const h of l)for(const o of HORDE)if(wild(o)&&!o.wait4){const q=gap(h.d.g.position,o.d.g.position);if(q<bd){bd=q;b=[h,o]}}if(!b)return;const[h,o]=b,d=h.d,t=o.d;h.busy4=true;
      WILD.start(d,(function*(){const p=d.g.position,q=t.g.position,a=way(p,q);yield*WILD.do.leap(d,q.x-S(a)*(t.r+.3),q.z-C(a)*(t.r+.3),.8,.34,{face:a});if(wild(o)){SND.play(h.kind+'.mad',{x:q.x,z:q.z,far:26,v:.6,gap:0});harm(t,15);for(let i=0;i<4;i++)art.spark(q.x,.9,q.z,0xe3c8ff,1,2.2,.06)}yield .25;yield*WILD.do.leap(d,h.spot.x,h.spot.z,.9,.45,{face:a});h.busy4=false;WILD.start(d,(function*(){for(;;){d.mind.aim=way(d.g.position,STEP_(.6,17));WILD.pose(d,WILD.POSE[h.kind].warn||WILD.POSE[h.kind].stand||null,.4);yield 1}})(),6)})(),7)}
    /* ---- when she goes down tonight ----
       One of hers jumps in front of her and takes the hit. After that it has to rest until the morning. So every single one that came with her is one more chance, and then one less at her side. And whatever knocked her over gets its breath back.
       When nobody's left and she goes down once more, this fight starts all over, and they're all back.
       sv.tired: who has to rest. over4: it starts over */
    const tired_=()=>sv.tired||(sv.tired=[]),fit_=()=>sv.bound.filter(k=>k!=='cherub'&&!tired_().includes(k)),act4=()=>{const l=fit_();return l.includes(sv.active)?sv.active:l[0]||null};let over4=false;
    const aside_=g=>{const f=()=>{if(!g.next().done)later_.push(f)};later_.push(f)},for4=function*(T,f){for(let t=0;t<T;t+=D){if(f)f(t/T);yield 0}};
    function falls4(){const l=GUARD_4.filter(g=>alive(g)&&!g.spent).sort((a,b)=>gap(a.d.g.position,you)-gap(b.d.g.position,you)),g=l[0]||null,k=g?g.kind:act4();if(!k){over4=true;me.down=2.6;return'Everything goes dark…'}
      tired_().push(k);keep();me.down=3.0;aside_(leaps4(k,g));return KINDS[k].n+' jumps in front of you!'}
    function*leaps4(k,g){const foes=HORDE.filter(o=>alive(o)&&wild(o)&&!o.wait4&&!o.held4).sort((a,b)=>gap(a.d.g.position,you)-gap(b.d.g.position,you)),f=foes[0],a=f?way(you,f.d.g.position):YAW+3.1416,q={x:you.x+S(a)*1.3,z:you.z+C(a)*1.3};
      /* everything that was about to land is off */for(const o of foes){const d=o.d;d.run=null;d.wind=0;d.dash=d.rush=null;d.later.length=0;clearOf(d);unhop(d);d.wait=4.0;if(d.god){d.god.beam.on=false;d.b.position.y=0}}
      let h=g;if(h){h.spent=true;h.busy4=true;h.at=null}else{const p=pet?pet.g.position:{x:you.x-S(a),z:you.z-C(a)},x=p.x,z=p.z;summon(null);h=devil(k,...RF({x,z}));h.friend=h.keeps_=h.spent=true}const d=h.d,p=d.g.position,T_=.38;
      WILD.start(d,(function*(){yield*WILD.do.leap(d,q.x,q.z,1.5,T_,{face:a});WILD.pose(d,WILD.POSE[k].warn||WILD.POSE[k].stand||null,.1);for(;;){d.mind.aim=a;yield .1}})(),9);SND.play(k+'.mad',{x:q.x,z:q.z,far:40,v:1,at:T_,gap:0});/* closer, so that she sees who it is */SCENE.about([you,d],cw<ch?.64:.50,{v:3.6});yield*for4(T_+.22);
      /* and there it is, right into it */strike(f&&f.kind==='fallen'?'fallen':'boss','c',q.x,q.z,0,1.7,1.7,.1,0);kick=1.5;SND.play('blast.hit',{x:q.x,z:q.z,v:1.1,r:.7,gap:0});d.flash=.35;for(let i=0;i<10;i++)puff(q.x,q.z,S(i*.628)*2.4,C(i*.628)*2.4);
      for(const o of foes){const c=o.d.g.position;if(o.kind!=='fallen'&&gap(c,you)<6.5){const b=way(you,c);later_.push(...shoves_(o,{x:you.x+S(b)*7,z:you.z+C(b)*7}))}}
      /* they get their breath back */const was=foes.map(o=>o.d.hp),full=o=>o.d.god?o.d.max*PH4[o.d.god.ph-1]*.9999:o.d.max;SND.play('charge',{x:q.x,z:q.z,far:40,v:.5,r:.7,at:.35,gap:0});let w=0;yield*for4(1.1,u=>{foes.forEach((o,i)=>{if(!alive(o))return;o.d.hp=lerp(was[i],full(o),ease(u));if((w-=D)<0){w=.05;const c=o.d.g.position,e=dice()*6.283;art.smoke(c.x+S(e)*1.1,.3+dice(),c.z+C(e)*1.1,-S(e)*.5,.9,-C(e)*.5,.5,1.2,.8)}})});
      if(alive(h)){WILD.mark(d,'heart');yield*for4(.55);/* home, into its page */const n=KINDS[k].h;SND.play('dismiss',{v:.9});for(let i=0;i<22;i++){const e=dice()*6.283;art.spark(p.x+S(e)*.4,.3+dice()*n,p.z+C(e)*.4,[0xe3c8ff,0xffe7b0,0xffb0d8][i%3],1,2.6,.09)}puff(p.x,p.z,0,0);drop_h(h)}GUARD_4=GUARD_4.filter(o=>o!==h);HELPBAR.paint(k);
      while(me.down)yield 0;if(!acts)SCENE.free();/* in the village there's only the one that's with her. Then it's the next one's turn */if(!GUARD_4.some(alive)&&!pet&&act4())summon(act4());say(KINDS[k].n+' has to rest until the morning.',3.4)}
    /* it all starts over. f: where she is then, and who else */
    function*again4(f,t){yield*for4(1.0);yield*cut(()=>{over4=false;sv.tired=[];keep();me.down=0;me.hp=100;me.ward=0;me.inv=2.5;st.v=100;f();HELPBAR.paint();if(sayT>0)sayT=.01});/* what anybody says while it's still dark would be lost */while(trip)yield 0;if(t)MIND.think(t,2.8)}
    function*stands17(){if(did('stood'))return;const M=M4;/* after a reload */if(!who4('baker')){settle4();MIST.over(...Object.values(STEP_(.6,14)),19);CANDLE.s.out=true}for(const k of ALL_){const p=M[k];p.still=false;p.face=way(p,FRONT_);p.arm_='scared'}noHorde();
      const three17=()=>{const l=[0,1,2].map(i=>reap4(i,[190,155,155][i]));for(const h of l){h.wait4=true;h.keeps_=true}return l},first=three17();
      yield*staged(function*(){const q=STEP_(.55,7.55);wide4(1.0,1.6,.6,9.6);yield*goes(q.x,q.z,2.8,5);for(let t=0;t<.5;t+=D){turnsTo(STEP_(.2,16),7);yield 0}
        SCENE.shot({x:q.x,z:q.z,y:ground(q.x,q.z)+.95,k:cw<ch?.40:.34,v:1.2});for(let t=0;t<1;t+=D){turnsTo(STEP_(-.6,16),4);yield 0}yield*thinks('I like it here.',2.6);yield .3;face_='hurt';yield .2;yield*thinks('I would have liked to stay.',2.9);face_=null;
        let hit=false;swipe_=()=>{hit=true};open__=true;hint('Cast',SHOW.swipe[0]);while(!hit)yield 0;done();swipe_=null;
        /* down the steps. She puts the lantern down, and rolls up her sleeves, just like on the first day */const q1=STEP_(.35,9.35),q2=STEP_(.75,11.0);SCENE.shot({x:q2.x,z:q2.z,y:.8,k:cw<ch?.62:.50,v:1.2});yield*goes(q1.x,q1.z,1.9,3);DOES.set({bow:1});yield .4;lampOff=true;LAMP.drop();lamp4();EVE.lights([{...STEP_(-.45,8.95),R:5,k:.9}]);SND.play('clink',{v:.5,r:.8});yield .3;DOES.set({bow:0});yield .3;yield*goes(q2.x,q2.z,1.7,3);DOES.set({sleeves:1});for(let t=0;t<1.9;t+=D){turnsTo(STEP_(.2,18),5);yield 0}DOES.set({sleeves:0});yield .2;
        /* and out of her shadow they come */wide4(1.02,1.5,.8,10.6);DOES.set({reach:1});for(const f of guards4(false)){SND.play('summon',{v:.8});const h=f();SND.play(h.kind+'.calm',{x:you.x,z:you.z,v:.9,at:.15,gap:0});for(let i=0;i<8;i++){const a=i*.785;puff(you.x+S(a)*.4,you.z+C(a)*.4,S(a)*1.4,C(a)*1.4)}yield .52}DOES.set({reach:0});SHADE.drop();if(act4())summon(act4());yield .9});
      /* ---- five of them, but only one of them at a time is hers ----
         First there are three. Her own keep the other two where they are, until it's their turn. Then two more come out of the mist, and there the second one breaks loose when she's halfway through with the first. Never more than two, and those two never strike at the same time.
         While the people try to break the door down */
      const HP17=[0,[140,140]];revive=falls4;const ram=ramming(.9);
      const call=l=>{for(const h of l){h.wait4=h.held4=false;h.sees=70;wake(h.d);h.d.wait=.8+dice()*.5}};
      /* hers go at the ones that have to wait, over and over */
      const back17=g=>{g.at=null;const d=g.d;WILD.start(d,(function*(){yield*WILD.do.leap(d,g.spot.x,g.spot.z,1.1,.5,{face:way(d.g.position,g.spot)});g.busy4=false;for(;;){d.mind.aim=way(d.g.position,STEP_(.6,17));WILD.pose(d,WILD.POSE[g.kind].warn||WILD.POSE[g.kind].stand||null,.4);yield 1}})(),7)},
        holds17=l=>{if(!l.length)return;GUARD_4.filter(g=>alive(g)&&!g.busy4&&!g.spent).slice(0,l.length*2).forEach((g,i)=>{const h=l[i%l.length],s=i<l.length?1:-1,d=g.d;g.busy4=true;g.at=h;WILD.start(d,(function*(){const p=h.d.g.position,at_=(a,q)=>({x:p.x+S(a)*q,z:p.z+C(a)*q});yield i*.2;let a=way(p,d.g.position)+s*.5;
            for(;;){const q=at_(a,2.5);yield*WILD.do.leap(d,q.x,q.z,1.0,.42,{face:way(q,p)});d.mind.aim=way(d.g.position,p);WILD.pose(d,WILD.POSE[g.kind].warn||WILD.POSE[g.kind].stand||null,.3);yield .6+dice()*.8;const b=at_(a,1.15);yield*WILD.do.leap(d,b.x,b.z,.7,.26,{face:way(b,p)});if(alive(h)){h.d.flash=.1;SND.play(g.kind+'.mad',{x:p.x,z:p.z,far:30,v:.3,gap:.4});for(let k=0;k<4;k++)art.spark(p.x,1,p.z,0xe3c8ff,1,2,.06)}yield .12;a+=s*(.5+dice()*.7)}})(),7)});
          for(const h of l){h.held4=true;const d=h.d,p=d.g.position;WILD.start(d,(function*(){const m=d.mind;yield .4+dice()*.6;for(;;){const g=GUARD_4.find(g=>g.at===h&&alive(g));m.aim=way(p,g?g.d.g.position:you);yield .5+dice()*.6;if(!g)continue;d.wind=1;yield .42;d.wind=0;strike('boss','r',p.x,p.z,d.yaw,1.1,2.6,.09,0);hits[hits.length-1].own=1;yield .7}})(),6)}},
        loose17=h=>{for(const g of GUARD_4)if(g.at===h&&alive(g)&&!g.spent)back17(g);WILD.mark(h.d,'!');SND.play('boss.mad',{x:h.d.g.position.x,z:h.d.g.position.z,far:50,v:1,gap:0});call([h])};
      function*waves17(l0){for(let n=0;n<2;n++){const l=n?[0,2].map((i,j)=>reap4(i,HP17[1][j])):l0;if(n)for(const h of l){h.wait4=true;h.keeps_=true}yield n?1.2:.3;call([l[0]]);holds17(l.slice(1));let sting=0,w=0;
          for(;;){yield 0;ram.next();helps4();if(over4)return false;if(room||trip)continue;const up=l.filter(h=>alive(h)&&!(h.friend&&!h.d.fear)),act=up.filter(h=>!h.held4);
            for(const h of l)if(alive(h)&&h.friend&&!h.d.fear&&!h.sat){h.sat=true;h.keeps_=true;sits4(h)}if(!up.length)break;
            for(const h of act){hot(h);/* nothing may get to the steps: their fear goes straight into it, and the others push it back */const p=h.d.g.position,S0=STEP_(1.2,7.9);if((h.push4=(h.push4||0)-D)<0&&wild(h)&&gap(p,S0)<3.1){h.push4=2.6;const b=STEP_(lerp(RFU(p)[0],1.2,.3),12.6),from=head(M[['baker','seamstress','shepherd'][dice()*3|0]],1.0);h.d.run=null;clearOf(h.d);h.d.wait=1.1;h.d.hp=Math.min(h.d.max,h.d.hp+h.d.max*.08);later_.push(...shoves_(h,b));for(let i=0;i<8;i++)art.smoke(...from(),(p.x-from()[0])*.8,.5,(p.z-from()[2])*.8,.4,1.1,.9);for(const k of ALL_)M[k].panic=1;sting=.9}}
            /* whose turn is it */const nx=up.find(h=>h.held4);if(nx&&!me.down){if(!act.length){if((w+=D)>1.0){w=0;loose17(nx)}}else{w=0;if(n&&!act[0].d.stun&&act[0].d.hp<act[0].d.max*.5)loose17(nx)}}
            if(act.length>1){const r=act.find(h=>h.d.run);if(r)for(const h of act)if(h!==r&&!h.d.run)h.d.wait=Math.max(h.d.wait,.8)}
            if((sting-=D)<0)for(const k of ALL_)if(M[k].panic)M[k].panic=Math.max(0,M[k].panic-D*2)}}return true}
      try{for(let l=first;!(yield*waves17(l));){yield*again4(()=>{noHorde();seat4=0;const q=STEP_(.75,11.0);goOut(q.x,q.z,way(q,STEP_(.2,18)));DAY.back();EVE.now(1,1);for(const f of guards4(true))f();if(act4())summon(act4())});l=three17();shout(M.farmer,'Get up! I didn’t run, and you won’t either!',3.2)}}finally{revive=null}
      for(const k of ALL_){M[k].h.fists=0;M[k].panic=0}while(!free_()&&!room)yield .1;note('stood')}
    const RFU=p=>art.atChurch(p.x,p.z),shoves_=(h,b)=>{const g=(function*(){const p=h.d.g.position,x=p.x,z=p.z;for(let t=0;t<.35;t+=D){if(!alive(h))return;const u=ease(t/.35);p.x=lerp(x,b.x,u);p.z=lerp(z,b.z,u);yield 0}})();const f=()=>{if(!g.next().done)later_.push(f)};SND.play('ward.hit',{x:b.x,z:b.z,r:.8});return[f]};
    /* calm again, and a bit confused. They sit down where nobody stands */
    const SEATS4=[[-7.4,11.8],[8.5,12.4],[-8.4,15.2],[9.3,15.8],[-5.4,18.8],[6.4,19.4]];let seat4=0;const sits4=h=>{const[u,v]=SEATS4[seat4++%6],q=STEP_(u,v);h.sat=true;h.keeps_=true;WILD.start(h.d,(function*(){const d=h.d;yield .8;yield*WILD.do.go(d,q.x,q.z,1.5,.3,8);d.mind.aim=way(q,STEP_(1,6));WILD.pose(d,(WILD.POSE[h.kind].sit||WILD.POSE[h.kind].nap||WILD.POSE[h.kind].stand),.5);for(;;){yield 2.5+dice()*3;if(dice()<.3)WILD.mark(d,'?')}})(),6)};
