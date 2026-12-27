  /* ================= the story =================
     From her first day at her own place to the end. sv.ch says which chapter she is in, sv.did what has happened along the way. Every chapter is a script: it says what comes next, waits until it's done, and plays its scenes.
     After a reload, or if something went wrong, it starts at the beginning of that chapter and leaves out what has already happened. Nobody ever tells her to go after a devil: she hears about things, and goes on her own */
  const TALE=(()=>{
    const did=k=>sv.did.includes(k),note=(...l)=>{for(const k of l)if(!did(k))sv.did.push(k);keep()},undo=(...l)=>{sv.did=sv.did.filter(k=>!l.includes(k));keep()};
    let run_=null,rest=0,acts=false,aim=null,want=null,tries=0,enters=null,locked=null,revive=null,offs=null,all_calm=false,no_circle=false;const talks={},signs={},stay={},gone=new Set(),cast=[],sets=[];
    const RF=p=>[p.x*RT.x+p.z*RT.z,p.x*F.x+p.z*F.z],R_=p=>RF(p)[0],near=(r,f,q)=>!room&&Math.hypot(...RF(you).map((v,i)=>v-[r,f][i]))<q;
    /* nothing going on that somebody would be in the way of */
    const free_=()=>!trip&&!climb&&!me.down&&!TALK.on()&&!unrest()&&!emb&&!vowing()&&!busy()&&!run&&!dg,quietly=()=>free_()&&!stag.t&&sayT<=0&&!tip_&&!BAG.open;
    function*calmly(s=0){let t=0;while(t<=s){t=free_()?t+D:0;if(!s&&free_())return;yield 0}}
    /* where it goes on. The lights lead there, also after a reload, unless she has put a mark of her own on the map */
    function goto_(r,f,name){aim=[r,f,name];if(!near(r,f,4))TRAIL.set(r,f,name)}
    const unaim=()=>{const m=TRAIL.mark;if(aim&&m&&m.n===aim[2])TRAIL.clear();aim=null};
    const toFolk=k=>{const p=folk_(k);if(p.x<9e3)goto_(...RF(p),TALK.NAME[k].replace('The ','the '))};
    /* what comes next, in a few words. And again after a while, if she takes her time */
    function*until(ok,text,{every=17,first=.2,t=3.8}={}){let w=first;while(!ok()){if((w-=.2)<=0&&quietly()){say(typeof text==='function'?text():text,t);w=every;if(aim&&!TRAIL.mark&&!room)TRAIL.set(...aim)}yield .2}}
    /* the lights come back if she has lost them, or was there already and went away again */
    const keepUp=()=>{if(aim&&!TRAIL.mark&&!room&&!near(aim[0],aim[1],14)&&free_())TRAIL.set(...aim)};
    /* somebody in the village has something to say. They stay where she finds them, with a small bubble over their head, and it goes on once she has heard them out */
    /* over to where she'll find them. If nobody sees it they're simply there */
    const calls_=(k,at)=>{const p=folk_(k);if(p.led||p.x>9e3||at.includes(p.n)&&!p.path)return;const s=p.day[at[0]];if((room||gap(p,you)>26||unseen(p))&&(room||gap(s,you)>20))Object.assign(p,{n:at[0],x:s.x,z:s.z,yaw:s.at,path:null,run:null,scare:0,act:s.act,t:s.t1,since:0,stuck:0,v:0});else if(!p.path)p.t=0};
    const track=k=>{const p=folk_(k);if(p.x>9e3||p.led||!free_())return;if(!aim||Math.hypot(...RF(p).map((v,i)=>v-aim[i]))>6&&(room||gap(p,you)>12))toFolk(k);else keepUp()};
    function*hear(kind,l,{sign='talk',at=null,also=null,seek=false}={}){const p=folk_(kind);TALK.forget(p);talks[kind]=l;if(sign)signs[kind]=sign;if(at){stay[kind]=at;p.late=0;calls_(kind,at)}while(!TALK.heard(p)||TALK.on()){if(also)also();if(seek)track(kind);yield .1}delete talks[kind];delete signs[kind];delete stay[kind];TALK.forget(p)}
    /* a few things at the same time, each at its own pace */
    function*together_(...l){const q=l.map(g=>({g,w:0,on:true}));while(q.some(o=>o.on)){for(const o of q){if(!o.on)continue;o.w-=D;for(let i=0;i<4&&o.on&&o.w<=0;i++){const r=o.g.next();if(r.done)o.on=false;else if(!r.value){o.w=0;break}else o.w+=r.value}}yield 0}}

    /* ---- scenes ---- */
    /* nobody can walk around in the middle of it, and nothing else begins */
    function*staged(f){yield*calmly(.15);HUG.stop();BAG.shut();target=null;if(!tip_){sayT=0;tipEl.classList.add('gone')}acts=deep=hold=true;$c.add('scene');try{yield*f()}finally{ends()}}
    const ends=()=>{$c.remove('scene');box.classList.remove('keep');acts=deep=hold=false;look=null;close=0;SCENE.free();done()};
    /* the screen goes dark, and when it gets light again everything is somewhere else */
    function*cut(f){while(trip)yield 0;let ok=false;travel(()=>{f();ok=true});while(!ok)yield 0;yield .12}
    /* somebody who is only here for this scene. kind, where, which way they look, how they feel, what they've brought */
    const hire=(kind,r,f,a,mood='calm',mob=null)=>{const p=STAGE().one(kind,r,f,a,mood,mob);cast.push(p);return p},dismiss=(...l)=>{for(const p of l.length?l:[...cast]){if(p.o.g.parent)p.o.g.parent.remove(p.o.g);STAGE().wipe(p.o.g);const i=cast.indexOf(p);if(i>=0)cast.splice(i,1)}};
    /* a piece of scenery: made once, and there as long as the story needs it */
    const put_=(name,f)=>{let s=sets.find(s=>s.name===name);if(!s){s=STAGE().batch(f);s.name=name;sets.push(s)}s.show(true);return s},drop=name=>{const i=sets.findIndex(s=>s.name===name);if(i>=0){sets[i].drop();sets.splice(i,1)}};
    const face=(p,o,k=0)=>{const a=way(p,o);p.face=a+wrap(YAW-a)*k;return p.face},look_=(r,f,tr,tf,k=0)=>{const a=way(at(r,f),at(tr,tf));return a+wrap(YAW-a)*k};
    const walks=(p,l,v)=>{p.then=l.map(([r,f,a])=>({...at(r,f),v,a}));p.to=p.then.shift()};
    /* he tells it, and the pictures show something else */
    function*tells(kind,l){TALK.tell(kind,l);yield 0;while(TALK.on())yield 0}
    /* what she thinks. It's up long enough to read it */
    function*thinks(t,s){say(t,s||1.6+t.length*.05);yield s||1.5+t.length*.05}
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
    const hides=p=>sv.ch>=12&&p.kind==='priest'||gone.has(p.kind)&&(left_.has(p.kind)||!seen_(p));
    function leaving_(){if(!gone.size){left_.clear();away_to=null;return}for(const k of left_)if(!gone.has(k))left_.delete(k);if(room||trip)return;
      const l=[];for(const k of gone){const p=folk_(k),c=crew[k];if(left_.has(k)){/* through the door, and in */if(c&&c.off&&away_to&&gap(c,at(...away_to))<.95)release(k);continue}if(c&&!(c.off&&c.off.stay))continue;left_.add(k);if(seen_(p))l.push(p)}
      if(!l.length)return;const W=away_to?TRAIL.ways(l,...away_to):[];l.forEach((p,i)=>{const c=lead(p.kind),w=W[i];c.idle=null;c.fear=0;leaves(c,w&&w.length?[...w.slice(1),at(...away_to)]:[from(c,6,26)],p.kind==='girl'?3:2+(i*.37)%.7)})}

    /* ---- devils ---- */
    const alive=h=>!!h&&!!h.d&&mine.includes(h),wild=h=>alive(h)&&h.d.fear>0&&!h.d.stun,/* she has taken it off. Only that counts */tamed=h=>alive(h)&&!!h.friend&&!h.d.fear&&!h.d.stun;
    /* one that is here because of the story. fear: it has gone berserk. hp: how much it can take */
    function devil(kind,r,f,{fear=0,hp=0,easy=0,wakes=0}={}){const h=guest(kind,r,f),d=h.d;if(easy)d.easy=true;if(hp)d.hp=d.max=hp*T.ehp;if(fear){d.fear=1;d.dark.value=1;h.raged=true}h.wakes=()=>h.sees===undefined?wakes:h.sees;return h}
    /* and one that comes running at her from somewhere she can't see */
    function ambush(kind,o={}){const q=from(you,9,18,.35),h=devil(kind,...RF(q),{fear:1,wakes:60,...o});wake(h.d);return h}
    /* it doesn't give up halfway */
    const hot=h=>{/* she went through a door in between, and everybody has caught their breath. It's still on it */if(alive(h)&&h.raged&&!h.friend&&!h.d.fear&&!h.d.stun)h.d.fear=1;if(wild(h)){const p=h.d.g.position;h.d.home.x=p.x;h.d.home.z=p.z}};
    const drop_h=h=>{if(alive(h))away(h)};
    /* it trots along behind her for a while, with a stick in its mouth, because she's the best thing that has ever happened to it. until: when it has had enough */
    function pal(h,far_){const d=h.d;h.sees=0;carry(d);WILD.start(d,(function*(){const m=d.mind,p=d.g.position;WILD.peek(d,you,1e9);WILD.mark(d,'heart');WILD.pose(d,WILD.POSE.imp.wag,.15);yield 1;for(;;){if(far_()||!d.g.visible)break;const q=gap(p,you);if(q>2.5){WILD.pose(d,null,.12);WILD.do.send(d,you.x,you.z,q>6?5.6:q>4?4:2.6,2)}else{m.go=null;m.aim=way(p,you);WILD.pose(d,WILD.POSE.imp.wag,.15)}yield 0}
        /* further on there are people. It waits there, and looks after her */
        m.go=null;m.aim=way(p,you);WILD.pose(d,WILD.POSE.imp.bow,.2);yield 1.6;WILD.pose(d,null,.2);const a=way(you,p);yield*WILD.do.go(d,p.x+S(a)*16,p.z+C(a)*16,4.4,1,6);yield 1e9})(),4)}

    /* ---- what everybody would like from her ---- */
    const helped=()=>(MILL.state()>3?1:0)+(did('sheep')?1:0)+(did('burn')?1:0);
    const people=['baker','seamstress','shepherd','farmer','girl','digger','woodcutter','innkeeper','priest','hunter'];
    /* whoever was calm goes wild again, but not the ones somebody has stopped being afraid of */
    function relapse(){const l=[];for(const n of sv.free){const g=packs[n>>5];if(!g||over(g)||g.kinds[0]==='boss'||dice()<.35){l.push(n);continue}g.who.forEach(h=>{h.free=h.friend=false;h.back=0})}sv.free=l;for(const g of packs)moodOf(g);for(const k in berserk){const b=berserk[k];if(Math.hypot(b.r,b.f)<150)b.told=true}keep();chartFear()}
