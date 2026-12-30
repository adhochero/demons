/* ================= what people give her =================
   Nobody pays her. When she has helped somebody they give her what they have: something to wear, a recipe that has been in the family, or something to eat. Everybody has a few things of their own, each of them once, and after that there's always something to eat.
   What it is: 'hat:straw' and so on is something to wear, 'r:' and a recipe is a page for her recipe book, everything else goes into her bag.
   story: what she gets for the big things. The word next to it is what has to be done for that. If somebody still owes her that it comes first */
const GIFTS=(()=>{
  const OF={
    farmer:{story:['hat:straw','knees',[['And take my old hat, dear. The sun’s no joke out there.','happy']]],
      list:[['r:dye:orange',[['Oh, by the way! I found this in my grandmother’s things.'],['It’s how she dyed her wool. Orange, all of it!','happy']]]],food:['pie',[['And a piece of pumpkin pie for the way, dear.','happy']]],nice:'It suits you, dear!'},
    woodcutter:{list:[['hat:rope',[['I made you a hat.'],['The rope is so the wind doesn’t get it.','happy']]],['r:dye:brown',[['I wrote something down for you. It’s how we dye our coats.'],['You don’t see the mud any more.','happy']]]],food:['nuts',[['Here, chestnuts. Careful, they’re still hot.']]],nice:'Good. It fits.'},
    shepherd:{story:['neck:wool','sheep',[['And this is for you. Every one of them gave a little.','happy']]],
      list:[['r:dye:white',[['My grandpa wrote this down. It’s how you get wool really white.'],['The sheep don’t like it.']]]],food:['cheese',[['Do you like cheese? The sheep made it. I only helped.','happy']]],nice:'It looks better on you than on them!'},
    baker:{story:['neck:kerchief','burn',[['Here, my good kerchief. It keeps the flour out.','happy']]],
      list:[['r:dye:yellow',[['This was my mother’s. It’s for dyeing things yellow.'],['We had a lot of yellow curtains.']]]],food:['bread',[['Take a loaf with you. It’s still warm!','happy']]],nice:'Now you look like one of us!'},
    seamstress:{list:[['r:dye:blue',[['Nobody knows how I get this blue, dear.'],['But I’ll write it down for you.','happy']]],['coat:long',[['I’ve made you something, dear. A new coat.'],['With stars on it, because you’re out so late.','happy']]]],food:['cake',[['And a piece of plum cake for later, dear.','happy']]],nice:'Turn around, dear. Oh, lovely!'},
    girl:{list:[['r:dye:pink',[['I wrote you a recipe! It’s for pink.','happy'],['I tried it on the cat.']]]],food:['apple',[['You can have my toffee apple. I only licked it once.','happy']]]},
    digger:{story:['hat:pages','small',[['His hat. All his notes are still on it.'],['I think he’d want you to have it.','happy']]],
      list:[['coat:robe',[['I’ve got an old robe for you. It has only been worn once.'],['There’s a hood, too.','happy']]],['r:dye:black',[['Everybody needs something black one day.'],['Here. That’s how it’s made.']]]],food:['biscuit',[['Bone biscuits? They’re only called that.','happy']]],nice:'It looks a lot better on you.'},
    innkeeper:{list:[['r:quick',[['A traveler paid me with this, love. It makes your fingers quick.'],['I didn’t ask what he needed that for.']]]],food:['soup',[['And here’s your soup, love. I put it in a jar.','happy']]]},
    hunter:{list:[['r:wind',[['I drink this when something’s after me. You don’t get tired.'],['I wrote it down for you.']]],['coat:rope',[['I’ve got a coat I don’t need any more.'],['It’s been everywhere with me. I washed it, though.']]]],food:['sausage',[['Here. Sausage. I always pack too much.']]],nice:'Looks good. Watch the ropes when you climb.'}};
  /* the robe has a hood */
  const WITH={'coat:robe':['hat:hood']},wear_=k=>/^(hat|coat|neck):/.test(k),had=k=>k.startsWith('r:')?BAG.knows(k.slice(2)):given(k);
  let note=null;
  /* something to eat. The first time she also hears what it's good for */
  const bite=(k,n=1)=>{BAG.add(k,n);if(!sv.did.includes('ate')){sv.did.push('ate');note='Eat something when you’re hurt. It’s in your bag.';keep()}};
  const pic=k=>k.startsWith('r:')?`<svg viewBox="0 0 64 64" width="70" height="70" aria-hidden="true">${BAG.paper(k.slice(2))}</svg>`:wear_(k)?`<span class="wi">${WARD.icon(...k.split(':'))}</span>`:BAG.svg(k,66);
  /* it's hers from this moment on, even if she runs off in the middle of it. The last line has the picture */
  function hand(kind,k,l,then){const o=OF[kind],q=l.map(v=>[...v]),z=q[q.length-1];z[1]=z[1]||null;z[2]=null;z[3]=pic(k);
    if(k.startsWith('r:')){const n=k.slice(2);BAG.teach(n);note='The recipe is in your book now: '+BAG.BOOK[n].n+'.'}
    else if(wear_(k)){const all=[k,...(WITH[k]||[])],first=!sv.own.some(wear_);for(const v of all)gets(v);
      z[2]=[['Put it on',()=>{const n={};for(const v of all){const[a,b]=v.split(':');n[a]=b;n[a+'C']=''}wear(n);const p=P.position;for(const[c,m]of[[0xffe7b0,8],[0xd9c8ff,5]])art.spark(p.x,p.y+1,p.z,c,m,1.9,.055);note=first?'You can change at your wardrobe, upstairs at home.':null;const r=[...(o.nice?[[o.nice,'happy']]:[]),...(then||[])];return r.length?r:null}],['Save it for later',()=>{note='It’s in your wardrobe, upstairs at home.';return then||null}]]}
    else bite(k);
    keep();return q}
  const owes=kind=>{const s=OF[kind]&&OF[kind].story;return!!s&&sv.did.includes(s[1])&&!had(s[0])};
  return{OF,had,pic,bite,/* for the big things. then: what they say after that */story(kind,then){const s=OF[kind]&&OF[kind].story;return s&&!had(s[0])?hand(kind,s[0],s[2],then):then||[]},
    /* for a small one */from(kind){const o=OF[kind];if(!o)return[];const s=o.story;if(s&&sv.did.includes(s[1])&&!had(s[0]))return hand(kind,s[0],s[2]);const n=o.list.find(q=>!had(q[0]));return n?hand(kind,...n):hand(kind,...o.food)},
    /* somebody still has something for her, from the big things. They say so when she comes by */
    owes,asks(p){if(TUTOR.on||p.actor||p.led||sv.ch<6||!owes(p.kind))return null;const f=()=>{const l=GIFTS.story(p.kind);l[0][0]=l[0][0].replace(/^And (.)/,(_,c)=>c.toUpperCase());return l};return p.kind==='digger'?[['We’ve brought him home, the old one.'],['His grave isn’t empty any more. And it’s full of flowers.','happy'],['He had something with him.',null,[['What is it?',f]]]]:[['There you are! I’ve got something for you.','happy',[['For me?',f]]]]},
    /* where it is now, once they've finished talking */step(){if(note&&!TALK.on()&&sayT<=0&&!SCENE.busy&&!busy()){say(note,4);note=null}}}})();
