/* ================= what people give her =================
   Nobody pays her. When she has helped somebody they give her what they have: something to wear, a recipe that has been in the family, or something to eat. Everybody has a few things of their own, each of them once, and after that there's always something to eat.
   They say what it is when they ask her, so she knows what it's for before she says yes.
   What it is: 'hat:straw' and so on is something to wear, 'r:' and a recipe is a page for her recipe book, everything else goes into her bag. After that: how they offer it, and what they say when they hand it over.
   story: what she gets for the big things, with the word for what has to be done for that. If somebody still owes her that they tell her when she comes by */
const GIFTS=(()=>{
  const OF={
    farmer:{story:['hat:straw','knees','You can have my old hat for it.',[['And here’s my old hat, dear. The sun’s no joke out there.','happy']]],
      list:[['r:dye:orange','I’d give you my grandmother’s recipe for orange dye.',[['And here’s my grandmother’s recipe.'],['She dyed all her wool with it. Every last bit!','happy']]]],
      food:['pie','There’s a piece of pumpkin pie in it for you.',[['And here’s your piece of pie, dear.','happy']]],nice:'It suits you, dear!'},
    woodcutter:{list:[['hat:rope','I’d make you a hat for it.',[['Here’s your hat.'],['The rope is so the wind doesn’t get it.','happy']]],['r:dye:brown','I’d tell you how we dye our coats brown.',[['I wrote it down for you. That’s how we dye our coats.'],['You don’t see the mud anymore.','happy']]]],
      food:['nuts','I’ve got roasted chestnuts for you.',[['Here, your chestnuts. Careful, they’re still hot.']]],nice:'Good. It fits.'},
    shepherd:{story:['neck:wool','sheep','I’d make you a scarf for it. The warmest one there is.',[['And here’s your scarf. Every one of them gave a little.','happy']]],
      list:[['r:dye:white','I’d give you my grandpa’s recipe for white wool.',[['Here’s my grandpa’s recipe. It’s how you get wool really white.'],['The sheep don’t like it.']]]],
      food:['cheese','There’s a piece of cheese in it for you.',[['Here’s your cheese. The sheep made it. I only helped.','happy']]],nice:'It looks better on you than on them!'},
    baker:{story:['neck:kerchief','burn','You can have my good kerchief for it.',[['Here, my good kerchief. It keeps the flour out.','happy']]],
      list:[['r:dye:yellow','I’d give you my mother’s recipe for yellow dye.',[['Here’s my mother’s recipe.'],['We had a lot of yellow curtains.']]]],
      food:['bread','There’s a fresh loaf in it for you.',[['And here’s your loaf. It’s still warm!','happy']]],nice:'Now you look like one of us!'},
    seamstress:{list:[['r:dye:blue','I’d tell you how I get this blue. Nobody else knows.',[['I’ve written it down for you, dear. That’s how I get this blue.'],['Don’t show it to anybody.','happy']]],['coat:long','I’d make you a coat for it.',[['And here’s your coat, dear.'],['With stars on it, because you’re out so late.','happy']]]],
      food:['cake','There’s a piece of plum cake in it for you.',[['And here’s your plum cake, dear.','happy']]],nice:'Turn around, dear. Oh, lovely!'},
    girl:{list:[['r:dye:pink','I’ll tell you how to make pink!',[['I wrote it down for you! That’s how you make pink.','happy'],['I tried it on the cat.']]]],food:['apple','You can have my toffee apple!',[['Here! I only licked it once.','happy']]]},
    digger:{story:['hat:pages','small','',[['His hat. All his notes are still on it.'],['I think he’d want you to have it.','happy']]],
      list:[['coat:robe','I’ve got an old robe you could have.',[['Here’s your robe. It has only been worn once.'],['There’s a hood, too.','happy']]],['r:dye:black','I’d tell you how to make black dye.',[['Everybody needs something black one day.'],['Here. That’s how it’s made.']]]],
      food:['biscuit','I’ve got a bag of bone biscuits for you.',[['Here are your biscuits. They’re only called that.','happy']]],nice:'It looks a lot better on you.'},
    innkeeper:{list:[['r:quick','I’ve got a recipe for quick fingers. It’s yours, love.',[['And here’s the recipe, love. A traveler paid me with it.'],['I didn’t ask what he needed that for.']]]],food:['soup','There’s a jar of soup in it for you, love.',[['And here’s your soup, love.','happy']]]},
    hunter:{list:[['r:wind','I’d tell you what I drink when something’s after me.',[['I drink this when something’s after me. You don’t get tired.'],['I wrote it down for you.']]],['coat:rope','I’ve got a coat you could have.',[['Here’s the coat.'],['It’s been everywhere with me. I washed it, though.']]]],
      food:['sausage','There’s a sausage in it for you.',[['Here’s your sausage. I always pack too much.']]],nice:'Looks good. Watch the ropes when you climb.'}};
  /* the robe has a hood */
  const WITH={'coat:robe':['hat:hood']},wear_=k=>/^(hat|coat|neck):/.test(k),had=k=>k.startsWith('r:')?BAG.knows(k.slice(2)):given(k);
  let note=null;
  /* something to eat. The first time she also hears what it's good for */
  const bite=(k,n=1)=>{BAG.add(k,n);if(!sv.did.includes('ate')){sv.did.push('ate');note='Eat something when you’re hurt. It’s in your bag.';keep()}};
  const pic=k=>k.startsWith('r:')?`<svg viewBox="0 0 64 64" width="70" height="70" aria-hidden="true">${BAG.paper(k.slice(2))}</svg>`:wear_(k)?`<span class="wi">${WARD.icon(...k.split(':'))}</span>`:BAG.svg(k,66);
  /* what it's called, and its picture with that under it: what she'll get */
  const name=k=>k.startsWith('r:')?BAG.BOOK[k.slice(2)].n:wear_(k)?WARD.NAME[k]:BAG.THINGS[k][0],tag=k=>`<span class="deal">${pic(k)}<b>${k.startsWith('r:')?'<i>Recipe</i>':''}${name(k)}</b></span>`;
  /* it's hers from this moment on, even if she runs off in the middle of it. The last line has the picture */
  function hand(kind,k,l,then){const o=OF[kind],q=l.map(v=>[...v]),z=q[q.length-1];z[1]=z[1]||null;z[2]=null;z[3]=pic(k);
    if(k.startsWith('r:')){const n=k.slice(2);BAG.teach(n);note='The recipe is in your book now: '+BAG.BOOK[n].n+'.'}
    else if(wear_(k)){const all=[k,...(WITH[k]||[])],first=!sv.own.some(wear_);for(const v of all)gets(v);
      z[2]=[['Put it on',()=>{const n={};for(const v of all){const[a,b]=v.split(':');n[a]=b;n[a+'C']=''}wear(n);const p=P.position;for(const[c,m]of[[0xffe7b0,8],[0xd9c8ff,5]])art.spark(p.x,p.y+1,p.z,c,m,1.9,.055);note=first?'You can change at your wardrobe, upstairs at home.':null;const r=[...(o.nice?[[o.nice,'happy']]:[]),...(then||[])];return r.length?r:null}],['Save it for later',()=>{note='It’s in your wardrobe, upstairs at home.';return then||null}]]}
    else bite(k);
    keep();return q}
  const owes=kind=>{const s=OF[kind]&&OF[kind].story;return!!s&&sv.did.includes(s[1])&&!had(s[0])};
  /* something of theirs that she could still get. next: what they'd offer her now */
  const all=o=>[...(o.story?[[o.story[0],...o.story.slice(2)]]:[]),...o.list,o.food],find=(kind,k)=>all(OF[kind]).find(q=>q[0]===k),still=(kind,k)=>!!find(kind,k)&&(k===OF[kind].food[0]||!had(k)),next=kind=>(OF[kind].list.find(q=>!had(q[0]))||OF[kind].food)[0];
  return{OF,had,pic,name,tag,bite,still,next,food:kind=>OF[kind].food[0],story_:kind=>OF[kind].story[0],offer:(kind,k)=>find(kind,k)[1],/* for the big things. then: what they say after that */story(kind,then){const s=OF[kind]&&OF[kind].story;return s&&!had(s[0])?hand(kind,s[0],s[3],then):then||[]},
    /* for a small one. k: what they've promised her */from(kind,k){if(!OF[kind])return[];const q=find(kind,k&&still(kind,k)?k:next(kind));return hand(kind,q[0],q[2])},
    /* somebody still has something for her, from the big things. They say so when she comes by */
    owes,asks(p){if(TUTOR.on||p.actor||p.led||sv.ch<6||!owes(p.kind))return null;const f=()=>{const l=GIFTS.story(p.kind);l[0][0]=l[0][0].replace(/^And (.)/,(_,c)=>c.toUpperCase()).replace(/^Here’s your scarf\./,'I made you a scarf.');return l};return p.kind==='digger'?[['We’ve brought him home, the old one.'],['His grave isn’t empty any more. And it’s full of flowers.','happy'],['He had something with him.',null,[['What is it?',f]]]]:[['There you are! I’ve got something for you.','happy',[['For me?',f]]]]},
    /* where it is now, once they've finished talking */step(){if(note&&!TALK.on()&&sayT<=0&&!SCENE.busy&&!busy()){say(note,4);note=null}}}})();
