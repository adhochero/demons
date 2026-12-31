/* ================= what she hears =================
   The ears of the game: they watch what goes on around her and tell SND (main.js) what to play, where, and how loud. Whatever happens only once says so itself, right where it happens.
   Nothing here changes the game, and it has its own dice */
const EARS=(()=>{
  const S=Math.sin,C=Math.cos,A=Math.abs,M=Math,lim=(v,a,b)=>v<a?a:v>b?b:v,rnd=(a,b)=>a+M.random()*(b-a),one=l=>l[M.floor(M.random()*l.length)],xz=(r,f)=>({x:RT.x*r+F.x*f,z:RT.z*r+F.z*f}),away=(x,z)=>M.hypot(x-P.position.x,z-P.position.z);
  const at=(o,v=1,far=20,m={})=>({x:o.x,z:o.z,v,far,...m});
  /* ---- her feet ---- */
  let foot=0,used=0,was='';
  /* at home: where the rugs lie, on which floor, and the stone in front of the fire */
  const RUGS=[[.49,1.20,1.75,1.5],[-2.89,1.86,.55,1.5],[.85,-3.09,.60,1.5],[-2.40,5.30,.85,-1.2]];
  /* what she's walking on */
  function under(x,z){if(room){if(NAVE.in)return'stone';const y=P.position.y;for(const[a,b,r,h]of RUGS)if(A(y-h)<.2&&M.hypot(x-a,z-b)<r)return'rug';return y<-1.0||A(y-1.5)<.2&&M.hypot(x-POT_.x,z-POT_.z)<1.5?'stone':'wood'}
    if(art.lift(x,z)>.012)return'wood';if(art.cobbleAt(x,z)<.05)return'stone';const w=art.waterAt(x,z),n=place;if(n==='The marsh'&&w<2.2||w<.62)return'mud';if(n==='Ember fields')return'ash';if(art.pathAt(x,z)<.02||art.tillAt(x,z)<0)return'dirt';return art.strewn(x,z)>.55?'leaves':'grass'}
  function steps(mode,v){const n=M.floor(phase/M.PI-.5);if(n===foot)return;foot=n;if(me.down||trip||TUTOR.rides||mode==='dodge'||v<.35&&mode!=='climb')return;
    if(mode==='climb'){SND.play('rung',{r:rnd(.96,1.05)});if(M.random()<.28)SND.play('creak',{v:.45});return}
    const p=P.position,on=under(p.x,p.z),l=n&1,/* how fast she really is, 0: walking, 1: running. Out of breath it's the same steps, only at the pace she still manages */k=lim((v-T.walk)/M.max(.5,T.sprint-T.walk),0,1),run=k>.5;/* the longer she walks, the less you'd notice it */const g=(.84+.10*k)*(l?1:.86)*rnd(.80,1.06)*(1-.42*used);
    SND.play('step.'+on,{v:g,r:(l?1:1.04)*rnd(.955,1.045)*(1+.06*k),pan:l?-.07:.07,gap:.09});
    /* a few leaves lie everywhere, and planks give way now and then */
    if(on==='grass'&&M.random()<.16+art.strewn(p.x,p.z))SND.play('step.leaves',{v:g*rnd(.25,.55),r:rnd(.95,1.1)});if(on==='wood'&&M.random()<(room?.05:.10))SND.play('creak',{v:rnd(.25,.5)});if(run&&M.random()<.13)SND.play('cloth',{v:rnd(.35,.6)})}
  /* ---- the country around her ---- */
  let place='',lookT=0,birdT=3,bellT=rnd(60,140),strikes=0,strikeT=0,beastT=2,callT=3,quiet=0;const water={d:99,x:0,z:0,lake:0},FALLS=art.falls||[],FOUNT={x:.2,z:.1};
  /* where the closest water is */
  function look(){place=placeAt();const p=P.position,w=art.waterAt(p.x,p.z);let b=99,X=0,Z=0,wet=0,n=0;for(const r of[2,3.6,5.5,8,11,15])for(let i=0;i<12;i++){const a=i*.5236+r,x=p.x+S(a)*r,z=p.z+C(a)*r;n++;if(art.waterAt(x,z)<0){wet++;if(r<b){b=r;X=x;Z=z}}}
    water.d=w<3.6?M.max(0,w):b;water.x=X;water.z=Z;water.lake=F.x*p.x+F.z*p.z<-104?1:0}
  const near=(o,R)=>{const d=away(o.x,o.z);return d>=R?0:M.pow(1-d/R,1.9)},side=o=>lim(((o.x-P.position.x)*SND.ear.rx+(o.z-P.position.z)*SND.ear.rz)/9,-.8,.8);
  /* how windy, how many leaves. The wind comes and goes */
  const AIR={'The meadow':[.95,.35],'Far farm':[.8,.4],'The old ruin':[1,.3],'Standing stones':[.95,.45],'Ember fields':[1,.12],'Lakeside':[.75,.35],'The marsh':[.7,.3],'The village':[.45,.35],'Small homes':[.5,.45],'The mill':[.45,.4],'Churchyard':[.75,.45],'Church':[.55,.4],'Deep forest':[.6,1],'Berry woods':[.55,.9],'The gorge':[.7,.5],'Waterfall':[.5,.5]};
  /* who sings there by day */
  const SING={'The village':['bird.sparrow','bird.sparrow','bird.dove','bird.robin'],'Small homes':['bird.sparrow','bird.robin','bird.tit','bird.dove'],'The mill':['bird.robin','bird.sparrow','bird.trill'],'Church':['crow','bird.dove','bird.sparrow'],'Churchyard':['crow','crow','bird.robin'],'The old ruin':['crow','crow','bird.trill'],'Ember fields':['crow'],'The marsh':['frog','frog','frog','crow','bird.trill'],'The meadow':['bird.trill','bird.trill','bird.tit','bird.robin'],'Far farm':['bird.sparrow','bird.trill','bird.robin'],'Lakeside':['bird.trill','bird.robin','frog'],'Deep forest':['bird.pecker','bird.tit','bird.robin','crow','bird.dove'],'Berry woods':['bird.robin','bird.tit','bird.pecker','bird.robin'],'Travelling show':['crow','bird.tit']},ELSE=['bird.robin','bird.tit','bird.robin','bird.pecker','bird.trill'];
  let gust=.6;
  function country(dt){const t=now2,e=EVE.k,p=P.position;gust+=(lim(.62+.28*S(t*.19)+.20*S(t*.083+1.3)+.12*S(t*.43),.18,1.1)-gust)*(1-M.exp(-.8*dt));
    const[w,l]=AIR[place]||[.6,.65],far=scared;SND.loop('wind',(.35+.75*gust)*w*(1+.25*far),0,.94+.12*gust,.8);SND.loop('leaves',l*M.pow(gust,1.5)*1.05,.15*S(t*.11),1,.8);
    {const d=water.d,k=d<16?M.pow(1-d/16,1.8):0,s=water.d<3.6?0:side(water);if(water.lake)SND.loop('lake',M.min(1,k*1.25),s,1,.5);else if(place!=='The marsh')SND.loop('stream',k*(place==='The gorge'?1.35:1),s,1,.5);else SND.loop('lake',k*.25,s,.8,.5)}
    let f=0,o=null;for(const q of FALLS){const g=near(q,46);if(g>f){f=g;o=q}}if(o)SND.loop('falls',f*1.15,side(o),1,.5);
    {const g=near(FOUNT,13);if(g>.01)SND.loop('fountain',g,side(FOUNT))}
    /* the mill: the water that pushes the wheel, each of its twelve boards in the moment it goes in, the axle that groans at the same spot of every round, and the cogs inside. While the webs hold it, it only strains now and then */
    {const o=MILL.hub,g=near(o,30),v=MILL.spin,w=MILL.wheel;if(g>.01){SND.loop('wheel',g*(.30+.70*M.min(1,v/.5)),side(o),lim(.84+.25*v,.84,1.12),.4);const n=w?M.floor((w.rotation.z+7)/.5236)%12:0,at_=m=>({x:o.x,z:o.z,far:28,...m});
      if(n!==board){board=n;if(v>.06){const k=lim(v/.62,.3,1.6);SND.play('wheel.dip',at_({v:rnd(.6,1)*(.55+.45*k),r:rnd(.92,1.07)*(.94+.06*k),gap:.2}));if(n%3===1)SND.play('wheel.tok',at_({v:rnd(.5,.9),r:rnd(.92,1.06),at:.18}));if(n===4||n===10&&M.random()<.4)SND.play('wheel.creak',at_({v:rnd(.6,1),r:rnd(.92,1.05),gap:1.5}))}}
      else if(v<.02&&(strainT-=dt)<=0){strainT=rnd(5,11);if(!fighting())SND.play('wheel.creak',at_({v:.6,r:rnd(.78,.90)}))}}}
    {const c=TUTOR.tale.camp&&TUTOR.tale.camp();if(c){const g=near(c,15);if(g>.01){SND.loop('fire',g,side(c));if((popT-=dt)<=0){popT=rnd(1.6,6);SND.play('crack',{v:g*rnd(.4,.9),pan:side(c),r:rnd(.8,1.25)})}}}}
    if(e>.35)SND.loop('crickets',lim((e-.35)*1.5,0,1)*(place==='Ember fields'?.2:1),.25,1,1.2);
    /* the closest one that has gone wild. Where it is, no bird sings */
    let q=99,b=null;for(const d of demons)if(d.fear>0&&!d.dead&&!d.stun&&d.g.visible){const v=dist2(d.g.position,p);if(v<q){q=v;b=d}}scared+=((q<17?M.pow(1-q/17,.7):0)-scared)*(1-M.exp(-1.5*dt));if(b&&q<17)SND.loop('dread',scared*1.1,side(b.g.position),1,.6);
    if((birdT-=dt)<=0){birdT=rnd(2.4,7.5)*(place==='The marsh'?.6:1);if(!fighting()&&scared<.12&&!quiet){const a=rnd(0,6.283),r=rnd(6,15),n=e>.5?(M.random()<.4?'owl':null):one(SING[place]||ELSE);if(n)SND.play(n,{x:p.x+S(a)*r,z:p.z+C(a)*r,v:rnd(.55,1.1),r:rnd(.94,1.05),far:26})}}
    /* the bell of the church, now and then. You hear it a long way off */
    if((bellT-=dt)<=0){bellT=rnd(210,340);if(!fighting()&&!quiet&&away(...Object.values(xz(33,19)))<120){strikes=3;loud_=.40}}
    if(strikes&&(strikeT-=dt)<=0){strikeT=2.7;strikes--;bell(loud_)}}
  let board=-1,strainT=3;
  let loud_=.40;/* the church calls them together: louder, and for a while */const toll=n=>{strikes=n;strikeT=0;loud_=.78;bellT=rnd(260,340)};
  const bell=v=>{const c=xz(33,19),d=room&&!NAVE.in?999:away(c.x,c.z);if(d<170)SND.play('bell',{v:v*M.pow(1-d/170,1.4),pan:side(c)*.6,to:'amb'})};
  const fighting=()=>DUEL.left>0||unrest();let scared=0;
  /* ---- at home, and in the church ---- */
  const POT_={x:-1.92,z:-.5};let popT=2,blubT=1;
  function inside(dt){if(NAVE.in){SND.loop('hall',1,0,1,.6);SND.loop('wind',.16,0,.8,.8);return}const g=near(POT_,9.5),y=A(P.position.y-1.5)>1?.55:1,s=side(POT_);if((popT-=dt)<=0){popT=rnd(2.5,9);SND.play('crack',{v:(.10+.34*g)*y*rnd(.5,1),pan:s,r:rnd(.8,1.25)})}if((blubT-=dt)<=0){blubT=rnd(1.2,4.5);SND.play('blub',{v:(.12+.5*g)*y*rnd(.4,1),pan:s,r:rnd(.75,1.3)})}SND.loop('pot',(.10+.42*g)*y,s);SND.loop('fire',(.10+.40*g)*y,s);SND.loop('wind',.15,.2,.75,.8);
    const st=BAG.stirs;if(st>.02)SND.loop('stir',lim(st*.36,0,1.1),s,lim(.7+st*.10,.6,1.5),.08)}
  /* ---- everybody else's feet, and the big ones' ---- */
  const trod=new WeakMap();
  function treads(o,x,z,l){let q=trod.get(o);if(!q){trod.set(o,{x,z,d:0});return false}const s=M.hypot(x-q.x,z-q.z);q.x=x;q.z=z;if(s>1.5||s<1e-4)return false;if((q.d+=s)<l)return false;q.d=0;return true}
  /* ---- the devils: calm ones hum to themselves, wild ones don't ---- */
  function devils(dt){callT-=dt;const p=P.position;let who=null,wq=99;for(const d of demons){if(d.dead||!d.g.visible)continue;const o=d.g.position,q=dist2(o,p);if(q>19)continue;
      if(d.kind==='brute'&&treads(d,o.x,o.z,d.rush?1.2:.85))SND.play('step.heavy',at(o,d.mad?1:.24,18,{r:rnd(.93,1.06),gap:.1}));if(d.kind==='spider'&&!d.hop&&treads(d,o.x,o.z,1.2))SND.play('spider.calm',at(o,.42,13,{i:0,r:rnd(1.05,1.3),gap:.3}));
      if(d.kind==='fire'&&q<8)fires=M.max(fires,.34*M.pow(1-q/8,1.5));
      if(d.stun||d.vow||d.ash!==undefined)continue;d.voice=(d.voice===undefined?rnd(1,7):d.voice)-dt;if(d.voice<=0&&q<(d.fear||d.mad?15:12)&&q<wq){who=d;wq=q}}
    if(who&&callT<=0){const d=who,o=d.g.position;if(d.mad){d.voice=rnd(3,6);callT=.9;SND.play(d.kind+'.mad',at(o,.42,19,{r:rnd(1.04,1.12)}))}else if(d.fear){d.voice=rnd(3.5,8);callT=1.4;SND.play(d.kind+'.mad',at(o,.30,17,{r:rnd(.86,.95)}))}else{d.voice=rnd(6,15);callT=1.3;SND.play(d.kind+'.calm',at(o,.8,14,{r:rnd(.95,1.06)}))}}
    /* the one that goes along with her, and the ones at home */
    const all=pet?[pet,...(room?guests:[])]:room?guests:[];for(const o of all){const g=o.g.position,q=dist2(g,p);if(!o.g.visible||q>12)continue;if(o.kind==='brute'&&o===pet&&treads(o,g.x,g.z,.95))SND.play('step.heavy',at(g,.10,12,{r:rnd(1.05,1.2),gap:.1}));if(o.kind==='fire'&&q<6)fires=M.max(fires,.2*M.pow(1-q/6,1.5));
      o.voice=(o.voice===undefined?rnd(6,20):o.voice)-dt;if(o.voice<=0){o.voice=rnd(o===pet?22:14,o===pet?48:36);if(callT<=0&&!fighting()&&!TALK.talks()&&!HUG.with(o)){callT=1.5;SND.play(o.kind+'.calm',at(g,.62,12,{r:rnd(.97,1.06)}))}}}
    if(fires>.01&&!room)SND.loop('fire',fires,0,1.1);fires=0}
  let fires=0;
  /* ---- the animals ---- */
  const CALL={sheep:[5,13],goose:[8,20],duck:[7,18],hen:[4,11],cat:[25,60]};
  function herd(dt){beastT-=dt;const l=HERD.near;if(!l||room)return;for(const b of l){const q=b.seen||99;if(q>17)continue;const f=b.fear>0||b.esc>0;
      if(f&&!b.wasF){if(b.k==='hen'){SND.play('hen',at(b,.9,16,{i:4,r:rnd(1.05,1.2),gap:.5}));SND.play('flap',at(b,.8,15))}else if(b.k==='goose'){SND.play('goose',at(b,1,18,{r:rnd(1,1.1),gap:.5}));SND.play('flap',at(b,1,15,{r:.8}))}else SND.play(b.k,at(b,.8,18,{r:rnd(1.08,1.2),gap:.7}))}b.wasF=f;
      if(b.k==='goose'){const h=b.hissT>0;if(h&&!b.wasH)SND.play('goose.hiss',at(b,1,12,{gap:1.2}));b.wasH=h}
      if(b.k==='duck'){const d=b.dipT>0;if(d!==!!b.wasD)SND.play('blub',at(b,d?.8:.55,12,{r:rnd(1.1,1.4)}));b.wasD=d}
      if(b.flap>.9&&!b.wasL&&!f)SND.play('flap',at(b,.55,12,{r:b.k==='hen'?1.15:.85}));b.wasL=b.flap>.5;
      const[c,d]=CALL[b.k]||[9,20];b.voice=(b.voice===undefined?rnd(c*.3,d):b.voice)-dt*(b.lie>.5?.5:1);if(b.voice<=0){b.voice=rnd(c,d)*(1+l.length*.06);if(beastT<=0&&!fighting()){beastT=rnd(.5,1.5);SND.play(b.k,at(b,rnd(.5,.9),17,{r:(b.s>1.2?.94:1)*rnd(.96,1.05)}))}}
      if(b.k==='cat'&&q<1.6&&!fighting())SND.loop('purr',.5*M.pow(1-q/1.6,.8),side(b))}}
  /* ---- the people. Two who talk do it aloud, and whoever works makes a noise ---- */
  const past=(p,k,u,t)=>{const a=p.ear||(p.ear={}),w=a[k];a[k]=u;return w!==undefined&&w<t&&u>=t&&u-w<1};
  function people(){if(room&&!JOBS.s.guest)return;for(const p of room?[JOBS.s.guest]:TOWN.folk){if(!p||!p.o||!p.o.g.visible)continue;const q=away(p.x,p.z);if(q>15)continue;const fast=(p.v||0)>2;
      if(treads(p,p.x,p.z,fast?.95:.62)&&q<9)SND.play(room?'step.wood':'step.soft',at(p,room?.4:fast?1:.7,10,{r:rnd(.92,1.08),gap:.06}));if(TALK.with(p)||p.run||room)continue;
      const h=p.wave>1.3;if(h&&!p.wasW)SND.play(p.kind+(p.kind==='priest'?'.hm':'.oh'),at(p,.7,12,{i:0}));p.wasW=h;const s=p.start>0;if(s&&!p.wasS){SND.play('gasp',at(p,.8,10));SND.play(p.kind+'.oh',at(p,.8,12,{i:0,at:.12,r:1.06}))}p.wasS=s;if(p.path||p.v>.25||p.talk)continue;const u=p.since;
      if(p.act==='dig'){if(u%9.6<7.2&&past(p,'d',u%9.6%2.4,.6))SND.play('dig',at(p,.9,14,{r:rnd(.94,1.06)}))}else if(p.act==='stack'||p.act==='stack2'){if(past(p,'s',u%6.4,1.5))SND.play('log',at(p,.8,13))}else if(p.act==='serve'){if(past(p,'c',u%6.2,1.3)||past(p,'e',u%6.2,2.9))SND.play('clink',at(p,rnd(.5,.9),12))}
      else if(p.act==='bake'||p.act==='oven'){if(past(p,'b',u%6.4,.9))SND.play('scrape',at(p,.8,12))}else if(p.act==='hang'){if(past(p,'h',u%5.2,.6))SND.play('cloth',at(p,.9,11))}else if(p.act==='pick'){if(past(p,'p',u%6,1.6))SND.play('snap',at(p,.35,10))}
      else if(p.act==='claps'){if(past(p,'k',(u*8.5/M.PI)%1,.5))SND.play('clap',at(p,rnd(.6,1),12,{gap:.1}))}else if(p.act==='laughs'){if(past(p,'l',u%2,.1))SND.play(p.kind+(SND.list.has(p.kind+'.ha')?'.ha':'.oh'),at(p,.8,13))}else if(p.act==='hop'||p.act==='jumps'){if(past(p,'j',u%6.8,.4))SND.play('girl.ha',at(p,.6,13))}else if(p.act==='preach'){if(q>2.5&&past(p,'r',u%4.4,.4))gab('priest',2.4,'.',p,.62)}
      if(p.mate&&p.wave<=0&&q>2.5&&!TALK.on()&&!/bake|dig|hang|pick/.test(p.act)){const T=3.2,n=M.floor(now2/T);if((n+(p.i<p.mate.i?1:0))%2&&past(p,'m',now2-n*T,.3))gab(p.kind,rnd(1,1.9),M.random()<.3?'?':'.',p,.55)}}}
  /* ---- talking ----
     Everybody has a handful of whole sentences in a language that doesn't exist (vox/): .s said, .q asked, .x called out, .w worried, each from short to long. And .hm, .oh, and .ha for those who laugh.
     Out of those comes the one that fits what's written: about as long as it takes to read, and it ends the same way */
  const HAS=/^(priest|hunter|woodcutter|baker|shepherd|digger|farmer|seamstress|innkeeper|girl|witch|old)$/,said={};let words=[];
  /* the best one of those that haven't been heard for a while */
  function fit(n,T){const c=SND.count(n),w=said[n]||(said[n]=[]);let b=-1,bd=1e9;for(let i=0;i<c;i++){if(!SND.ready(n,i))continue;const a=w.lastIndexOf(i),d=A(M.log(SND.long(n,i)/T))+(a<0?0:.35+.8*(a+1)/w.length)+M.random()*.20;if(d<bd){bd=d;b=i}}if(b>=0){w.push(b);if(w.length>c-1>>1)w.shift()}return b}
  const say_=(n,i,p,v,t,r,far=13)=>{const h=SND.play(n,{...(p?at(p,v,far):{v}),i,at:t,r,gap:0});if(h)words.push(h);return t+SND.long(n,i)/r};
  /* one sentence. T: about how long, end: . ? ! or …, t: in how many seconds. Gives back when it's over */
  function gab(kind,T,end,p,v=1,t=0,r=1,far=13){if(!HAS.test(kind)||!SND.on)return t;SND.need([kind+'.'],true);let n=kind+'.'+({'?':'q','!':'x','…':'w'}[end]||'s');if(!SND.count(n))n=kind+'.s';const i=fit(n,T);return i<0?t:say_(n,i,p,v*(end==='!'?1.08:1),t,r*rnd(.985,1.015),far)}
  /* they stop, but nobody stops in the middle of a sound. later: whoever is in the middle of a sentence may finish it */
  const hush=(f=.2,later)=>{const t=SND.now();for(const h of words)if(h.end>t&&!(later&&h.t<=t))h.stop(h.t>t?0:f);if(!later)words=[]};
  /* a whole line, the way it's written. What's short is said in one breath with what comes next */
  const LITTLE=/^(h+m+|m+h*m+|huh|oh+|o+h|ah+|aw+|ha(h|(,? ha)+))(?![a-z])[,.!?… ]*/i;
  function speak(kind,text,mood,p,s=46,v=1){hush(.2);if(!HAS.test(kind)||!SND.on)return;SND.need([kind+'.'],true);let t=M.max(.07,hers-now2);const t0=t,r=mood==='happy'?1.02:mood==='scared'?1.03:mood==='sad'?.98:1,l=[],m=LITTLE.exec(text);
    if(m){const w=m[1].toLowerCase(),ask=/\?/.test(m[0]),n=kind+(/^ha/.test(w)&&SND.count(kind+'.ha')?'.ha':/m|^hu/.test(w)?'.hm':'.oh');if(SND.count(n)){t=say_(n,ask?SND.count(n)-1:0,p,v,t,r)+(/,/.test(m[0])?.02:.16);text=text.slice(m[0].length)}}
    for(const q of text.match(/[^.!?…]+[.!?…]*/g)||[]){const n=q.trim().length;if(n<2)continue;const e=/\?/.test(q)?'?':/!/.test(q)?'!':/…/.test(q)||mood==='sad'||mood==='scared'?'…':'.',o=l[l.length-1];if(o&&(o.n<13||n<9)&&o.n+n<60){o.n+=n;if(e!=='.')o.e=e}else l.push({n,e})}
    for(const q of l){if(t-t0>2.7)break;t=gab(kind,lim(.26+.0255*q.n,.4,1.9),q.e,p,v,t,r)+(q.e==='…'?.30:rnd(.13,.22))}}
  /* and what she answers. Only a few words, and they wait for it */
  let hers=0;function answer(t){hush(.15);const no=/^(no\b|not|never)/i.test(t),n=/\?/.test(t)?'witch.q':no&&M.random()<.5?'witch.hm':/!/.test(t)?'witch.x':'witch.s',i=fit(n,lim(.24+.02*t.length,.3,.9));if(SND.play(n,{i,v:.95,gap:0}))hers=now2+SND.long(n,i)*.9}
  /* what the paper says is said aloud. Tapped on to the end: they finish what they're saying, and that's it */
  let line=null,late=0;
  function talks(){const q=TALK.saying,says=()=>speak(q.kind,q.text,TALK.s.mood,q.p&&q.p.voice?null:q.p);if(q!==line){line=q;late=0;if(q){/* somebody who has just turned up: their voice takes a moment */if(HAS.test(q.kind)&&!SND.ready(q.kind+'.s',0)){hush(.2);SND.need([q.kind+'.'],true);late=now2+1.2}else says()}else hush(.25)}else if(late&&q){if(SND.ready(q.kind+'.s',0)){late=0;if(!q.done())says()}else if(now2>late)late=0}if(q&&!q.cut&&q.done()){if(q.quick())hush(0,true);q.cut=true}}
  /* ---- small things that nobody has to tell: she picks one out or lets go of it, the bubble pops by itself, a finger draws the circle, a cross on the map ---- */
  let aimed=null,shield=0,cross_=null;
  function watch(){const o=target&&!target.dead&&!target.stun?target:null;if(o!==aimed){if(o)SND.play('lock');else if(aimed&&!aimed.dead&&!aimed.stun&&!trip)SND.play('unlock');aimed=o}
    if(shield>0&&shield<.12&&me.ward<=0&&me.inv<=0)SND.play('ward.end');shield=me.ward;
    for(const g of gest.values())if(g.rite&&!g.rite.stun&&g.pts.length>2){const n=g.pts.length;SND.loop('circle',M.min(1,.35+n/60),0,.92+.22*M.min(1,n/70),.08);break}
    const m=TRAIL.mark;if(m!==cross_){if(!chart.hidden)SND.play(m?'mark':'unmark');cross_=m}}
  /* ---- what's playing ---- */
  const TUNE={'The village':'village','Small homes':'village','Church':'village','The mill':'water','Lakeside':'water','Waterfall':'water','The gorge':'water','The meadow':'meadow','Far farm':'meadow','Travelling show':'show','The old ruin':'dark','The marsh':'dark','Ember fields':'dark','Churchyard':'dark'};
  let want='',wantT=0,sceneTune=null,calmT=0;
  function tune(dt){if(sceneTune!==null){SND.music(sceneTune||null);return}const f=demons.some(d=>d.mad&&!d.dead&&!d.stun&&(d.kind==='boss'||d.kind==='fallen'));
    if(unrest()||DUEL.left>0&&target&&target.mad){SND.music(f?'grave':'fight',{quick:true});calmT=1.2;want='';return}if(calmT>0){calmT-=dt;return}
    let n=room?NAVE.in?'church':'home':TUTOR.rides?'water':TUNE[place]||'woods';if(n==='village'&&sv.ch>11)n='after';/* not back and forth on the border */if(n!==want){want=n;wantT=room||trip?0:SND.wish==='fight'||SND.wish==='grave'?.5:3.5}if((wantT-=dt)<=0)SND.music(n,SND.wish==='fight'||SND.wish==='grave'?{wait:rnd(9,16)}:{})}
  /* ---- every step of the game, and every picture ---- */
  let beat=0,lowT=0;
  function step(dt,mode,v){steps(mode,v);used=lim(used+(v>1?dt/7:-dt/2.5),0,1);
    if(LOW.k>.05){const b=LOW.ph;if(b<beat)SND.play('heart',{v:lim(LOW.k*1.3,.25,1),r:.96+.10*LOW.k,gap:.2});beat=b}else beat=0}
  let mem='';
  function frame(dt){SND.ear.x=P.position.x;SND.ear.z=P.position.z;SND.ear.rx=RT.x;SND.ear.rz=RT.z;SND.step();if(!SND.on)return;if((lookT-=dt)<=0){lookT=.25;look();ahead()}
    quiet=TUTOR.quiet&&TUTOR.tale.acts?1:0;SND.inRoom(room?NAVE.in?'church':P.position.y<-1.9?'stone':'wood':'out',room?NAVE.in?1:.8:.55);if(room)inside(dt);else country(dt);devils(dt);herd(dt);people();talks();watch();tune(dt);if(extra)for(const k in extra)SND.loop(k,extra[k],0,1,.8);SND.duck(TALK.talks()?1:line_>now2?.6:0)}
  let line_=0;
  /* whoever comes closer: their sounds are made in time */
  function ahead(){const l=[],p=P.position;for(const d of demons)if(d.g.visible&&!d.dead&&dist2(d.g.position,p)<34){l.push(d.kind+'.');if(d.fear||d.mad)l.push('rise.'+d.kind,'hit.'+d.kind)}if(pet)l.push(pet.kind+'.','hit.'+pet.kind);for(const o of guests)l.push(o.kind+'.');for(const q of room?[JOBS.s.guest]:TOWN.folk)if(q&&HAS.test(q.kind)&&away(q.x,q.z)<30)l.push(q.kind+'.');for(const b of HERD.near||[])l.push(b.k);if(l.length)SND.need([...new Set(l)],true);/* a fight doesn't wait for its music */if(DUEL.left>0||demons.some(d=>(d.mad||d.fear)&&!d.dead&&d.g.visible&&dist2(d.g.position,p)<34))SND.warm('fight')}
  /* what else there is in a scene, until it's over: how loud each of them */
  let extra=null;
  /* on the home screen: only the wind, and the tune from home */
  function title(){SND.ear.x=P.position.x;SND.ear.z=P.position.z;SND.step();if(!SND.on)return;SND.inRoom('out',.5);SND.loop('wind',.5,0,1,.8);SND.loop('leaves',.35,.1,1,.8);SND.music('home')}
  /* whatever goes wrong in here, the game doesn't notice */
  const oops=[],safe=f=>(...a)=>{try{return f(...a)}catch(e){if(oops.length<20)oops.push(String(e.stack||e))}};
  return{oops,step:safe(step),frame:safe(frame),title:safe(title),speak:safe(speak),answer:safe(answer),gab,hush,bell,under,at,xz,shout:safe((p,t,T)=>{line_=now2+(T||2);const g=p.o&&p.o.g?p.o.g.position:null,w=p.x===undefined?g:p;if(/^knock/i.test(t)){SND.play('knock',{gap:0});if(t.length>14)SND.play('knock',{at:.85,gap:0});return}if(!p.kind){if(/ha/i.test(t))SND.play(/HA/.test(t)?'hexer.mad':'hexer.calm',{x:w.x,z:w.z,far:34,gap:.2,v:1.2});return}speak(p.kind,t,'calm',p.x===undefined?p.o&&p.o.g?p.o.g.position:null:p,M.max(15,t.length/M.max(.8,(T||2)*.78)),1.05)}),/* a scene has its own: the name of a tune, '' for silence, null for whatever belongs there */set tune(n){sceneTune=n},get tune(){return sceneTune},get place(){return place},toll,set(o){extra=o}}})();
