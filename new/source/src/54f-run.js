    /* ================= her map, and the grimoire ================= */
    /* something new flies up to its place in the corner, and there it shakes and flashes until she has opened it once. It never opens by itself.
       w: what flashes, i: what shakes, win: the window that belongs to it, did: she has opened it. on: only then.
       two: there are two devils now, and only one of them can come along. The book shows how to switch, until she has done it once */
    const NEWS={map:{w:'mapw',b:'mapb',win:()=>chart,did:'chart',on:()=>!no('map')&&sv.ch>0&&sv.ch<4,t:'Your map is up in the corner now. Tap it to open it.'},
      two:{w:'bookb',b:'bookb',win:()=>book,did:'two2',on:()=>swaps_()}};
    const swaps_=()=>did('two')&&!did('swap'),said_=new Set();let switched=false;
    let flies=null;const shows={},halo_={};
    function goesUp(k,at){mapOff();SND.play('allgot',{at:.05});SND.play('got',{at:.9,i:4,gap:0});const e=document.createElement('div'),q=NEWS[k];e.className='mapup';e.append($(q.b).querySelector('svg').cloneNode(true));document.body.append(e);flies={e,k,at,t:0};$(q.w).classList.add('due');newsStep(0)}
    function takeMap(){if(want==='map')want=null;give('map');art.spark(2.3,2.6,.05,0xffe2a0,9,2,.06);goesUp('map',[2.3,2.55,.05])}
    function mapOff(){if(flies)flies.e.remove();flies=null;for(const k in NEWS){shows[k]=null;$(NEWS[k].w).classList.remove('due')}}
    function flash(k){const o=NEWS[k].w,w=$(o),h=halo_[o]||(halo_[o]=['glow','ring'].map(c=>{const e=document.createElement('i');e.className=c;w.append(e);return e}));
      h[0].animate([{opacity:0,transform:'scale(.5)'},{opacity:1,transform:'scale(1)',offset:.22},{opacity:.8,transform:'scale(1.02)',offset:.6},{opacity:0,transform:'scale(1.1)'}],{duration:1250,easing:'ease-out'});
      h[1].animate([{opacity:1,transform:'scale(.6)'},{opacity:0,transform:'scale(2.1)'}],{duration:900,easing:'cubic-bezier(.15,.6,.4,1)'});
      const q=(o,r,s,b)=>({offset:o,transform:`rotate(${r}deg) scale(${s})`,filter:`brightness(${b})`});if(!lazy.matches)$(NEWS[k].b).querySelector('svg').animate([q(0,0,1,1),q(.10,-15,1.24,1.45),q(.22,14,1.28,1.2),q(.35,-12,1.26,1.4),q(.48,10,1.22,1.15),q(.62,-7,1.15,1.2),q(.77,4,1.07,1),q(1,0,1,1)],{duration:860,easing:'linear'})}
    function newsStep(dt){
      if(switched&&book.hidden&&!trip&&!TALK.on()){switched=false}
      if(flies){const q=flies,b=$(NEWS[q.k].b).getBoundingClientRect(),[a,c]=onScreen(...q.at);q.t+=dt;const u=lim(q.t/.40,0,1),v=lim((q.t-.48)/.46,0,1),o=1-(1-u)**3,k=(.30+1.0*o+.18*S(u*Math.PI))*(1-v*.44),x=lerp(a,b.left+b.width/2,v*v),y=lerp(c-o*78,b.top+b.height/2,v*v)-S(v*Math.PI)*26;
        q.e.style.transform=`translate(${x.toFixed(1)}px,${y.toFixed(1)}px) rotate(${(S(q.t*7)*5*(1-v)).toFixed(1)}deg) scale(${k.toFixed(3)})`;if(v<1)return;mapOff();say(NEWS[q.k].t,6)}
      for(const k in NEWS){const q=NEWS[k];if(!q.on()||did(q.did)){shows[k]=null;continue}
        if(!q.win().hidden){note(q.did);shows[k]=null;continue}
        /* only while she can see it. A few times right away, and then every now and then */
        if(trip||acts||SCENE.busy||TALK.on()||BAG.open||!book.hidden||!chart.hidden)continue;const o=shows[k]||(shows[k]={t:.15,n:0});if((o.t-=dt)<=0){flash(k);o.t=o.n++<6?1.75:5}}}
    /* ================= when she goes down =================
       The hunter finds her and carries her to his fire at the edge of the woods. He doesn't stay in one place: it's always the one of his spots that's closest to where she fell. What she has picked since she left home is still lying where she fell, and stays there until she goes back for it: see BAG.lose.
       Not on the road, there the farmer calls her, and not on the last night, there the whole village does.
       sv.camp: how often he has had to carry her */
    const SITES=[[-137.3,102.3],[-126,200],[3,72],[139,107],[72,245],[9,-84],[123,-110],[-133,-26]],FIRE_=[0,0],BED_=[0,0],SEAT_=[0,0],TENT_=[0,0];
    /* he moves there with everything he has */
    function pitch(i){const[r,f]=SITES[i];for(const[o,a,b]of[[FIRE_,0,0],[BED_,-1.22,-.35],[SEAT_,1.50,.12],[TENT_,.40,3.05]]){o[0]=r+a;o[1]=f+b}art.CAMP.at=i;PLACES[0][1]=r;PLACES[0][2]=f+.5;if(site){site.drop();site=null}}
    const closest=n=>{let b=0,l=1e9;SITES.forEach((q,i)=>{const d=gap(at(...q),you);if(i<n&&d<l){l=d;b=i}});return b};
    let camp_=null,cw_=0,site=null,lies_=0,host=null;const told_c=new Set();
    /* the fire, a pot over it, his tent, a log to sit on, and something soft for her to lie on. f: flames, each moves in its own time */
    function build_(){const S_=STAGE(),C_=()=>art.clay(),mx=art.mixc,W0=0x5a3a2e,W1=0x8a5a40,W2=0xe0b684,Y=ground(...xz(...FIRE_)),sq=a=>{const c=A(S(a)),d=A(C(a));return[1/Math.pow(Math.pow(c,5)+Math.pow(d,5),.2),0]};S_.burnt(...FIRE_,.62,9);
      {/* a ring of stones, and what's burning in it */const o=C_();for(let i=0;i<9;i++){const a=i/9*6.283+.2,x=S(a)*.47,z=C(a)*.47,w=.105+.035*((i*5)%3),c=[0x86829a,0x9a96a8,0x77738c][i%3];o.loft(5,[{y:-.03,r:w,x,z,c:mx(c,0x3a2a48,.35)},{y:.07,r:w*1.08,x,z,c},{y:.15,r:w*.55,x,z,c:mx(c,0xfff2d8,.35)},{y:.15,r:0,x,z,c:mx(c,0xfff2d8,.35)}],{turn:i})}
        for(let i=0;i<5;i++){const a=i/5*6.283+.5;o.tube(5,[[S(a)*.40,.05,C(a)*.40,.055],[S(a+2.7)*.10,.24,C(a+2.7)*.10,.048]],[W1,0x3a2430])}
        /* three poles, and the pot */for(let i=0;i<3;i++){const a=i/3*6.283+.52;o.tube(5,[[S(a)*.66,0,C(a)*.66,.030],[S(a+3.14)*.05,1.42,C(a+3.14)*.05,.024]],[W0,W1])}o.tube(4,[[0,1.36,0,.012],[0,.88,0,.012]],0x4a4658);
        o.loft(9,[{y:.50,r:.10,c:0x2f2b3c},{y:.55,r:.185,c:0x3d394c},{y:.68,r:.215,c:0x4e4a60},{y:.79,r:.180,c:0x5c5870},{y:.815,r:.205,c:0x77738c},{y:.815,r:.165,cut:1,c:0x2f2b3c},{y:.79,r:.160,c:0xd9883a},{y:.79,r:0,c:0xf0b060}]);S_.add(o,...FIRE_)}
      const f=[];for(let i=0;i<7;i++){const a=i*2.4,d=i?.085+.10*(i%3)/2:0,h=i?.26+.075*((i*5)%4):.60,r=i?.068:.115,o=C_();o.loft(5,[{y:0,r:r*.8,c:0xf2541a,g:1},{y:h*.36,r:r*1.1,c:0xff7d22,g:1},{y:h*.72,r:r*.55,x:.015,c:0xffa030,g:1},{y:h,r:0,c:0xffc650,g:1}]);const g=S_.add(o,FIRE_[0]+S(a)*d,FIRE_[1]-C(a)*d,i,.10);f.push({g,s:i*1.7})}
      {/* the tent, open to the fire */const o=C_(),W=1.12,H_=1.62,Z0=-1.02,Z1=.96,c0=0xf6ead0,c1=0xdcc8a0,ci=0x7a5a5c,both=(q,c,d)=>{o.face(q,c);o.face([...q].reverse(),d)};
        for(const s of[-1,1])for(let i=0;i<2;i++){const a=lerp(Z0,Z1,i/2),b=lerp(Z0,Z1,(i+1)/2),h=z=>H_-.06*S((z-Z0)/(Z1-Z0)*3.1416),m=z=>[s*W*.46,h(z)*.50-.05,z],q=[[0,h(a),a],[0,h(b),b],m(b),m(a)],w=[m(a),m(b),[s*W,.02,b],[s*W,.02,a]];if(s>0){q.reverse();w.reverse()}both(q,c0,ci);both(w,mx(c0,c1,.45),ci)}
        both([[W,.02,Z0],[W*.46,H_*.5-.05,Z0],[0,H_,Z0],[-W*.46,H_*.5-.05,Z0],[-W,.02,Z0]],c1,mx(ci,0x2a1a30,.45));
        /* it's dark in there */o.face([[-W+.06,.03,Z1-.05],[W-.06,.03,Z1-.05],[W-.06,.03,Z0+.02],[-W+.06,.03,Z0+.02]],0x4e3a4a);
        /* its two flaps are thrown back */for(const s of[-1,1]){const q=[[0,H_-.02,Z1+.01],[s*W*.46,H_*.5-.04,Z1+.01],[s*W,.03,Z1+.01],[s*W*.80,.03,Z1+.16],[s*W*.36,H_*.46,Z1+.10]];both(s>0?q:q.reverse(),mx(c0,0xfff2d8,.35),c1)}
        for(const z of[Z0-.03,Z1+.02])for(const s of[-1,1])o.tube(5,[[s*(W+.03),0,z,.032],[-s*.10,H_+.17,z,.026]],[W0,W1]);o.tube(5,[[0,H_+.02,Z0-.14,.028],[0,H_+.02,Z1+.16,.028]],W1);
        /* his blanket, in there */o.loft(12,[{y:.03,r:.46,rz:.80,k:sq,z:-.02,c:0x5a3a34},{y:.12,r:.46,rz:.80,k:sq,z:-.02,c:0x94624a},{y:.15,r:.42,rz:.76,k:sq,z:-.02,c:0xb27c5a},{y:.155,r:0,z:-.02,c:0xb27c5a}]);S_.add(o,...TENT_)}
      {/* the log he sits on */const o=C_();o.tube(8,[[-.62,.19,0,.190],[.62,.19,0,.200]],[W1,mx(W1,0xffffff,.08)]);for(const s of[-1,1])o.face([...Array(8)].map((_,i)=>{const a=s*i/8*6.283;return[s*.625,.19+S(a)*.175,C(a)*.175]}),W2);S_.add(o,SEAT_[0]+.05,SEAT_[1]+.16,YAW-.35)}
      {/* a bearskin would be too much. A thick red blanket, and something for her head */const o=C_();o.loft(16,[{y:0,r:.80,rz:.37,k:sq,c:0x7a3340},{y:.055,r:.82,rz:.39,k:sq,c:0xa84a50},{y:.085,r:.77,rz:.34,k:sq,c:0xc25f5c},{y:.090,r:0,c:0xc96a62}]);
        o.loft(8,[{y:.05,r:.15,rz:.24,x:-.62,c:0xcdbb95},{y:.14,r:.18,rz:.27,x:-.62,c:0xf0e2c4},{y:.20,r:.10,rz:.18,x:-.62,c:0xfff3dc},{y:.205,r:0,x:-.62,c:0xfff3dc}]);S_.add(o,BED_[0]-.62,BED_[1]+.02)}
      {/* firewood */const o=C_();for(const[x,y]of[[-.20,.09],[0,.09],[.20,.09],[-.10,.25],[.10,.25],[0,.41]]){o.tube(6,[[-.40,y,x,.092],[.40,y,x,.092]],[W1,mx(W1,0xffffff,.10)]);for(const s of[-1,1])o.face([...Array(6)].map((_,i)=>{const a=s*i/6*6.283;return[s*.402,y+S(a)*.080,x+C(a)*.080]}),W2)}S_.add(o,TENT_[0]-1.75,TENT_[1]-.35,YAW-.45)}
      const q=xz(...FIRE_),h=S_.halo(scene,q[0],Y+.45,q[1],3.6,.5),h2=S_.halo(scene,q[0],Y+.35,q[1],1.5,.6);return{f,h,h2}}
    /* it's there whenever she's around. The fire always burns, somebody has to keep it going */
    let sp_=0;function siteStep(dt){if(art.CAMP.at!==sv.fire)pitch(sv.fire);const q=xz(...FIRE_),d=room?1e9:Math.hypot(q[0]-you.x,q[1]-you.z);if(!site){if(d>52||trip&&d>30)return;site=STAGE().batch(build_)}const v=d<64;if(v!==site.on){site.on=v;site.show(v)}if(!v)return;
      const{f,h,h2}=site.v;for(const{g,s}of f){const k=.86+.20*S(now2*9.1+s*3)+.12*S(now2*15.7+s*5);g.scale.set(.92+.10*S(now2*7+s),k,.92+.10*S(now2*7+s));g.rotation.y=s+now2*.7}
      const k=1+.06*S(now2*11)+.05*S(now2*17.3),e=EVE.k;h.material.opacity=(.26+.30*e)*k;h2.material.opacity=(.42+.2*e)*k;h.scale.setScalar(3.4*k);
      if((sp_-=dt)<0&&d<30){sp_=.10+dice()*.22;const a=dice()*6.283;art.spark(q[0]+S(a)*.14,h.position.y+.25+dice()*.25,q[1]+C(a)*.14,[0xffc24a,0xff8a30,0xffe9a0][dice()*3|0],1,1.5+dice(),.042)}}
    /* somebody sits: what they wear sinks, and their boots come out in front of it. The hunter leaves his spear in the ground next to him */
    function sits_(p,v){const o=p.o,L_=o.legs||[];if(!v){if(p.sits){p.sits=false;p.boots.visible=false;for(const l of L_)l.visible=true;p.wear=p.wear0;p.after=p.after0;p.wear0=p.after0=null;if(p.kind==='hunter')wield(p)}return}if(p.sits)return;p.sits=true;p.after0=p.after;p.after=null;
      if(!p.boots){const c=art.clay(),me_h=p.kind==='hunter',wo=p.kind==='woodcutter',B=me_h?0x4a352e:wo?0x43291f:0x5d6b3e,L=me_h?0x6d4f40:wo?0x7a5038:0x86945a,K=me_h||wo?1:.86,T_=me_h?[0x3d3835,0x5c5148,B]:wo?[0x4b4a38,0x6b6a4a,B]:[0x6a3a34,0xa35a48,B];for(const s of[-1,1])c.tube(6,[[s*.13*K,.24*K,.20*K,.098*K],[s*.15*K,.215*K,.40*K,.092*K],[s*.16*K,.10*K,.50*K,.082*K]],T_).tube(6,[[s*.16*K,.09*K,.47*K,.080*K],[s*.168*K,.055*K,.60*K,.086*K],[s*.174*K,.055*K,.72*K,.070*K],[s*.176*K,.05*K,.75*K,0]],[B,L,L,B]);p.boots=STAGE().X.mesh(c,STAGE().X.mat());o.g.add(p.boots)}
      p.boots.visible=true;for(const l of L_)l.visible=false;p.wear0=p.wear;p.wear=W=>{p.wear0&&p.wear0(W);W.y-=p.kind==='hunter'?.20:.15;W.ux+=.05;W.rx-=.12}
      if(p.kind!=='hunter'||!host)return;const G=o.gear,q=at(SEAT_[0]+.62,SEAT_[1]+.78);G.removeFromParent&&G.removeFromParent();scene.add(G);G.position.set(q.x,ground(q.x,q.z)+1.78,q.z);G.rotation.set(.05,YAW,-.10);G.visible=true}
    /* where he found her */
    const WHERE={'Churchyard':'in the churchyard','Church':'by the church','The village':'right behind the houses','The apothecary':'almost at your own door','The mill':'by the mill','The gorge':'by the gorge','The old ruin':'by the old ruin','The marsh':'in the marsh','Waterfall':'by the waterfall','Berry woods':'in the berry woods','Travelling show':'over by the tents','Lakeside':'down by the lake','Far farm':'out by the far farm','Standing stones':'up by the standing stones','The meadow':'in the meadow','Ember fields':'out on the ember fields','Deep forest':'in the woods','Small homes':'behind the houses','The hunter’s fire':'right next to my fire'};
    const AGAIN=['You again.','I’ve started to keep a blanket ready.','You do know there’s a road, right?','What do you even do out there? … Herbs. Right.','No pepper today?','Good thing you’re not heavy.'],BYE=[['Just stay on the road next time.']];
    /* called while the screen is dark. false: he can't come, then she wakes up at home like she used to */
    function found(){if(on||sv.tut<99||sv.ch<1||room)return false;const where=placeAt(),lost=BAG.lose(),n=sv.camp=(sv.camp||0)+1;sv.fire=closest(SITES.length);pitch(sv.fire);keep();
      if(trip)trip.hold=.5;if(camp_)campHalt();const b=at(...BED_),s_=at(...SEAT_),had=crew.hunter,was=had&&!had.off?{x:had.x,z:had.z,yaw:had.yaw,idle:had.idle,eye:had.eye}:null;goOut(b.x,b.z,YAW);yaw=YAW;
      const H=lead('hunter');H.off=false;put(H,s_.x,s_.z,look_(...SEAT_,...FIRE_,.35));H.face=H.yaw;H.eye=null;H.fear=0;host={p:H,was,t:0};sits_(H,true);H.idle=()=>[BYE[Math.floor(dice()*BYE.length)]];
      lies_=1;P.position.set(b.x,ground(b.x,b.z),b.z);vel.set(0,0,0);{const q=at(...FIRE_);EVE.fire={x:q.x,z:q.z,R:4.4,k:.55}}
      SCENE.shot({...at(FIRE_[0]-.12,FIRE_[1]+(cw<ch?.45:-.70)),k:cw<ch?.66:.60,cut:1,open:1.6});camp_=wakes(H,where,lost,n);cw_=0;return true}
    /* the first time he tells her what happened. Later on a word is enough, he's used to it. After he has tried her pepper he doesn't say much any more */
    function talk_(where,lost,n){const rest=lost?[['I could carry you or your basket. Not both.']]:[];if(vil()>2)return[['I don’t know what you are. But I don’t leave people lying in the woods.'],['Go home.']];if(n>1||told_c.has('first'))return null;told_c.add('first');
      return[['I found you '+(WHERE[where]||'by the road')+'. You weren’t moving.','scared',[['Did you see anything?',()=>[['No. Should I have?'],...rest]],['Thank you',()=>[['Just stay on the road next time.'],...rest]]]]]}
    function*wakes(H,where,lost,n){const l=talk_(where,lost,n);let ok=false;acts=deep=hold=true;target=null;$c.add('scene');try{
        while(trip&&trip.t<.5)yield 0;yield l?1.5:.7;H.face=look_(...SEAT_,...BED_,.42);shout(H,l&&n<2?'Easy. You’re by my fire.':l?'Easy.':AGAIN[(n-2)%AGAIN.length],2.2);yield l?.7:.25;
        for(let t=0;t<.6;t+=D){const u=ease(t/.6);lies_=1-u;yield 0}lies_=0;for(let i=0;i<3;i++)puff(you.x-.4+i*.3,you.z,0,0);
        if(l){yield .75;yield*tells('hunter',l)}else yield .45;ok=true}finally{lies_=0;H.face=look_(...SEAT_,...FIRE_,.35);ends();SCENE.s.w=Math.min(SCENE.s.w,.999)}
      if(!l&&lost){yield .8;shout(H,'I could carry you or your basket. Not both.',2.8)}
      if(lost){yield .7;const o=sv.lost[sv.lost.length-1];if(o){const[r,f]=RF(o);if(near(r,f,9))return;TRAIL.set(r,f,BAG.LOST);say('What you picked is still lying where you fell. It’s on your map.',4.6)}}}
    /* he stays by the fire until she's gone. Then he goes back to wherever he was */
    function campStep(dt){siteStep(dt);if(camp_){cw_-=dt;for(let i=0;i<4&&camp_&&cw_<=0;i++){const g=camp_,r=g.next();if(camp_!==g)break;if(r.done){camp_=null;break}if(!r.value){cw_=0;break}cw_+=r.value}}
      if(EVE.fire&&!host&&(room||gap(at(...FIRE_),you)>60))EVE.fire=null;
      if(host&&!camp_){const p=host.p;if(crew.hunter!==p){sits_(p,false);host=null}else if(room||gap(p,you)>24&&unseen(p)){sits_(p,false);p.idle=null;const w=host.was;host=null;if(w&&!room){put(p,w.x,w.z,w.yaw);p.idle=w.idle;p.eye=w.eye}else{release('hunter');TOWN.late(TOWN.folk.find(p=>p.kind==='hunter'),70)}}}}
    function campHalt(){const g=camp_;camp_=null;cw_=0;lies_=0;if(g)try{g.return()}catch(e){}if(host){sits_(host.p,false);host.p.idle=null;host=null}EVE.fire=null}


    /* ================= running it ================= */
    let again=0,fine_=0;
    function*all(){while(CH[sv.ch]){const c=sv.ch;yield*CH[c]();unaim();if(sv.ch===c){sv.ch=c+1;keep();tries=0}}}
    /* everything the story has put anywhere goes away */
    function halt(){campHalt();const g=run_;run_=null;rest=0;again=1.5;if(g)try{g.return()}catch(e){}if(looks_){try{looks_.return()}catch(e){}looks_=null}ends();DOES.carries(false);rides=null;mapOff();noMilk();tailor=null;dismiss();for(const s of sets)s.drop();sets.length=0;if(his){his.drop();his=null}for(const h of[...mine])away(h);spider=cloud=null;path=null;want=null;enters=locked=revive=null;sleep_=early_=false;gone.clear();for(const o of[talks,signs,stay])for(const k in o)delete o[k];later_.length=0;walk_=false;tail_=[];ROAD=ROAD0;P.visible=true;for(const k in crew){if(crew[k].sits)sits_(crew[k],false);crew[k].hid=false;release(k)}jobHalt();BAG.quit();NAVE.off();NAVE.show(false);if(!room)art.goIn(false);
      if(sheep_||HERD.all.some(b=>b.was)){sheep_=null;for(const b of HERD.all)if(b.was){b.home=b.was;b.x=b.was.x;b.z=b.was.z;b.was=b.goal=null;b.tame=false;b.gen=b.to=null}}}
    function step(dt){step2(dt);campStep(dt);jobStep(dt);leaving_()}
    function step2(dt){newsStep(dt);SLIP.step(dt);muttering(dt);goodnight(dt);hisStep();sewStep();hostStep();WAYLINE.step(dt);clawStep();kidStep();guardStep();reaperStep();hookStep();slingStep();shunned();teasStep();spearStep();milkStep(dt);better_(dt);teaStep(dt);breadStep();if(glee_>0)glee_-=dt;if(cast.length){for(const p of cast){if(p.mouth>0)p.mouth-=dt;/* rooms and her place are drawn at the same spot */if(p.nave)p.o.g.visible=NAVE.in||acts}STAGE().act(cast,dt)}
      if(later_.length)for(const f of later_.splice(0))f();
      if(looks_){const r=looks_.next();if(r.done)looks_=null}
      if(!run_&&!on&&sv.ch>0&&CH[sv.ch]&&tries<8&&!trip&&(again-=dt)<=0){tries++;run_=all();rest=0}
      /* it has been going well for a while: then it may start over again later, if it has to */if(run_&&tries&&(fine_+=dt)>20){tries=0;fine_=0}
      if(run_&&!camp_&&(!run||acts)){rest-=dt;for(let i=0;i<6&&run_&&rest<=0;i++){const g=run_,r=g.next();if(run_!==g)break;if(r.done){run_=null;again=1e9;break}if(!r.value){rest=0;break}rest+=r.value}}}
    let glee_=0;const NOBODY_=[];

    /* ================= her notes =================
       What she has to do today, and what has to wait until it's dark. They're hers, so it's what she would write down herself. night: it belongs to the night. What's done stays there with a check mark until the next morning, that's sv.today (tick). See NOTES */
    const notes_=()=>{if(on)return[];const c=sv.ch,l=[],N=(k,t,s,o)=>l.push({k,t,s,...o}),brew=(k,t,s,go,o)=>BAG.has(k)?N(k,t,s+' It’s ready.',{go,...o}):N(k,t,s,{brew:k,go,...o}),folk=k=>()=>{const p=crew[k]||folk_(k);return p.x<9e3?[...RF(p),TALK.NAME[k].replace('The ','the ')]:null},P_=PRON_;
      if(DAY.dusk)N('home','Home','It’s getting dark.',{go:'home'});
      if(c===2&&!did('kneeAsk')&&!did('knees'))N('home','The apothecary','It’s mine now.',{go:'home'});else if(c===2&&!did('kneeRead'))N('talk','The farmer','Her knees hurt. There has to be a recipe for that inside.',{go:'home'});else if(c===2&&!did('knees'))brew('salve','The farmer','Knee salve.',folk('farmer'));
      else if(c===3){const sew=()=>[...DOOR_(),'the seamstress'],morning=DAY.day?{}:{late:1};
        if(did('mill')){if(!did('sewThx'))N('talk','The seamstress','Did she sleep?',{go:DAY.day?folk('seamstress'):null,...morning})}
        else if(!did('sewAsk'))N('talk','The seamstress','She can’t sleep. I should see her.',{go:sew});else if(!did('sewTea'))brew('tea','The seamstress','Sleep tea.',sew);
        if(did('sewAsk')&&!did('mill'))N('web','The mill','That’s where she saw it.',{go:[...MILL_,'the mill'],night:1});
        {if(!did('shepAsk'))N('talk','The shepherd','His hands won’t stop shaking. I should see him.',{go:folk('shepherd')});
          else if(!herd_()){if(!hasDrops()&&!BAG.has('skullcap',2))N('drops','The shepherd','Calming drops. Skullcap '+BAG.count('skullcap')+'/2',{needs:'drops',go:()=>grows('drops')});
            N('sheep','The meadow',did('cloud')?'The sheep have to get back to the signpost.':'Nine sheep, and something that runs after them.',{go:()=>[...(did('cloud')?SIGN_:MEADOW),did('cloud')?'the signpost':'the meadow'],night:1});
            if(!hasDrops())N('primrose','Evening primrose',(BAG.has('primrose',2)?'For his drops. That’s enough.':'For his drops. It only opens at night. '+BAG.count('primrose')+'/2'),{needs:'drops',go:()=>BAG.has('primrose',2)?null:bed_('primrose'),night:1,done:BAG.has('primrose',2)?true:undefined})}
          else if(!did('drops')&&!BAG.has('drops'))brew('drops','The shepherd','Calming drops.',()=>[...SIGN_,'the shepherd'],{night:DAY.night?1:0});
          else if(!did('sheep'))N('drops','The shepherd',(did('drops')?'Has he found his sheep?':'I’ve got his drops. And he’ll be counting his sheep.'),{go:()=>DAY.day?[...SIGN_,'the shepherd']:null,...(DAY.day?{}:{late:1})})}}
      else if(c===5&&!did('sermon')){if(!did('cupTalk'))N('talk','The priest','Did he drink it?',{go:()=>[...RF(DOOR_O),'the priest']});else N('bell','The bell','He won’t stop ringing it.',{go:()=>[...RF(DOOR_O),'the church']})}
      else if(c===6){const n=(k,w,s,b,a,g)=>{if(!did(a))N('talk',TALK.NAME[w],'I should look in on '+P_(w)[1]+' today.',{go:folk(w)});else if(!did(g))brew(b,TALK.NAME[w],s,folk(w))};n('burn','baker','His hand.','burn','burnAsk','burnGiven');n('wood','woodcutter','He says it’s his back.','rub','woodAsk','woodGiven');
        if(did('burnGiven')&&!did('fire'))N('fire','The burned ground','Something’s burning out there, and it isn’t a fire.',{go:()=>[...BURN_AT,'the burned ground'],night:DAY.day?1:1});
        if(did('woodAsk')&&!did('bear'))N('sled','The sled','It’s still out there, in the berry woods.',{go:()=>[...SLED_,'the berry woods'],night:1})}
      else if(c===7){for(const[k,w,t]of[['burn','baker','How is his hand?'],['wood','woodcutter','He should have his sled back by now.']])if(!did(k))N('talk',TALK.NAME[w],t,{go:folk(w)});
        if(!did('innAsk'))N('talk','The innkeeper','She hasn’t said a word since church.',{go:folk('girl')});else if(!did('innGiven'))brew('syrup','The innkeeper','She’s lost her voice.',folk('girl'));
        if(did('innAsk')&&!did('clown'))N('hexer','The travelling show','Something laughs over there at night.',{go:()=>[...SHOW_,'the travelling show'],night:1})}
      else if(c===8){if(!did('strayed'))N('talk','The innkeeper','I want to hear her voice.',{go:()=>[...INNDOOR(),'the inn']});else if(did('line')&&!did('paint'))N('road_','The way home','I want to walk it the way he did.',{go:()=>[...RF(DOOR_O),'the church']});
        if(did('line')&&!did('ribAsk')&&DAY.day)N('talk','The little girl','She’s sitting on the stairs of the inn.',{go:()=>[...INNDOOR(),'the inn']})}
      else if(c===9){if(!did('asked12')){if(DAY.day&&!people_()&&(did('ribbon')||!did('dark')))N('talk','The priest','He’s alone in there now.',{go:()=>[...RF(DOOR_O),'the priest']})}else if(!did('hung'))N('lamp_','The hook by my door','I know what used to hang there.',{go:'home',night:DAY.night?1:0})}
      else if(c===10){if(!did('turned'))N('bell','The church','The bell is ringing. And it isn’t Sunday.',{go:()=>[...RF(STEP_(1.2,14.2)),'the church']});else{if(did('alone1')&&!did('carrots')&&DAY.day)N('talk','The farmer','She waved at me. Just a little.',{go:folk('farmer')});if(did('alone1')&&!did('friend'))N('moon_','The woods','It’s never been this bad out there.',{go:()=>[...CLEAR,'the woods'],night:1})}
        if(did('turned')&&!did('spearGot'))N('snake','The marsh','His spear must still be out there.',{go:()=>[...MARSH_,'the marsh'],night:1});else if(did('spearGot')&&!did('spearLeft'))N('snake','The hunter','His spear. When nobody sees it.',{go:()=>[...HDOOR_,'the hunter’s door'],night:1})}
      if(did('ribAsk')&&!did('dark')&&sv.ch<10)N('dark','The little girl','She can’t sleep when it’s dark.',{go:()=>[...DSPOT,'the inn'],night:1});
      if(c===8&&did('paint')&&!did('told'))N('talk','The gravedigger','He lives right next to the church. He must have heard something.',{go:()=>did('death')||!alive(reaper)?[...RF(HUT_),'the gravedigger']:[...RF(GUARD),'the church'],night:1})
      else if(c===4){const p=sv.jobs.find(j=>JOBS.job(j).must);
        if(!did('eve1')&&DAY.day)N('happy','A good week','Nothing’s urgent. Somebody always needs something small.',{go:null});
        if(did('eve1')&&!did('digAsk')&&p&&p.st&&DAY.day)N('talk','The gravedigger','I need something from his herb bed.',{go:()=>[...RF(HUT_),'the gravedigger']});
        if(did('digAsk')&&!did('teaLeft')){if(BAG.has('tea'))N('tea','Tea for the priest','It’s ready. He’s awake all night anyway.',{go:DAY.night?()=>[...RF(DOOR_O),'the church']:null,night:1});else N('tea','Tea for the priest','Sleep tea.',{brew:'tea'})}}
      /* whoever else it's about today. She doesn't know yet what it is */
      if(c>2){for(const j of sv.jobs)if(!j.st){const w=JOBS.job(j).w;N('talk',TALK.NAME[w],j.door?P_(w)[0]+' wants to come by this morning.':'I should look in on '+P_(w)[1]+' today.',{go:j.door?'home':folk(w)})}
        const q=WORRY.now();if(q){if(q.st===0)N('talk',TALK.NAME[q.who],q.door?P_(q.who)[0]+' wants to come by this morning.':'I should look in on '+P_(q.who)[1]+' today.',{go:q.door?'home':folk(q.who)});
          else if(q.st===1)N(WORRY.byDay?'odd':'moon_','Something '+WORRY.at(),'It scared '+TALK.NAME[q.who].replace('The ','the ')+'.'+(WORRY.byDay?' I should have a look.':''),{go:[...(WORRY.byDay?WORRY.NOT[q.what].s:[q.r,q.f]),'the dark spot'],night:WORRY.byDay?0:1});
          else N('talk',TALK.NAME[q.who],P_(q.who)[0]+'’ll want to hear about it.',{go:DAY.day?folk(q.who):null,...(DAY.day?{}:{late:1})})}}
      if(c>3&&DAY.night&&!fright_()&&(c>4||late_()))N('imp','The woods','More of them are out there at night. I could go and look.',{go:null,night:1});
      if(DAY.night&&late_())N('moon_','To bed','It’s late.',{go:'home',night:1});
      return l};
    const PRON_=k=>/seamstress|farmer|girl|innkeeper/.test(k)?['She','her']:['He','him'],bed_=k=>{const q=BAG.best(k,1)[0];return q?[q.r,q.f,'the '+BAG.THINGS[k][0].toLowerCase()]:null};

    /* who keeps out of the way for now: everybody while the three of them are with her, they've only just been told that it ran off. The first Spider she meets is the one at the mill, and the first Lightning is the one in the meadow */
    const FIRST_={fire:()=>did('fire'),brute:()=>did('bear'),hexer:()=>did('clown'),dark:()=>did('dark')||sv.ch>8,snake:()=>did('spear')||sv.ch>10},quiet_=g=>!!FIRST_[g.kinds[0]]&&!g.pal&&!met(g.kinds[0])&&sv.ch<12&&!FIRST_[g.kinds[0]]()||sv.ch<2&&!g.pal||g.i===38?sv.ch<12:g.kinds[0]==='spider'&&MILL.state()<4||g.kinds[0]==='storm'&&!did('sheep');

    /* ---- straight to one of its parts, for testing ---- */
    const ROAD_K=['stick','run','roll','stam','heart','s0','s1','s2','s3','odd','smoke','circle','book'],HOME_K=[...ROAD_K,'home'],ALL=[...HOME_K,'map','bag','hide','call','read','cure'],LOOKS=['l:book','l:coat','l:glasses'],C2=['back','met','kneeAsk'],C2B=[...C2,...LOOKS,'kneeRead'],C3=[...C2B,'glim','knees','chart'],TWO_=['sewAsk','shepAsk','sewTea','waits'],MILL3=['eyes','mill','dark1'],HERD3=['ring9','cloud','sniff','herd'],DONE=[...C3,...TWO_,...MILL3,...HERD3,'window','sewThx','scarf','drops','coat','sheep'],EVE1_=[...DONE,'part1','good1','spirits','eve1'],TEA_K=[...EVE1_,'pepper','digAsk','knocked','teaLeft'],SERM_K=[...TEA_K,'cupTalk','swarm','sermon'],BAD1_K=[...SERM_K,'burnAsk','woodAsk','fireSeen','fire','burnGiven','woodGiven','bearSeen','tame','bear'],CLOWN_K=[...BAD1_K,'burn','wood','bigbag','innAsk','innGiven','clownSeen','clown','laughs'],LINE_K=[...CLOWN_K,'syrup','strayed','line'],TOLD_K=[...LINE_K,'ribAsk','paint','darkSeen','dark','deathSeen','death','told','lantern'],HUNG_K=[...TOLD_K,'ribbon','asked12','hung'];
    /* what it's called, the chapter, what she has, what has happened, what's in her bag, the mill, where she starts (null: at home), the time of day, and which day it is */
    const PARTS_=[['The return',1,ROAD_K,[],{},0,[37.5,-95],0],['To the church',1,ROAD_K,['back'],{},0,[36,-92.8],0],['At the door',2,ROAD_K,['back','met'],{},0,[-80,-96.4],0],['His house',2,ROAD_K,C2,{},0,[-86.6,-91],0],['The farmer’s knees',2,ALL,[...C2B,'glim'],{salve:1},0,null,0],['The first evening',2,ALL,C3,{},0,[-84,-95.2],1],
      ['The second day',3,ALL,C3,{},0,[-28,-46],0,1],['Her tea',3,ALL,[...C3,'sewAsk','shepAsk','waits'],{tea:1,skullcap:2},0,[-14,12],0,1],['The second evening',3,ALL,[...C3,...TWO_],{skullcap:2},0,[-60,-92],1,1],['The mill at night',3,ALL,[...C3,...TWO_,'dark1'],{skullcap:2},0,[-40,62],2,1],['The meadow at night',3,ALL,[...C3,...TWO_,...MILL3],{skullcap:2},4,[118,66],2,1],['The window',3,ALL,[...C3,...TWO_,...MILL3,...HERD3],{drops:1},4,null,2,1],['The third morning',3,ALL,[...C3,...TWO_,...MILL3,...HERD3,'window'],{drops:1},4,null,0,2],
      ['A good week',4,ALL,DONE,{},4,[-26,-40],0,2],['The priest on the steps',4,ALL,[...DONE,'part1','good1'],{},4,[-24,-22],1,2],['The hunter’s powder',4,ALL,EVE1_,{},4,null,0,3],['The gravedigger',4,ALL,EVE1_,{nettle:2},4,[-38,-66],0,3],['Tea for the priest',4,ALL,[...EVE1_,'pepper','digAsk'],{tea:1},4,[-40,-84],2,3],['The next morning',5,ALL,TEA_K,{},4,[-60,-92],0,4],['The sermon',5,ALL,[...TEA_K,'cupTalk'],{},4,[-30,-68],0,4],['After the sermon',6,ALL,SERM_K,{},4,[-28,-50],0,4],['The burned ground',6,ALL,[...SERM_K,'burnAsk','woodAsk'],{redcap:2,bark:2},4,[2,212],0,4],['What they need',6,ALL,[...SERM_K,'burnAsk','woodAsk','fireSeen','fire'],{burn:1,rub:1},4,[-12,-14],0,4],['The sled',6,ALL,[...SERM_K,'burnAsk','woodAsk','fireSeen','fire','burnGiven','woodGiven'],{},4,[-104,-24],2,4],['They’re well again',7,ALL,BAD1_K,{},4,[-30,-34],0,5],['Her voice',7,ALL,[...BAD1_K,'burn','wood','bigbag','innAsk'],{syrup:1},4,[-8,-6],0,5],['The travelling show',7,ALL,[...BAD1_K,'burn','wood','bigbag','innAsk','innGiven'],{},4,[72,-112],2,5],['The inn in the morning',8,ALL,CLOWN_K,{},4,[-6,-4],0,6],['The painted door',8,ALL,LINE_K,{},4,[-18,-40],0,6],['Under her window',8,ALL,[...LINE_K,'ribAsk','paint'],{},4,[-16,-34],2,6],['Fog at the church',8,ALL,[...LINE_K,'ribAsk','paint','darkSeen','dark'],{},4,[-10,-36],2,6],['What he heard',8,ALL,[...LINE_K,'ribAsk','paint','darkSeen','dark','deathSeen','death'],{},4,[-34,-66],2,6],['He’s alone in there',9,ALL,[...TOLD_K,'ribbon'],{},4,[-26,-58],0,7],['The hook',9,ALL,[...TOLD_K,'ribbon','asked12'],{},4,[-84,-95],1,7],['On the church green',10,ALL,HUNG_K,{},4,[-52,-80],0,8],['The marsh',10,ALL,[...HUNG_K,'turned'],{},4,[-122,-60],2,8],['The farmer in the woods',10,ALL,[...HUNG_K,'turned','alone1','carrots'],{},4,[-90,-62],2,9]],ORDER_=PARTS_.map((_,i)=>i);
    const jump=i=>{if(trip){later_.push(()=>jump(i));return}const[,ch,know,d,bag,m,p,hour,day=0]=PARTS_[i];travel(()=>{finish();quit_();halt();tries=0;again=.1;sv.tut=99;has.clear();for(const k of know)has.add(k);sv.know=[...has];dress();sv.ch=ch;sv.did=[...d];sv.bag={...bag};sv.lost=[];sv.brew=null;if(!owns('imp')){sv.bound.push('imp');sv.met.push('imp')}MILL.again();if(m)MILL.set(m);if(d.includes('knees')&&!sv.own.includes('hat:straw'))sv.own.push('hat:straw');sv.free=[];for(const h of haunts){h.free=h.friend=false;h.back=0}for(const h of haunts)if(with_(h))marks(h);kin_();sv.hour=hour;sv.day=day;sv.plan=hour?day:-1;sv.today=[];sv.worry=null;DAY.back();if(hour===2)TOWN.home(true);else{TOWN.morning();if(hour)TOWN.home()}fearT=0;fearStep(0);sv.jobs=[];sv.heard=[];sv.read=[];TRAIL.clear();told|=15;sayT=0;tipEl.classList.add('gone');sv.met=metBefore();keep();if(p){const q=at(...p);goOut(q.x,q.z,YAW)}else goHome()})};

    /* a tap on somebody who is in a room with her */const meet=(x,y)=>{if(!NAVE.in)return false;let b=null,bd=1e8;for(const p of cast){if(!p.tell||!p.o.g.visible)continue;const q=tapOn({g:p.o.g,k:{h:p.o.tall}},x,y);if(q<bd){bd=q;b=p}}return!!b&&TALK.ask(b)};
    return{/* this is how far the road goes: its parts, see play */ROAD:ROAD_,meet,did,note,step,halt,jump,found,/* 1 while she lies there */get lies(){return lies_},get glee(){return glee_},
      /* how the village is doing: 0 at first, 1 better days, 2 after the sermon, 3 nobody talks to her, 4 the last night */get vil(){return vil()},/* the end is over: nobody is afraid any more */get over(){return sv.ch>11},
      /* since the sermon they're even more scared */get uneasy(){return vil()>1},/* there's something else to do out there before she goes home */get more(){return sv.ch===3&&DAY.night&&(did('sewTea')&&!did('mill')||did('shepAsk')&&!herd_())},tick,get busy(){return!!jr||!!looks_},
      FIRE:FIRE_,/* his fire, if it burns */camp:()=>{if(!site||!site.on)return null;const q=xz(...FIRE_);return{x:q[0],z:q[1]}},SITES,PARTS:PARTS_,ORDER:ORDER_,LEFT,MEADOW,SIGN:SIGN_,MILL:MILL_,
      /* where one has gone berserk that belongs to the story, once she has been told */get spots(){return[[did('sewAsk')&&!did('mill'),'spider',MILL_],[did('shepAsk')&&!did('cloud'),'storm',MEADOW],[did('fireSeen')&&!did('fire'),'fire',BURN_AT],[did('woodAsk')&&!did('tame')&&!did('bear'),'brute',SLED_],[did('innAsk')&&!did('clown'),'hexer',SHOW_]].filter(q=>q[0]).map(([,kind,[r,f]])=>({kind,r,f,told:true}))},
      /* the second one she has taken home. Only the first time */second(){if(sv.bound.length!==2||did('two')||did('swap'))return false;note('two');return true},/* the first one stays in her shadow from the circle on until she's at her own door: there's always somebody around */get hush(){return sv.ch<3&&owns('imp')&&(on?part>3:sv.ch===1||sv.ch===2&&!did('kneeAsk')&&!did('knees'))},get swaps(){return swaps_()},swapped(){if(swaps_()){note('swap');switched=true}},get acts(){return acts},/* the ones who are only there for the story */get cast(){return cast},
      /* where something can be heard that she has to find. For testing */get hunt(){return hunt_},get want(){return want||jobWant()},get company(){return company_},get path(){return path},steer,get aim(){return aim},goes_:()=>{if(aim)TRAIL.set(...aim)},get notes(){return notes_()},
      offer:k=>{if(on||sv.ch<1||acts||sv.tut<99)return null;if(k==='herbs')return sv.ch===2&&!did('kneeRead')?'Read':sv.ch>1;if(k==='map')return no('map')&&(sv.ch>2||did('kneeRead'))?'Take the map':null;if(k==='pot')return BAG.able().length&&(sv.ch>2||did('kneeRead'))?'Brew':null;if(k==='wear')return sv.ch>1;if(k==='bed')return late_()||sv.ch>3&&DAY.night;return null},
      /* she uses something at her place */
      uses(k){const p=P.position;
        if(k==='map')takeMap();else if(k==='bed')sleep_=true;
        else if(k==='wear')WARD.open({at:P.position,yaw:YAW+.20,pitch:.22,open:.40,step:[-3.45,1.03]});
        else if(k==='herbs'){if(sv.ch===2&&!did('kneeRead')){if(!looks_)looks_=lookAt_('book');return}
          if(sv.ch===2&&!did('knees')){BAG.recipe('salve',BAG.ready('salve')?null:no('map')?'Find these':'Show me where',g=>{note('kneeRead');if(sv.brew!=='salve'&&!BAG.has('salve')){sv.brew='salve';keep()}if(g&&!no('map')){const q=grows('salve');if(q)goto_(...q)}});return}
          const j=JOBS.unread()[0],n=notes_().map(o=>o.brew).filter(Boolean),b=j||n[0];if(!b){BAG.recipe(JOBS.recipes()[0]||BAG.page);return}if(j)BAG.recipe(j);else BAG.recipe(b,BAG.ready(b)?null:'Show me where',g=>{if(g&&!BAG.ready(b)){const q=grows(b);if(q)goto_(...q)}})}
        else if(k==='pot'){const l=BAG.able(),n=BAG.next();if(!l.length)return;/* a list of everything she could make. Not the first time, and not when she has just picked something in the book */const go=n=>{if(n===sv.brew||sv.ch<3)want=null;hold=true;BAG.cook(n,()=>{hold=false;const dye=BAG.part(n)==='dye';for(let i=0;i<8;i++)art.spark(p.x,p.y+1+i*.06,p.z,[0xffe9a0,0xe3c8ff][i%2],1,1.6,.06);if(dye)say('That color is yours now. Use it at your wardrobe, upstairs.',4);else float(p.x,p.z,1.9,'+1 '+BAG.THINGS[n][0],'#fff1d9');/* whoever wants to pick it up doesn't make her wait for long */if(JOBS.ready().some(j=>j.door))JOBS.s.rest=Math.min(JOBS.s.rest,5)})};if(n&&(BAG.chosen===n||sv.ch<3||l.length===1))go(n);else BAG.choose(go)}},
      church(){/* she knocks, see knockAt */if(knock_){knock_();return false}if(acts||now2-knocked_<3)return false;if(locked){const t=typeof locked==='function'?locked():locked;SND.play('log',{gap:1.2,r:.85});if(sayT<=0||tipEl.textContent!==t)say(t,3);return false}/* there's nothing going on in there yet */if(!enters||sv.ch<5){SND.play('log',{gap:1.2,r:.85});if(sayT<=0)say('It’s closed.',2.2);return false}return true},inside(k){if(k==='inn'&&!host_)hostIn();if(enters)enters(k)},/* who can see her from a window right now */get eyes(){return looker?[looker]:alive(dusky)?[HERS_]:alive(reaper)&&reaper.d.fear?LOOKOUT:NOBODY_},/* she carries his lantern at night */get lamp(){return TALE_lamp()},/* a swipe the story is waiting for */sweeps,/* she doesn't care who sees it any more */get open_(){return open__},opens,
      says(p){if(p.actor)return null;if(talks[p.kind])return talks[p.kind]();return null},/* something in her house, or next to the door */touch,
      /* somebody on the way to her: is there one, do they have something to say, and off they go */called:k=>!!called(k),wants:p=>{const c=called(p.kind);return!!signs[p.kind]||!!c&&c.p===p&&wants_(c)},comes:k=>!!called(k)||jobs_()&&!TIED.test(k)&&!!comes__(k,null),taken:taken_,/* for testing */come_:comes__,get coming(){return COMING},sign:p=>signs[p.kind]||null,stays:p=>stay[p.kind]||null,hides,off:p=>gone.has(p.kind)&&!!p.off&&!p.off.stay,
      shut:()=>!!revive,quiet:quiet_,sewn,
      /* everybody in the village has something they're afraid of: is the one with this kind over it */
      brave:k=>({spider:did('sewThx'),imp:sv.ch>10,storm:did('sheep'),fire:did('burn'),dark:did('ribbon'),brute:did('wood'),hexer:did('syrup'),snake:did('spear'),boss:did('told')})[k]??null,
      /* she hugs one and there's no circle: it says why, the first time for each kind */whyNot(d){if(no('book')||said_.has(d.kind))return;said_.add(d.kind);if(owns(d.kind))say('You already have one like that.',2.6)},offers:d=>!no('book')&&!(d.mind&&d.mind.h.keeps_),
      /* her book isn't something that's lying around out there any more: she brought it with her */fetches:()=>false,brings:function*(){},revives(){return revive?revive():null},get revive(){return revive}}})();

  return{tale:TALE,offer:TALE.offer,uses:TALE.uses,wants:()=>TALE.want,church:TALE.church,inside:TALE.inside,/* they're saying something in passing */says:p=>!!sh&&sh.p===p,dbg:()=>({wait,war,calm_,since,still,deep,hold,sayT}),s,view,get wide(){return wide},get near(){return near_+kick*.05},get aside(){return aside},no,step,draw,ride,clock,say:say_,oops,begin,give,stop:finish,quit:quit_,forget(){lose('s1','s2','s3','book','smoke','circle','hide','call','read','home','odd','bag','map','cure','bar','cloth','crawl','ring','night','eat','hug')},
    get on(){return on},get holds(){return hold||!!rides},get rides(){return!!rides},get part(){return part},get run(){return run},has,PARTS:TALE.ROAD,crew,on_,ROAD0,get mine(){return mine},props,me:me_,get pace(){return pace},get slow(){return!!slowly},/* she's taking aim: no rolling out of the picture */get aims(){return aims&&!!slowly},/* the hint says it already, and the hand shows it */get tells(){return!!(tip_&&tip_.g&&tip_.g.ring)},get sunk(){return sunk<.004?0:sunk*190},get tip(){return tip_},
    /* no signs over a devil that lies there, and nothing to draw yet: she has to notice something first */
    get mute(){return still},
    /* something is going on that nobody should walk into */
    get quiet(){return on||deep},
    /* with the first picture. Nothing in the grimoire, nothing done yet: then it starts here */
    boot(){TRAIL.ready();if(sv.tut<99&&!on)begin(Math.min(sv.tut,TALE.ROAD.length-1),true);else{dress();DAY.back();next()}},next,
    /* nobody goes in before the farmer has shown her the way */
    locked(){if(TALE.shut())return true;if(!on)return false;say('The farmer wanted to show you the way first.',2.6);return true},
    /* a tap goes to what the hint is about first, even if somebody else stands right behind it, and it doesn't have to be a perfect one */
    tap(x,y){const g=tip_&&tip_.g&&tip_.g.who;if(!g)return!on&&TALE.touch(x,y);let b=null,bd=90;for(const[o,f]of g()){const p=o.g.position,[a,c]=onScreen(p.x,p.y+o.k.h*o.g.scale.x*.5,p.z),q=Math.hypot(x-a,y-c);if(q<bd){bd=q;b=f}}if(!b)return!on&&TALE.touch(x,y);HUG.stop();b();return true},
    /* on a small phone the devil is often right above the thumbstick. A finger next to it draws, unless it's on the stick itself */
    draws(x,y){if(tip_&&tip_.g&&tip_.g.who)return Math.hypot(x-cx,y-cy)>T.R*1.15&&tip_.g.who().some(([o])=>{const p=o.g.position,[a,b]=onScreen(p.x,p.y+o.k.h*o.g.scale.x*.5,p.z);return Math.hypot(x-a,y-b)<64});const d=tip_&&tip_.g&&tip_.g.ring&&riteAt(x,y);if(!d)return false;const q=riteSpot(d);return Math.hypot(x-q.x,y-q.y)<q.R+60&&Math.hypot(x-cx,y-cy)>T.R*1.15},
    /* they are the one who wants to talk: then your thumb doesn't end it before it has begun */
    keeps(p){return!!lines&&p===talker},
    rolled(){rolls++},
    /* her familiar has just slipped into her shadow */
    hid(){if(no('hide'))give('hide')},
    /* nobody is hurt much in here, and nobody goes home beaten */
    get soft(){return on?.5:1},
    down(){if(!on){const t=TALE.revives();if(!t)return false;say(t,2.4);return true}const E=crew.farmer;if(E)shout(E,'Get up! It’s still there!',2.4);return true},
    up(){if(!on&&!TALE.revive)return false;me.down=0;me.hp=100;me.cd.fill(0);me.ward=0;me.inv=2.2;st.v=100;return true},
    wakes(d){for(const h of mine)if(h.d===d&&h.wakes)return h.wakes();return-1}}})();

