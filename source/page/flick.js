/* ================= a flick =================
   What counts is the fastest moment of it, not how fast the thumb was on average. So a short flick is one, too, and so is one where the thumb rests for a moment before it lets go.
   Rather one too many than one too few: a roll she didn't mean costs a bit of stamina, one that doesn't come costs health. T.flick is how fast it has to be in a fight, in px per ms */
/* where the thumb has been: [when, x, y], oldest first. No news for longer than a picture takes: until just now it was where it was before. On a slow phone that is half of the flick */
function track(x,y,t){const s=pad.samples,l=s[s.length-1],g=Math.max(pad.f,17);if(l&&t<l[0])return;if(l&&t-l[0]>g*1.6)s.push([t-g,l[1],l[2]]);s.push([t,x,y]);while(t-s[0][0]>800)s.shift()}
/* some phones also tell where it was between two pictures */
function between(e){const c=e.getCoalescedEvents?e.getCoalescedEvents():[],n=c.length-1;if(n>0&&Math.hypot(c[n].clientX-e.clientX,c[n].clientY-e.clientY)<1)for(let i=0;i<n;i++)track(c[i].clientX,c[i].clientY,when(c[i]))}
/* the fastest one that ended in that time: which way it went, how fast at its fastest, how far (px), and when and where it began */
function flickIn(since,till){
  const a=pad.samples;let v=0,I=0,J=0;
  for(let j=a.length-1;j>0&&a[j][0]>=since;j--)if(a[j][0]<=till)for(let i=j-1;i>=0;i--){const t=a[j][0]-a[i][0];if(t<20&&i)continue;const q=Math.hypot(a[j][1]-a[i][1],a[j][2]-a[i][2])/Math.max(t,16);if(q>v){v=q;I=i;J=j}if(t>50)break}
  if(!v)return null;
  /* all of it: as long as it goes the same way and isn't much slower */
  const x=a[J][1]-a[I][1],y=a[J][2]-a[I][2],l=Math.hypot(x,y),on=(p,q)=>((q[1]-p[1])*x+(q[2]-p[2])*y)/l>v*.25*Math.max(q[0]-p[0],1);
  while(I>0&&on(a[I-1],a[I]))I--;while(J<a.length-1&&on(a[J],a[J+1]))J++;
  const dx=a[J][1]-a[I][1],dy=a[J][2]-a[I][2],d=Math.hypot(dx,dy)||1;return{x:dx/d,y:dy/d,v,d,from:a[I][0],at:a[I]}}
/* out and straight back again: it's the way out that was meant. Not if it goes well past where it came from, or if the way back is a lot faster: then she had only been walking there */
function meant(f){const o=flickIn(f.from-320,f.from);return o&&o.d>=18&&o.v>=Math.max(T.flick*.8,f.v*.75)&&o.x*f.x+o.y*f.y<-.7&&f.d<o.d*1.3+12?o:f}
/* one flick is one roll: whatever the thumb begins in the next quarter of a second belongs to it, and coming back to where it was isn't another one */
function used(f,t){const o=pad.did;if(f.from<pad.spent)return true;if(!o||t>pad.spent+350)return false;const p=pad.samples[pad.samples.length-1];return f.x*o.x+f.y*o.y<-.5&&(p[1]-o.at[1])*o.x+(p[2]-o.at[2])*o.y>-14}
/* something is after her. The lesson counts, too */
const hunted=()=>DUEL.on||DUEL.left>0||TUTOR.slow;
/* it ends in the middle: that is also how to stop walking */
const stops=()=>Math.hypot(pad.x,pad.y)<T.R*.35;
/* the thumb lets go. A flick that has just ended may be a gentle one. If the thumb has rested since, it has to have been a bit clearer.
   When nothing is after her it takes a little more */
function flung(t,duel){
  const v=T.flick*(duel?1:1.25),ok=(f,v,w)=>{if(!f||f.v<v||f.d<18||used(f,t))return null;const o=meant(f);return o===f&&f.v<w&&stops()||used(o,t)?null:o};
  return ok(flickIn(t-90,t),v,duel?0:v*2)||ok(flickIn(t-260,t),v*1.4,1e9)}
/* the thumb stays down: in a fight a hard one counts right away, unless it's on its way to the middle. Pulling straight out is also how she starts to sprint, so that has to be harder still. Out and back counts anyway.
   With fewer pictures a second the fastest moment falls between two of them more often, so there it takes less */
function jerked(t){
  const f=flickIn(t-1,t);if(!f||f.d<40||used(f,t))return null;
  const o=meant(f),d=Math.hypot(pad.x,pad.y),to=pad.x*f.x+pad.y*f.y,k=T.flick*Math.max(.7,1-Math.max(0,pad.f-17)*.005);if(o===f?to<T.R*.2&&Math.abs(pad.x*f.y-pad.y*f.x)<T.R*.6||f.v<k*(d>T.R&&to>d*.8?3.4:2.8):used(o,t)||o.v<k*1.6)return null;
  pad.spent=t+250;pad.did=o;return o}
