# the little girl has a reason to go into the woods: a flower that only opens at night. She tells you about it long before she's gone, so you're the one who knows where she is. Runs after favor.py
# ---- the flowers at the feet of the standing stones: buds by day, and at night they glow. How much depends on how dark it is around them
r("    const lampLight=()=>EVE.lights(","""    const MOONS=[[-190.3,205.1,1.45,3],[-189.8,208.2,1.65,5],[-187.8,210.2,1.4,8],[-184.3,210.3,1.55,4],[-182.4,208.4,1.45,9],[-181.8,205.4,1.6,6],[-183.0,202.6,1.45,11],[-189.0,202.3,1.55,7],[-184.0,207.3,1.35,12],[-183.6,206.0,1.3,13]];let moon_=null,shine=0,shine_=.62,posy_=null;
    function moonStep(dt){const far=room||!near(...RING,64),o=EVE.night>.5;if(far){if(moon_&&!room){for(const h of moon_.l)h.off();drop('moons');moon_=null}return}
      if(!moon_||moon_.o!==o){if(moon_)for(const h of moon_.l)h.off();drop('moons');put_('moons',()=>{const S_=STAGE();for(const[r,f,k,i]of MOONS)S_.moonflower(r,f,k,i,o?1:0)});moon_={o,l:o?MOONS.map(([r,f,k],i)=>{const q=at(r,f),h=STAGE().nightglow(q.x,ground(q.x,q.z),q.z,.34*k);h.k=k;h.i=i;return h}):[]}}
      shine+=(shine_-shine)*(1-Math.exp(-1.3*dt));for(const h of moon_.l){const w=shine*(1+.10*S(now2*1.7+h.i*1.9));h.m.material.opacity=Math.min(1,.55*w+.1);h.m.scale.setScalar(h.k*(.62+.10*w));h.f.material.opacity=Math.min(1,.42*w);h.f.scale.setScalar(h.k*(1.3+1.1*w))}}
    const moonLight=()=>EVE.lights([MOONS[1],MOONS[4],MOONS[7]].map(([r,f])=>({...at(r,f),R:3.4,k:.30+.45*shine})));
    const lampLight=()=>EVE.lights(""")
r(" S.glint=(x,y,z,k,o=1)=>"," /* the soft light around something that glows at night */\n const haloT=(()=>{const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d'),g=x.createRadialGradient(64,64,0,64,64,62);g.addColorStop(0,'rgba(236,226,255,.95)');g.addColorStop(.18,'rgba(206,184,255,.55)');g.addColorStop(.5,'rgba(164,140,255,.18)');g.addColorStop(1,'rgba(140,120,255,0)');x.fillStyle=g;x.fillRect(0,0,128,128);return new T.CanvasTexture(c)})();\n S.nightglow=(x,y,z,h)=>{const m=new T.Sprite(new T.SpriteMaterial({map:haloT,blending:T.AdditiveBlending,transparent:true,depthWrite:false,opacity:0})),f=new T.Mesh(S.discG=S.discG||new T.PlaneGeometry(1,1).rotateX(-Math.PI/2),new T.MeshBasicMaterial({map:haloT,blending:T.AdditiveBlending,transparent:true,depthWrite:false,opacity:0}));m.position.set(x,y+h,z);f.position.set(x,y+.05,z);m.renderOrder=8;f.renderOrder=7;G.scene.add(m);G.scene.add(f);return{m,f,off(){G.scene.remove(m);G.scene.remove(f)}}};\n /* one of them, picked. p holds it */\n S.posy=p=>{const g=S.moonflower(0,0,.95,4,1);if(g.parent)g.parent.remove(g);const i=S.mine.indexOf(g);if(i>=0)S.mine.splice(i,1);g.position.set(-.05,.36,.30);g.rotation.set(.25,.6,0);p.o.g.add(g);return g};\n S.glint=(x,y,z,k,o=1)=>")
# ---- she tells you about it
r("    const LAMP=[-160.6,120.6],RING=","""    /* he had promised her one. And she has a lantern */
    const WISH=()=>[['You live in his house now, don’t you?'],['Did he leave a flower there? For me?',null,[['A flower?',()=>[['One that glows in the dark! So I wouldn’t be so scared at night.','happy'],['They grow by the old stones in the deep forest. But they only open at night.','scared'],
      ['Can you get me one?',null,[['Yes, I’ll find you one',()=>[['That’s what he said, too.']]],['No, it’s too dangerous there',()=>[['Not even with a lantern?'],['… Hm.']]]]]]]]]];
    function*wish(){if(did('wish'))return;
      /* in the village, or in front of your place */
      for(let t=0;t<1.6;){t=!room&&free_()&&!jr&&!acts&&(near(0,0,36)||near(...RF(PORCH),15))?t+.2:0;yield .2}
      const p=crew.girl||lead('girl');if(gap(p,you)>9){const q=from(you,9,20,.2);put(p,q.x,q.z,way(q,you))}p.idle=WISH;shout(p,'Apothecary! Hey!',1.8);deep=true;yield*chat(p,WISH());deep=false;note('wish');p.idle=()=>[['My lantern never goes out. I checked.','happy']];yield .2;{const q=from(p,8,20);leaves(p,[q],2.8)}}
    /* by day there isn't much to see */
    function buds(){if(did('wish')&&!did('buds')&&sv.ch<7&&near(...RING,8)&&quietly()){note('buds');say('They’re all closed. They only open at night.',4)}}
    const LAMP=[-160.6,120.6],RING=""")
r("yield*together_(thread(),sheep(),bread(),mass(),guide());yield 2;yield*work(2);","yield*together_(thread(),sheep(),bread(),mass(),guide());yield 2;yield*wish();yield*work(2);")
# ---- and then she's gone. Nobody knows where, and you're the one who does
r("[[0,'The little one isn’t back from the woods.'],[2,'The deep forest? In the dark?'],[1,'I’ll go as soon as it gets light.'],[0,'She’s so afraid of the dark …'],[3,'And nobody dares to go in there.']]",
  "[[0,'Has anybody seen the little one?'],[3,'Her bed is empty. And her lantern is gone!'],[2,'She’d never go into the woods. She’s so scared of the dark.'],[1,'Her footprints go right into the deep forest.'],[0,'Then somebody has to go after her!'],[1,'I can’t see a thing in there. I’ll go as soon as it gets light.']]")
r("note('missing');yield .4;yield*thinks('Nobody’s going.',1.8)}","note('missing');yield .4;yield*thinks('The flower! It only opens at night.',2.8);yield*thinks('I know where she is.',2.2)}")
r("p.idle=()=>[[k==='hunter'?'I’ll go as soon as it gets light.':'She’s all alone out there.','scared']]","p.idle=()=>[[{hunter:'I’ll go as soon as it gets light.',innkeeper:'She’s all alone out there.',woodcutter:'She’s so little.',baker:'What does she want in the woods?'}[k],'scared']]")
r("const GIRL=()=>{const end=[['I won’t tell anybody.','happy']];return[['It took my blanket. It was cold.'],['And I was so scared of it. And then it got bigger, and darker, and …','scared'],['And now it’s just sitting there.','happy'],",
  "const GIRL=()=>{const end=[['I won’t tell anybody.','happy']];return[['I only wanted my flower. I thought I could do it with my lantern.'],['And then it was there. And it got bigger, and darker, and …','scared'],['And now look! They glow even more when it sits next to them!','happy'],")
# in the light of the flowers. When it's calm it sits down with them, and it gets darker, so they shine
r("if(!room&&near(...O,46)){if(!g){","if(!room&&near(...O,40))moonLight();if(!room&&near(...O,46)){if(!g){")
r("EVE.lights([{x:g.x,z:g.z,R:3.4,k:.35}]);","moonLight();")
r("face(g,d.g.position,.4);WILD.mark(d,'heart');yield*speaks(g,'It’s … small.',1.9);g.mood='happy';face(g,you,.4);","face(g,d.g.position,.4);yield*speaks(g,'It’s … small.',1.9);shine_=1.2;for(let t=0;t<1.7;t+=D){moonLight();yield 0}g.mood='happy';yield*speaks(g,'Look! They’re glowing!',1.9);WILD.mark(d,'heart');face(g,you,.4);posy_=STAGE().posy(g);")
r("note('dark')}\n","note('dark');shine_=.62}\n")
# ---- in the morning. He has heard those words before
r("g=s('girl',-.15,-7,1.55,-6.55);","g=s('girl',-.15,-7,1.55,-6.55);posy_=STAGE().posy(g);")
i=s.index("yield*speaks(inn,'There you are! We were so worried!',2.6);");j=s.index("note('girl');fearT=0;for(const k of['girl','innkeeper'")
s=s[:i]+"""yield*speaks(inn,'There you are! We were so worried!',2.6);yield*speaks(g,'I only wanted my flower. And the dark one sat with me.',3.2);ba.fear=.4;yield*speaks(ba,'What sat with you?',1.8);yield*speaks(g,'The dark one! It isn’t evil. It was just as scared as I was.',3.4);
          pr.fear=.5;SCENE.at(.8,-6.5,.52,{v:1.6});yield 1.2;yield*speaks(pr,'What did you say?',2);yield*speaks(g,'That it isn’t evil. The old apothecary always said that, too.',3.6);pr.fear=.9;yield 1.3;{const q=at(12,1.5);pr.eye=null;pr.to={x:q.x,z:q.z,v:2.4}}yield 1.2;g.eye=you;SCENE.at(-.05,-6.75,.66,{v:1.6});yield .6;yield*speaks(g,'And you only have to … Never mind.',2.6);yield*thinks('She keeps her word. But why did he go so pale?',3.6)});
        """+s[j:]
r("for(const k of['girl','innkeeper','baker','priest','hunter','woodcutter'])release(k)}\n      EVE.to(0);drop('lamp');","if(posy_&&posy_.parent)posy_.parent.remove(posy_);posy_=null;for(const k of['girl','innkeeper','baker','priest','hunter','woodcutter'])release(k)}\n      EVE.to(0);drop('lamp');")
# ---- he has locked himself in. Whoever goes and listens can hear him
r("    CH[8]=function*(){want=null;const D_=NAVE.DOOR;","    CH[8]=function*(){want=null;const D_=NAVE.DOOR;if(!did('sent'))locked=()=>{if(!did('pace'))note('pace');return'It’s locked. Somebody is walking up and down in there.'};")
r("deep=false;note('sent');yield .2;","deep=false;note('sent');locked=null;yield .2;")
r("church(){if(locked){if(sayT<=0||tipEl.textContent!==locked)say(locked,3);return false}return true}","church(){if(locked){const t=typeof locked==='function'?locked():locked;if(sayT<=0||tipEl.textContent!==t)say(t,3);return false}return true}")
# and he's in there, not out on the square
r("const hides=p=>sv.ch>=12&&p.kind==='priest'||","const hides=p=>p.kind==='priest'&&(sv.ch>=12||sv.ch===8&&(p.x>9e3||!seen_(p)))||")
r("campStep(dt);jobStep(dt);leaving_()","campStep(dt);jobStep(dt);leaving_();moonStep(dt);buds()")
r("for(const s of sets)s.drop();sets.length=0;hide_god();","for(const s of sets)s.drop();sets.length=0;if(moon_)for(const h of moon_.l)h.off();moon_=posy_=null;shine_=.62;hide_god();")
