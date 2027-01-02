
  /* ================= the story =================
     Every chapter is a script: it says what comes next, waits until it's done, and plays its scenes. After a reload, or if something went wrong, it starts at the beginning of that chapter and leaves out what has already happened.
     1 the return, 2 the house, 3 the first patients, 4 better days and tea for the priest, 5 the sermon, 6 a bad night, 7 the innkeeper's voice, 8 the way home that doesn't fit, and the door, 9 she asks the priest, 10 he turns on her, 11 the last night, 12 after the end */
  const TALE=(()=>{
    const did=k=>sv.did.includes(k),note=(...l)=>{for(const k of l)if(!did(k))sv.did.push(k);keep()},undo=(...l)=>{sv.did=sv.did.filter(k=>!l.includes(k));keep()};
    let run_=null,rest=0,acts=false,aim=null,want=null,tries=0,enters=null,locked=null,revive=null;const talks={},signs={},stay={},gone=new Set(),cast=[],sets=[];
    const RF=p=>[p.x*RT.x+p.z*RT.z,p.x*F.x+p.z*F.z],R_=p=>RF(p)[0],near=(r,f,q)=>!room&&Math.hypot(...RF(you).map((v,i)=>v-[r,f][i]))<q;
    /* nothing going on that somebody would be in the way of */
    const free_=()=>!trip&&!climb&&!me.down&&!TALK.on()&&!unrest()&&!emb&&!vowing()&&!busy()&&!run&&!dg,quietly=()=>free_()&&!stag.t&&sayT<=0&&!MIND.on&&!tip_&&!BAG.open;
    function*calmly(s=0){let t=0;while(t<=s){t=free_()?t+D:0;if(!s&&free_())return;yield 0}}
    /* where it goes on, as far as the story goes. Whether the lights lead there is up to QUEST */
    function goto_(r,f,name){aim=[r,f,name];QUEST.kick()}
    const unaim=()=>{aim=null;QUEST.kick()};
    const toFolk=k=>{const p=folk_(k);if(p.x<9e3)goto_(...RF(p),TALK.NAME[k].replace('The ','the '))};
    /* what comes next, in a few words. And again after a while, if she takes her time */
    function*until(ok,text,{every=17,first=.2,t=3.8}={}){let w=first;while(!ok()){if((w-=.2)<=0&&quietly()){const q=typeof text==='function'?text():text;if(q)say(q,t);w=q?every:first}yield .2}}
    /* the lights come back if she has lost them, or was there already and went away again */
    const atMill=()=>{const s=MILL.state();return!room&&(s===1||s===2)&&gap(you,MILL.YARD)<24};
    /* that's what QUEST is for now */const keepUp=()=>{};
    /* somebody in the village has something to say. They stay where she finds them, with a small bubble over their head, and it goes on once she has heard them out */
    /* over to where she'll find them. If nobody sees it they're simply there */
    const calls_=(k,at)=>{const p=folk_(k);if(p.led||p.x>9e3||at.includes(p.n)&&!p.path)return;const s=p.day[at[0]];if((room||gap(p,you)>26||unseen(p))&&(room||gap(s,you)>20))Object.assign(p,{n:at[0],x:s.x,z:s.z,yaw:s.at,path:null,run:null,scare:0,act:s.act,t:s.t1,since:0,stuck:0,v:0});else if(!p.path)p.t=0};
    const track=k=>{const p=folk_(k);if(p.x>9e3||p.led||!free_())return;if(!aim||Math.hypot(...RF(p).map((v,i)=>v-aim[i]))>6&&(room||gap(p,you)>12))toFolk(k);else keepUp()};
    function*hear(kind,l,{sign='talk',at=null,also=null,seek=false}={}){const p=folk_(kind);TALK.forget(p);talks[kind]=l;if(sign)signs[kind]=sign;if(at){stay[kind]=at;p.late=0;calls_(kind,at)}while(!TALK.heard(p)||TALK.on()){if(also)also();if(seek)track(kind);yield .1}delete talks[kind];delete signs[kind];delete stay[kind];TALK.forget(p)}
    /* a few things at the same time, each at its own pace */
    function*together_(...l){const q=l.map(g=>({g,w:0,on:true}));while(q.some(o=>o.on)){for(const o of q){if(!o.on)continue;o.w-=D;for(let i=0;i<4&&o.on&&o.w<=0;i++){const r=o.g.next();if(r.done)o.on=false;else if(!r.value){o.w=0;break}else o.w+=r.value}}yield 0}}

    /* ---- scenes ---- */
    /* nobody can walk around in the middle of it, and nothing else begins */
    let step_=false;/* a scene is taking a step right now. So whoever starts another one during that is a part of it */
    function*staged(f){const part=step_;/* two of them at the same moment: the second one waits until the first one is over */for(;;){yield*calmly(.15);if(part||!acts)break;while(acts)yield .1;yield .4}
      HUG.stop();BAG.shut();target=null;if(!tip_){sayT=0;tipEl.classList.add('gone')}acts=deep=hold=true;$c.add('scene');const it=f();try{for(;;){const was=step_;let r;step_=true;try{r=it.next()}finally{step_=was}if(r.done)return r.value;yield r.value}}finally{if(it.return)it.return();ends()}}
    const ends=()=>{DOES.end();EARS.tune=null;EARS.set(null);art.U.shut=false;$c.remove('scene');box.classList.remove('keep');acts=deep=hold=false;look=null;close=0;SCENE.free();done()};
    /* the screen goes dark, and when it gets light again everything is somewhere else */
    function*cut(f){while(trip)yield 0;let ok=false;travel(()=>{f();ok=true});while(!ok)yield 0;yield .12}
    /* somebody who is only here for this scene. kind, where, which way they look, how they feel, what they've brought */
    const hire=(kind,r,f,a,mood='calm',mob=null)=>{const p=STAGE().one(kind,r,f,a,mood,mob);cast.push(p);return p},dismiss=(...l)=>{for(const p of l.length?l:[...cast]){if(p.o.g.parent)p.o.g.parent.remove(p.o.g);STAGE().wipe(p.o.g);const i=cast.indexOf(p);if(i>=0)cast.splice(i,1)}};
    /* a piece of scenery: made once, and there as long as the story needs it */
    const put_=(name,f)=>{let s=sets.find(s=>s.name===name);if(!s){s=STAGE().batch(f);s.name=name;sets.push(s)}s.show(true);return s},drop=name=>{const i=sets.findIndex(s=>s.name===name);if(i>=0){sets[i].drop();sets.splice(i,1)}};
    const face=(p,o,k=0)=>{const a=way(p,o);p.face=a+wrap(YAW-a)*k;return p.face},look_=(r,f,tr,tf,k=0)=>{const a=way(at(r,f),at(tr,tf));return a+wrap(YAW-a)*k};
    const walks=(p,l,v)=>{p.then=l.map(([r,f,a])=>({...at(r,f),v,a}));p.to=p.then.shift()};
    /* a talk in which more than one person has something to say: by(p, line, line …) says who. She looks at whoever is speaking, unless she sits */
    const by=(p,...l)=>l.map(q=>Object.assign(q,{by:p})),ME={kind:'you'},/* goes on by itself after a moment */cuts=(q,s=.7)=>Object.assign(q,{auto:s});
    function*says(l,still_){const f=l[0].by;TALK.tell(f.kind,l,f.o?f:null);yield 0;while(TALK.on()){const w=TALK.partner&&TALK.partner.who;if(w&&!still_)turnsTo(w);yield 0}}
    function*tells(kind,l,who=null){TALK.tell(kind,l,who);yield 0;while(TALK.on())yield 0}
    /* what she thinks. It's up long enough to read it */
    /* in her head, over her head. speaks__: out loud */
    function*thinks(t,s){MIND.think(t,s||1.6+t.length*.05);yield s||1.5+t.length*.05}
    function*tells_(t,s){MIND.speak(t,s||1.6+t.length*.05);yield s||1.5+t.length*.05}
    /* over somebody's head, and then a moment to read it */
    function*speaks(p,t,s,keep_){const T=s||1.5+t.length*.055;shout(p,t,T+.2);if(keep_)sh.keep=true;p.mouth=T;yield T}
    /* somebody says something, and meanwhile he tells his side of it */
    const aloud=(p,t)=>{shout(p,t,60);sh.keep=true;box.classList.add('keep')},mute_=()=>{hush_();box.classList.remove('keep')};
    /* dark wisps from one place to another, in an arc. They set out one after the other. a, b: functions that give [x, y, z] */
    function*stream(a,b,T=1.6,{n=40,up=1.1,s=.42,w=.22}={}){let q=0;for(let t=0;t<T;t+=D){q+=D*n;while(q>1){q--;const u=Math.min(1,dice()*Math.min(1,t/T*1.9)),A_=a(),B=b(),h=S(u*Math.PI)*up,e=.02,x=v=>lerp(A_[0],B[0],v),y=v=>lerp(A_[1],B[1],v)+S(v*Math.PI)*up,z=v=>lerp(A_[2],B[2],v);art.smoke(x(u)+(dice()-.5)*w,y(u)+(dice()-.5)*w,z(u)+(dice()-.5)*w,(x(u+e)-x(u))/e*.55,(y(u+e)-y(u))/e*.55,(z(u+e)-z(u))/e*.55,s*(.7+.5*u),.8+dice()*.4,.92)}yield 0}}
    const head=(p,h=1.55)=>()=>{const o=p.o?p.o.g.position:p.g?p.g.position:p;return[o.x,o.y+h,o.z]};

    /* ---- who isn't around ---- */
    /* whoever she can see right then walks off first: to where they're all going, or simply out of sight. The others are gone already */
    let away_to=null;const left_=new Set();
    const seen_=p=>!room&&!trip&&p.x<9e3&&!!p.o&&p.o.g.visible&&!unseen(p);
    const hides=p=>gone.has(p.kind)&&(left_.has(p.kind)||!seen_(p));
    function leaving_(){if(!gone.size){left_.clear();away_to=null;return}for(const k of left_)if(!gone.has(k))left_.delete(k);if(room||trip)return;
      const l=[];for(const k of gone){const p=folk_(k),c=crew[k];if(left_.has(k)){/* through the door, and in */if(c&&c.off&&away_to&&gap(c,at(...away_to))<.95)release(k);continue}if(c&&!(c.off&&c.off.stay))continue;left_.add(k);if(seen_(p))l.push(p)}
      if(!l.length)return;const W=away_to?TRAIL.ways(l,...away_to):[];l.forEach((p,i)=>{const c=lead(p.kind),w=W[i];c.idle=null;c.fear=0;leaves(c,w&&w.length?[...w.slice(1),at(...away_to)]:[from(c,6,26)],p.kind==='girl'?3:2+(i*.37)%.7)})}

    /* ---- devils ---- */
    const /* she has kept it, so it isn't out there any more */kept_=h=>!!h&&(!!h.kept||!!h.d&&h.d.dead>1e8),alive=h=>!!h&&!!h.d&&!kept_(h)&&mine.includes(h),wild=h=>alive(h)&&h.d.fear>0&&!h.d.stun,/* she has taken it off. Only that counts */tamed=h=>alive(h)&&!!h.friend&&!h.d.fear&&!h.d.stun;
    /* one that is here because of the story. fear: it has gone berserk. hp: how much it can take */
    function devil(kind,r,f,{fear=0,hp=0,easy=0,wakes=0}={}){const h=guest(kind,r,f),d=h.d;if(easy)d.easy=true;if(hp)d.hp=d.max=hp*T.ehp;if(fear){d.fear=1;d.dark.value=1;h.raged=true}h.wakes=()=>h.sees===undefined?wakes:h.sees;return h}
    /* and one that comes running at her from somewhere she can't see */
    function ambush(kind,o={}){const q=from(you,9,18,.35),h=devil(kind,...RF(q),{fear:1,wakes:60,...o});wake(h.d);return h}
    /* it doesn't give up halfway */
    const hot=h=>{/* she went through a door in between, and everybody has caught their breath. It's still on it */if(alive(h)&&h.raged&&!h.friend&&!h.d.fear&&!h.d.stun)h.d.fear=1;if(wild(h)){const p=h.d.g.position;h.d.home.x=p.x;h.d.home.z=p.z}};
    const drop_h=h=>{if(alive(h))away(h)};

    /* she walks there by herself */
    let path=null;function*goes(x,z,v=2.2,T=6){path={x,z,v};for(let t=0;t<T&&path&&Math.hypot(path.x-you.x,path.z-you.z)>.12;t+=D)yield 0;path=null}
    const steer=()=>{const x=path.x-you.x,z=path.z-you.z,l=Math.hypot(x,z)||1;return[(x*RT.x+z*RT.z)/l,-(x*F.x+z*F.z)/l,Math.min(path.v,.5+l*2.4),'walk']};
    const turnsTo=(o,k=9)=>{yaw=turn(yaw,way(you,o),1-Math.exp(-k*D))};
    /* whoever isn't needed any more goes, as soon as nobody is looking */
    const fades=h=>{h.sees=0;const f=()=>{if(!alive(h))return;const p=h.d.g.position;if(room||gap(p,you)>30||unseen(p)&&gap(p,you)>16)drop_h(h);else later_.push(f)};later_.push(f)},later_=[];
    /* where she has walked, so somebody can come after her */
    const steps_=[];const treads=()=>{const l=steps_[0];const m=l?Math.hypot(l.x-you.x,l.z-you.z):9;if(m>5)steps_.length=0;if(m>.3){steps_.unshift({x:you.x,z:you.z});if(steps_.length>90)steps_.pop()}},/* somebody who walks d metres behind her. Whoever has fallen back goes to the closest spot of her path first and then along it, so nobody runs into a wall. l: how far it still is */follows=(p,d)=>{const n=Math.min(steps_.length-1,Math.round(d/.3));if(n<0)return{x:you.x,z:you.z,l:0};let b=n,m=1e9;for(let j=n;j<steps_.length;j++){const e=gap(steps_[j],p);if(e<m-.05){m=e;b=j}}const q=steps_[m>1.2?b:Math.max(n,b-5)];return{x:q.x,z:q.z,l:gap(q,p)+(b-n)*.3}};
    /* a talk with somebody who is right there. It goes on once she has heard them out */
    function*talkTo(p,l){TALK.forget(p);const was=hold;hold=false;try{for(let w=0;;){lines=l;talker=p;if(!TALK.on()&&(w-=D)<=0){if(!TALK.ask(p)){w=.1;yield 0;continue}}while(TALK.on())yield 0;if(TALK.heard(p))break;w=.6;yield 0}}finally{lines=talker=null;hold=was}}
    /* somebody puts something on, or gets it back. o: a mesh that belongs to them from now on */
    const people=['baker','seamstress','shepherd','farmer','girl','digger','woodcutter','innkeeper','priest','hunter'];

    /* ================= what they call out =================
       Only in the village, and at most once a minute: when she leaves, when she comes back, and after the sermon in between. Once nobody talks to her any more nobody calls out, either */
    const HEARD={baker:'Is something burning? … Oh. It’s my bread.',seamstress:'Did you hear that? … It was my scissors.',woodcutter:'Did something growl? … It was my belly.',priest:'Who’s knocking? … Who’s knocking?'},
      GOES_={seamstress:'Be careful out there!',shepherd:'If you see a cloud, run!',farmer:'Stay on the road, dear!',innkeeper:'Come back before it gets dark, love!',digger:'Take care. I’m in no hurry.',girl:'Can I come?'},
      /* each of these only once */RETURNS={baker:['She’s back! In one piece!','Is that mud? That’s a lot of mud.'],farmer:['There she is! Not a scratch!','You’ve been running again! I can tell, dear.'],woodcutter:['You’re back. That’s good.'],girl:['You’re back! What did you see? What did you see?','Did you bring me something? A stick is fine.'],hunter:['Still in one piece. Again.'],seamstress:['You’ve got leaves in your hair.'],shepherd:['Did you see any clouds out there?'],innkeeper:['You look hungry, love!'],digger:['You came back. Good. I’ve got no hole ready.']},comes_n={},heard_=new Set();let mut=40,out_t=0;
    function muttering(dt){if(sv.ch<3||shut_()||room||!TOWN.folk||!DAY.day)return;const d=Math.hypot(you.x,you.z);if(d>46){out_t+=dt;mut-=dt;return}if((mut-=dt)>0||sh||acts||!free_()||me.down)return;mut=.35;
      const v=Math.hypot(vel.x,vel.z),go=(vel.x*you.x+vel.z*you.z)/((v||1)*(d||1));for(const p of TOWN.folk){if(p.led||p.inside||!p.o||!p.o.g.visible||p.run||p.talk||p.hid||gap(p,you)>6.2||unseen(p)||signs[p.kind]||talks[p.kind])continue;const k=p.kind;
        const t=out_t>40&&RETURNS[k]&&RETURNS[k][comes_n[k]||0]?RETURNS[k][(comes_n[k]=(comes_n[k]||0)+1)-1]:d>13&&v>2&&go>.55&&GOES_[k]&&!heard_.has('g'+k)?(heard_.add('g'+k),GOES_[k]):vil()===2&&!heard_.has(k)&&HEARD[k]?(heard_.add(k),HEARD[k]):null;if(!t)continue;
        out_t=0;mut=60+dice()*30;if(heard_.size>9)heard_.clear();shout(p,t,2+t.length*.045);p.hi=Math.max(p.hi,12);return}}

    /* ---- it's getting dark, and everybody goes home. Whoever is close to her says good night, each of them once ---- */
    const BYES_={farmer:'Good night! Straight home, you hear me?',seamstress:'It’s getting dark. Off you go.',shepherd:'Is it dark already? I’m going in. Good night!',baker:'Good night! I have to be up at four.',woodcutter:'… Good night.',innkeeper:'Home with you, love! It’s getting dark.',girl:'Mama says I have to go in. Good night!',digger:'Good night. Sleep well. Not too well.',hunter:'Get home. I mean it.'},/* after the end nobody's afraid of the dark anymore */BYES9_={farmer:'Good night! And good night to your dog!',seamstress:'Good night! I’m only lighting one candle today.',shepherd:'Good night! I’ll count them once more. All ten.',innkeeper:'Good night, love! Come and sing with us tomorrow.',hunter:'Good night. Say hello to them out there.'},byes_=new Set();let bye_=1;
    function goodnight(dt){if(!DAY.dusk){byes_.clear();bye_=1;return}if(room||shut_()||(bye_-=dt)>0||sh||acts||!free_())return;bye_=.25;let b=null,bd=9;for(const p of TOWN.folk){const l=gap(p,you);if(l<bd&&BYES_[p.kind]&&!p.inside&&!byes_.has(p.kind)&&p.o&&p.o.g.visible&&!p.talk&&!p.hid&&!p.run&&!unseen(p)&&!(signs[p.kind]||talks[p.kind])){bd=l;b=p}}
      if(!b)return;const t=did('after')&&BYES9_[b.kind]||BYES_[b.kind];byes_.add(b.kind);b.wave=1.6;b.hi=Math.max(b.hi||0,20);shout(b,t,1.8+t.length*.045);bye_=2.4+t.length*.045}
    /* ---- something on today's list is done. It stays there with a check mark until the next morning. k: its picture, t, s: what it says, n: it belonged to the night ---- */
    const tick=(k,t,s,n=0)=>{if(sv.today.some(q=>q.t===t&&q.s===s))return;sv.today.push({k,t,s,n:n?1:0});keep();QUEST.done(k,t,s)};

    /* ================= how things stand =================
       vil: how the village is doing. 0 at first, 1 better days, 2 after the sermon, 3 nobody talks to her, 4 the last night, 5 after that */
    const vil=()=>sv.ch<4?0:sv.ch<5||sv.ch===5&&!did('sermon')?1:sv.ch<10?2:sv.ch<11?(did('turned')?3:2):sv.ch>11||did('small')?5:4,/* nobody talks to her */shut_=()=>vil()===3||vil()===4;
    const CH={};
