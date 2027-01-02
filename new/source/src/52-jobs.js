/* ================= the people who need something =================
   That's her job. Somebody knocks while she's at home, or stops her in the village: they've cut themselves, they can't sleep, they fell out of a tree. She looks it up in the recipe book, finds what goes in, brews it and hands it over.
   Who it is that day is settled in the morning (plan): three people at most, and nobody new after that. One of them may come to her door, the others wait in the village. It only gets dark once all of them have been helped, or she has said no.
   She brings it to them, or, if she's still at home when it's done, they come and get it. If she already has it in her bag they get it right away, so it's a good idea to have a few things at home.
   sv.jobs: i: which one of these, st: 0 they'd like to ask, 1 she said yes, door: they come to her place, n: where in the village they wait. sv.plan: the day this was settled for. sv.cures: how many she has helped so far. sv.heard: which ones she had already.
   sv.read: the pages of the recipe book she has seen. The first time she has to look up what helps, after that she knows
   j.g: what they'll give her for it, see GIFTS. They say so before she says yes
   w: who, k: what helps, ask: what happened, want: and what they'd like her to do about it, thx: what they say when it works */
const JOBS=(()=>{
  const ALL=[
    {w:'farmer',k:'balm',ask:'!A pumpkin fell on my foot. It wasn’t an accident. It was looking at me.',want:'Do you have something for the bruise?',thx:'+Oh, that’s better! Now I’ll go and have a word with that pumpkin.'},
    {w:'farmer',k:'rub',ask:'!My back and I aren’t talking anymore. I say up, and it says no.',want:'Can you make something for my back?',thx:'+My back says yes! Quick, where are my carrots?'},
    {w:'girl',k:'balm',ask:'I fell out of a tree. I was being a bird. I was really good at it until the end.',want:'Now I’ve got bumps everywhere. Can you make something for them?',thx:'+I’m going to be a squirrel now. They hold on better.'},
    {w:'girl',k:'broth',ask:'!I only ate the berries. And the other berries. And the ones the cat didn’t want.',want:'Now my belly hurts. Can you make it stop?',thx:'+Can I have that every day?'},
    {w:'digger',k:'rub',ask:'Forty years of digging graves. Nobody in there ever complains about their back.',want:'But I do. Would you have something for my back?',thx:'+I feel like I’m sixty again!'},
    {w:'digger',k:'cough',ask:'It’s so dusty down in those graves. Don’t worry. I always come back up.',want:'But I’ve been coughing all week. Can you make something for that?',thx:'Not even a wheeze. It’s almost too quiet now.'},
    {w:'seamstress',k:'plaster',ask:'!I’ve pricked my finger. Eleven times. It’s a very difficult button.',want:'Do you have a plaster for my finger?',thx:'+I’m going back in. That button won’t win.'},
    {w:'seamstress',k:'ache',ask:'!All those tiny stitches. I see them when I close my eyes.',want:'And then my head hurts. Can you make something for that?',thx:'!The stitches are gone! Oh no. All of them. Where did I put that dress?'},
    {w:'shepherd',k:'sneeze',ask:'!Achoo! It’s the wool. The sheep would be so hurt if they knew.',want:'Can you make something for my nose? I always lose count when I sneeze.',thx:'+I can smell again! … Oh. So that’s what sheep smell like.'},
    {w:'shepherd',k:'tea',ask:'!I count sheep to fall asleep. But there’s always one too many, and then I have to start again.',want:'Could you make me something that helps me sleep?',thx:'+Tonight I’ll count something else. Not clouds, though.'},
    {w:'baker',k:'sneeze',ask:'!Achoo! It’s the flour. And I’m a baker!',want:'Can you make something for my nose?',thx:'+Not one sneeze! That’ll be good for the bread. You didn’t hear that.'},
    {w:'baker',k:'ache',ask:'!Somebody’s been hammering since five in the morning. It was me. It was the dough.',want:'And now it’s hammering in my head. Do you have something for that?',thx:'+I’ll be gentle with the dough tomorrow.'},
    {w:'woodcutter',k:'plaster',ask:'I was fighting with a tree. The tree won.',want:'Do you have a plaster for my arm?',thx:'+I’ll go and tell that tree that it’s a draw.'},
    {w:'woodcutter',k:'broth',ask:'!I ate something in the woods. It was red, and it had dots. It was pretty!',want:'Now my belly hurts. Can you make something for that?',thx:'+My belly’s fine. Is there any more? It just tastes good.'},
    {w:'innkeeper',k:'plaster',ask:'Somebody broke a glass, love. It was me. I was showing somebody how not to drop it.',want:'And now my finger’s cut. Do you have a plaster?',thx:'+Now where was I? Right. How not to drop a glass.'},
    {w:'innkeeper',k:'ache',ask:'!They sang until three in the morning, love. I sang until three in the morning.',want:'And now my head hurts. Can you make something for that?',thx:'+Oh, that’s lovely. I think I’ll sing again tonight.'},
    {w:'hunter',k:'balm',ask:'It’s nothing. Well. It’s my elbow. And the other elbow. And my knee.',want:'If you had something for bruises, I wouldn’t say no.',thx:'I would’ve been fine. … Thank you.'},
    /* must: this one isn't up to chance. The story asks for it, and she can't say no. yes: what she can answer, and what he says to that */
    {w:'hunter',k:'pepper',must:1,g:'r:wind',ask:'That powder of yours. I’d like a big bag.',why:['!I don’t want to use the spear again. The last one didn’t even fight back.'],yes:[['It doesn’t always work','It worked on that road.'],['Only use it if you have to','I only ever do.']]}];
  /* how far it is to what goes in. The first ones aren't far, and later on it takes her everywhere */
  const FAR={tea:0,rub:0,plaster:1,sneeze:1,balm:1,cough:1,ache:2,broth:2};
  /* what she answers, so it's clear what she's going to make */
  const MAKE={balm:'a bruise balm',rub:'a back rub',plaster:'a honey plaster',sneeze:'sneeze drops',cough:'a cough syrup',ache:'headache drops',broth:'a belly broth',tea:'a sleep tea'};
  const OK={farmer:'+You’re a treasure, dear.',seamstress:'+You’re an angel!',shepherd:'+You’re the best! Don’t tell the sheep.',baker:'+You’re a lifesaver!',woodcutter:'… Thank you.',innkeeper:'+You’re the best, love!',girl:'+Yay!',digger:'Take your time. I do.',hunter:'If you insist.'},
    /* at her own door they've come for it. Anywhere else she's the one who has come to them */HERE_=()=>room||Math.hypot(P.position.x-PORCH.x,P.position.z-PORCH.z)<18,BACK=k=>k==='girl'?'+Is it done? Is it done?':k==='digger'?HERE_()?'It’s me. I’m calling, not knocking.':'Is it ready? No hurry.':k==='hunter'?HERE_()?'I was in the area.':'Is it ready? … I’m only asking.':DONE_[k],DONE_={farmer:'+Is that mine? It smells like my grandmother. I mean that nicely.',seamstress:'+Is that it? What a pretty color!',shepherd:'+You made it! I told the sheep you would.',baker:'+Done already? My bread takes longer than that.',woodcutter:'… Is that for me?',innkeeper:'+That was quick, love! Does it taste better than my soup?'},say_=t=>LINES.bubble(t);
  /* and once they're afraid of what the priest might say */const HUSH={farmer:'!You’re a treasure, dear. … I was never here.',seamstress:'!You’re an angel! … Don’t tell the Father I came to you.',shepherd:'+You’re the best! … I mean. You’re the best.',baker:'!You’re a lifesaver! And I was never here.',woodcutter:'!… Thank you. … The Father doesn’t need to know.',innkeeper:'!You’re the best, love. If the Father asks, you came for the soup.',girl:'+Yay! … Mama says I have to whisper it. Yay.',digger:'!Take your time. … He’s been at his window all morning.',hunter:'If you insist. … And I was never here.'},ok_=k=>say_(TUTOR.tale.hush?HUSH[k]:OK[k]);
  const l=()=>sv.jobs,job=j=>ALL[j.i],names=k=>TALK.NAME[k].replace('The ','the ');
  /* guest: whoever is in her house right now. rest: how long until the next one sets off */
  const s={guest:null,rest:3};
  /* the ones she still has to brew. Two people can need the same thing */
  const recipes=()=>{const left={...sv.bag},o=[];for(const j of l())if(j.st){const k=job(j).k;if(left[k]>0)left[k]--;else o.push(k)}return o};
  const knows=k=>sv.read.includes(k),/* leafing through it doesn't count, only when somebody needs it */learn=k=>{if(!knows(k)&&recipes().includes(k)){sv.read.push(k);keep()}},unread=()=>recipes().filter(k=>!knows(k));
  const waits=k=>{const q=l().filter(j=>j.st&&job(j).k===k);return q.length?'For '+q.map(j=>names(job(j).w)).join(' and '):''};
  const of=p=>l().find(j=>job(j).w===p.kind&&(p.actor?p===s.guest:!j.door||j.st||j.out));
  function drop(j){const i=l().indexOf(j);if(i>=0)l().splice(i,1);keep()}
  function done(j,p){const q=job(j);BAG.add(q.k,-1);sv.cures++;sv.heard=[...sv.heard.filter(i=>i!==j.i),j.i];TUTOR.tale.tick(q.k,TALK.NAME[q.w],BOOK_(q.k));if(q.must)TUTOR.tale.note(q.k);drop(j);const g=p.o&&p.o.g.position;if(g)for(let i=0;i<3;i++)art.spark(g.x,g.y+1,g.z,[0xffe9a0,0xffb0d8,0xd7f0b0][i],4,1.7,.06);s.rest=Math.max(s.rest,5);return GIFTS.from(p.kind,j.g,q.thx?[say_(q.thx)]:[])}
  /* what they say to her */
  function says(p){const j=of(p);if(!j)return null;const q=job(j),ready=BAG.has(q.k);
    if(j.st){if(!ready)return[ok_(p.kind)];return[[...say_(BACK(p.kind)).concat(null).slice(0,2),[['Here you are',()=>done(j,p)]]]]}
    /* what's wrong, and what she gets for it, all at once. Then she can say yes or no */
    pays(j);const[t,m]=say_(q.ask);if(q.must)return[[t,m||null],[...say_(q.why[0]).concat(null).slice(0,2),q.yes.map(([a,b])=>[a,()=>{j.st=1;BAG.teach(q.k);keep();return[say_(b)]}]),GIFTS.tag(j.g)]];return[...(q.want?[[t,m||null]]:[]),[q.want||t,q.want?(m==='scared'?m:null):m||null,[ready?['Here, I’ve got some with me',()=>done(j,p)]:[MAKE[q.k]?'I’ll make you '+MAKE[q.k]:'I’ll make you something',()=>{j.st=1;keep();return[ok_(p.kind)]}],['Not right now',()=>{drop(j);return[['Another time, then.']]}]],GIFTS.tag(j.g)]]}
  /* what somebody will give her. It stays the same from the moment they ask, unless she has got one of those in the meantime */
  const pays=j=>{if(job(j).must&&GIFTS.still(job(j).w,job(j).g))j.g=job(j).g;if(!j.g||!GIFTS.still(job(j).w,j.g))j.g=GIFTS.next(job(j).w);return j.g};
  const sign=p=>{const j=of(p);return!j?null:!j.st?'talk':BAG.has(job(j).k)?'cure':null},BOOK_=k=>BAG.BOOK[k].n+'.';
  /* somebody new. who: whether they can come at all. Never the same remedy twice at the same time. Then what she hasn't been out for lately, so it's another part of the world every time, then the ones she hasn't heard yet, and nothing far away at the beginning */
  function next(who){const busy_=l().map(j=>job(j).k),mine=l().map(j=>job(j).w),lately=sv.heard.slice(-5).map(i=>ALL[i].k);let p=ALL.map((q,i)=>i).filter(i=>!ALL[i].must&&!busy_.includes(ALL[i].k)&&!mine.includes(ALL[i].w)&&who(ALL[i].w));if(!p.length)return null;
    for(const f of[i=>!lately.includes(ALL[i].k),i=>!sv.heard.includes(i),i=>FAR[ALL[i].k]<=1+sv.cures/2]){const q=p.filter(f);if(q.length)p=q}
    const i=p[Math.floor(dice()*p.length)],j={i,st:0,door:false};pays(j);l().push(j);return j}
  /* this morning: n people need something. tied: who can't get away from their work. door: may one of them come to her place */
  function plan(n,who,tied,door){let c=0;for(let i=0;i<n;i++){const j=next(who);if(!j)break;c++;if(door&&!tied(job(j).w)){j.door=true;door=false}else spot_(j)}keep();return c}
  /* one that the story asks for. They come to her door with it */
  function must(k){const i=ALL.findIndex(q=>q.must&&q.k===k);if(i<0||l().some(j=>j.i===i))return;const o=l().find(j=>job(j).w===ALL[i].w);/* whatever else it was, this is more important */if(o)drop(o);const j={i,st:0,door:true};pays(j);l().push(j);keep()}
  /* they wait for her in the village, at the one place of theirs that is closest to the fountain */
  const spot_=j=>{const p=TOWN.folk.find(p=>p.kind===job(j).w);j.door=false;j.n=near_(p);keep()};
  const load=(o)=>{sv.jobs=(Array.isArray(o.jobs)?o.jobs:[]).filter(j=>j&&Number.isInteger(j.i)&&ALL[j.i]&&(j.st===1||j.st===0&&(j.door||j.n>=0))).slice(0,5).map(j=>({i:j.i,st:j.st,door:!!j.door,g:typeof j.g==='string'?j.g:null,...(Number.isInteger(j.n)?{n:j.n}:{})}));/* a game from before there was any of this: nobody has to catch up */sv.cures=o.cures>0?Math.min(999,Math.floor(o.cures)):0;sv.heard=(Array.isArray(o.heard)?o.heard:[]).filter(i=>Number.isInteger(i)&&ALL[i]);sv.read=(Array.isArray(o.read)?o.read:[]).filter(k=>typeof k==='string').slice(0,20)};
  const near_=p=>{let b=0,bd=1e9;(p.far||p.day).forEach((s,i)=>{const q=Math.hypot(s.x,s.z);if(!s.only&&q<bd){bd=q;b=i}});return b};
  /* where somebody waits for it: the one place of theirs that is closest to the fountain. -1: they aren't waiting for anything */
  const stop=p=>{const w=l().find(j=>job(j).w===p.kind);return!w||!w.st&&w.door?-1:!w.st&&w.n>=0?w.n:near_(p)};
  return{ALL,s,job,pays,plan,must,spot:spot_,recipes,unread,stop,knows,learn,waits,of,says,sign,next,drop,done,load,mine:p=>!!of(p),open:()=>l().filter(j=>j.st),ready:()=>l().filter(j=>j.st&&BAG.has(job(j).k)),
    /* a tap on whoever is in her house */
    tap(x,y){const p=s.guest;if(!p||!p.o.g.visible||tapOn({g:p.o.g,k:{h:p.o.tall}},x,y)>1e8)return false;return TALK.ask(p)}}})();

JOBS.load(sv);
