
    /* ================= her job: what happens around it =================
       jobs_: whether anybody comes at all right now. Not while the story needs everybody, and not before she knows what she's doing */
    let gate_=false,company_=false,jr=null,jw=0,cool_=0,led_=null,hint_=26;
    const jobs_=()=>!on&&!acts&&sv.tut>=99&&(sv.ch>=12||gate_||sv.ch===6&&did('people')&&!bell_);
    /* she helps people for a while before the story goes on. n: which time this is */
    function*work(n){const to=n*T.jobs;if(sv.cures>=to)return;gate_=true;/* nobody makes her wait for long */hint_=8;JOBS.s.rest=Math.min(JOBS.s.rest,5);try{while(sv.cures<to||jr)yield .5}finally{gate_=false}yield 1.5}
    const may=k=>{const p=folk_(k);return!!p&&!crew[k]&&!gone.has(k)&&!TOWN.absent(p)&&!talks[k]&&!WORRY.mine(p)&&!TALK.with(p)&&!(k==='hunter'&&sv.ch>=9&&sv.ch<12)&&(sv.ch!==6||MILL.state()>3||!/baker|seamstress/.test(k))&&(sv.ch!==6||k!=='shepherd'||did('sheep'))&&(sv.ch!==6||k!=='baker'||did('burn'))};

    /* ---- at home ----
       Two knocks. Her devils are gone at once: each one melts into a puddle on the floor, and now and then two eyes look out of it. Then the door opens and somebody comes up the stairs */
    const DEN=[];
    function puddle_(o){const G=new THREE.CircleGeometry(1,26);G.rotateX(-Math.PI/2);const m=new THREE.Mesh(G,new THREE.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{t:{value:0},k:{value:0}},vertexShader:'varying vec2 q;void main(){q=position.xz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
        fragmentShader:'varying vec2 q;uniform float t,k;void main(){float a=atan(q.y,q.x),d=length(q)+.045*sin(a*3.+t*2.)+.035*sin(a*5.-t*3.1),e=1.-smoothstep(.90,.96,d);if(e<.02)discard;vec3 c=mix(vec3(.075,.040,.17),vec3(.20,.10,.42),smoothstep(.25,.85,d));c=mix(c,vec3(.80,.64,1.),smoothstep(.83,.90,d));gl_FragColor=vec4(c,e*k*.95);}'}));
      const c=document.createElement('canvas');c.width=128;c.height=64;const x=c.getContext('2d');for(const X of[38,90]){x.fillStyle='#fff6d8';x.beginPath();x.ellipse(X,32,19,23,0,0,6.3);x.fill();x.fillStyle='#251b38';x.beginPath();x.ellipse(X,33,8,13,0,0,6.3);x.fill();x.fillStyle='#fff';x.beginPath();x.arc(X-3,26,4,0,6.3);x.fill()}
      const e=new THREE.Sprite(new THREE.SpriteMaterial({map:new THREE.CanvasTexture(c),transparent:true,depthWrite:false}));m.renderOrder=3;e.renderOrder=10;scene.add(m);scene.add(e);return{o,m,e,y:o.g.position.y,t:-dice()*.55,k:0,up:false,peek:1.2+dice()*3,look:0}}
    function hideAll(){/* after the end there's no reason to */if(sv.ch>11)return;company_=true;if(pet)SHADE.hide();HUG.stop();for(const o of guests)if(!DEN.some(d=>d.o===o)&&o.g.visible){float(o.g.position.x,o.g.position.z,o.g.position.y+o.k.h*o.g.scale.x+.2,'!','#ff7d9a');DEN.push(puddle_(o))}}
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
    function drop_(p){if(!p)return;if(TALK.with(p))TALK.stop();if(p.o.g.parent)p.o.g.parent.remove(p.o.g);STAGE().wipe(p.o.g);if(JOBS.s.guest===p)JOBS.s.guest=null}
    /* on the way out. Nobody has seen a thing */
    const PUDDLE=['Did that puddle just blink?','Your roof is leaking. There’s a puddle.','You’ve got a puddle over there. Several, actually.','Careful, it’s wet over there.'],/* and after the end, when they've seen all of them */HELLO=['Bye! Bye, all of you!','One of them waved at me!','That one took my apple. It can keep it.','They’re very polite, aren’t they?'];let puddle__=0,came_=null;
    /* j: what they need. Without it somebody has had a fright, see WORRY */
    function*knocks(j){const q0=WORRY.now(),J=j?JOBS.job(j):{w:q0.who},hall={x:HALL.x,z:HALL.z,o:{tall:1.7,g:{position:new THREE.Vector3(HALL.x,lower(),HALL.z),visible:true}}},open_=()=>j?!j.st:WORRY.now()===q0;
      say(j&&j.st?'Somebody’s at the door again.':'Somebody’s at the door!',2.6);shout(hall,j?'Knock, knock!':'Knock knock knock knock!',1.7);yield .45;hideAll();yield 1.7;if(!room)return;
      /* not right on top of her */for(let t=0;t<5&&room&&Math.hypot(you.x-HALL.x,you.z-HALL.z)<1.5&&A(you.y-lower())<.9;t+=D)yield 0;if(!room)return;
      const p=STAGE().inn(J.w,HALL.x,HALL.z,Math.PI,j?'calm':'scared',lower());JOBS.s.guest=p;p.still=false;p.act='look';p.o.g.scale.setScalar(.01);for(let t=0;t<.22;t+=D){p.o.g.scale.setScalar(Math.min(1,.2+t*4));yield 0}p.o.g.scale.setScalar(1);
      yield*walkIn(p,up?.6:you.x,up?1.6:you.z,j?2.3:3,1.75);p.face=null;p.wave=1.5;TALK.forget(p);
      /* they wait for her. If she stands right there they start by themselves */
      let near_=0,ok=false;for(let t=0;t<60&&room&&!ok;t+=D){p.face=way(p,you);const q=gap(p,you),same=A(p.y-you.y)<.6;near_=same&&q<2.7&&!TALK.on()&&!busy()&&!trip&&!climb&&!emb&&!BAG.cooking&&!BAG.open?near_+D:0;if(near_>.55){near_=-3;TALK.ask(p)}if(TALK.with(p)){/* to each other, but turned a little to the camera */while(TALK.on()&&room){const a=way(p,you);p.face=a+lim(wrap(YAW-a),-.85,.85);yield 0}if(TALK.heard(p)){ok=true;break}TALK.forget(p)}else if(q>3.4&&t%7<D)p.wave=1.4;yield 0}
      if(!room){drop_(p);if(j&&!j.st)JOBS.drop(j);return}
      if(!ok&&open_()){shout(p,j?'I’ll come back later.':'I’ll wait outside.',2);if(j)JOBS.drop(j);yield 1.2}yield .35;p.face=null;
      if(ok&&(DEN.length||sv.ch>11&&(guests.length||pet))&&(puddle__++)%3===0){const l=sv.ch>11?HELLO:PUDDLE,t=l[(puddle__/3|0)%l.length];yield*together_(walkIn(p,HALL.x,HALL.z,2.1),(function*(){yield .7;shout(p,t,2.6);yield 2.6})())}else yield*walkIn(p,HALL.x,HALL.z,2.5);
      if(room)for(let t=0;t<.2;t+=D){p.o.g.scale.setScalar(Math.max(.01,1-t*5));yield 0}drop_(p);yield .5;comeOut();yield .9;
      if(j&&j.st&&sv.jobs.includes(j))look_up()}

    /* ---- in the village: somebody comes running after her ---- */
    function*stops(j){const J=JOBS.job(j),p=lead(J.w);let said=false,ok=false;p.idle=()=>JOBS.says(p)||[['Thank you!','happy']];/* not now, there's something with teeth */const scare_=()=>unrest()||demons.some(d=>d.mad&&!d.dead&&!d.stun&&gap(d.g.position,p)<9.5);try{
      /* straight to her. Somebody who gets stuck on the fountain or a stall walks around it */let due=0,sx=0,sz=0,st=0;for(let t=0;t<15&&!room&&!scare_()&&!trip;t+=D){const q=gap(p,you);if(q>32)break;if(!said&&q<12&&!unseen(p)){said=true;p.wave=1.5;shout(p,JOBS.job(j).w==='girl'?'Apothecary! Hey!':'Apothecary!',1.9)}if(q<2.3)break;const l=q||1,v=q>7?3.9:2.8;if((st+=D)>.7){const m=Math.hypot(p.x-sx,p.z-sz);sx=p.x;sz=p.z;st=0;if(m<.7&&q>3){const w=TRAIL.around(p.x,p.z,you.x,you.z)||[];if(w.length){p.then=w.map(([x,z])=>({x,z,v}));p.to=p.then.shift();due=2.2}}}
        if((due-=D)<=0||!p.to){p.then=null;p.to={x:you.x+(p.x-you.x)/l*1.8,z:you.z+(p.z-you.z)/l*1.8,v}}yield 0}
      p.to=p.then=null;TALK.forget(p);
      if(gap(p,you)<5&&!room&&!scare_())for(let t=0,n=0;t<16&&!ok&&!room&&!scare_()&&gap(p,you)<9;t+=D){p.face=way(p,you);if(!TALK.on()&&free_()&&Math.hypot(vel.x,vel.z)<3.6&&gap(p,you)<3.6&&(n-=D)<=0){n=5;TALK.ask(p)}if(TALK.with(p)){while(TALK.on())yield 0;if(TALK.heard(p))ok=true;else TALK.forget(p)}yield 0}
      if(!ok&&!j.st){JOBS.drop(j);JOBS.s.rest=Math.max(JOBS.s.rest,45)}p.face=null;p.idle=null;if(crew[J.w]===p){/* over to where they'll wait, or simply off */if(room||JOBS.stop(p)>=0||scare_())release(J.w);else leaves(p,[from(p,6,26)],1.9)}
      if(j.st&&sv.jobs.includes(j)){yield .6;look_up()}}finally{p.idle=null}}
    /* the first time she has to look up what helps */
    const look_up=()=>{if(!JOBS.unread().length)return;nudge('bagb');if(!has.has('cure')){give('cure');say(room?'Something for that has to be in the recipe book.':'Something for that has to be in the recipe book. It’s in your bag.',4.2)}};

    /* ---- what comes next ---- */
    const calm__=()=>!trip&&!climb&&!me.down&&!TALK.on()&&!unrest()&&!emb&&!vowing()&&!busy()&&!run&&!dg&&!BAG.cooking&&!BAG.open&&!SCENE.busy&&!TUTOR.holds;
    let dot_=false;
    function jobStep(dt){const s=JOBS.s,q_=JOBS.unread().length>0;/* there's a page she hasn't seen yet */if(q_!==dot_){dot_=q_;$('bagb').classList.toggle('new',q_)}denStep(dt);if(s.guest){const p=s.guest;STAGE().act([p],dt);p.y+=(coven.floor(p.x,p.z,0)-p.y)*(1-Math.exp(-14*dt));p.o.g.position.y=p.y}
      if(jr){jw-=dt;for(let i=0;i<4&&jr&&jw<=0;i++){const r=jr.next();if(r.done){jr=null;break}if(!r.value){jw=0;break}jw+=r.value}if(!jr&&!room&&DEN.length)wipeDen();return}
      if(DEN.length&&!s.guest)comeOut2();if(!jobs_())return;const ok=calm__();if(!ok){s.rest=Math.max(s.rest,room?2.2:1.2);return}
      if((s.rest-=dt)<=0){const open=sv.jobs.length,go=(j,g)=>{jr=g;jw=0};
        const fr=WORRY.now();if(!room)came_=null;
        if(room&&!NAVE.in&&fr&&fr.door&&fr.st===0&&came_!==fr.who+fr.i){/* somebody who has had a fright, and won't stay outside */came_=fr.who+fr.i;s.rest=20+dice()*14;go(null,knocks(null))}
        else if(room&&!NAVE.in){/* somebody comes to pick it up, or somebody new */const b=JOBS.ready().find(j=>j.door&&may(JOBS.job(j).w));if(b){s.rest=20+dice()*12;go(b,knocks(b))}else if(open<(sv.ch===6&&!gate_?2:3)){const j=JOBS.next(may);if(j){j.door=true;s.rest=26+dice()*18;go(j,knocks(j))}else s.rest=12}else s.rest=10}
        else if(!room&&near(0,0,34)&&open<(sv.ch===6&&!gate_?2:3)){const c=k=>{const p=folk_(k),q=gap(p,you);return may(k)&&q<24&&q>4&&!p.run},j=JOBS.next(c);if(j){s.rest=30+dice()*25;go(j,stops(j))}else s.rest=5}
        else s.rest=4}
      lead_(dt)}
    const comeOut2=()=>{if(DEN.some(d=>!d.up))comeOut()};
    /* the lights help, unless the story or she herself wants to go somewhere: to what's missing, home to the pot, or to whoever is waiting for it */
    const set=(r,f,n,k)=>{led_={r,f,n,k};TRAIL.set(r,f,n)};
    function lead_(dt){if(room||aim||(cool_-=dt)>0)return;const m=TRAIL.mark;if(led_){if(m&&m.n===led_.n){/* somebody who has walked on */if(led_.k){const p=folk_(led_.k);if(p.x<9e3&&gap(p,you)>12&&Math.hypot(...RF(p).map((v,i)=>v-[led_.r,led_.f][i]))>6)set(...RF(p),led_.n,led_.k)}return}/* she took it off the map herself */if(!m&&!near(led_.r,led_.f,7)){led_=null;cool_=75;return}led_=null;cool_=1.6;return}if(m){cool_=2;return}cool_=1;
      const d=JOBS.ready().find(j=>!j.door);if(d){const p=folk_(JOBS.job(d).w);if(p.x<9e3&&gap(p,you)>9)return set(...RF(p),TALK.NAME[p.kind].replace('The ','the '),p.kind);return}
      const l=JOBS.recipes().filter(JOBS.knows);if(!l.length){if(JOBS.unread().length){if((hint_-=1)<0){hint_=30;nudge('bagb');say('What helps against that? It has to be in the recipe book.',4)}return}if(JOBS.ready().length){if(!near(...RF(PORCH),6))set(...RF(PORCH),'your place');return}if((gate_||sv.ch===6&&helped()>2)&&(hint_-=1)<0){hint_=40;say(sv.cures?'Who else needs something? Somebody will be at your door, or in the village.':'People need an apothecary. Somebody will be at your door, or in the village.',4.6);if(!near(0,0,30))set(0,-7.5,'the village')}return}
      const q=BAG.missing(l),b=Object.keys(q).map(k=>[k,BAG.best(k,1)[0]]).filter(v=>v[1]).sort((x,y)=>x[1].s-y[1].s)[0];if(!b){if(!near(...RF(PORCH),6))set(...RF(PORCH),'your pot');return}if(!near(b[1].r,b[1].f,8)||!TRAIL.around(you.x,you.z,at(b[1].r,b[1].f).x,at(b[1].r,b[1].f).z))set(b[1].r,b[1].f,'the '+BAG.THINGS[b[0]][0].toLowerCase())}
    /* where she should go at home: to the book the first time, and to the pot as soon as there's something she can make */
    const jobWant=()=>(jobs_()||BAG.chosen)&&!JOBS.s.guest?JOBS.unread().length?'herbs':BAG.next()?'pot':null:null;
    const jobHalt=()=>{const g=jr;jr=null;jw=0;if(g)try{g.return()}catch(e){}gate_=false;led_=null;if(JOBS.s.guest)drop_(JOBS.s.guest);JOBS.s.rest=9;sv.jobs=sv.jobs.filter(j=>j.st);wipeDen()};
