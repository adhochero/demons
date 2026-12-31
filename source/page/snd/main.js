/* ================= the ears =================
   Makes the sounds (on the side, in a worker, so the game never waits for them) and plays them. It knows nothing about the game: ears.js tells it what happens where.
   A phone only lets a page make a sound after the first touch, so that's when it wakes up. Until then everything here does nothing */
const SND=(()=>{
  const W=window,AC=W.AudioContext||W.webkitAudioContext,RATE=24000,KEY='demons-sound',lim=(v,a,b)=>v<a?a:v>b?b:v;
  /* how loud somebody wants it. That belongs to the phone, not to the saved game */
  const set={m:.75,s:.85,off:false};try{Object.assign(set,JSON.parse(localStorage.getItem(KEY))||{})}catch(e){}
  const keep=()=>{try{localStorage.setItem(KEY,JSON.stringify(set))}catch(e){}};
  /* the music stays behind everything else. And all of it a bit louder, for the small speaker of a phone */const SOFT=.82,LIFT=1.33;
  /* a slider goes evenly for the ear, not for the numbers */
  const curve=v=>v<=0?0:Math.pow(v,1.8)*1.15;
  let ctx=null,clock=null,out={},conv=null,dead=!AC;
  const now=()=>clock===null?ctx.currentTime:clock;

  /* ---- making them ---- */
  const list=new Map();let work=null,line=[],asked=new Set(),slow=null;
  const known=l=>{for(const[name,n,loop,held,notes]of l)list.set(name,{name,n,loop,held,notes,raw:[],buf:[],more:[],last:-1,at:-9})};
  const take=(name,i,l,more)=>{const q=list.get(name);if(q){q.raw[i]=l;q.more[i]=more}};
  function born(){const src=document.getElementById('snd-src').textContent;
    const boss='\nconst out_=[];let busy_=false;const go_=()=>{const q=out_.shift();if(!q){busy_=false;return}try{const l=make(q[0],q[1]).map(x=>x.byteOffset||x.length*4!==x.buffer.byteLength?x.slice():x);postMessage([q[0],q[1],l,MORE],l.map(x=>x.buffer))}catch(e){postMessage([q[0],q[1],null,String(e)])}setTimeout(go_,0)};onmessage=e=>{const[l,first]=e.data;if(first)out_.unshift(...l);else out_.push(...l);if(!busy_){busy_=true;go_()}};postMessage(["list",SND_.map(q=>[q.name,q.n,!!q.o.loop,!!q.o.held,q.o.notes||null])]);';
    const late=()=>{/* no worker here: a little at a time, in between */if(slow||dead)return;work=null;try{const t=document.createElement('script');t.textContent='window.sndMake=function(){'+src+'\nreturn{l:SND_.map(q=>[q.name,q.n,!!q.o.loop,!!q.o.held,q.o.notes||null]),make:(n,i)=>[make(n,i),MORE]}}';document.head.append(t);slow=W.sndMake()}catch(e){/* not even that: then it stays quiet */dead=true;return}known(slow.l);need(BASE);const l=line;line=[];asked.clear();for(const[a,f]of l)need(a,f)};
    try{const u=URL.createObjectURL(new Blob([src+boss],{type:'text/javascript'}));work=new Worker(u);
      work.onmessage=e=>{const d=e.data;if(d[0]==='list'){known(d[1]);need(BASE);for(const[a,f]of line)need(a,f);line=[]}else if(d[2])take(d[0],d[1],d[2],d[3])};
      work.onerror=e=>{e.preventDefault&&e.preventDefault();if(!list.size)late()}}catch(e){late()}}
  const todo=[];
  /* what is made right at the beginning, and in which order. Everything else when it's close: the voice of somebody, a devil, an instrument */
  const BASE=['tap','pop','cloth','room.out','wind','leaves','i.box','i.harp','i.pad','step.wood','step.grass','step.leaves','step.dirt','step.stone','step.mud','lake','bump','oar','stream','room.wood','roll','witch.','pick.','deny','door','knock','creak','book.','map.','bag.','page','got','allgot','scratch','bird.','fire','pot','i.oca','i.clar','i.bass','i.pizz','bolt','bolt.hit','ward','ward.hit','frost','frost.hit','charge','blast','blast.hit','hurt','stumble','fall','lock','unlock','slash','slash.hit','stun','dispel','wisp','snap','berry','mushroom','step.soft','step.rug','rung','plop','stir','blub','brewed','circle','bind','summon','dismiss','inked','gift','drink','fountain','wheel','falls','bell','dread','heart','down','sting','crack','burst','burnup','torch','shot','gasp','sigh','cloth','splash','step.water','step.ash','step.heavy','flap','crow','owl','frog','crickets','hall','room.stone','room.church','mercy','shock','brew.no','circle.no','ward.end','dig','clink','log','scrape','clap','i.doum','i.tek','i.shake','i.wood','i.acc'];
  /* these will be needed: names, or how they begin ("priest."). first: before everything else that's still waiting */
  function need(l,first){if(dead)return;if(!list.size){line.push([l,first]);return}const o=[];for(const a of l)if(!asked.has(a)){asked.add(a);for(const q of list.values())if(q.name===a||a.endsWith('.')&&q.name.startsWith(a))if(!q.ask){q.ask=true;for(let i=0;i<q.n;i++)o.push([q.name,i])}}
    if(!o.length)return;if(work)work.postMessage([o,!!first]);else{if(first)todo.unshift(...o);else todo.push(...o);if(slow&&!at_)at_=setTimeout(chore,30)}}
  /* one after the other when there's no worker, with a break after each that's three times as long */
  let at_=0;function chore(){at_=0;if(!todo.length)return;const t=performance.now(),[n,i]=todo.shift(),[l,m]=slow.make(n,i);take(n,i,l,m);at_=setTimeout(chore,Math.max(12,(performance.now()-t)*3))}
  const get=(q,i)=>{if(q.buf[i])return q.buf[i];const l=q.raw[i];if(!l)return null;const b=ctx.createBuffer(l.length,l[0].length,RATE);l.forEach((x,c)=>b.copyToChannel?b.copyToChannel(x,c):b.getChannelData(c).set(x));q.raw[i]=null;return q.buf[i]=b};

  /* ---- where they go ----
     everything -> its group -> sounds or music -> a brake for when it gets too loud -> out. And from every group a little into the room around her */
  const GROUP={amb:[1.9,0],foot:[1,.16],/* steps: you hear them all the time, so they stay far behind everything */step:[.36,.05],fx:[.80,.18],beast:[.85,.22],talk:[.78,.12],ui:[1,0]};
  const gain=(v,to)=>{const g=ctx.createGain();g.gain.value=v;if(to)g.connect(to);return g};
  function build(){const c=ctx.createDynamicsCompressor();c.threshold.value=-7;c.knee.value=6;c.ratio.value=14;c.attack.value=.002;c.release.value=.18;out.end=gain(.94,ctx.destination);c.connect(out.end);out.all=gain(set.off?0:LIFT,c);
    out.s=gain(curve(set.s),out.all);out.m=gain(curve(set.m)*SOFT,out.all);out.low=gain(1,out.m);conv=ctx.createConvolver();out.wet=gain(.9,out.all);conv.connect(out.wet);out.rs=gain(curve(set.s),conv);out.rm=gain(curve(set.m)*SOFT*.24,conv);out.low.connect(out.rm);
    for(const k in GROUP){let to=out.s;if(k==='step'){to=ctx.createBiquadFilter();to.type='lowpass';to.frequency.value=2100;to.Q.value=.4;to.connect(out.s)}out[k]=gain(GROUP[k][0],to);if(GROUP[k][1])out[k].connect(out['r_'+k]=gain(GROUP[k][1],out.rs))}out.pan=[-.55,-.28,0,.28,.55].map(p=>side(p,out.low));out.fade=null}
  /* left and right. An old phone doesn't have that one */
  function side(p,to){if(ctx.createStereoPanner){const s=ctx.createStereoPanner();s.pan.value=p;s.connect(to);return s}return gain(1,to)}
  /* the room she's in: how it answers. Made once for each */
  const rooms={};let room='';
  function inRoom(k,wet){if(!ctx)return;if(k!==room){const R=ctx.sampleRate;if(!rooms[k]||rooms[k].sampleRate!==R){const q=list.get('room.'+k);need(['room.'+k],true);if(!q||!q.keep&&!q.raw[0])return;/* this one has to have as many numbers a second as everything else on this phone. With other headphones that can be another number */const l=q.keep||(q.keep=q.raw[0]),n=Math.floor(l[0].length*R/RATE),b=ctx.createBuffer(2,n,R);l.forEach((x,c)=>{const o=b.getChannelData(c);for(let i=0;i<n;i++){const p=i*RATE/R,j=p|0,f=p-j;o[i]=x[j]*(1-f)+(j+1<x.length?x[j+1]:0)*f}});rooms[k]=b;q.raw[0]=null;q.buf[0]=b}room=k;conv.buffer=rooms[k]}out.wet.gain.setTargetAtTime(wet,now(),.15)}

  /* ---- playing one ---- */
  const ear={x:0,z:0,rx:.7071,rz:-.7071};let live=[];
  const TYPE=[['step',/^step\.(?!heavy)/],['foot',/^(step|cloth|roll|stumble|fall|rung|creak|door|knock|flap|sled)/],['ui',/^(tap|pop|pick|deny|page|book|map|bag|scratch|allgot|got|inked|lock|unlock)/],['amb',/^(wind|leaves|stream|fountain|falls|lake|fire$|pot|wheel|crickets|dread|hall|bird|owl|crow|frog|bell|crack|blub|murmur)/],['beast',/^(sheep|goose|duck|hen|cat|purr|(imp|brute|hexer|boss|fire|dark|snake|spider|knife|storm|cherub|fallen)\.)/],['talk',/^(priest|hunter|woodcutter|baker|shepherd|digger|farmer|seamstress|innkeeper|girl|witch|old|sigh|gasp)/]];
  const CALM=/^(step|gift|wisp|got|pop|tap|bell|plop|[a-z]+\.(mid|end|ask|hm|oh))/;
  const type=q=>q.type||(q.type=(TYPE.find(t=>t[1].test(q.name))||['fx'])[0]);
  /* of these there's only one, so each time it's a few notes higher or lower */
  const TONES={dispel:[0,-2,3],summon:[0,-3,2,3],dismiss:[0,-3,2,3]},had={};
  const tone=n=>{const l=TONES[n];if(!l)return 1;let i;do i=Math.floor(Math.random()*l.length);while(i===had[n]);had[n]=i;return Math.pow(2,l[i]/12)};
  /* x, z: where. far: how far it can be heard. v: how loud, r: how fast, at: in how many seconds, off: from where on, i: which one of them, gap: not twice within that time */
  function play(name,o={}){if(!ctx||set.off||set.s<=0||(clock===null&&ctx.state!=='running'))return null;const q=list.get(name);if(!q){lost.add(name);return null}if(!q.ask){need([name],true);return null}
    const t=now()+(o.at||0);if(t-q.at<(o.gap===undefined?.045:o.gap))return null;let v=o.v===undefined?1:o.v,p=o.pan||0;
    if(o.x!==undefined){const dx=o.x-ear.x,dz=o.z-ear.z,d=Math.hypot(dx,dz),far=o.far||22;if(d>=far)return null;const k=1-Math.max(0,d-1.5)/(far-1.5);v*=Math.pow(Math.min(1,k),1.7);p=lim((dx*ear.rx+dz*ear.rz)/9,-.8,.8)*Math.min(1,d/2)}
    /* the same thing again and again in a short time: each time a bit less */
    if(!CALM.test(name)){q.heat=(q.heat||0)*Math.exp(-(t-q.at)/.7);v/=1+.75*q.heat;q.heat+=1}
    if(v<.012)return null;if(live.length>26){const T=now();live=live.filter(l=>l.end>T);if(live.length>(/foot|step|beast/.test(type(q))?26:38))return null}
    let i=o.i;if(i===undefined){/* not one of the last few again */const u=q.used||(q.used=[]);do i=Math.floor(Math.random()*q.n);while(u.includes(i));u.push(i);if(u.length>Math.min(3,q.n>>1))u.shift()}i%=q.n;const b=get(q,i);if(!b)return null;q.at=t;
    const s=ctx.createBufferSource(),g=gain(v);s.buffer=b;const r=(o.r||1)*tone(name);s.playbackRate.value=r;s.connect(g);const to=out[o.to||type(q)];if(Math.abs(p)>.04)g.connect(side(p,to));else g.connect(to);
    const off=o.off||0;if(off>0){g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.03)}s.start(t,off);const T=(b.duration-off)/r,h={s,g,v,t,end:t+T,stop(f=.06){const n=now();if(n>=h.end)return;g.gain.cancelScheduledValues(n);g.gain.setTargetAtTime(0,n,f/3);try{s.stop(n+f+.02)}catch(e){}h.end=n+f}};live.push(h);if(clock!==null&&W.LOG)W.LOG.push([+t.toFixed(2),name,+v.toFixed(2),+(T).toFixed(2)]);return h}

  /* ---- the ones that go on and on. Every picture says how loud each should be, and what nobody asks for any more stops ---- */
  const rounds=new Map();
  function loop(name,v,p=0,r=1,tc=.22){if(!ctx||set.off)return;let l=rounds.get(name);if(!l){if(v<.012)return;const q=list.get(name);if(!q)return;if(!q.ask){need([name],true);return}const b=get(q,0);if(!b)return;const s=ctx.createBufferSource(),g=gain(0),n=side(0,out[type(q)]);s.buffer=b;s.loop=true;s.connect(g);g.connect(n);s.start(now(),Math.random()*b.duration);rounds.set(name,l={s,g,n,v:0,p:0,r:1,want:0,idle:0,q})}
    l.want=v;l.seen=now();if(Math.abs(v-l.v)>Math.max(.006,l.v*.04)||v===0&&l.v>0){l.v=v;l.g.gain.setTargetAtTime(v,now(),tc)}if(l.n.pan&&Math.abs(p-l.p)>.04){l.p=p;l.n.pan.setTargetAtTime(p,now(),.12)}if(Math.abs(r-l.r)>.01){l.r=r;l.s.playbackRate.setTargetAtTime(r,now(),.1)}}
  function rest(){const T=now();for(const[k,l]of rounds){if(T-l.seen>.5&&l.v>0){l.v=0;l.g.gain.setTargetAtTime(0,T,.25)}if(l.v>0)l.idle=T;else if(T-l.idle>2.5){try{l.s.stop()}catch(e){}l.n.disconnect();rounds.delete(k)}}}

  /* ---- the music ---- */
  const REL={clar:.07,oca:.08,acc:.10,org:.14,pad:.9,ooh:.7,bass:.10};
  let cur=null,wish=null,hush=0,left={},full=0,seen_=0;
  /* seconds. A tune that hasn't been the last one may come a little earlier */
  const PLENTY=62,ended={};let old_=null;
  const insts=n=>[...new Set(MUSIC.get(n).E.map(e=>'i.'+e.i))];
  function note(e,t,to,wob){const q=list.get('i.'+e.i);if(!q)return;let i=0,r=1;if(q.notes){q.notes.forEach((m,j)=>{if(Math.abs(m-e.m)<Math.abs(q.notes[i]-e.m))i=j})}else i=Math.floor(Math.random()*q.n);
    const b=get(q,i);if(!b)return;const M=q.more[i];if(q.notes)r=440*Math.pow(2,(e.m-69)/12)/(M?M.f:440*Math.pow(2,(q.notes[i]-69)/12));
    const s=ctx.createBufferSource(),g=gain(e.v,to[Math.max(0,Math.min(4,Math.round(e.p/.27)+2))]);s.buffer=b;s.connect(g);const w=k=>r*(1+wob*(.012*Math.sin(k*2.1)+.008*Math.sin(k*5.3+1)));if(wob){s.playbackRate.setValueAtTime(w(t),t);s.playbackRate.linearRampToValueAtTime(w(t+e.d),t+e.d)}else s.playbackRate.value=r;
    if(q.held){s.loop=true;s.loopStart=M.a/RATE;s.loopEnd=b.duration}s.start(t);const rel=REL[e.i]||0;if(rel){g.gain.setValueAtTime(e.v,t+Math.max(.02,e.d));g.gain.setTargetAtTime(0,t+Math.max(.02,e.d),rel/2.5);s.stop(t+e.d+rel*2.6)}}
  function begin(n,from=0){const q=MUSIC.P[n],r=MUSIC.get(n),T=now(),g=gain(from?0:1,null);if(from){g.gain.setValueAtTime(0,T);g.gain.linearRampToValueAtTime(1,T+1.6)}const to=[-.55,-.28,0,.28,.55].map(p=>side(p,g));g.connect(out.low);old_=n;cur={n,q,r,g,to,t0:T+.12-from,k:0};while(cur.k<r.E.length&&r.E[cur.k].t<from)cur.k++}
  function fade(s){if(!cur)return;const c=cur,T=now();cur=null;ended[c.n]=T;const at=T-c.t0;if(!c.q.loop&&at>6&&at<c.r.T-12)left[c.n]={at,when:T};c.g.gain.cancelScheduledValues(T);c.g.gain.setValueAtTime(c.g.gain.value,T);c.g.gain.setTargetAtTime(0,T,s/3.2);if(clock===null)setTimeout(()=>c.g.disconnect(),s*1000+900)}
  /* two notes, so you hear how loud the music would be */
  function taste(){if(!ctx||cur||set.off)return;need(['i.box'],true);const T=now()+.02;note({i:'box',m:72,v:.30,d:1,p:-.2},T,out.pan,0);note({i:'box',m:79,v:.26,d:1,p:.2},T+.12,out.pan,0)}
  /* what should be playing. n: the name of a tune, or null for none. quick: right now (a fight) */
  function music(n,{quick=false,wait}={}){if(n===wish)return;wish=n;if(!ctx)return;const T=now();if(cur&&cur.n!==n)fade(quick?.7:2.6);
    if(n){need(insts(n),true);if(quick)hush=T+.25;else{const l=left[n];/* the one from before that goes on where it stopped */hush=T+(wait!==undefined?wait:cur?0:l&&T-l.when<90?4:3)}}}
  function step(){if(!ctx)return;const T=now();if(clock===null){const r=performance.now();if(ctx.state!=='running')clockAt=r;else{ran=true;if(T!==clockT){clockT=T;clockAt=r}else if(r-clockAt>700)stuck=true}}
    /* how much music there has been lately. After a minute or so it's time for a while without, wherever she goes */{const d=Math.min(.2,Math.max(0,T-seen_));seen_=T;full=Math.max(0,full+(cur?cur.q.loop!==undefined?0:d:-d*1.15))}
    if(out.s&&!out.tuned)tune();rest();
    if(!cur&&wish&&T>=hush&&set.m>0&&!set.off&&(full<PLENTY||MUSIC.P[wish].loop!==undefined||wish==='memory'||wish!==old_&&full<PLENTY*1.6||/* the village has a tune of its own, and that's there when you get there */(wish==='village'||wish==='after')&&T-(ended[wish]||-999)>75)){if(insts(wish).every(k=>{const q=list.get(k);return q&&(q.raw.filter(Boolean).length+q.buf.filter(Boolean).length)>=q.n})){const l=left[wish];delete left[wish];begin(wish,l&&T-l.when<240&&!MUSIC.P[wish].loop?Math.floor(l.at/(60/MUSIC.P[wish].bpm*MUSIC.P[wish].beats*4))*(60/MUSIC.P[wish].bpm*MUSIC.P[wish].beats*4):0)}else need(insts(wish),true)}
    if(cur){const c=cur,E=c.r.E;for(;;){if(c.k>=E.length){if(c.q.loop!==undefined){/* round again, but not the first bars */const b=60/c.q.bpm*c.q.beats*c.q.loop;c.t0+=c.r.T-b;c.k=0;while(E[c.k].t<b-.01)c.k++;continue}if(T>c.t0+c.r.T+1.5){const[a,b]=c.q.rest;cur=null;ended[c.n]=T;hush=T+a+Math.random()*(b-a)}break}
        const e=E[c.k],t=c.t0+e.t;if(t>T+.28)break;c.k++;if(t>T-.12)note(e,Math.max(t,T+.004),c.to,c.q.wob||0)}}}
  /* everything but the talking gets out of the way a little */
  let ducked=0;function duck(k){if(!ctx||Math.abs(k-ducked)<.05&&k!==0&&k!==1||k===ducked)return;ducked=k;out.low.gain.setTargetAtTime(1-.48*k,now(),.25);out.amb.gain.setTargetAtTime(1-.30*k,now(),.25)}

  /* ---- awake ----
     Whoever switches to another app on an iPhone and comes back finds the sound dead: it never wakes up again, or it says it's playing and isn't. A new one works, as long as it's made while somebody touches the glass. So the old one is thrown away when the page goes, and the first touch afterwards makes a new one. The tune goes on where it was */
  const IOS=/iP(hone|ad|od)/.test(navigator.userAgent)||/^Mac/.test(navigator.platform||'')&&navigator.maxTouchPoints>1,TOUCH=/^(pointerup|touchend|click|keydown)$/;
  let ran=false,stuck=false,again=false,woke=false,age=0,clockT=-1,clockAt=0;
  function tune(){out.tuned=true;inRoom('out',.5)}
  /* everything that was counted on the old clock */
  function forget(T){live=[];rounds.clear();room='';ducked=0;out={};conv=null;for(const k in left)left[k].when-=T;for(const k in ended)ended[k]-=T;if(cur){left[cur.n]={at:T-cur.t0,when:0};cur=null;hush=.1}else hush=Math.max(0,hush-T);seen_=0;for(const q of list.values()){q.at=-9;q.heat=0}ran=stuck=false;clockT=-1}
  function drop(){if(!ctx||clock!==null)return;const c=ctx;forget(c.currentTime||0);ctx=null;try{const p=c.close&&c.close();if(p&&p.catch)p.catch(()=>{})}catch(e){}}
  function make(){try{ctx=new AC({latencyHint:'interactive'})}catch(e){try{ctx=new AC()}catch(_){dead=!woke;return false}}age=clockAt=performance.now();build();/* an old iPhone wants to have played something in the same moment */try{const s=ctx.createBufferSource();s.buffer=ctx.createBuffer(1,1,22050);s.connect(ctx.destination);s.start(0)}catch(e){}return true}
  function wake(e){if(dead||clock!==null||document.hidden)return;const n=e&&e.type||'',real=TOUCH.test(n);
    /* the little bell makes a new one, too: that's where you go when you hear nothing */
    if(ctx&&performance.now()-age>600&&(ctx.state==='closed'||ran&&ctx.state!=='running'||stuck||real&&(again||IOS&&e.target&&e.target.closest&&e.target.closest('.bell'))))drop();
    if(!ctx){if(!make())return;if(real)again=false}woke=true;
    if(ctx.state!=='running'&&ctx.resume)ctx.resume().catch(()=>{})}
  if(!dead){born();for(const e of['pointerdown','pointerup','touchend','click','keydown'])W.addEventListener(e,wake,{capture:true,passive:true});
    const back=()=>{if(!woke)return;again=IOS;setTimeout(()=>{if(!ctx)wake({type:'back'})},IOS?400:30)};
    document.addEventListener('visibilitychange',()=>document.hidden?drop():back());W.addEventListener('pagehide',drop);W.addEventListener('pageshow',e=>{if(e.persisted)back()})}
  function vol(k,v){set[k]=v;if(k==='off'){if(ctx)out.all.gain.setTargetAtTime(v?0:LIFT,now(),.05)}else if(ctx){const c=curve(set[k]);if(k==='s'){out.s.gain.setTargetAtTime(c,now(),.03);out.rs.gain.setTargetAtTime(c,now(),.03)}else{out.m.gain.setTargetAtTime(c*SOFT,now(),.03);out.rm.gain.setTargetAtTime(c*SOFT*.24,now(),.03)}}keep()}
  /* asked for, but there's no such sound */const lost=new Set();const levels=()=>[...rounds].map(([k,l])=>k+' '+l.v.toFixed(2));const oops=[],safe=f=>(...a)=>{try{return f(...a)}catch(e){if(oops.length<20)oops.push(String(e.stack||e));return null}};
  return{oops,lost,levels,play:safe(play),loop:safe(loop),need:safe(need),music:safe(music),duck:safe(duck),step:safe(step),vol,set,ear,inRoom:safe(inRoom),wake,taste:safe(taste),get on(){return!!ctx&&!set.off&&(clock!==null||ctx.state==='running')},get playing(){return cur&&cur.n},get wish(){return wish},stats:()=>({live:live.filter(l=>l.end>now()).length,rounds:[...rounds.keys()],made:[...list.values()].filter(q=>q.ask&&(q.raw.some(Boolean)||q.buf.some(Boolean))).length,all:list.size,state:ctx&&ctx.state,room,cur:cur&&cur.n}),
    has:n=>{const q=list.get(n);return!!q&&(q.raw.some(Boolean)||q.buf.some(Boolean))},long:(n,i)=>{const q=list.get(n);if(!q)return 0;const b=q.buf[i%q.n]||q.raw[i%q.n];return b?b.duration||b[0].length/RATE:0},count:n=>{const q=list.get(n);return q?q.n:0},
    /* for testing: plays into a file instead, and the clock goes as fast as the game does */
    lab(sec){if(ctx&&clock===null)throw new Error('too late');if(ctx)forget(clock);ctx=new(W.OfflineAudioContext||W.webkitOfflineAudioContext)(2,Math.ceil(sec*44100),44100);clock=0;build();return ctx},tick(dt){if(clock!==null)clock+=dt},now:()=>ctx?now():0,end:()=>ctx.startRendering(),list}})();
