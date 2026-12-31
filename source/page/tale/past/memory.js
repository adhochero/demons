    /* ================= the cages, and what people remember =================
       The cages stand at the old ruin, where the last apothecary kept them. All of them are open, and none of them is broken.
       When somebody trusts her enough they tell her about back then, and the picture shows it the way it was. She isn't in it, and neither is anybody else who wasn't there. A warm edge around it says that it's long ago */
    const CAGES=[[139.9,263.6,.55],[137.3,263.4,.75],[134.7,263.7,.97],[132.2,264.7,1.18],[130.3,266.5,1.36]],OPEN_=[1.9,2.15,1.75,2.05,1.65],RUIN_=[143,260],SIXTH=[-68.2,1.7];
    const THEN_=document.createElement('div');THEN_.id='then';document.body.append(THEN_);
    let then_=false,yard_=null;const olds=[];
    const cages_=(open,old=0)=>{const S_=STAGE();CAGES.forEach(([r,f,a],i)=>S_.cage(r,f,{yaw:a,open:open?OPEN_[i]:0,k:1.2,old}))};
    /* what stands somewhere all the time, but only while she's around. at: where, f: what */
    const standing=(at_,f)=>{let b=null;return()=>{if(b){if(!room&&!trip&&!near(...at_,72)){b.drop();b=null;return b}const v=!then_&&!room;if(b.on!==v){b.on=v;b.show(v)}}else if(!room&&near(...at_,60)){b=STAGE().batch(f);b.on=true}return b}};
    const yardOf=standing(RUIN_,()=>cages_(true,1)),sixthOf=standing(SIXTH,()=>STAGE().cage(...SIXTH,{yaw:look_(...SIXTH,-66,-2.5),open:2.5,k:1.2,old:1}));
    function yardStep(){yard_=yardOf();sixthOf();
      /* the first time she sees them */
      if(yard_&&yard_.on&&!did('cages')&&quietly()&&CAGES.some(([r,f])=>near(r,f,5.5))){note('cages');say(did('marsh')?'The five cages. All of them are open, and none of them is broken.':'Five cages. And all of them are open.',4.6)}}
    /* one of the devils back then. rage: it goes at the bars, again and again. held: what it's doing */
    function old_(kind,r,f,a,{rage=0,k=1,held=null,y=0}={}){const o=art.demon(kind),q=at(r,f),c={x:q.x,y:ground(q.x,q.z)+y,z:q.z};Object.assign(o,{kind,k:KINDS[kind],r:KINDS[kind].r,yaw:a,c,rage_:rage,s_:dice()*9,held});o.g.scale.setScalar(k);o.g.position.set(c.x,c.y,c.z);o.g.rotation.y=a;o.dark.value=rage?1:0;WILD.wear(o);scene.add(o.g);olds.push(o);for(let i=0;i<20;i++)art.act(o,1/60,i/60+o.s_,{calm:!rage});return o}
    const CAGED={brute:.70,snake:.80,hexer:.74,spider:.64,imp:.92},in_=(kind,i,o={})=>{const[r,f,a]=CAGES[i];return old_(kind,r,f,a,{k:CAGED[kind],y:.18,...o})};
    function oldStep(dt){for(const o of olds){WILD.undress(o);const p=o.g.position,t=now2+o.s_,R=o.rage_;let hit=0;if(R){const u=t*1.55%1;hit=u<.20?1:0;const k=R*.17*(u<.20?u/.20:Math.max(0,1-(u-.20)*1.9));p.x=o.c.x+S(o.yaw)*k;p.z=o.c.z+C(o.yaw)*k;
        if((o.q_=(o.q_||0)+dt*13)>1){o.q_=0;const h=o.k.h*o.g.scale.x,c=(dice()-.5)*1.1;art.smoke(p.x+RT.x*c+F.x*.3,p.y+h*(.3+.7*dice()),p.z+RT.z*c+F.z*.3,(dice()-.5)*.3,.7+dice()*.6,(dice()-.5)*.3,.42+dice()*.2,1.5+dice()*.7,.75)}}
        art.act(o,dt,t,{calm:!R,wind:hit});o.g.rotation.y=o.yaw;WILD.pose(o,o.held?WILD.POSE[o.kind][o.held]||null:null,.25);WILD.dress(o,dt)}}
    const oldsOff=()=>{for(const o of olds){scene.remove(o.g);o.ms[0].dispose()}olds.length=0};
    /* pics: for every picture set() puts everybody there while the screen is dark, and say() is what you hear. back: how it goes on where she really is */
    function*memory(pics,back){const eve=[EVE.k,EVE.night],hid=[],clear=()=>{dismiss();oldsOff();drop('then');EVE.lights([])};
      for(let i=0;i<pics.length;i++){yield*cut(()=>{if(!i){then_=true;yardStep();P.visible=false;if(pet)SHADE.hide(true);for(const c of TOWN.folk)if(c.o&&!c.hid){c.hid=true;c.was_=c.o.g.visible;c.o.g.visible=false;hid.push(c)}for(const h of mine)if(h.d&&h.d.g.visible){h.d.g.visible=false;hid.push(h.d)}for(const s of sets)if(s.l.some(m=>m.visible)){s.show(false);hid.push(s)}THEN_.classList.add('on')}
          clear();pics[i].set()});while(trip)yield 0;yield*pics[i].say()}
      yield*cut(()=>{clear();then_=false;THEN_.classList.remove('on');P.visible=true;for(const o of hid){if(o.o){o.hid=false;o.o.g.visible=o.was_}else if(o.show)o.show(true);else o.g.visible=true}EVE.now(...eve);camT.copy(P.position);if(back)back()});while(trip)yield 0}
    /* what's needed for most of them */
    const pic_=(r,f,k,night,l=[])=>{const q=at(r,f);art.near(q.x,q.z,1e9);SCENE.at(r,f,k,{cut:1});if(night===undefined)EVE.now(0);else{EVE.now(1,night);EVE.lights(l.map(([r,f,R,k])=>({...at(r,f),R,k})))}},
      then1=f=>put_('then',f),elder_=(r,f,tr,tf,mood='calm',o={})=>{const q=at(r,f),p=STAGE().alive(q.x,q.z,ground(q.x,q.z),look_(r,f,tr,tf,.3),{mood,arm:o.arm===undefined?1:o.arm});p.y=undefined;p.still=true;p.o.tall+=.30;cast.push(p);if(o.k)p.yaw=look_(r,f,tr,tf,o.k);return p},
      who_=(kind,r,f,tr,tf,mood='calm',k=.3)=>{const p=hire(kind,r,f,look_(r,f,tr,tf,k),mood);p.still=true;p.o.tall+=.12;return p};
