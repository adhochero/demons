/* ================= a flick =================
   The thumb lets go while it's still going fast, or has only just stopped. Not how fast it was on average, only its fastest moment counts.
   T.flick: how fast that has to be if all of it takes a tenth of a second, in px per ms. A shorter, snappier one may be slower, a longer one has to be faster: that's how a quick push forward stays a push.
   T.far: how far it has to go, in px. A thumb never just leaves, the spot it touches slips a few mm while it lifts, and that is fast as well */
/* where the thumb has been: [when, x, y], oldest first. No news for longer than a picture takes: until just now it was where it was before. On a slow phone that is half of the flick */
function track(x,y,t){const s=pad.samples,l=s[s.length-1],g=Math.max(pad.f,17);if(l&&t<l[0])return;if(l&&t-l[0]>g*1.6)s.push([t-g,l[1],l[2]]);s.push([t,x,y]);while(t-s[0][0]>800)s.shift()}
/* some phones also tell where it was between two pictures */
function between(e){const c=e.getCoalescedEvents?e.getCoalescedEvents():[],n=c.length-1;if(n>0&&Math.hypot(c[n].clientX-e.clientX,c[n].clientY-e.clientY)<1)for(let i=0;i<n;i++)track(c[i].clientX,c[i].clientY,when(c[i]))}
/* the fastest move that ended in that time: which way it went, how fast at its fastest, how far, how long, and when and where it began */
function flickIn(since,till){
  const a=pad.samples;let v=0,I=0,J=0;
  for(let j=a.length-1;j>0&&a[j][0]>=since;j--)if(a[j][0]<=till)for(let i=j-1;i>=0;i--){const t=a[j][0]-a[i][0];if(t<20&&i)continue;const q=Math.hypot(a[j][1]-a[i][1],a[j][2]-a[i][2])/Math.max(t,16);if(q>v){v=q;I=i;J=j}if(t>50)break}
  if(!v)return null;
  /* all of it: as long as it goes the same way and isn't much slower */
  const x=a[J][1]-a[I][1],y=a[J][2]-a[I][2],l=Math.hypot(x,y),on=(p,q)=>((q[1]-p[1])*x+(q[2]-p[2])*y)/l>v*.25*Math.max(q[0]-p[0],1);
  while(I>0&&on(a[I-1],a[I]))I--;while(J<a.length-1&&on(a[J],a[J+1]))J++;
  const dx=a[J][1]-a[I][1],dy=a[J][2]-a[I][2],d=Math.hypot(dx,dy)||1;return{x:dx/d,y:dy/d,v,d,long:a[J][0]-a[I][0],from:a[I][0],at:a[I]}}
/* out and straight back again: it's the way out that was meant. Not if it goes well past where it came from, or if the way back is a lot faster: then she had only been walking there */
function meant(f){const o=flickIn(f.from-320,f.from);return o&&o.d>f.d*.7&&o.v>f.v*.75&&o.x*f.x+o.y*f.y<-.7&&f.d<o.d*1.3+12?o:f}
/* something is after her. The lesson counts, too */
const hunted=()=>DUEL.on||DUEL.left>0||TUTOR.slow;
/* the thumb has let go: was that one? It takes a bit more when nothing is after her, when she was walking that way anyway, and when it ends in the middle, because sliding back there is how you stop */
function flung(t){
  const f=flickIn(t-90,t);if(!f)return null;
  const o=meant(f),duel=hunted(),fine=(q,v,d)=>q.v>=v*T.flick*Math.min(1.8,Math.max(.8,q.long/100))&&q.d>=d*T.far;
  if(o!==f)return duel&&fine(f,1,1)&&fine(o,1,1)?o:null;
  const on=(f.at[1]-cx)*f.x+(f.at[2]-cy)*f.y>T.R*.4,stops=Math.hypot(pad.x,pad.y)<T.R*.35;
  return fine(f,(duel?1:1.25)*(on?1.1:1)*(stops?1.2:1),(duel?1:1.25)*(on?1.15:1))?f:null}
