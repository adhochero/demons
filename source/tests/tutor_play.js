// a player for the first five minutes: walks, talks, casts, rolls and draws circles like somebody who does what the hints say
window.ME={log:[],
 s(n){G.run(Math.round(n*60))},
 // run until f is true, or give up after max seconds
 until(f,max=30,each){let t=0;while(t<max){if(f())return+t.toFixed(1);if(each)each(t);G.run(1);t+=1/60}return-1},
 // walks up to somebody or somewhere
 to(p,near=1.5,max=40,fast=false){return ME.until(()=>{const q=typeof p==='function'?p():p;return PLAY.steer(q.x,q.z,fast)<near},max)+(PLAY.stop()||0)},
 // the talk that is on: goes through the lines, answers with the first choice, or the one that starts with pick
 talk(pick){const l=[];let n=0;ME.until(()=>G.TALK.talks(),12);while(G.TALK.on()&&n++<60){ME.until(()=>!document.getElementById('tpick').children.length&&!document.getElementById('tmore').hasAttribute('hidden')||document.getElementById('tpick').children.length,14);l.push(document.getElementById('tsay').textContent);const b=[...document.getElementById('tpick').children];if(b.length){(pick&&b.find(q=>q.textContent.startsWith(pick))||b[0]).click()}else G.TALK.next();G.run(2)}return l},
 roll(){const t=G.TUTOR.old;G.startDodge(1,0)},
 // lets the hand that shows how go on for a while
 hand(s){for(let i=0;i<s*60;i++){G.drawPad(1/60);G.drawCombat(1/60)}},
 part:()=>G.TUTOR.part}
// a finger on the glass, the same events a phone sends
ME.finger=(type,x,y,id=7)=>{document.querySelector('#game').dispatchEvent(new PointerEvent('pointer'+type,{pointerId:id,clientX:x,clientY:y,bubbles:true,cancelable:true,pointerType:'touch',isPrimary:true}))};
ME.tap=(x,y)=>{ME.finger('down',x,y);G.run(3);ME.finger('up',x,y);G.run(1)};
ME.tapOn=o=>{const p=o.g?o.g.position:o,h=o.k?o.k.h:1.2,[x,y]=G.onScreen(p.x,(p.y||0)+h*.5,p.z);ME.tap(x,y);return[x|0,y|0]};
ME.tapAt=(x,h,z)=>{const[a,b]=G.onScreen(x,h,z);ME.tap(a,b);return[a|0,b|0]};
ME.swipe=(i,x=innerWidth-90,y=innerHeight-150)=>{const[a,b]=[[0,-1],[1,0],[0,1],[-1,0]][i];ME.finger('down',x,y);for(let k=1;k<=5;k++)ME.finger('move',x+a*k*9,y+b*k*9);ME.finger('up',x+a*45,y+b*45)};
ME.circle=o=>{const p=o.g.position,[x,y]=G.onScreen(p.x,o.k.h*.45,p.z),R=62;ME.finger('down',x+R,y);for(let k=1;k<=24;k++){const a=k/24*6.4;ME.finger('move',x+Math.cos(a)*R,y+Math.sin(a)*R)}ME.finger('up',x+Math.cos(6.4)*R,y+Math.sin(6.4)*R)};
// as far as the start of part k, the quick way
ME.at=k=>{if(k>7&&!G.sv.bound.length)G.sv.bound=['fire'];G.TUTOR.begin(k);G.run(2)};
;0
// fights like somebody who has just learned it: stands there and casts, and gets out of the red when it's nearly too late
ME.fight=(d,max=90)=>{let t=0;while(t<max&&!d.stun&&d.g.visible&&!G.TUTOR.mine.every(h=>h.d!==d)){const p=G.P.position,q=d.g.position,l=Math.hypot(p.x-q.x,p.z-q.z);if(!G.target&&d.mad)G.target=d;
  const red=G.teles.filter(o=>o.d===d&&o.t<o.dur&&o.dur-o.t<.22).some(o=>{const c=o.o.position,x=p.x-c.x,z=p.z-c.z,a=o.o.rotation.y;if(o.kind==='c')return Math.hypot(x,z)<o.w+.4;const u=x*Math.sin(a)+z*Math.cos(a),v=x*Math.cos(a)-z*Math.sin(a);return u>-.5&&u<o.l+.4&&Math.abs(v)<o.w/2+.45});
  if(red){const a=Math.atan2(p.x-q.x,p.z-q.z),x=Math.cos(a),z=-Math.sin(a),r=x*.7071-z*.7071,f=-(x+z)*.7071;G.startDodge(r,-f)}
  else if(l>9)PLAY.steer(q.x,q.z);else PLAY.stop();
  if(d.mad&&!red&&Math.floor(t*60)%30===0){if(G.me.mp>60&&G.me.cd[1]<=0)G.cast(1);else if(G.me.mp>30)G.cast(0)}
  G.run(1);t+=1/60}PLAY.stop();return[+t.toFixed(1),d.stun,Math.round(G.me.hp)]};0
// plays on from wherever it is, only by looking at the screen: does what the hint says, listens to whoever talks, follows the old witch when nothing else is up.
// o.mess(t): something silly to do in between. Returns how long it took, or -1, and what it was stuck at
ME.auto=async(o={})=>{const $=i=>document.getElementById(i),T=G.TUTOR,dt=o.dt||1/60;let t=0,next=0,way=null,last='',since=0,said=0;const step=()=>{G.update?G.update(dt):G.run(1);t+=dt;if(o.draw&&Math.floor(t/dt)%o.draw===0)G.draw()},wait=s=>{for(let u=0;u<s;u+=dt)step()};
  const tip=()=>$('tip').classList.contains('gone')?'':$('tip').textContent,out=[[1.6,2.2],[3.55,.9],[4.35,.95],[4.35,2.0],[3.6,3.2],[2.4,4.0],[1.0,4.55],[-1.9,4.6],[-2.55,2.5]];
  const go=(x,z,near=1.6,fast=false)=>{const p=G.P.position;if(Math.hypot(p.x-x,p.z-z)<near){PLAY.stop();return true}if(!G.room){const q=G.TRAIL.dbg();if(!q.land){const m=G.TRAIL.mark;G.TRAIL.set(-88,-91,'x');if(!m)G.TRAIL.clear()}const c=q.land?q.pieces(q.land,ME.field(x,z),q.NR,q.NF,q.cellOf,q.spot,p.x,p.z,60,[x,z]):null;if(c&&c[1]){PLAY.steer(c[1][0],c[1][1],fast);return false}}PLAY.steer(x,z,fast);return false};
  while(T.on&&t<(o.max||700)){const h=tip(),e=T.old,m=T.mine[0],d=m&&m.d,k=T.part+'|'+h;if(k!==last){last=k;since=t}if(t-since>(o.stuck||110)){PLAY.stop();return[-1,k,+t.toFixed(0),[G.room,!!G.trip,G.TALK.on(),T.holds,e&&[Math.hypot(e.x-G.P.position.x,e.z-G.P.position.z).toFixed(1),+e.s.toFixed(0),e.road,!!e.to],+T.me.s.toFixed(0)]]}
    if(o.mess&&await o.mess(t,step))continue;
    if(G.TALK.talks()){PLAY.stop();if((said+=dt)>(o.read||.6)){said=0;const b=[...$('tpick').children];if(b.length)(o.pick&&b.find(q=>o.pick.test(q.textContent))||b[0]).click();else G.TALK.next()}step();continue}said=0;
    if(G.trip||T.holds||G.me.down>0||G.emb||G.TALK.on()){PLAY.stop();step();continue}
    const every=(s,f)=>{if(t>=next){next=t+s;f()}};
    if(T.part===4&&/^Tap /.test(h)){PLAY.stop();every(.8,()=>{const q=T.aims.filter(d=>!d.dead).pop();if(q)ME.tapAt(q.at.x,q.at.y+.27*q.s,q.at.z)})}
    else if(/^Swipe up|^Now a Bolt/.test(h)){PLAY.stop();every(.9,()=>ME.swipe(0))}
    else if(/^Back to the pump/.test(h)&&e)go(e.x,e.z,6,true);
    else if(/^Swipe right/.test(h)){PLAY.stop();every(1.2,()=>ME.swipe(1))}
    else if(/^Swipe left/.test(h)){PLAY.stop();every(1.2,()=>ME.swipe(3))}
    else if(/^Swipe down/.test(h)){PLAY.stop();every(1.2,()=>ME.swipe(2))}
    else if(/^Tap it for|^Tap it to lock/.test(h)&&d){if(Math.hypot(d.g.position.x-G.P.position.x,d.g.position.z-G.P.position.z)>8)go(d.g.position.x,d.g.position.z,6);else PLAY.stop();every(1.1,()=>ME.tapOn(d))}
    else if(/^Red means/.test(h)&&d){PLAY.stop();if(G.teles.some(q=>q.d===d&&q.dur-q.t<.25))G.startDodge(1,0)}
    else if(/^Draw a circle/.test(h)&&d){if(Math.hypot(d.g.position.x-G.P.position.x,d.g.position.z-G.P.position.z)>5)go(d.g.position.x,d.g.position.z,4);else{PLAY.stop();every(1.3,()=>ME.circle(d))}}
    else if(/^Open your/.test(h)){PLAY.stop();$('bookb').click();wait(.5);document.querySelector('#book .seal').click()}
    else if(/^Open the map/.test(h)&&!o.nomap){PLAY.stop();$('mapb').click();const r=$('land').getBoundingClientRect(),C=G.CHART;$('land').dispatchEvent(new MouseEvent('click',{clientX:r.left+C.X(2)/C.W*r.width,clientY:r.top+C.Y(-3)/C.H*r.height,bubbles:true}));wait(.3);document.querySelector('#chart .seal').click()}
    else if(/^Tap somebody/.test(h)){PLAY.stop();every(1.2,()=>{const p=G.TOWN.folk.filter(p=>p!==e&&p.o).sort((a,b)=>Math.hypot(a.x-G.P.position.x,a.z-G.P.position.z)-Math.hypot(b.x-G.P.position.x,b.z-G.P.position.z))[0];ME.tapOn({x:p.x,y:0,z:p.z})})}
    else if(d&&d.mad&&!d.stun){const p=G.P.position,q=d.g.position,l=Math.hypot(p.x-q.x,p.z-q.z);const red=G.teles.some(o=>o.d===d&&o.t<o.dur&&o.dur-o.t<.22);if(red){const a=Math.atan2(p.x-q.x,p.z-q.z),x=Math.cos(a),z=-Math.sin(a);G.startDodge(x*.7071-z*.7071,(x+z)*.7071)}else if(l>9)PLAY.steer(q.x,q.z);else PLAY.stop();every(.5,()=>G.me.mp>60&&G.me.cd[1]<=0?ME.swipe(1):G.me.mp>30&&ME.swipe(0))}
    else if(G.room&&(/^Follow/.test(h)||o.nomap&&/^Open the map/.test(h))){way=ME.way=ME.way&&ME.way.length?ME.way:out.slice();const[x,z]=way[0];if(PLAY.steer(x,z)<.18&&way.length>1)way.shift()}
    else if(e&&!G.room){ME.way=null;const q=Math.hypot(e.x-G.P.position.x,e.z-G.P.position.z);if(q>2.6)go(e.x,e.z,2.4,/^Push/.test(h)||o.fast&&G.st.v>4);else PLAY.stop()}
    else PLAY.stop();
    step()}
  PLAY.stop();return[T.on?-1:+t.toFixed(0),"part "+T.part,G.sv.tut]};
// how far every square is from a spot, kept until the spot moves
ME.field=(x,z)=>{const q=G.TRAIL.dbg(),[i,j]=q.cellOf(x,z),k=j*q.NR+i;if(ME.fk!==k||!ME.fv){if(ME.fk!==undefined&&ME.fv&&Math.abs((ME.fk%q.NR)-i)+Math.abs(Math.floor(ME.fk/q.NR)-j)<3)return ME.fv;ME.fk=k;const w=q.NR,g=q.land,D=new Int32Array(g.length).fill(q.FAR),B=Array.from({length:16},()=>[]);let c0=k;if(!g[c0])for(let r=1;r<8&&!g[c0];r++)for(let a=-r;a<=r;a++)for(let b=-r;b<=r;b++)if(g[k+b*w+a])c0=k+b*w+a;D[c0]=0;B[0].push(c0);let left=1;for(let d=0;left>0;d++){const b=B[d&15];while(b.length){const c=b.pop();left--;if(D[c]!==d)continue;for(const[k,[s,p]]of[[1,5],[-1,5],[w,5],[-w,5],[w+1,7],[w-1,7],[1-w,7],[-w-1,7]].entries()){const n=c+s;if(!g[n])continue;if(k>3){const v=k<6?w:-w;if(!g[c+v]||!g[n-v])continue}const e=d+p+(g[n]<2?p:0);if(e<D[n]){D[n]=e;B[e&15].push(n);left++}}}}ME.fv=D}return ME.fv};0
