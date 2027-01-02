<script>
/* ================= the ears =================
   Makes the sounds (on the side, in a worker, so the game never waits for them) and plays them. It knows nothing about the game: ears.js tells it what happens where.
   A phone only lets a page make a sound after the first touch, so that's when it wakes up. Until then everything here does nothing */
const SND=(()=>{
  const W=window,AC=W.AudioContext||W.webkitAudioContext,RATE=24000,KEY='demons-sound',lim=(v,a,b)=>v<a?a:v>b?b:v;
  /* how loud somebody wants it. That belongs to the phone, not to the saved game */
  const set={m:.75,s:.85,off:false};try{Object.assign(set,JSON.parse(localStorage.getItem(KEY))||{})}catch(e){}
  const keep=()=>{try{localStorage.setItem(KEY,JSON.stringify(set))}catch(e){}};
  /* the music stays behind everything else. And all of it a bit louder, for the small speaker of a phone */const SOFT=.27,LIFT=1.33;
  /* a slider goes evenly for the ear, not for the numbers */
  const curve=v=>v<=0?0:Math.pow(v,1.8)*1.15;
  let ctx=null,clock=null,out={},conv=null,dead=!AC;
  const now=()=>clock===null?ctx.currentTime:clock;

  /* ---- making them ---- */
  const list=new Map();let work=null,line=[],asked=new Set(),slow=null;
  const known=(l,t)=>{for(const[name,n]of l)list.set(name,{name,n,raw:[],buf:[],at:-9});for(const[n,q]of t)tunes.set(n,q);unpack()};
  /* the recordings lie in the page as short MP3s: for each its name, and for every version how loud it is, the sound itself, and with the voices how long it takes.
     Paper, cloth and wood are there right away. The little things people say (hm, oh, a laugh) are only taken out when somebody's close (need) */
  let D=null;function unpack(){for(const[id,now_]of[['snd-rec',true],['snd-vox',false]]){let o;try{o=JSON.parse(document.getElementById(id).textContent);D=D||new(W.OfflineAudioContext||W.webkitOfflineAudioContext)(1,1,44100)}catch(e){continue}
    for(const name in o){const q={name,n:o[name].length,raw:[],buf:[],at:-9,rec:o[name],T:o[name].map(v=>v[2])};list.set(name,q);if(now_)out_(q)}}crowd()}
  /* ---- what people say ----
     Every line in the game has been spoken (voices/). What somebody says lies next to the page, in a few files for each of them, and the first one has what they say first. In a file there's one line after the other, each of them an MP3 of its own.
     In the page there's only a list: the names of the files and how long they are, and for each line what's written (a number made from it), which file it's in, how many bytes, how loud, how many seconds, how it's said, and when there's a breath.
     A file is fetched when that person comes close, and a line is unpacked when it's needed */
  const folk={},FEW=36;let lately=[],busy=0,flying=0;
  const number=t=>{let h=2166136261;for(let i=0;i<t.length;i++)h=Math.imul(h^t.charCodeAt(i),16777619);return(h>>>0).toString(36)};
  function crowd(){let o;try{o=JSON.parse(document.getElementById('snd-say').textContent)}catch(e){return}for(const who in o){const f=o[who].f.map(([name,size])=>({name,size,at:0,b:null,when:0,tries:0})),l=o[who].l.map(([h,k,n,g,T,how,rest])=>{const q=f[k],e={name:who+':'+h,f:q,at:q.at,n,g,T,how,rest:rest||[]};q.at+=n;return e});folk[who]={f,l,m:new Map(l.map(e=>[e.name,e]))}}}
  /* is it there? If not, it's on its way from now on. When that doesn't work, once more a bit later. Two at a time, and more only for somebody who's about to speak */
  function file_(q,close){if(q.b||dead)return!!q.b;const t=performance.now();if(t<q.when||!close&&flying>1)return false;q.when=t+45000;flying++;let open=true;const no=()=>{if(!open)return;open=false;flying--;q.when=performance.now()+1500*Math.pow(2,Math.min(5,q.tries++))};try{fetch('voices/'+q.name+'.mp3').then(r=>r.ok?r.arrayBuffer():Promise.reject()).then(b=>{if(b.byteLength!==q.size){no();return}q.b=b;if(open){open=false;flying--}}).catch(no)}catch(e){no()}return false}
  /* everything of somebody, one file after the other. most: how many of them, if not all */
  function person(who,most=99){const q=folk[who];if(!q)return false;for(let i=0;i<q.f.length&&i<most;i++)if(!q.f[i].b){file_(q.f[i],false);return false}return true}
  /* what somebody says to that. If it isn't one of their lines (it has been changed since, or nobody in particular is meant): the one that comes closest to how it's said and how long it is, and that hasn't been heard for a while. Only out of what's already here */
  const NEAR={ask:['calm'],call:['happy','yell'],happy:['call'],yell:['angry','call'],angry:['yell','cold'],scared:['hush','sad'],sad:['cold','calm'],cold:['calm','angry'],hush:['calm','scared'],calm:['cold','ask']};
  function which(q,how,T){let b=null,bd=1e9;for(const o of q.l){if(!o.f.b)continue;const i=lately.lastIndexOf(o.name),d=Math.abs(Math.log(o.T/T))+(o.how===how?0:(NEAR[how]||[]).includes(o.how)?.5:1.3)+(i<0?0:.5+i/lately.length)+Math.random()*.2;if(d<bd){bd=d;b=o}}return b}
  /* takes it out. Gives back its name (is it "ready"?), or null when it hasn't been fetched yet. any: then it's another one of theirs */
  function tell(who,text,how='calm',T=1.4,any=false){const q=folk[who];if(!q)return null;let e=text?q.m.get(who+':'+number(text)):null;if(e&&!file_(e.f,true)){if(!any)return null;e=null}if(!e&&!(e=which(q,how,T))){file_(q.f[0],true);return null}
    const n=e.name;if(!list.has(n)){const o={name:n,n:1,raw:[],buf:[],at:-9,ask:true,T:[e.T],type:'talk',rest:e.rest,how:e.how};list.set(n,o);busy++;const p=D.decodeAudioData(e.f.b.slice(e.at,e.at+e.n),b=>{busy--;o.raw[0]=[whole(b,e.g)]},()=>{busy--});if(p&&p.catch)p.catch(()=>{})}
    lately=lately.filter(k=>k!==n);lately.push(n);if(lately.length>FEW)list.delete(lately.shift());return n}
  function out_(q){const l=q.rec;q.ask=true;q.rec=null;l.forEach(([g,t,,round_],i)=>{const s=atob(t),u=new Uint8Array(s.length);for(let j=0;j<u.length;j++)u[j]=s.charCodeAt(j);const p=D.decodeAudioData(u.buffer,b=>take(q.name,i,[round_?circle(whole(b,g)):whole(b,g)]),()=>{});if(p&&p.catch)p.catch(()=>{})})}
  /* as many numbers a second as everything else has, and without the silence that every MP3 begins with */
  const whole=(b,g)=>{const x=b.getChannelData(0),k=b.sampleRate/RATE;let a=0,m=0;for(const v of x)m=Math.max(m,Math.abs(v));while(a<x.length&&Math.abs(x[a])<m*.015)a++;a=Math.max(0,a-b.sampleRate*.003);const n=Math.max(1,Math.floor((x.length-1-a)/k)),y=new Float32Array(n);for(let i=0;i<n;i++){const p=a+i*k,j=p|0,f=p-j;y[i]=(x[j]*(1-f)+x[j+1]*f)*g*Math.min(1,i/48)}return y};
  /* one that goes round and round: without what an MP3 has at its end, and the last bit of it is mixed into the beginning */
  const circle=x=>{let m=0,n=x.length;for(let i=0;i<n;i+=7)m=Math.max(m,Math.abs(x[i]));while(n>9&&Math.abs(x[n-1])<m*.02)n--;const F=Math.min(9600,n>>2),y=x.slice(0,n-F);for(let i=0;i<F;i++){const t=i/F*Math.PI/2;y[i]=x[i]*Math.sin(t)+x[n-F+i]*Math.cos(t)}return y};
  const take=(name,i,l)=>{const q=list.get(name);if(q)q.raw[i]=l};
  function born(){const src=document.getElementById('snd-src').textContent;
    const boss='\nconst out_=[];let busy_=false;const go_=()=>{const q=out_.shift();if(!q){busy_=false;return}try{const l=make(q[0],q[1]).map(x=>x.byteOffset||x.length*4!==x.buffer.byteLength?x.slice():x);postMessage([q[0],q[1],l],l.map(x=>x.buffer))}catch(e){postMessage([q[0],q[1],null,String(e)])}setTimeout(go_,0)};const flows_=new Map(),song_=d=>{if(d.stop){flows_.delete(d.id);return}let f=flows_.get(d.id),o;if(!f)flows_.set(d.id,f=flow(d.name,d.from||0));do o=f();while(o===undefined);if(!o){flows_.delete(d.id);postMessage({id:d.id,over:true});return}o.id=d.id;postMessage(o,o.l.map(x=>x.buffer))};onmessage=e=>{if(e.data.id){song_(e.data);return}const[l,first]=e.data;if(first)out_.unshift(...l);else out_.push(...l);if(!busy_){busy_=true;go_()}};postMessage(["list",SND_.map(q=>[q.name,q.n]),about()]);';
    const late=()=>{/* no worker here: a little at a time, in between */if(slow||dead)return;work=null;try{const t=document.createElement('script');t.textContent='window.sndMake=function(){'+src+'\nreturn{l:SND_.map(q=>[q.name,q.n]),t:about(),make:(n,i)=>[make(n,i)],flow}}';document.head.append(t);slow=W.sndMake()}catch(e){/* not even that: then it stays quiet */dead=true;return}known(slow.l,slow.t);need(BASE);const l=line;line=[];asked.clear();for(const[a,f]of l)need(a,f)};
    try{const u=URL.createObjectURL(new Blob([src+boss],{type:'text/javascript'}));work=new Worker(u);
      work.onmessage=e=>{const d=e.data;if(d.id)came(d);else if(d[0]==='list'){known(d[1],d[2]);need(BASE);for(const[a,f]of line)need(a,f);line=[]}else if(d[2])take(d[0],d[1],d[2])};
      work.onerror=e=>{e.preventDefault&&e.preventDefault();if(!list.size)late()}}catch(e){late()}}
  const todo=[];
  /* what is made right at the beginning, and in which order. Everything else when it's close: the voice of somebody, a devil, an instrument */
  const BASE=['tap','pop','cloth','room.out','wind','leaves','step.wood','step.grass','step.leaves','step.dirt','step.stone','step.mud','lake','bump','oar','stream','room.wood','roll','witch.','pick.','deny','door','knock','pound','fist','creak','book.','map.','bag.','page','got','allgot','bird.','fire','pot','bolt','bolt.hit','ward','ward.hit','frost','frost.hit','charge','blast','blast.hit','hurt','stumble','fall','lock','unlock','slash','slash.hit','stun','dispel','wisp','snap','berry','mushroom','step.soft','step.rug','rung','plop','stir','blub','brewed','circle','bind','summon','dismiss','inked','gift','drink','fountain','wheel','falls','bell','dread','heart','down','sting','crack','burst','burnup','torch','shot','gasp','sigh','cloth','splash','step.water','step.ash','step.heavy','flap','crow','owl','frog','crickets','hall','room.stone','room.church','mercy','shock','brew.no','circle.no','ward.end','dig','clink','log','scrape','clap','taste'];
  /* these will be needed: names, or how they begin ("priest."). first: before everything else that's still waiting */
  function need(l,first){if(dead)return;if(!list.size){line.push([l,first]);return}const o=[];for(const a of l)if(!asked.has(a)){asked.add(a);for(const q of list.values())if(q.name===a||a.endsWith('.')&&q.name.startsWith(a))if(!q.ask){if(q.rec){out_(q);continue}q.ask=true;for(let i=0;i<q.n;i++)o.push([q.name,i])}}
    if(!o.length)return;if(work)work.postMessage([o,!!first]);else{if(first)todo.unshift(...o);else todo.push(...o);if(slow&&!at_)at_=setTimeout(chore,30)}}
  /* one after the other when there's no worker, with a break after each that's three times as long */
  let at_=0;function chore(){at_=0;if(!todo.length)return;const t=performance.now(),[n,i]=todo.shift(),[l]=slow.make(n,i);take(n,i,l);at_=setTimeout(chore,Math.max(12,(performance.now()-t)*3))}
  const get=(q,i)=>{if(q.buf[i])return q.buf[i];const l=q.raw[i];if(!l)return null;const b=ctx.createBuffer(l.length,l[0].length,RATE);l.forEach((x,c)=>b.copyToChannel?b.copyToChannel(x,c):b.getChannelData(c).set(x));q.raw[i]=null;return q.buf[i]=b};

  /* ---- where they go ----
     everything -> its group -> sounds or music -> a brake for when it gets too loud -> out. And from every group a little into the room around her */
  const GROUP={amb:[1.9,0],foot:[1,.16],/* steps: you hear them all the time, so they stay far behind everything */step:[.36,.05],/* magic hangs in the air for a while */fx:[.80,.34],beast:[.85,.22],/* he doesn't want any echo on the voices */talk:[.78,0],ui:[1,0]};
  const gain=(v,to)=>{const g=ctx.createGain();g.gain.value=v;if(to)g.connect(to);return g};
  function build(){const c=ctx.createDynamicsCompressor();c.threshold.value=-7;c.knee.value=6;c.ratio.value=14;c.attack.value=.002;c.release.value=.18;out.end=gain(.94,ctx.destination);c.connect(out.end);/* a phone's speaker is all treble, so there's a bit less of it. And nothing above that: up there are only leftovers of turning 24000 numbers a second into 48000 */const top=ctx.createBiquadFilter(),cut=ctx.createBiquadFilter();top.type='highshelf';top.frequency.value=2600;top.gain.value=-3;cut.type='lowpass';cut.frequency.value=8500;cut.Q.value=.5;top.connect(cut);cut.connect(c);out.all=gain(set.off?0:LIFT,top);
    out.s=gain(curve(set.s),out.all);out.m=gain(curve(set.m)*SOFT,out.all);out.low=gain(1,out.m);conv=ctx.createConvolver();out.wet=gain(.9,out.all);conv.connect(out.wet);out.rs=gain(curve(set.s),conv);out.rm=gain(curve(set.m)*SOFT*.10,conv);out.low.connect(out.rm);
    for(const k in GROUP){let to=out.s;if(k==='step'){to=ctx.createBiquadFilter();to.type='lowpass';to.frequency.value=2100;to.Q.value=.4;to.connect(out.s)}out[k]=gain(GROUP[k][0],to);if(GROUP[k][1])out[k].connect(out['r_'+k]=gain(GROUP[k][1],out.rs))}}
  /* left and right. An old phone doesn't have that one */
  function side(p,to){if(ctx.createStereoPanner){const s=ctx.createStereoPanner();s.pan.value=p;s.connect(to);return s}return gain(1,to)}
  /* the room she's in: how it answers. Made once for each */
  const rooms={};let room='';
  function inRoom(k,wet){if(!ctx)return;if(k!==room){const R=ctx.sampleRate;if(!rooms[k]||rooms[k].sampleRate!==R){const q=list.get('room.'+k);need(['room.'+k],true);if(!q||!q.keep&&!q.raw[0])return;/* this one has to have as many numbers a second as everything else on this phone. With other headphones that can be another number */const l=q.keep||(q.keep=q.raw[0]),n=Math.floor(l[0].length*R/RATE),b=ctx.createBuffer(2,n,R);l.forEach((x,c)=>{const o=b.getChannelData(c);for(let i=0;i<n;i++){const p=i*RATE/R,j=p|0,f=p-j;o[i]=x[j]*(1-f)+(j+1<x.length?x[j+1]:0)*f}});rooms[k]=b;q.raw[0]=null;q.buf[0]=b}room=k;conv.buffer=rooms[k]}out.wet.gain.setTargetAtTime(wet,now(),.15)}

  /* ---- playing one ---- */
  const ear={x:0,z:0,rx:.7071,rz:-.7071};let live=[];
  const TYPE=[['step',/^step\.(?!heavy)/],['foot',/^(step|cloth|roll|stumble|fall|rung|creak|door|knock|pound|fist|flap|sled)/],['ui',/^(tap|pop|pick|deny|page|book|map|bag|mark|unmark|allgot|got|inked|lock|unlock)/],['amb',/^(wind|leaves|stream|fountain|falls|lake|fire$|pot|wheel|crickets|dread|hall|bird|owl|crow|frog|bell|crack|blub|murmur)/],['beast',/^(sheep|goose|duck|hen|cat|purr|(imp|brute|hexer|boss|fire|dark|snake|spider|knife|storm|cherub|fallen)\.)/],['talk',/^(priest|hunter|woodcutter|baker|shepherd|digger|farmer|seamstress|innkeeper|girl|witch|old|sigh|gasp)/]];
  const CALM=/^(step|gift|wisp|got|pop|tap|bell|plop|wheel|fist|[a-z]+:|[a-z]+\.(hm|oh|ha|in|out)$)/;
  const type=q=>q.type||(q.type=(TYPE.find(t=>t[1].test(q.name))||['fx'])[0]);
  /* x, z: where. far: how far it can be heard. v: how loud, r: how fast, at: in how many seconds, off: from where on, i: which one of them, gap: not twice within that time */
  function play(name,o={}){if(!ctx||set.off||set.s<=0||(clock===null&&ctx.state!=='running'))return null;const q=list.get(name);if(!q){lost.add(name);return null}if(!q.ask){need([name],true);return null}
    const t=now()+(o.at||0);if(t-q.at<(o.gap===undefined?.045:o.gap))return null;let v=o.v===undefined?1:o.v,p=o.pan||0;
    if(o.x!==undefined){const dx=o.x-ear.x,dz=o.z-ear.z,d=Math.hypot(dx,dz),far=o.far||22;if(d>=far)return null;const k=1-Math.max(0,d-1.5)/(far-1.5);v*=Math.pow(Math.min(1,k),1.7);p=lim((dx*ear.rx+dz*ear.rz)/9,-.8,.8)*Math.min(1,d/2)}
    /* the same thing again and again in a short time: each time a bit less */
    if(!CALM.test(name)){q.heat=(q.heat||0)*Math.exp(-(t-q.at)/.7);v/=1+.75*q.heat;q.heat+=1}
    if(v<.012)return null;if(live.length>26){const T=now();live=live.filter(l=>l.end>T);if(live.length>(/foot|step|beast/.test(type(q))?26:38))return null}
    let i=o.i;if(i===undefined){/* not one of the last few again */const u=q.used||(q.used=[]);do i=Math.floor(Math.random()*q.n);while(u.includes(i));u.push(i);if(u.length>Math.min(3,q.n>>1))u.shift()}i%=q.n;const b=get(q,i);if(!b)return null;q.at=t;
    const s=ctx.createBufferSource(),g=gain(v);s.buffer=b;const r=o.r||1;s.playbackRate.value=r;s.connect(g);const to=out[o.to||type(q)];if(Math.abs(p)>.04)g.connect(side(p,to));else g.connect(to);
    const off=o.off||0;if(off>0){g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.03)}s.start(t,off);const T=(b.duration-off)/r,h={s,g,v,t,end:t+T,stop(f=.06){const n=now();if(n>=h.end)return;g.gain.cancelScheduledValues(n);g.gain.setTargetAtTime(0,n,f/3);try{s.stop(n+f+.02)}catch(e){}h.end=n+f},/* only as far as this */till(T){if(T>=h.end)return;g.gain.setTargetAtTime(0,T,.02);try{s.stop(T+.12)}catch(e){}h.end=T+.06}};live.push(h);if(clock!==null&&W.LOG)W.LOG.push([+t.toFixed(2),name,+v.toFixed(2),+(T).toFixed(2)]);return h}

  /* ---- the ones that go on and on. Every picture says how loud each should be, and what nobody asks for any more stops ---- */
  const rounds=new Map();
  function loop(name,v,p=0,r=1,tc=.22){if(!ctx||set.off)return;let l=rounds.get(name);if(!l){if(v<.012)return;const q=list.get(name);if(!q)return;if(!q.ask){need([name],true);return}const b=get(q,0);if(!b)return;const s=ctx.createBufferSource(),g=gain(0),n=side(0,out[type(q)]);s.buffer=b;s.loop=true;s.connect(g);g.connect(n);s.start(now(),Math.random()*b.duration);rounds.set(name,l={s,g,n,v:0,p:0,r:1,want:0,idle:0,q})}
    l.want=v;l.seen=now();if(Math.abs(v-l.v)>Math.max(.006,l.v*.04)||v===0&&l.v>0){l.v=v;l.g.gain.setTargetAtTime(v,now(),tc)}if(l.n.pan&&Math.abs(p-l.p)>.04){l.p=p;l.n.pan.setTargetAtTime(p,now(),.12)}if(Math.abs(r-l.r)>.01){l.r=r;l.s.playbackRate.setTargetAtTime(r,now(),.1)}}
  function rest(){const T=now();for(const[k,l]of rounds){if(T-l.seen>.5&&l.v>0){l.v=0;l.g.gain.setTargetAtTime(0,T,.25)}if(l.v>0)l.idle=T;else if(T-l.idle>2.5){try{l.s.stop()}catch(e){}l.n.disconnect();rounds.delete(k)}}}

  /* ---- the music ----
     The worker plays it (band.js, desk.js, tunes.js) and sends it over in parts of three seconds. Here they're put together again */
  let cur=null,wish=null,hush=0,left={},full=0,seen_=0,ids=0;const tunes=new Map(),flows=new Map(),ready={},PART=3,LAP=.02;
  /* seconds. A tune that hasn't been the last one may come a little earlier */
  const PLENTY=70,ended={};let old_=null;
  const more=c=>{c.asked++;c.open++;const d={id:c.id,name:c.n,from:c.from};if(work)work.postMessage(d);else if(slow){const f=c.f||(c.f=slow.flow(c.n,c.from)),go=()=>{if(!flows.has(c.id))return;const o=f();if(o===undefined)setTimeout(go,24);else came(o?Object.assign(o,{id:c.id}):{id:c.id,over:true})};setTimeout(go,24)}};
  const came=d=>{const c=flows.get(d.id);if(!c)return;c.open--;if(d.l)c.parts.push(d);if(d.over)c.over=true};
  function open(n,from=0){const c={n,id:++ids,from,q:tunes.get(n),parts:[],src:[],asked:0,open:0,over:false,t0:null,g:null};flows.set(c.id,c);more(c);more(c);return c}
  function close(c){flows.delete(c.id);if(work)work.postMessage({id:c.id,stop:1})}
  /* its beginning is there before it's needed. Fights don't wait */
  function warm(n){if(!dead&&!ready[n]&&tunes.has(n)&&!(cur&&cur.n===n))ready[n]=open(n)}
  function begin(n,from=0){let c=!from&&ready[n];if(c)delete ready[n];else c=open(n,from);const T=now(),g=c.g=gain(from?0:1,out.low);if(from){g.gain.setValueAtTime(0,T);g.gain.linearRampToValueAtTime(1,T+1.6)}old_=n;cur=c}
  function fade(s){if(!cur)return;const c=cur,T=now();cur=null;ended[c.n]=T;close(c);if(c.t0===null)return;const at=c.from+T-c.t0;if(!c.q.loop&&at>6&&at<c.q.T-12)left[c.n]={at,when:T};c.g.gain.cancelScheduledValues(T);c.g.gain.setValueAtTime(c.g.gain.value,T);c.g.gain.setTargetAtTime(0,T,s/3.2);for(const q of c.src)try{q.stop(T+s+.9)}catch(e){}}
  /* so you hear how loud the music would be */
  function taste(){if(!cur)play('taste',{to:'low',gap:.1})}
  /* what should be playing. n: the name of a tune, or null for none. quick: right now (a fight) */
  function music(n,{quick=false,wait}={}){if(n===wish)return;wish=n;if(!ctx)return;const T=now();if(cur&&cur.n!==n)fade(quick?.7:2.6);
    for(const k in ready)if(k!==n&&k!=='fight'){close(ready[k]);delete ready[k]}
    if(n){const l=left[n];if(quick)hush=T+.25;else/* the one from before that goes on where it stopped */hush=T+(wait!==undefined?wait:cur?0:l&&T-l.when<90?4:3);if(!l)warm(n)}}
  function step(){if(!ctx)return;const T=now();if(clock===null){const r=performance.now();if(ctx.state!=='running')clockAt=r;else{ran=true;if(T!==clockT){clockT=T;clockAt=r;moves++}else if(r-clockAt>700)stuck=true}}
    /* how much music there has been lately. After a minute or so it's time for a while without, wherever she goes */{const d=Math.min(.2,Math.max(0,T-seen_));seen_=T;full=Math.max(0,full+(cur?cur.q.loop?0:d:-d*1.15))}
    if(out.s&&!out.tuned)tune();rest();const w=wish&&tunes.get(wish);
    if(!cur&&w&&T>=hush&&set.m>0&&!set.off&&(full<PLENTY||w.loop||wish==='memory'||wish!==old_&&full<PLENTY*1.6||/* the village has a tune of its own, and that's there when you get there */(wish==='village'||wish==='after')&&T-(ended[wish]||-999)>75)){const l=left[wish],b=w.bar*4;delete left[wish];begin(wish,l&&T-l.when<240&&!w.loop?Math.floor(l.at/b)*b:0)}
    if(cur){const c=cur;while(c.parts.length){const d=c.parts.shift();let t=c.t0===null?T+.05:c.t0+d.k*PART-(d.k?LAP:0);if(c.t0===null)c.t0=t;if(t<T+.01){/* it came too late: everything after it moves */c.t0+=T+.03-t;t=T+.03}
        const b=ctx.createBuffer(2,d.l[0].length,RATE*2),s=ctx.createBufferSource();d.l.forEach((x,i)=>b.copyToChannel?b.copyToChannel(x,i):b.getChannelData(i).set(x));s.buffer=b;s.connect(c.g);s.start(t);c.src.push(s);if(c.src.length>4)c.src.shift()}
      if(!c.over&&!c.open&&(c.t0===null||c.t0+c.asked*PART<T+5.5))more(c);
      if(c.over&&!c.open&&(c.t0===null||T>c.t0+c.q.T-c.from+2)){const[a,b]=c.q.rest;cur=null;close(c);ended[c.n]=T;hush=T+a+Math.random()*(b-a)}}}
  /* everything but the talking gets out of the way a little */
  let ducked=0;function duck(k){if(!ctx||Math.abs(k-ducked)<.05&&k!==0&&k!==1||k===ducked)return;ducked=k;out.low.gain.setTargetAtTime(1-.48*k,now(),.25);out.amb.gain.setTargetAtTime(1-.30*k,now(),.25)}

  /* ---- awake ----
     Whoever switches to another app on an iPhone and comes back finds the sound dead: it never wakes up again, or it says it's playing and isn't. A new one works, but only when it's made while somebody taps. A finger on the thumbstick doesn't count. So there's always a spare one: it was woken up by a tap once, and has been asleep since. That one takes over when the page is back, and with the next tap everything moves on to a brand new one, with a new spare. Everywhere else the old one just goes on */
  const IOS=/iP(hone|ad|od)/.test(navigator.userAgent)||/^Mac/.test(navigator.platform||'')&&navigator.maxTouchPoints>1;
  let ran=false,stuck=false,moves=0,again=false,woke=false,away=false,age=0,clockT=-1,clockAt=0,spare=null,parked=null,turn=0;
  const tried=p=>{if(p&&p.catch)p.catch(()=>{})},put_=(q,f)=>{try{if(q&&q[f]&&q.state!=='closed')tried(q[f]())}catch(e){}},works=()=>!!ctx&&ctx.state==='running'&&moves>3&&!stuck;
  function tune(){out.tuned=true;inRoom('out',.5)}
  /* everything that was counted on the old clock */
  function forget(T){live=[];rounds.clear();room='';ducked=0;out={};conv=null;for(const k in left)left[k].when-=T;for(const k in ended)ended[k]-=T;if(cur){close(cur);if(cur.t0!==null)left[cur.n]={at:cur.from+T-cur.t0,when:0};cur=null;hush=.1}else hush=Math.max(0,hush-T);seen_=0;for(const q of list.values()){q.at=-9;q.heat=0}ran=stuck=false;moves=0;clockT=-1}
  function fresh(){let q=null;try{q=new AC({latencyHint:'interactive'})}catch(e){try{q=new AC()}catch(_){dead=!woke;return null}}/* an old iPhone wants to have played something in the same moment */try{const s=q.createBufferSource();s.buffer=q.createBuffer(1,1,22050);s.connect(q.destination);s.start(0)}catch(e){}return q}
  /* from now on it's this one. What the last one was playing fades out */
  function use(q){const o=ctx,e=out.end;if(o){try{e.gain.setTargetAtTime(0,o.currentTime,.1)}catch(_){}forget(o.currentTime||0);if(o!==q)setTimeout(()=>put_(o,'close'),450)}ctx=q;age=clockAt=performance.now();build()}
  function wake(e){if(dead||clock!==null||document.hidden)return;const n=e&&e.type||'',tap=n==='click'||n==='keydown',ill=!!ctx&&(ctx.state==='closed'||ran&&ctx.state!=='running'||stuck);
    if(ctx&&performance.now()-age>600){/* the little bell makes a new one, too: that's where you go when you hear nothing */if(tap&&(again||ill||IOS&&e.target&&e.target.closest&&e.target.closest('.bell'))){const q=fresh();if(q){use(q);again=false}}else if(ill&&spare){const q=spare;spare=null;use(q)}}
    if(!ctx){if(away&&!tap)return;const q=fresh();if(!q)return;use(q)}woke=true;if(tap){again=away=false;turn++;if(parked){put_(parked,'close');parked=null}}
    if(ctx.state!=='running')put_(ctx,'resume');
    if(tap&&IOS&&!spare&&(spare=fresh())){const q=spare;put_(q,'resume');setTimeout(()=>{if(q===spare)put_(q,'suspend')},250)}}
  function gone(){if(!ctx||clock!==null)return;const c=ctx,T=c.currentTime||0;try{out.end.disconnect()}catch(e){}forget(T);ctx=null;away=true;turn++;if(parked)put_(parked,'close');parked=c;put_(c,'suspend');if(spare&&spare.state==='running')put_(spare,'suspend')}
  function back(){if(!woke||!away||document.hidden)return;const k=++turn,in_=(ms,f)=>setTimeout(()=>{if(k===turn&&!document.hidden&&clock===null)f()},ms),take=()=>{let q=IOS&&spare;if(q)spare=null;else{q=parked;parked=null}if(q){away=false;use(q);put_(q,'resume')}};
    if(!IOS){in_(30,take);return}
    /* not right away: the phone needs a moment itself. And if it doesn't, once more, and then the old one */
    again=true;in_(350,take);in_(1100,()=>{if(!works())put_(ctx,'suspend')});in_(1350,()=>{if(!works())put_(ctx,'resume')});in_(2200,()=>{if(works()){put_(parked,'close');parked=null}else if(parked)take()});in_(3000,()=>{if(!works())put_(ctx,'suspend')});in_(3250,()=>{if(!works())put_(ctx,'resume')})}
  if(!dead){born();for(const e of['pointerdown','pointerup','touchstart','touchend','click','keydown'])W.addEventListener(e,wake,{capture:true,passive:true});
    document.addEventListener('visibilitychange',()=>document.hidden?gone():back());W.addEventListener('pagehide',gone);W.addEventListener('pageshow',back);W.addEventListener('focus',back)}
  /* for a moment there's nothing at all to hear */let still_=false;function hush4(v){v=!!v;if(v===still_)return;still_=v;if(ctx&&out.all)out.all.gain.setTargetAtTime(v||set.off?0:LIFT,now(),v?.10:.75)}
  function vol(k,v){set[k]=v;if(k==='off'){if(ctx)out.all.gain.setTargetAtTime(v?0:LIFT,now(),.05)}else if(ctx){const c=curve(set[k]);if(k==='s'){out.s.gain.setTargetAtTime(c,now(),.03);out.rs.gain.setTargetAtTime(c,now(),.03)}else{out.m.gain.setTargetAtTime(c*SOFT,now(),.03);out.rm.gain.setTargetAtTime(c*SOFT*.10,now(),.03)}}keep()}
  /* asked for, but there's no such sound */const lost=new Set();const levels=()=>[...rounds].map(([k,l])=>k+' '+l.v.toFixed(2));const oops=[],safe=f=>(...a)=>{try{return f(...a)}catch(e){if(oops.length<20)oops.push(String(e.stack||e));return null}};
  return{hush4:safe(hush4),/* an iPhone that hasn't been tapped yet since the page has opened: nothing can be heard */get mute(){return IOS&&!woke&&!dead&&!set.off},oops,lost,levels,play:safe(play),loop:safe(loop),need:safe(need),person:safe(person),tell:safe(tell),folk,/* one of the lines: how it's said, and where there's a breath in it (seconds) */about:n=>{const q=list.get(n);return q&&q.rest?q:null},music:safe(music),duck:safe(duck),step:safe(step),vol,set,ear,inRoom:safe(inRoom),wake,warm:safe(warm),/* how many tunes there are */get tunes(){return tunes.size},get waiting(){return busy+[...flows.values()].reduce((n,c)=>n+c.open,0)},taste:safe(taste),get on(){return!!ctx&&!set.off&&(clock!==null||ctx.state==='running')},get playing(){return cur&&cur.n},get wish(){return wish},stats:()=>({live:live.filter(l=>l.end>now()).length,rounds:[...rounds.keys()],made:[...list.values()].filter(q=>q.ask&&(q.raw.some(Boolean)||q.buf.some(Boolean))).length,all:list.size,state:ctx&&ctx.state,spare:spare&&spare.state,room,cur:cur&&cur.n}),
    has:n=>{const q=list.get(n);return!!q&&(q.raw.some(Boolean)||q.buf.some(Boolean))},/* is it there already */ready:(n,i)=>{const q=list.get(n);return!!q&&!!(q.raw[i]||q.buf[i])},long:(n,i)=>{const q=list.get(n);if(!q)return 0;if(q.T&&q.T[i%q.n])return q.T[i%q.n];const b=q.buf[i%q.n]||q.raw[i%q.n];return b?b.duration||b[0].length/RATE:0},count:n=>{const q=list.get(n);return q?q.n:0},
    /* for testing: plays into a file instead, and the clock goes as fast as the game does */
    lab(sec){if(ctx&&clock===null)throw new Error('too late');if(ctx)forget(clock);ctx=new(W.OfflineAudioContext||W.webkitOfflineAudioContext)(2,Math.ceil(sec*44100),44100);clock=0;build();return ctx},tick(dt){if(clock!==null)clock+=dt},now:()=>ctx?now():0,end:()=>ctx.startRendering(),list}})();
/* ================= louder, softer =================
   A small bell on the home screen and on her bag. It opens a slip of paper with two sliders: one for the music, one for everything else. SND keeps what you choose */
const KNOBS=(()=>{
  /* one slider when there's no music */
  const TUNES=false;
  const css=document.createElement('style');css.textContent=`.bell{position:absolute;width:46px;height:46px;padding:0;border:0;background:none;pointer-events:auto;-webkit-tap-highlight-color:transparent;touch-action:manipulation}.bell svg{display:block;width:46px;height:46px;overflow:visible;transition:transform .12s}.bell:active svg{transform:scale(.92)}.bell .on{display:none}.bell .no{display:none}body.mute .bell .no{display:inline}body:not(.mute) .bell .on{display:inline}
  #home .bell{right:calc(env(safe-area-inset-right) + 12px);top:calc(env(safe-area-inset-top) + 12px)}
  #knobs{position:fixed;inset:0;z-index:60;font-family:Fredoka,sans-serif;color:#3d2a45;transition:opacity .16s}#knobs[hidden]{display:none}#knobs.off{opacity:0;pointer-events:none}
  #knobs .slip{position:absolute;width:min(268px,calc(100vw - 24px));box-sizing:border-box;padding:15px 18px 14px;background:#f7ecc9;border:2.6px solid #251b38;border-radius:7px 12px 8px 13px;box-shadow:inset 0 0 0 3px #fff6dc,inset 0 -14px 22px #d9b97a55,0 9px 22px #1a0d2a99;transform-origin:var(--ox,50%) -10px;transition:transform .2s cubic-bezier(.2,.9,.3,1.25)}#knobs.off .slip{transform:scale(.86) translateY(-8px)}
  #knobs label{display:block;font:600 15px/1 Fredoka,sans-serif;margin:0 0 3px}#knobs label+.rail{margin-bottom:9px}
  #knobs .rail{position:relative;height:38px;touch-action:none;cursor:pointer;outline:none}#knobs .rail::before,#knobs .rail i{content:"";position:absolute;left:0;top:13px;height:12px;border-radius:6px;box-sizing:border-box;border:2.2px solid #251b38}#knobs .rail::before{right:0;background:#c9a873}#knobs .rail i{width:calc(14px + (100% - 28px)*var(--v));background:#8a63b8;border-radius:6px 0 0 6px}#knobs .rail b{position:absolute;top:5px;left:calc((100% - 28px)*var(--v));width:28px;height:28px;box-sizing:border-box;border-radius:50%;background:radial-gradient(circle at 50% 36%,#fff8e4,#f3dca6);border:2.6px solid #251b38;box-shadow:0 2px 0 #1a0d2a55}#knobs .rail:focus-visible b{box-shadow:0 0 0 3px #ffd98a}
  #knobs p{margin:2px 0 0;font:500 12.5px/1.3 Fredoka,sans-serif;color:#7a5a62}`;document.head.append(css);
  const el=document.createElement('div');el.id='knobs';el.hidden=true;el.className='off';el.innerHTML=`<div class="slip" role="dialog" aria-label="Sound">${TUNES?'<label id="kn-m">Music</label><div class="rail" data-k="m" role="slider" tabindex="0" aria-labelledby="kn-m" aria-valuemin="0" aria-valuemax="100"><i></i><b></b></div>':''}<label id="kn-s">Sounds</label><div class="rail" data-k="s" role="slider" tabindex="0" aria-labelledby="kn-s" aria-valuemin="0" aria-valuemax="100"><i></i><b></b></div>${/iPhone|iPad|iPod/.test(navigator.userAgent)?'<p>You hear nothing? Then your iPhone is on silent.</p>':''}</div>`;document.body.append(el);
  const slip=el.firstChild,rails=[...el.querySelectorAll('.rail')];let at=0;
  const BELL=`<svg viewBox="0 0 46 46" aria-hidden="true"><circle cx="23" cy="23" r="20" fill="#6d4c9e" stroke="#251b38" stroke-width="2.6"/><path d="M8.500 17A16 16 0 0 1 37 16" fill="none" stroke="#fff" stroke-opacity=".20" stroke-width="2.600" stroke-linecap="round"/><g stroke="#251b38" stroke-width="2.300" stroke-linejoin="round" stroke-linecap="round"><path fill="#eeb062" d="M23 9.800c-5.200 0-8 3.700-8.200 8.500-.2 4.600-1.300 7.600-3.700 10h23.800c-2.400-2.400-3.500-5.400-3.700-10-.2-4.800-3-8.500-8.200-8.500Z"/><path fill="#c98242" d="M19.600 28.600a3.500 3.500 0 0 0 6.800 0Z"/></g><path d="M19 14.500c-1.300 1.700-1.700 3.600-1.800 5.800" fill="none" stroke="#fff0c8" stroke-width="2" stroke-linecap="round"/><path class="no" d="M11 11 35 35" stroke="#251b38" stroke-width="6.500" stroke-linecap="round"/><path class="no" d="M11 11 35 35" stroke="#ff8f9f" stroke-width="3" stroke-linecap="round"/></svg>`;
  const mute=()=>document.body.classList.toggle('mute',(!TUNES||SND.set.m<=0)&&SND.set.s<=0);
  function show(){for(const r of rails){const v=SND.set[r.dataset.k];r.style.setProperty('--v',v);r.setAttribute('aria-valuenow',Math.round(v*100))}mute()}
  function put(k,v){v=Math.max(0,Math.min(1,v));SND.vol(k,v);show();const t=performance.now();if(t-at>130){at=t;if(k==='s')SND.play('got',{i:Math.round(v*4),gap:0});else SND.taste()}}
  for(const r of rails){const k=r.dataset.k,to=e=>{const b=r.getBoundingClientRect();put(k,Math.round((e.clientX-b.left-14)/(b.width-28)*50)/50)};let id=null;r.addEventListener('pointerdown',e=>{id=e.pointerId;try{r.setPointerCapture(id)}catch(_){}to(e);e.preventDefault()});r.addEventListener('pointermove',e=>{if(e.pointerId===id)to(e)});for(const n of['pointerup','pointercancel'])r.addEventListener(n,()=>{id=null});r.addEventListener('keydown',e=>{const d={ArrowLeft:-.05,ArrowDown:-.05,ArrowRight:.05,ArrowUp:.05}[e.key];if(d){put(k,SND.set[k]+d);e.preventDefault()}})}
  function open(b){const r=b.getBoundingClientRect();el.hidden=false;const w=slip.offsetWidth,h=slip.offsetHeight,x=Math.max(12,Math.min(innerWidth-w-12,r.left+r.width/2-w/2)),y=r.bottom+8+h>innerHeight-8?Math.max(8,r.top-h-8):r.bottom+8;slip.style.left=x+'px';slip.style.top=y+'px';slip.style.setProperty('--ox',(r.left+r.width/2-x)+'px');show();void el.offsetWidth;el.classList.remove('off');SND.play('map.open',{r:1.25,v:.8})}
  function shut(){if(el.classList.contains('off'))return;el.classList.add('off');SND.play('map.close',{r:1.25,v:.8});setTimeout(()=>{if(el.classList.contains('off'))el.hidden=true},180)}
  el.addEventListener('click',e=>{if(e.target===el)shut()});addEventListener('keydown',e=>{if(e.code==='Escape'&&!el.hidden){shut();e.stopImmediatePropagation()}},true);
  document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('.bell');if(b){e.stopPropagation();el.classList.contains('off')?open(b):shut()}},true);
  /* anything you can tap answers, softly. What opens something has a sound of its own */
  document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('button,[role=button]');if(b&&!b.closest('.bell')&&!/^(bookb|mapb|bagb)$/.test(b.id)&&!b.classList.contains('seal')&&!b.classList.contains('x'))SND.play('tap',{gap:.06})},true);
  const html=style=>`<button class="bell" aria-label="Sound" style="${style||''}">${BELL}</button>`;{const h=document.getElementById('home');if(h)h.insertAdjacentHTML('beforeend',html())}
  mute();return{open,shut,html}})();
</script>
