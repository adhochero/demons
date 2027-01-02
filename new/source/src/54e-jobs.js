    /* ================= her job: what happens around it =================
       jobs_: whether anybody comes at all right now. Only by day, not while the story needs everybody, and not before she knows what she's doing */
    let company_=false,jr=null,jw=0;
    const jobs_=()=>!on&&!acts&&sv.tut>=99&&(sv.ch>=12||DAY.day&&sv.ch>2&&sv.ch<11&&vil()<3);
    const may=k=>{const p=folk_(k);return!!p&&!crew[k]&&!gone.has(k)&&!p.inside&&!TOWN.absent(p)&&!talks[k]&&!called(k)&&!WORRY.mine(p)&&!TALK.with(p)&&(sv.ch>3||/farmer|girl|digger/.test(k))&&(vil()<2||vil()>4||!/baker|woodcutter|innkeeper|girl/.test(k)||did({baker:'burn',woodcutter:'wood',innkeeper:'syrup',/* she's with her mother all day, see innkeeper_ */girl:'syrup'}[k]))};

    /* ---- what the day is about ----
       Settled once, in the morning: whoever still wants to hear about last night, somebody who has had a fright, and the rest are people who need something. all: how many that are, three unless somebody has changed it for testing. Once every one of them is taken care of it gets dark, and until then nobody new comes.
       One of them may come to her door, the others wait in the village. fright: may there be one */
    function plan_(all,fright,home){if(sv.plan===sv.day||!DAY.day)return;sv.plan=sv.day;keep();let n=all-sv.jobs.length-(WORRY.now()?1:0),door=home&&athome();
      if(fright&&n>0&&!WORRY.now()){const d=door&&dice()<.5;if(WORRY.begin(d)||d&&WORRY.begin(false)){n--;if(WORRY.now().door)door=false}}
      if(n>0)JOBS.plan(n,may,k=>TIED.test(k),door)}
    /* in the story it isn't up to chance: each of these days has the ones who come, and each of them brings something else. l: who. Everything that isn't a tea is one of MORE_ */
    function asks2_(...l){if(sv.plan===sv.day||!DAY.day)return;sv.plan=sv.day;keep();for(const k of l)if(!sv.jobs.some(j=>JOBS.job(j).w===k))JOBS.plan(1,w=>w===k&&may(w),k=>TIED.test(k),false)}
    /* a game of hide and seek, a loaf for the hunter, flowers for the graves. How many of them are still waiting today */
    const MORE_=new Set();
    /* still to do today, as far as people go */
    const people_=()=>{const q=WORRY.now();return sv.jobs.length+(q&&(q.st!==1||WORRY.byDay)?1:0)+MORE_.size};

    /* ---- at home ----
       Two knocks. Her devils are gone at once: each one melts into a puddle on the floor, and now and then two eyes look out of it. Then the door opens and somebody comes up the stairs */
    const DEN=[];
    function puddle_(o){const G=new THREE.CircleGeometry(1,26);G.rotateX(-Math.PI/2);const m=new THREE.Mesh(G,new THREE.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{t:{value:0},k:{value:0}},vertexShader:'varying vec2 q;void main(){q=position.xz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
        fragmentShader:'varying vec2 q;uniform float t,k;void main(){float a=atan(q.y,q.x),d=length(q)+.045*sin(a*3.+t*2.)+.035*sin(a*5.-t*3.1),e=1.-smoothstep(.90,.96,d);if(e<.02)discard;vec3 c=mix(vec3(.075,.040,.17),vec3(.20,.10,.42),smoothstep(.25,.85,d));c=mix(c,vec3(.80,.64,1.),smoothstep(.83,.90,d));gl_FragColor=vec4(c,e*k*.95);}'}));
      const c=document.createElement('canvas');c.width=128;c.height=64;const x=c.getContext('2d');for(const X of[38,90]){x.fillStyle='#fff6d8';x.beginPath();x.ellipse(X,32,19,23,0,0,6.3);x.fill();x.fillStyle='#251b38';x.beginPath();x.ellipse(X,33,8,13,0,0,6.3);x.fill();x.fillStyle='#fff';x.beginPath();x.arc(X-3,26,4,0,6.3);x.fill()}
      const e=new THREE.Sprite(new THREE.SpriteMaterial({map:new THREE.CanvasTexture(c),transparent:true,depthWrite:false}));m.renderOrder=3;e.renderOrder=10;scene.add(m);scene.add(e);return{o,m,e,y:o.g.position.y,t:-dice()*.55,k:0,up:false,peek:1.2+dice()*3,look:0}}
    function hideAll(){/* after the end there's no reason to */if(TUTOR.tale.over)return;company_=true;if(pet)SHADE.hide();HUG.stop();for(const o of guests)if(!DEN.some(d=>d.o===o)&&o.g.visible){float(o.g.position.x,o.g.position.z,o.g.position.y+o.k.h*o.g.scale.x+.2,'!','#ff7d9a');DEN.push(puddle_(o))}}
    const comeOut=()=>{company_=false;for(const d of DEN){d.up=true;d.t=Math.max(0,1-d.k)*.5-dice()*.8}};
    function wipeDen(){company_=false;for(const d of DEN){scene.remove(d.m);scene.remove(d.e);d.m.geometry.dispose();d.m.material.dispose();d.e.material.map.dispose();d.e.material.dispose();if(d.o.g){d.o.g.position.y=d.y;d.o.hid=false}}DEN.length=0}
    function denStep(dt){for(let i=DEN.length;i--;){const d=DEN[i],o=d.o,s=o.g.scale.x,R=(o.k.r+.40)*s;if(!guests.includes(o)){scene.remove(d.m);scene.remove(d.e);DEN.splice(i,1);continue}d.t+=dt;if(d.t<0&&!d.up)continue;const u=Math.max(0,Math.min(1,d.t/.55));d.k=d.up?1-u:u;const k=d.k,e=ease(k);
        o.hid=k>.02;d.m.position.set(o.g.position.x,d.y+.075,o.g.position.z);d.m.material.uniforms.t.value=now2;d.m.material.uniforms.k.value=ease(Math.min(1,k*3));d.m.scale.setScalar(Math.max(.01,R*(d.up?ease(Math.min(1,k*2.6)):ease(Math.min(1,u*3)))));
        o.g.position.y=d.y-o.k.h*s*1.1*ease((k-.12)/.82);if(!d.up&&u<1)o.g.rotation.y+=dt*3*u;o.g.visible=k<.99;if(u<1&&dice()<40*dt){const a=dice()*6.283;art.spark(o.g.position.x+S(a)*R,d.y+.08,o.g.position.z+C(a)*R,[0xc9a2ff,0x9a6bff,0xe9d8ff][dice()*3|0],1,1.4,.05)}
        /* two eyes, for a moment */
        d.peek-=dt;if(k>.98&&d.peek<0&&d.look<=0){d.look=1.5+dice()*.8;d.peek=3+dice()*5}d.look=Math.max(0,d.look-dt);const h=d.look>0&&k>.9?Math.min(1,d.look*6)*(d.look%0.9<.08?.12:1):0;d.e.visible=h>.02;if(d.e.visible){d.e.position.set(o.g.position.x-F.x*.1,d.y+.20*h+.04,o.g.position.z-F.z*.1);d.e.scale.set(.52,.26*h,1)}
        if(d.up&&u>=1){o.g.position.y=d.y;o.g.visible=true;o.hid=false;scene.remove(d.m);scene.remove(d.e);d.m.geometry.dispose();d.m.material.dispose();d.e.material.map.dispose();d.e.material.dispose();DEN.splice(i,1)}}}
    const lower=()=>coven.floor(HALL.x,HALL.z,0);
    /* the visitor walks: along the way through the room, on the floor, stairs included, and around the devils that don't hide any more */
    const around_=()=>sv.ch<12?null:[...guests,pet].filter(o=>o&&!o.hid&&o.g.visible&&A(o.g.position.y-coven.floor(o.g.position.x,o.g.position.z,0))<.5).map(o=>[o.g.position.x,o.g.position.z,o.k.r*o.g.scale.x*.8]);
    function*walkIn(p,x,z,v,stop=0){const l=TRAIL.indoor(p.x,p.z,x,z,around_());if(!l)return;let n=l.length-1;while(n>1&&stop&&Math.hypot(l[n][0]-x,l[n][1]-z)<stop)n--;p.then=l.slice(1,n+1).filter((_,i,a)=>i%2===1||i===a.length-1).map(([x,z])=>({x,z,v}));p.to=p.then.shift()||null;for(let t=0;t<16&&p.to&&room;t+=D){if(stop&&Math.hypot(p.x-you.x,p.z-you.z)<stop&&A(p.y-you.y)<.5)break;yield 0}p.to=null;p.then=null}
    function outs_(p){if(!p)return;if(TALK.with(p))TALK.stop();if(p.o.g.parent)p.o.g.parent.remove(p.o.g);STAGE().wipe(p.o.g);if(JOBS.s.guest===p)JOBS.s.guest=null}
    /* on the way out. Nobody has seen a thing */
    const PUDDLE=['Did that puddle just blink?','Your roof is leaking. … It isn’t raining.','You’ve got a puddle over there. It’s got ears.'],/* and after the end, when they've seen all of them */HELLO=['Bye! Bye, all of you!','One of them waved at me!','They’re very polite, aren’t they?'];let puddle__=0,came_=null;
    /* j: what they need. Without it somebody has had a fright, see WORRY */
    function*knocks(c){const j=c.j,q0=WORRY.now(),J=j?JOBS.job(j):{w:q0.who},hall={x:HALL.x,z:HALL.z,o:{tall:1.7,g:{position:new THREE.Vector3(HALL.x,lower(),HALL.z),visible:true}}},open_=()=>j?!j.st:WORRY.now()===q0;
      MIND.think(j&&j.st?'Somebody’s at the door again.':'Somebody’s at the door!',2.6);shout(hall,j?'Knock, knock!':'Knock knock knock knock!',1.7);yield .45;hideAll();yield 1.7;if(!room){/* they're still outside, and she's out there now, too */hush_();return}
      /* not right on top of her */for(let t=0;t<5&&room&&Math.hypot(you.x-HALL.x,you.z-HALL.z)<1.5&&A(you.y-lower())<.9;t+=D)yield 0;if(!room)return;c.st='in';c.knocked=true;
      const p=STAGE().inn(J.w,HALL.x,HALL.z,Math.PI,j?'calm':'scared',lower());JOBS.s.guest=p;p.still=false;p.act='look';p.o.g.scale.setScalar(.01);for(let t=0;t<.22;t+=D){p.o.g.scale.setScalar(Math.min(1,.2+t*4));yield 0}p.o.g.scale.setScalar(1);
      yield*walkIn(p,up?.6:you.x,up?1.6:you.z,j?2.3:3,1.75);p.face=null;p.wave=1.5;TALK.forget(p);
      /* they wait for her. If she stands right there they start by themselves */
      let near_=0,ok=false;for(let t=0;t<60&&room&&!ok;t+=D){p.face=way(p,you);const q=gap(p,you),same=A(p.y-you.y)<.6;near_=same&&q<2.7&&!TALK.on()&&!busy()&&!trip&&!climb&&!emb&&!BAG.cooking&&!BAG.open?near_+D:0;if(near_>.55){near_=-3;TALK.ask(p)}if(TALK.with(p)){/* to each other, but turned a little to the camera */while(TALK.on()&&room){const a=way(p,you);p.face=a+lim(wrap(YAW-a),-.85,.85);yield 0}if(TALK.heard(p)){ok=true;break}TALK.forget(p)}else if(q>3.4&&t%7<D)p.wave=1.4;yield 0}
      /* she has gone out. They come after her */if(!room){outs_(p);there_(c);c.out_=true;c.loose=true;if(ok){c.asked=true;turnBack(c)}return}
      if(!ok&&open_()){shout(p,j?'I’ll come back later.':'I’ll wait outside.',2);yield 1.2}else if(!ok&&j&&j.st)yield .2;yield .35;p.face=null;
      if(ok&&(DEN.length||sv.ch>11&&(guests.length||pet))&&(puddle__++)%3===0){const l=sv.ch>11?HELLO:PUDDLE,t=l[(puddle__/3|0)%l.length];yield*together_(walkIn(p,HALL.x,HALL.z,2.1),(function*(){yield .7;shout(p,t,2.6);yield 2.6})())}else yield*walkIn(p,HALL.x,HALL.z,2.5);
      if(room)for(let t=0;t<.2;t+=D){p.o.g.scale.setScalar(Math.max(.01,1-t*5));yield 0}outs_(p);/* back down the road, or they wait out there until she comes out */if(ok||j){c.asked=ok||!j.st;turnBack(c)}else{there_(c);c.t=c.pat*.4}yield .5;comeOut();yield .9;
      if(j&&j.st&&sv.jobs.includes(j))look_up()}

    /* ---- in the village: somebody comes running after her ----
       They walk over to her and start to talk, as soon as she has a moment. True once she has heard them out. Not while there's something with teeth, and not if she runs off or goes inside */
    const scared__=p=>unrest()||demons.some(d=>d.mad&&!d.dead&&!d.stun&&gap(d.g.position,p)<9.5);
    function*comesTo_(p,hey,far=32){let said=false,ok=false,due=0,sx=0,sz=0,st=0;const no_=()=>room||scared__(p)||trip||acts||crew[p.kind]!==p;
      /* straight to her. Somebody who gets stuck on the fountain or a stall walks around it */for(let t=0;t<15&&!no_();t+=D){const q=gap(p,you);if(q>far)break;if(!said&&q<12&&!unseen(p)){said=true;p.wave=1.5;shout(p,hey,2.1)}if(q<2.3)break;const l=q||1,v=q>7?3.9:2.8;if((st+=D)>.7){const m=Math.hypot(p.x-sx,p.z-sz);sx=p.x;sz=p.z;st=0;if(m<.7&&q>3){const w=TRAIL.around(p.x,p.z,you.x,you.z)||[];if(w.length){p.then=w.map(([x,z])=>({x,z,v}));p.to=p.then.shift();due=2.2}}}
        if((due-=D)<=0||!p.to){p.then=null;p.to={x:you.x+(p.x-you.x)/l*1.8,z:you.z+(p.z-you.z)/l*1.8,v}}yield 0}
      if(crew[p.kind]!==p)return false;p.to=p.then=null;TALK.forget(p);
      if(gap(p,you)<5&&!no_())for(let t=0,n=0;t<16&&!ok&&!no_()&&gap(p,you)<9;t+=D){p.face=way(p,you);if(!TALK.on()&&free_()&&Math.hypot(vel.x,vel.z)<3.6&&gap(p,you)<3.6&&(n-=D)<=0){n=5;TALK.ask(p)}if(TALK.with(p)){while(TALK.on())yield 0;if(TALK.heard(p))ok=true;else TALK.forget(p)}yield 0}
      p.face=null;return ok}
    /* the same for somebody in the story: as soon as she's in the village they come out of nowhere in particular, and they try again until she has listened. from: where they are if she can't see it, l: what they say. Gives them back, they're still standing in front of her */
    let asks__=false;
    function*comesUp_(kind,l,hey,from_){for(;;){yield .2;if(room||!near(0,0,38)||!free_()||SCENE.busy||asks__||!DAY.day||jr)continue;asks__=true;let p=null;try{p=lead(kind);p.idle=null;
          if(from_&&(p.x>9e3||gap(p,you)>20)){/* out of sight, but close enough */const q=at(...from_);if(gap(q,you)>7&&(unseen(q)||gap(q,you)>15))put(p,q.x,q.z,way(q,you));else{yield .5;continue}}
          p.tell=l;if(yield*comesTo_(p,hey,44)){p.tell=null;return p}p.tell=null;if(crew[kind]===p){shout(p,'Later, then.',1.6);p.off={stay:true}}}finally{asks__=false;if(p)p.tell=null}yield 6}}
    function*stops(j){const J=JOBS.job(j),p=lead(J.w);p.idle=()=>JOBS.says(p)||[['Thank you!','happy']];try{yield*comesTo_(p,HEY[J.w]);
      p.idle=null;if(crew[J.w]===p){/* over to where they'll wait, or simply off */if(room||JOBS.stop(p)>=0||scared__(p))release(J.w);else leaves(p,[from(p,6,26)],1.9)}
      if(j.st&&sv.jobs.includes(j)){yield .6;look_up()}}finally{p.idle=null}}
    /* the first time she has to look up what helps */
    const look_up=()=>{if(!JOBS.unread().length)return;nudge('bagb');if(!has.has('cure')){give('cure');say('What helps, and what goes in, is in the recipe book. It’s in your bag.',4.6)}};


    /* ================= on the way to her =================
       Whoever needs something and can get away from their work comes to her place. On foot: out of the village, down the road, along the shore and up to her door, and later the same way back. If she isn't there they wait for a while.
       Wherever she runs into them they stop and ask right there. The baker, the seamstress and the innkeeper can't leave the village, so they wait until she's there. The priest would never come.
       As long as she can't see somebody, all that happens is that they get further along their way.
       w: who, j: what they need, or null if something has scared them (see WORRY), way: where they walk, s: how many metres of it they've done, asked: whether she has heard them out
       st: comes, waits (at her door), in (in her house, see knocks), talks (somewhere outside), goes (back home) */
    const COMING=[],TIED=/baker|seamstress|innkeeper|priest/,PACE_={girl:2.7,farmer:1.9,digger:1.9,shepherd:2.3,woodcutter:2.2,hunter:2.5},eyed={};let jrc=null,eye__=0,idle_=0;
    const LANE=ROAD0.slice(83,-1),KNOCK=at(-90.55,-88.0),ASIDE=[at(-91.15,-88.75),at(-88.2,-89.75)],called=k=>COMING.find(c=>c.w===k),active_=()=>COMING.filter(c=>c.st!=='goes');
    const unseen_=q=>unseen(q)||gap(q,you)>34,athome=()=>room&&!NAVE.in,yard=()=>athome()||!room&&gap(PORCH,you)<26;
    const line_=l=>{const o=[{x:l[0].x,z:l[0].z,s:0}];for(const q of l){const a=o[o.length-1],d=gap(a,q);if(d>.05)o.push({x:q.x,z:q.z,s:a.s+d})}return o};
    const spot_=(w,s)=>{let i=1;while(i<w.length-1&&w[i].s<s)i++;const a=w[i-1],b=w[i]||a,t=lim((s-a.s)/(b.s-a.s||1),0,1);return{x:a.x+(b.x-a.x)*t,z:a.z+(b.z-a.z)*t}};
    const laneAt=p=>{let b=0,d=1e9;LANE.forEach((q,i)=>{const m=gap(q,p);if(m<d){d=m;b=i}});return[b,d]};
    /* from wherever somebody is to her door: through the streets first, if they're still in the village */
    function wayTo(p,end){const off=p.x>9e3,[i,d]=off?[0,0]:laneAt(p),l=off?[]:[p];if(!off&&i<2&&d>1.5){const k=TOWN.tools.nearest(p);if(k)for(const n of TOWN.route(k,'w3'))l.push(TOWN.N[n])}
      return line_([...l,...LANE.slice(i<2?0:i+(gap(LANE[i],p)<1.2?1:0)),end])}
    const wayBack=p=>line_([p,...LANE.slice(0,laneAt(p)[0]+1).reverse()]);
    const sets_=(c,w)=>{c.way=w;c.L=w[w.length-1].s;c.s=0;c.s1=-9;c.due=2.5};
    /* somebody sets off. If nobody has looked at them for a while they may have done that long ago */
    function comes__(w,j){const p=folk_(w);if(!p||called(w)||crew[w]||gone.has(w))return null;const c={w,j,p:null,st:'comes',t:0,v:j?PACE_[w]||2.2:3.3,asked:false,cool:0,knocked:false,pat:j?T.linger:T.linger*1.5};sets_(c,wayTo(p,KNOCK));
      let s=Math.min(c.v*(now2-(eyed[w]===undefined?-1e4:eyed[w])),athome()?c.L-c.v*(5+dice()*9):c.L*(.4+.9*dice()));if(!athome())while(s>0&&(s=Math.min(s,c.L))>0&&(!unseen_(spot_(c.way,s))||gap(spot_(c.way,s),you)<24))s-=2;
      c.s=Math.max(0,s);if(j){j.door=true;j.out=true}COMING.push(c);if(c.s>=c.L-.4)there_(c);return c}
    const there_=c=>{c.st='waits';c.t=0;c.s=c.L;if(c.p){c.p.act='knock';c.p.since=0}};
    const turnBack=c=>{sets_(c,wayBack(c.p&&!room?c.p:KNOCK));c.st='goes';c.v=PACE_[c.w]||2.2;c.t=0};
    /* she can see them: from here on they really walk */
    function body_(c){let p=c.p;if(p&&crew[c.w]===p&&!c.loose)return p;p=c.p=lead(c.w,true);c.loose=false;let q=spot_(c.way,c.s);const w=c.st==='waits',b=spot_(c.way,Math.min(c.L,c.s+1));if(w)q=c.out_?ASIDE[0]:active_().indexOf(c)>0?ASIDE[1]:KNOCK;
      put(p,q.x,q.z,w?c.out_?way(q,you):way(q,PORCH):way(q,b));Object.assign(p,{v:w?0:c.v*.8,face:w?p.yaw:null,eye:null,hid:false,fear:0,act:w&&!c.out_?'knock':'stand',since:0,idle:()=>says_(c)});c.out_=false;return p}
    /* is there something to talk about: what they came for, or what she has made for them */
    const wants_=c=>!c.asked&&!c.over||!!(c.j&&c.j.st&&sv.jobs.includes(c.j)&&BAG.has(JOBS.job(c.j).k));
    const says_=c=>{const q=WORRY.now();return wants_(c)&&(c.j?JOBS.says(c.p):q&&q.who===c.w&&LINES.fright(c.p))||[[c.j&&c.j.st?'I’ll come by later and pick it up.':'Have a good day!','happy']]};
    /* home again, or not needed any more. Where she can see it they just go on with their day from there */
    function home_(c){COMING.splice(COMING.indexOf(c),1);const j=c.j,p=c.p,q=WORRY.now();if(j){j.out=false;if(!j.st&&sv.jobs.includes(j))JOBS.spot(j)}else if(!c.asked&&q&&q.who===c.w&&q.st===0)q.door=false;
      if(!p||crew[c.w]!==p)return;const o={x:p.x,z:p.z,yaw:p.yaw},near_=!room&&gap(p,you)<60;p.idle=null;p.hid=false;release(c.w);TOWN.late(p,0);if(near_&&p.x<9e3){Object.assign(p,o,{t:0,v:0});TOWN.setOff(p,p.n,laneAt(p)[0]<4?'w3':TOWN.tools.nearest(p)||'w3');p.o.g.visible=true}}
    /* the story needs everybody, or this one */
    function taken_(k){const c=called(k);if(!c)return;if(jrc===c){const g=jr;jr=jrc=null;jw=0;if(g)try{g.return()}catch(e){}}COMING.splice(COMING.indexOf(c),1);if(c.j){c.j.out=false;if(!c.j.st&&sv.jobs.includes(c.j))JOBS.spot(c.j)}const p=crew[k];if(p)Object.assign(p,{to:null,then:null,idle:null,face:null,eye:null,act:'stand',hid:false,fear:0})}
    function callsOff(){for(const c of[...COMING]){if(c===jrc||c.st==='in')continue;if(room||!c.p||unseen(c.p)&&gap(c.p,you)>6)home_(c);else if(!c.over){c.over=true;c.asked=true;if(c.st!=='goes')turnBack(c)}}}
    const HEY={girl:'Apothecary! Hey!',innkeeper:'Love! Over here!',digger:'Apothecary? When you’ve got a minute. No hurry.',farmer:'Yoo-hoo! Over here, dear!',shepherd:'Oh, good! There you are!',seamstress:'Have you got a moment?',baker:'Wait! I’ve got dough on my hands, but wait!',woodcutter:'… Excuse me.',hunter:'Hey. Got a minute?'},/* that one only makes sense where there's a door to knock on */hey_=(c,s)=>c.j&&c.j.st?'There you are!':c.w==='digger'&&Math.hypot(c.p.x-PORCH.x,c.p.z-PORCH.z)<20?'I didn’t want to knock.':HEY[c.w];
    /* outside: they've seen her, come over and ask. tapped: she came to them */
    function*meets(c,tapped){const p=c.p,was=c.st;c.st='talks';let ok=false;const scare_=()=>unrest()||demons.some(d=>d.mad&&!d.dead&&!d.stun&&gap(d.g.position,p)<9.5),gone__=()=>room||crew[c.w]!==p;p.to=p.then=null;p.act='stand';p.since=0;
      if(!tapped){p.face=way(p,you);p.wave=1.4;shout(p,hey_(c,was),2.2);yield .5;let st=0,sx=p.x,sz=p.z;
        for(let t=0;t<8&&!gone__()&&!scare_()&&!trip&&!p.talk;t+=D){const q=gap(p,you),v=q>6?3.8:2.6;if(q<2.3||q>15)break;if((st+=D)>.7){const m=Math.hypot(p.x-sx,p.z-sz);sx=p.x;sz=p.z;st=0;if(m<.5&&q>3)break}p.then=null;p.to={x:you.x+(p.x-you.x)/q*1.8,z:you.z+(p.z-you.z)/q*1.8,v};yield 0}
        if(crew[c.w]===p)p.to=null;if(!p.talk)TALK.forget(p)}
      if(!gone__()&&!scare_()&&(gap(p,you)<5||p.talk))for(let t=0,n=0;t<14&&!ok&&!gone__()&&!scare_()&&(gap(p,you)<8||p.talk);t+=D){p.face=way(p,you);if(!TALK.on()&&free_()&&Math.hypot(vel.x,vel.z)<3.6&&gap(p,you)<3.6&&(n-=D)<=0){n=5;TALK.ask(p)}if(TALK.with(p)){t=0;while(TALK.on())yield 0;if(TALK.heard(p))ok=true;else{TALK.forget(p);t=8}}yield 0}
      if(crew[c.w]!==p||!COMING.includes(c))return;p.face=null;if(ok){c.asked=true;const j=c.j;yield .3;turnBack(c);if(j&&j.st&&sv.jobs.includes(j)){yield .6;look_up()}return}
      /* she had no time. They go on to her door and wait there, or on home */
      c.cool=14;if(was==='goes')turnBack(c);else{const d=gap(p,KNOCK);sets_(c,d<9?line_([p,KNOCK]):wayTo(p,KNOCK));c.st='comes'}}
    function callStep(dt){
      if(!room&&(eye__-=dt)<0){eye__=.3;for(const p of TOWN.folk)if(p.x<9e3&&!unseen_(p))eyed[p.kind]=now2}
      /* the ones who can't get away call her over when she comes by */
      if(!room&&!on&&!acts)for(const j of sv.jobs)if(!j.st&&!j.door){const p=folk_(JOBS.job(j).w),q=gap(p,you);if(q>30)j.hi=0;else if(!j.hi&&q<9&&!p.led&&!p.talk&&!p.run&&!unseen(p)&&calm__()&&sayT<=0){j.hi=1;p.wave=1.5;shout(p,HEY[p.kind],2.2)}}
      if(!COMING.length)return;idle_=jobs_()?0:idle_+dt;if(idle_>1.5)callsOff();for(const c of[...COMING])oneCall(c,dt)}
    function oneCall(c,dt){c.cool-=dt;if(c.st==='in')return;const moves=c.st==='comes'||c.st==='goes';
      if(room){c.loose=true;c.out_=athome();if(moves)c.s+=c.v*dt}
      else{const p=body_(c);if(c.st==='talks')return;/* she has tapped them */if(p.talk){p.to=p.then=null;if(!jr&&wants_(c)){jr=meets(c,true);jrc=c;jw=0}return}
        const far_=gap(p,you)>80,n=SHUN.on?SHUN.near(p.x,p.z):null;
        /* something is raging close by: they stay away from it */
        if(n&&n.q<15&&!far_){p.then=null;p.fear=Math.min(1,p.fear+dt*3);if(n.q<9.5){const a=way(n,p);p.to={x:p.x+S(a)*3,z:p.z+C(a)*3,v:3.6}}else{p.to=null;p.face=way(p,n)}c.s1=-9;return}
        p.fear=Math.max(0,p.fear-dt*.8);
        if(moves&&far_){c.s+=c.v*dt;const q=spot_(c.way,c.s);p.x=q.x;p.z=q.z;p.to=null}
        else if(moves){/* how far they've come: the closest spot of the way, not far from the last one */let b=c.s,bd=1e9;for(let s=Math.max(0,c.s-1.6);s<=Math.min(c.L,c.s+4);s+=.4){const d=gap(spot_(c.way,s),p);if(d<bd){bd=d;b=s}}c.s=b;
          const q=spot_(c.way,Math.min(c.L,c.s+2.6)),e=c.L-c.s<2.6,a=way(p,q),h=wrap(way(p,you)-a),k=gap(p,you),o=k<2.4&&A(h)<1&&!e?(h>0?-1:1)*1.15*lim((2.4-k)/1.1,0,1):0;p.face=null;p.then=null;p.to={x:q.x+C(a)*o,z:q.z-S(a)*o,v:c.v,hard:!e};if(p.act!=='stand')p.act='stand';
          /* stuck on something */if((c.due-=dt)<0){c.due=2.5;if(c.s-c.s1<.8&&c.s1>=0&&k>1.6){if(unseen_(p)){c.s=Math.min(c.L,c.s+2.5);const u=spot_(c.way,c.s);p.x=u.x;p.z=u.z}else p.ghost=1.3}c.s1=c.s}}
        else if(c.st==='waits'){const q=active_().indexOf(c)>0?ASIDE[1]:KNOCK,l=gap(p,q),k=gap(p,you);/* she's right there: a step to the side, and they look at her */const to_=c.cool>0&&k<7;if(l>(to_?1.8:.6)){if(!p.to)p.to={x:q.x,z:q.z,v:1.6}}else if(!p.to){p.face=to_?way(p,you):way(p,PORCH);const act=to_?'stand':'knock';if(p.act!==act){p.act=act;p.since=0}}}}
      if(c.st==='comes'&&c.s>=c.L-.45)there_(c);else if(c.st==='goes'&&c.s>=c.L-.6){home_(c);return}
      if(c.st==='waits'){/* while she's here they have time, unless what they've come for isn't done yet */if(!yard()||c.j&&c.j.st&&!BAG.has(JOBS.job(c.j).k))c.t+=dt;/* long enough. Another time */if(c.t>c.pat&&c!==jrc)turnBack(c)}}

    /* ---- what comes next ---- */
    const calm__=()=>!trip&&!climb&&!me.down&&!TALK.on()&&!unrest()&&!emb&&!vowing()&&!busy()&&!run&&!dg&&!BAG.cooking&&!BAG.open&&!SCENE.busy&&!TUTOR.holds;
    let dot_=false,inV_=false;
    function jobStep(dt){const s=JOBS.s,q_=JOBS.unread().length>0;/* there's a page she hasn't seen yet */if(q_!==dot_){dot_=q_;$('bagb').classList.toggle('new',q_)}denStep(dt);if(s.guest){const p=s.guest;STAGE().act([p],dt);p.y+=(coven.floor(p.x,p.z,0)-p.y)*(1-Math.exp(-14*dt));p.o.g.position.y=p.y}callStep(dt);
      if(jr){jw-=dt;for(let i=0;i<4&&jr&&jw<=0;i++){const r=jr.next();if(r.done){jr=jrc=null;break}if(!r.value){jw=0;break}jw+=r.value}if(!jr&&!room&&DEN.length)wipeDen();return}
      if(DEN.length&&!s.guest)comeOut2();if(!jobs_())return;/* somebody from the story has something to say right here: that first */const ok=calm__()&&!Object.keys(signs).some(k=>{const p=crew[k]||folk_(k);return!room&&gap(p,you)<16});if(!ok){s.rest=Math.max(s.rest,room?2.2:1.2);return}
      /* somebody's at the door, or right in front of her */
      {const c=athome()?COMING.find(c=>c.st==='waits'&&!c.knocked&&(c.j?!c.j.st||BAG.has(JOBS.job(c.j).k):WORRY.now()&&WORRY.now().who===c.w&&WORRY.now().st===0)):room?null:COMING.find(c=>c.p&&c.st!=='in'&&c.cool<=0&&wants_(c)&&(!c.j||!c.j.st||BAG.has(JOBS.job(c.j).k))&&gap(c.p,you)<(c.st==='waits'?10.5:8.5)&&!unseen(c.p)&&free_());
        if(c){jr=athome()?knocks(c):meets(c);jrc=c;jw=0;return}}
      if(athome()){/* she goes out and comes back: they knock again */}else for(const c of COMING)c.knocked=false;
      if((s.rest-=dt)<=0){s.rest=1.5;if(active_().length)return;const go=(j,g)=>{jr=g;jw=0},J=j=>JOBS.job(j),
        /* somebody wants to come by. If she has left already they wait for her in the village */a=sv.jobs.find(j=>j.door&&!j.st&&!j.out&&may(J(j).w)),
        /* and whoever came to her door comes back for it, as long as she's still at home */b=athome()&&JOBS.open().find(j=>j.door&&may(J(j).w)&&(BAG.has(J(j).k)||BAG.ready(J(j).k))),
        /* in the village they come over to her, each of them once */c=!room&&near(0,0,34)&&sv.jobs.find(j=>{const p=folk_(J(j).w),q=gap(p,you);return!j.st&&!j.door&&(j.ran||0)<3&&p.kind!=='priest'&&may(p.kind)&&!p.run&&!asks__&&q<24&&q>3});
        if(a){if(!athome())JOBS.spot(a);else if(!comes__(J(a).w,a))JOBS.spot(a)}
        else if(b)comes__(J(b).w,b);
        else if(c){c.ran=(c.ran||0)+1;go(c,stops(c))}}}
    const comeOut2=()=>{if(DEN.some(d=>!d.up))comeOut()};
    /* where she should go at home: to the pot, as soon as there's something she can make */
    const jobWant=()=>(jobs_()||BAG.chosen)&&sv.ch>2&&!JOBS.s.guest&&BAG.next()?'pot':null;
    const jobHalt=()=>{const g=jr;jr=jrc=null;jw=0;if(g)try{g.return()}catch(e){}for(const c of COMING){if(c.j)c.j.out=false;if(c.p)Object.assign(c.p,{idle:null,hid:false})}COMING.length=0;if(JOBS.s.guest)outs_(JOBS.s.guest);JOBS.s.rest=3;wipeDen()};
