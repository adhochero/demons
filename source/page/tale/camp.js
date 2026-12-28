    /* ================= when she goes down =================
       The hunter finds her and carries her to his fire at the edge of the woods. He doesn't stay in one place: it's always the one of his spots that's closest to where she fell. What she has picked since she left home is still lying where she fell, and stays there until she goes back for it: see BAG.lose.
       Not on her first day, there the farmer calls her, and not at the very end, there the whole village does.
       sv.camp: how often he has had to carry her */
    const SITES=[[-137.3,102.3],[-126,200],[3,72],[139,107],[72,245],[-2,-85],[123,-110],[-133,-26]],FIRE_=[0,0],BED_=[0,0],SEAT_=[0,0],TENT_=[0,0];
    /* he moves there with everything he has */
    function pitch(i){const[r,f]=SITES[i];for(const[o,a,b]of[[FIRE_,0,0],[BED_,-1.22,-.35],[SEAT_,1.50,.12],[TENT_,.40,3.05]]){o[0]=r+a;o[1]=f+b}art.CAMP.at=i;PLACES[0][1]=r;PLACES[0][2]=f+.5;if(site){site.drop();site=null}}
    const closest=n=>{let b=0,l=1e9;SITES.forEach((q,i)=>{const d=gap(at(...q),you);if(i<n&&d<l){l=d;b=i}});return b};
    let camp_=null,cw_=0,site=null,lies_=0,dusk_=false,host=null;const told_c=new Set();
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
    /* he sits: his coat sinks, and his boots come out in front of it */
    function sits_(p,v){const o=p.o;if(!v){if(p.sits){p.sits=false;p.boots.visible=false;for(const l of o.legs)l.visible=true;p.wear=p.wear0;p.after=p.after0;p.wear0=p.after0=null;wield(p)}return}if(p.sits)return;p.sits=true;p.after0=p.after;p.after=null;
      if(!p.boots){const c=art.clay(),B=0x4a352e,L=0x6d4f40;for(const s of[-1,1])c.tube(6,[[s*.13,.24,.20,.098],[s*.15,.215,.40,.092],[s*.16,.10,.50,.082]],[0x3d3835,0x5c5148,B]).tube(6,[[s*.16,.09,.47,.080],[s*.168,.055,.60,.086],[s*.174,.055,.72,.070],[s*.176,.05,.75,0]],[B,L,L,B]);p.boots=STAGE().X.mesh(c,STAGE().X.mat());o.g.add(p.boots)}
      p.boots.visible=true;for(const l of o.legs)l.visible=false;p.wear0=p.wear;p.wear=W=>{p.wear0&&p.wear0(W);W.y-=.20;W.ux+=.05;W.rx-=.12}
      const G=o.gear,q=at(SEAT_[0]+.62,SEAT_[1]+.78);G.removeFromParent&&G.removeFromParent();scene.add(G);G.position.set(q.x,ground(q.x,q.z)+1.78,q.z);G.rotation.set(.05,YAW,-.10);G.visible=true}
    /* where he found her */
    const WHERE={'Churchyard':'in the churchyard','Church':'by the church','The village':'right behind the houses','The coven':'almost at your own door','The mill':'by the mill','The gorge':'by the gorge','Waterfall':'by the waterfall','Berry woods':'in the berry woods','Travelling show':'over by the tents','Lakeside':'down by the lake','Far farm':'out by the far farm','Standing stones':'up by the standing stones','The meadow':'in the meadow','Ember fields':'out on the ember fields','Deep forest':'in the woods','Small homes':'behind the houses','The hunter’s fire':'right next to my fire'};
    const AGAIN=['You again.','I’ve started to keep a blanket ready.','You do know there’s a road, right?','The soup’s still warm.','Good thing you’re not heavy.','I was just about to eat.'],BYE=[['Go on. I’ll keep the fire going.'],['Stay on the road this time.'],['I’ve carried deer that were less trouble.','happy']];
    /* called while the screen is dark. false: he can't come, then she wakes up at home like she used to */
    function found(){if(on||sv.tut<99||sv.ch<1||room)return false;const where=placeAt(),lost=BAG.lose(),n=sv.camp=(sv.camp||0)+1;/* the night the girl is gone he's looking for her, so it's one of the first two: those are in the deep forest */sv.fire=closest(sv.ch===7&&!did('girl')?2:SITES.length);pitch(sv.fire);keep();
      if(trip)trip.hold=.5;if(camp_)campHalt();const b=at(...BED_),s_=at(...SEAT_),had=crew.hunter,was=had&&!had.off?{x:had.x,z:had.z,yaw:had.yaw,idle:had.idle,eye:had.eye}:null;goOut(b.x,b.z,YAW);yaw=YAW;
      const H=lead('hunter');H.off=false;put(H,s_.x,s_.z,look_(...SEAT_,...FIRE_,.35));H.face=H.yaw;H.eye=null;H.fear=0;sits_(H,true);H.idle=()=>[BYE[Math.floor(dice()*BYE.length)]];host={p:H,was,t:0};
      lies_=1;P.position.set(b.x,ground(b.x,b.z),b.z);vel.set(0,0,0);dusk_=EVE.k<.02&&!busy_eve();if(dusk_)EVE.now(.74,.06);{const q=at(...FIRE_);EVE.fire={x:q.x,z:q.z,R:4.4,k:.55}}
      SCENE.shot({...at(FIRE_[0]-.12,FIRE_[1]+(cw<ch?.45:-.70)),k:cw<ch?.66:.60,cut:1,open:1.6});camp_=wakes(H,where,lost,n);cw_=0;return true}
    /* the story makes its own evenings */
    const busy_eve=()=>sv.ch===7&&!did('girl')||sv.ch>=10&&sv.ch<12;
    const much=l=>{const k=Object.keys(l).sort((a,b)=>l[b]-l[a])[0],n=BAG.THINGS[k][0].toLowerCase();return[n,/s$/.test(n)?'are':'is']};
    /* the first time he tells her what happened. Later on a word is enough, he's used to it */
    function talk_(where,lost,n){const night=sv.ch===7&&did('missing')&&!did('girl'),rest=lost?[['I could carry you or your '+much(lost)[0]+'. Not both.'],['So '+(much(lost)[1]==='are'?'they’re':'that’s')+' still lying there.','happy']]:[],k=night?'night':where==='Forgotten house'?'ruin':where==='The marsh'?'marsh':n<2?'first':null;if(!k||told_c.has(k))return null;told_c.add(k);
      if(night)return[['I know, I know. I said I’d go as soon as it gets light.','scared'],['And then I nearly fell over you.',null,[['Did you see the girl?',()=>[did('lamp')?['No. But there’s something over by the standing stones.','scared']:['Only a light, between the trees.','scared'],['Go home. I’ll look for her in the morning.','scared']]]]]];
      if(k==='ruin')return[['You were up at the old ruin, weren’t you?','scared'],['You’d made it down to the road. Barely.','scared',[['What’s up there?',()=>[['Nobody knows. Nobody goes up there. Nobody!','scared'],...rest]],['Thank you',()=>[['Don’t thank me. Just don’t go up there again.'],...rest]]]]];
      if(k==='marsh')return[['You were lying right at the edge of the marsh.'],['Good thing, too. I don’t go in there.','scared'],['No reason.','scared'],...rest];
      return[['I found you '+(WHERE[where]||'by the road')+'. You weren’t moving.','scared',[['What was it?',()=>[['It was gone when I got there.'],...rest]],['Thank you',()=>[['Just stay on the road next time.','happy'],...rest]]]]]}
    function*wakes(H,where,lost,n){const l=talk_(where,lost,n);let ok=false;acts=deep=hold=true;target=null;$c.add('scene');try{
        while(trip&&trip.t<.5)yield 0;yield l?1.5:.7;H.face=look_(...SEAT_,...BED_,.42);shout(H,l&&n<2?'Easy. You’re by my fire.':l?'Easy.':AGAIN[(n-2)%AGAIN.length],2.2);yield l?.7:.25;
        for(let t=0;t<.6;t+=D){const u=ease(t/.6);lies_=1-u;yield 0}lies_=0;for(let i=0;i<3;i++)puff(you.x-.4+i*.3,you.z,0,0);
        if(l){yield .75;yield*tells('hunter',l)}else yield .45;ok=true}finally{lies_=0;H.face=look_(...SEAT_,...FIRE_,.35);ends();SCENE.s.w=Math.min(SCENE.s.w,.999)}
      if(!l&&lost){yield .8;const[a,b]=much(lost);shout(H,'Your '+a+' '+b+' still out there.',2.6)}
      if(lost){yield .7;const o=sv.lost[sv.lost.length-1];if(o){const[r,f]=RF(o);if(near(r,f,9))return;TRAIL.set(r,f,BAG.LOST);say('What you picked is still lying where you fell. It’s on your map.',4.6)}}}
    /* he stays by the fire until she's gone. Then he goes back to wherever he was */
    function campStep(dt){siteStep(dt);if(camp_){cw_-=dt;for(let i=0;i<4&&camp_&&cw_<=0;i++){const g=camp_,r=g.next();if(camp_!==g)break;if(r.done){camp_=null;break}if(!r.value){cw_=0;break}cw_+=r.value}}
      if(dusk_&&!camp_){dusk_=false;if(!busy_eve())EVE.to(0,0,.030)}
      if(EVE.fire&&!host&&(room||gap(at(...FIRE_),you)>60))EVE.fire=null;
      if(host&&!camp_){const p=host.p;if(crew.hunter!==p){sits_(p,false);host=null}else if(room||gap(p,you)>24&&unseen(p)){sits_(p,false);p.idle=null;const w=host.was;host=null;if(w&&!room){put(p,w.x,w.z,w.yaw);p.idle=w.idle;p.eye=w.eye}else{release('hunter');TOWN.late(TOWN.folk.find(p=>p.kind==='hunter'),70)}}}}
    function campHalt(){const g=camp_;camp_=null;cw_=0;lies_=0;if(g)try{g.return()}catch(e){}if(host){sits_(host.p,false);host.p.idle=null;host=null}EVE.fire=null;if(dusk_){dusk_=false;EVE.to(0,0,.2)}}

