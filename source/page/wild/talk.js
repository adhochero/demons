/* ================= talking =================
   Tap somebody. She walks up to them, they turn to each other, the camera comes closer, and they talk. A tap on the paper goes on to the next line, a tap anywhere else leaves.
   Whoever leaves in the middle of it picks up at the same line the next time. heard(p) is true once she has heard them out, so nothing in the story goes on without her.
   Answers only come up once everything has been said: the paper grows, the words move up, and then they pop in one after the other.
   Walking while she is still on her way over ends it before it has begun */
const TALK=(()=>{
  const S=Math.sin,C=Math.cos,wrap=a=>Math.atan2(S(a),C(a)),lim=(v,a,b)=>v<a?a:v>b?b:v;
  const box=$('talk'),who=$('twho'),paper=$('tpaper'),inner=$('tin'),say_=$('tsay'),pick=$('tpick'),more=$('tmore');
  /* k: how close the camera is. x, z: what it looks at */
  const s={k:0,x:0,z:0,mood:'calm',speaks:0};let e=null;
  /* where she left off with somebody: the lines, the one that was up, and what was going on in the story at the time. If that has changed they have something else to say */
  const left=new Map(),now_=p=>(TUTOR.on?'t'+TUTOR.part:'m'+MILL.state())+(WORRY.mine(p)?'w'+WORRY.now().st:'');
  /* who has been heard out last */
  let out_=null;
  const NAME={baker:'The baker',seamstress:'The seamstress',shepherd:'The shepherd',farmer:'The farmer',girl:'The little girl',digger:'The gravedigger',woodcutter:'The woodcutter',priest:'The priest',innkeeper:'The innkeeper'};
  const free=(x,z,r)=>{const t={x,y:0,z};solid(t,r);return Math.hypot(t.x-x,t.z-z)<.04};
  /* a straight way there */
  const clear=(a,b,r,end=0)=>{const l=Math.hypot(b.x-a.x,b.z-a.z),n=Math.ceil(l/.25);for(let i=1;i<=n;i++)if(l*(1-i/n)>=end&&!free(a.x+(b.x-a.x)*i/n,a.z+(b.z-a.z)*i/n,r))return false;return true};
  /* where she stands: beside them on the screen, so you can see both faces. Best is a place she can walk to right away */
  function place(p){const h=P.position,side=(h.x-p.x)*RT.x+(h.z-p.z)*RT.z<0?-1:1;let spare=null;for(const[a,b]of[[side,-.16],[-side,-.16],[side,-.7],[-side,-.7],[side,.4],[-side,.4],[side*.3,-1],[-side*.3,-1]]){const l=1.34/Math.hypot(a,b),q={x:p.x+(RT.x*a+F.x*b)*l,z:p.z+(RT.z*a+F.z*b)*l};if(!free(q.x,q.z,.3)||!clear(q,p,.2,.5))continue;if(clear(h,q,.29))return q;spare=spare||q}return spare||{x:p.x+(h.x-p.x)*.45,z:p.z+(h.z-p.z)*.45}}
  function ask(p){if(e||emb||me.down||trip||climb||dg||demons.some(d=>d.mad&&!d.dead&&!d.stun))return false;const q=place(p);HUG.stop();target=null;e={p,q,ph:'go',t:0,best:1e9,stuck:0,hold:true};p.talk=true;p.wave=0;tipEl.classList.add('gone');return true}
  const talks=()=>!!e&&e.ph==='talk';
  function open(){const p=e.p,q=left.get(p),back=q&&q.now===now_(p);left.delete(p);out_=null;e.ph='talk';e.t=0;vel.set(0,0,0);e.l=back?q.l:LINES.of(p);e.i=(back?q.i:0)-1;who.textContent=NAME[p.kind];box.hidden=false;void box.offsetWidth;box.classList.remove('off');document.body.classList.add('talks');next()}
  function line(q){const[t,mood,choices]=q;e.text=t;e.n=0;e.o=0;e.grown=false;s.mood=mood||'calm';e.pick=choices||null;say_.innerHTML='';const a=document.createElement('span'),b=document.createElement('i');b.textContent=t;say_.append(a,b);pick.replaceChildren();more.setAttribute('hidden','');/* the paper settles before the next words come */e.rest=fit(!e.h)>4?.24:0}
  /* the paper gets as high as what's on it. now: right away */
  function fit(now){const h=Math.max(parseFloat(getComputedStyle(paper).minHeight)||0,Math.ceil(inner.getBoundingClientRect().height)+4),d=Math.abs(h-(e.h||h));e.h=h;e.w=innerWidth;if(now)paper.style.transition='none';paper.style.height=h+'px';if(now){void paper.offsetHeight;paper.style.transition=''}return d}
  /* the next line, or all of this one if it's still being said */
  function next(){if(!talks())return;if(e.text!==undefined){if(e.n<e.text.length){e.n=e.text.length;write();return}if(e.pick)return}
    if(++e.i>=e.l.length){stop(true);return}line(e.l[e.i])}
  function write(){const n=Math.floor(e.n),[a,b]=say_.children;if(a.textContent.length===n)return;a.textContent=e.text.slice(0,n);b.textContent=e.text.slice(n);if(n>=e.text.length&&!e.pick)more.removeAttribute('hidden')}
  /* what she can say to that */
  function answers(){for(const[t,f]of e.pick){const o=document.createElement('button');o.className='call';o.textContent=t;o.addEventListener('click',v=>{v.stopPropagation();if(!talks()||!o.classList.contains('in'))return;const l=f();if(!talks())return;e.text=undefined;e.pick=null;if(l){e.l=l;e.i=-1;next()}else stop(true)});pick.append(o)}}
  /* heard: that was all of it. If not, it goes on from here the next time */
  function stop(heard){if(!e)return;const p=e.p,q=e;if(talks()){if(heard===true)out_=p;else left.set(p,{l:q.l,i:q.i,now:now_(p)})}e=null;p.talk=false;p.hi=rnd_(24,36);p.t=Math.max(p.t,2.5);s.speaks=0;if(q.ph!=='talk')return;box.classList.add('off');document.body.classList.remove('talks');setTimeout(()=>{if(!talks())box.hidden=true},260)}
  /* enough for now. Has everything been said already, then that was it */
  const last=()=>e.i===e.l.length-1&&!e.pick&&e.n>=e.text.length;
  function leave(){if(talks()&&e.t>.45)stop(last())}
  const rnd_=(a,b)=>a+dice()*(b-a);
  /* does the thumb end it now. Once they talk, the controls are gone anyway */
  const enough=v=>{if(e.ph==='talk')return false;if(!(v>0)){e.hold=false;return false}return!e.hold};
  function steer(){const p=P.position,x=e.q.x-p.x,z=e.q.z-p.z,l=Math.hypot(x,z)||1;if(e.ph!=='go'||l<.09)return[0,0,0,'idle'];return[(x*RT.x+z*RT.z)/l,-(x*F.x+z*F.z)/l,Math.min(T.walk,.5+l*2.2),'walk']}
  /* face each other, but turned a little to the camera */
  const face=(x,z)=>{const a=Math.atan2(x,z);return a+lim(wrap(YAW-a),-.88,.88)};
  function step(dt){const on=!!e&&e.ph==='talk';s.k+=((on?1:0)-s.k)*(1-Math.exp(-(on?4.2:5.5)*dt));if(!on&&s.k<.002)s.k=0;if(!e)return;const p=e.p,h=P.position,x=p.x-h.x,z=p.z-h.z,l=Math.hypot(x,z);e.t+=dt;
    s.x=(h.x+p.x)/2;s.z=(h.z+p.z)/2;if(p.run||demons.some(d=>d.mad&&!d.dead&&!d.stun)){stop();return}
    if(e.ph==='go'){const q=Math.hypot(e.q.x-h.x,e.q.z-h.z);if(q<e.best-.02){e.best=q;e.stuck=0}else e.stuck+=dt;if(q<.12||e.stuck>.45&&l<2.1)open();else if(e.stuck>.6||e.t>9){/* something is in between: they can talk across a fence, too */if(l<3.4)open();else{stop();say('Go a little closer to talk.')}}return}
    yaw=turn(yaw,face(x,z),1-Math.exp(-9*dt));
    const w=e.n<e.text.length&&(e.rest-=dt)<=0;s.speaks+=((w?1:0)-s.speaks)*(1-Math.exp(-10*dt));if(w){const c=e.text[Math.floor(e.n)];e.n=Math.min(e.text.length,e.n+dt*(/[.!?…]/.test(c)?9:/,/.test(c)?16:46));write()}
    else if(e.n>=e.text.length&&e.pick){e.o+=dt;if(!e.grown&&e.o>.14){e.grown=true;answers();fit()}if(e.grown)[...pick.children].forEach((o,i)=>{if(e.o>.48+i*.1)o.classList.add('in')})}
    if(e.w!==innerWidth)fit(true);
    const[u]=onScreen(p.x,p.o.tall*.6,p.z),r=box.getBoundingClientRect();if(r.width)box.style.setProperty('--at',lim((u-r.left)/r.width*100,14,86)+'%')}
  box.addEventListener('click',next);
  /* a finger next to the paper. Only a tap leaves, so nobody is gone because of a thumb that is still looking for its stick. A tap on whoever is talking, or just past the edge of the paper, goes on like one on the paper */
  let down=null;const on_=(x,y)=>{const r=paper.getBoundingClientRect();return x>r.left-14&&x<r.right+14&&y>r.top-24||tapOn(e.p.o,x,y)<1e9};
  gEl.addEventListener('pointerdown',v=>{down=talks()?{id:v.pointerId,x:v.clientX,y:v.clientY,t:when(v)}:null});
  gEl.addEventListener('pointermove',v=>{if(down&&down.id===v.pointerId&&Math.hypot(v.clientX-down.x,v.clientY-down.y)>16)down=null});gEl.addEventListener('pointercancel',()=>{down=null});
  gEl.addEventListener('pointerup',v=>{const q=down;if(!q||q.id!==v.pointerId)return;down=null;if(!talks()||when(v)-q.t>500)return;if(on_(q.x,q.y))next();else leave()});
  addEventListener('keydown',v=>{if(!talks()||v.repeat)return;if(v.code==='Escape')leave();else if((v.code==='Space'||v.code==='Enter')&&!(v.target.closest&&v.target.closest('button')))next()});
  /* a small bubble over somebody who has something on their mind, with a picture of what it is about */
  const PIC={
    /* something came after them */
    smoke(c){c.translate(-12.6,-12.6);c.scale(1.05,1.05);c.fillStyle='#5f43a8';c.strokeStyle='#3a2350';c.lineWidth=1.6;const p=new Path2D('M2.500 17c0 2.900 2.300 5 5.300 5 4 0 5.900-2.300 7.500-5 1.300-2.200 2.700-3.500 5.700-3.400-1.300-1.500-3.300-1.900-5.400-1 2.700-1.900 2.600-5 6-7-3.900-.6-6.700 1.200-8.300 4.100C13.600 7 13.200 4.400 15.700 2c-4.600.7-6.800 3.800-7.300 7.300C7.900 12.900 2.500 12.700 2.500 17Z');c.fill(p);c.stroke(p)},
    /* they'd like a word with her */
    talk(c){c.fillStyle='#5d3a5c';for(const x of[-7,0,7]){c.beginPath();c.arc(x,0,2.500,0,6.3);c.fill()}},
    /* they want to hear how it went */
    ask(c){c.font='700 25px Almendra,serif';c.textAlign='center';c.textBaseline='middle';c.fillStyle='#5d3a5c';c.fillText('?',0,1.5)},
    web(c){c.lineWidth=1.500;c.strokeStyle='#5d3a5c';for(let i=0;i<4;i++){const a=i*.785+.2;c.beginPath();c.moveTo(Math.cos(a)*10.5,Math.sin(a)*10.5);c.lineTo(-Math.cos(a)*10.5,-Math.sin(a)*10.5);c.stroke()}c.lineWidth=1.4;for(const r of[4.6,8.7]){c.beginPath();for(let i=0;i<=8;i++){const a=i*.785+.2,b=a-.39;if(i)c.quadraticCurveTo(Math.cos(b)*r*.74,Math.sin(b)*r*.74,Math.cos(a)*r,Math.sin(a)*r);else c.moveTo(Math.cos(a)*r,Math.sin(a)*r)}c.stroke()}},
    silk(c){c.translate(-1.5,-.5);c.fillStyle='#cbbaf7';c.strokeStyle='#5d3a5c';c.lineWidth=1.9;c.beginPath();c.moveTo(6,6);c.quadraticCurveTo(10,9.5,13,5.500);c.stroke();c.beginPath();c.arc(0,0,8.6,0,6.3);c.fill();c.save();c.clip();c.lineWidth=1.5;for(const[x,y,r]of[[-9,-7,9],[-9,-7,12.5],[-9,-7,16],[11,-5,8],[11,-5,11.5]]){c.beginPath();c.arc(x,y,r,0,6.3);c.stroke()}c.restore();c.beginPath();c.arc(0,0,8.6,0,6.3);c.stroke()}};
  function draw(dt){if(s.k>.4)return;for(const p of TOWN.folk){const k=TUTOR.says(p)?null:LINES.about(p);if(!k||!p.o||!p.o.g.visible||p.run&&p.run.own)continue;const q=Math.hypot(p.x-P.position.x,p.z-P.position.z);if(q>16)continue;const[x,y0]=onScreen(p.x,p.o.tall+.34,p.z),y=y0-12+Math.sin(now2*2.6)*2.2;
    ctx.save();ctx.translate(x,y);ctx.globalAlpha=1-s.k*2.5;ctx.lineJoin='round';const g=()=>{ctx.beginPath();ctx.ellipse(0,-4,18,15.500,0,0,6.3);ctx.moveTo(6,8.500);ctx.lineTo(-1.500,18);ctx.lineTo(-5,9);ctx.closePath()};g();ctx.lineWidth=5;ctx.strokeStyle=INK;ctx.stroke();g();ctx.fillStyle='#fff4d8';ctx.fill();ctx.translate(0,-4);PIC[k](ctx);ctx.restore()}}
  return{s,NAME,ask,stop,leave,last,enough,steer,step,next,draw,on:()=>!!e,talks,with:p=>!!e&&e.p===p,/* the last talk with them is over, and she knows everything they had to say */heard:p=>out_===p,/* she left in the middle of it */cut:p=>left.has(p),/* something new to tell her, from the start */forget(p){left.delete(p);if(out_===p)out_=null},get partner(){return e&&e.p}}})();
