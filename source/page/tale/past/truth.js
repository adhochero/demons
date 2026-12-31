    /* what really happened. He tells it, and it doesn't fit what you see. Everything that others have told her about is only half of it: now she sees the rest */
    function*past(E){const h=death(),d=h.d,p=d.g.position,N_n=[[145.9,256.9]];let a=null,b=null;const S_=STAGE(),tw=(r,f,tr,tf,k)=>look_(r,f,tr,tf,k),ruled=v=>{const s=sets.find(s=>s.name==='bones');if(s)s.show(v)},
        /* he's there, and he has no idea what's going to happen */
        stand_=(D_,O,k=.35,how=WILD.POSE.boss.bow)=>{const q=at(...D_);d.g.visible=true;p.x=q.x;p.y=ground(q.x,q.z);p.z=q.z;d.home={x:q.x,z:q.z};WILD.start(d,(function*(){for(;;){d.mind.aim=tw(...D_,...O,k);WILD.pose(d,how,.3);yield 1}})(),5)};
      const WHO='priest',pics=[
      /* he had sent him up there himself */
      {set(){then1(()=>cages_(false));pic_(137.6,261.7,.62);in_('brute',0,{held:'sit'});in_('hexer',2,{held:'wave'});in_('spider',3);in_('imp',4,{held:'sit'});const s=old_('snake',138.35,262.55,look_(138.35,262.55,138.9,261.3,.3),{k:.78,held:'nap'});
          a=elder_(138.8,261.5,136.3,260.8,'happy',{arm:-.55,k:.42});b=who_(WHO,135.9,260.6,138.8,261.5,'scared',.35);b.bend=-.04},
       *say(){aloud(a,'It’s us. It’s our own fear that makes them wild.');yield 2.2;yield*tells(WHO,[['He was my oldest friend. I’d sent him up there myself, to find out what they are.'],['And he told me that it was my fault. Mine!','scared']]);mute_()}},
      /* he wouldn't listen */
      {set(){then1(()=>cages_(true));pic_(137.4,261.4,.62,.10);EVE.now(.62,.12);const s=old_('imp',139.8,262.2,look_(139.8,262.2,137,260.8,.2),{k:.85,held:'wag'});a=elder_(138.4,261.0,136.1,260.6,'calm',{k:.30});b=who_(WHO,136.0,260.6,138.4,261.0,'scared',.30);b.bend=.13},
       *say(){aloud(b,'They’re tricking you! That’s what they do!');yield 2.2;aloud(a,'Then why hasn’t one of them ever hurt me?');yield 1.8;yield*tells(WHO,[['And then he let them go. All of them!','scared']]);mute_()}},
      /* out there, in the middle of the night */
      {set(){ruled(false);d.g.visible=false;const O=[146.45,258.75],N=[145.15,256.75];pic_(146.0,256.9,.62,1,[[...N,3.4,.8]]);a=elder_(...O,...N,'happy',{k:.30});b=who_(WHO,...N,...O,'scared',.38);S_.holds(b)},
       *say(){aloud(a,'There’s somebody I want you to meet.');yield 1.2;yield*tells(WHO,[['One night he took me up there. He wanted to show me that he was right.','scared']]);mute_()}},
      /* and there it is */
      {set(){ruled(false);const D_=[148.55,259.1],O=[147.35,258.75],N=[146.0,257.6];stand_(D_,O);pic_(147.25,259.0,.54,1,[[...N,3.6,.8]]);a=elder_(...O,...N,'happy',{k:.42});b=who_(WHO,...N,...O,'scared',.45);S_.holds(b)},
       *say(){aloud(a,'You call them devils. But they’re not even evil.');yield 3;aloud(a,'They’re not devils at all.');yield 1.4;yield*tells(WHO,[['He smiled at that thing. And I knew that it wasn’t him anymore.','scared']]);mute_()}},
      /* only his shadow on the wall. And then the candle goes out */
      {set(){ruled(false);const D_=[149.35,258.75],O=[148.15,258.65];stand_(D_,O);pic_(148.75,259.2,.50,1,[[148.7,260.2,3.2,1.0],[148.6,258.6,2.4,.5]]);a=elder_(...O,...D_,'happy',{k:.45});then1(()=>S_.shadow(148.62,260.52,.7854,{k:1.10,op:.80}))},
       *say(){yield .5;yield*tells(WHO,[['I had to save everyone.','scared']]);EVE.lights([]);EVE.now(1,1);veil.style.opacity='.75';yield .5;veil.style.opacity='1';yield .8}},
      /* and then it's quiet */
      {set(){ruled(false);d.g.visible=false;const c=[147.6,258.3];pic_(c[0]+.05,c[1]-.1,.24,1,[[...c,2.6,.9]]);then1(()=>{S_.lies(c[0]+.05,c[1]-.48,.7854+.35,1);S_.oldhat(c[0]-.30,c[1]+.42,.7854-.35,1)})},
       *say(){yield .7;yield*tells(WHO,[['He made me do it.','scared']])}}];
      yield*memory(pics,()=>{EVE.now(0);EVE.lights([]);bones();{const q=at(...D0);p.x=q.x;p.y=ground(q.x,q.z);p.z=q.z}d.g.visible=true;mourns(h);{const n=at(...N_),w=at(...W_);put(E,n.x,n.z,way(n,w));you.set(w.x,ground(w.x,w.z),w.z);yaw=way(w,n)}E.o.g.visible=true;E.eye=you;SCENE.at(147.2,260.1,.62,{cut:1})})}
