# rolling out of the way: easier to do. What a flick is, see flick.js. It counts as soon as the thumb does it, in a fight also without letting go, and one that comes a moment too early isn't lost
# ---- how fast it has to be. An older saved one is dropped once, after that the slider is remembered as before
r("sprint:6,flick:1.3,dodge:3.2,","sprint:6,flick:.6,dodge:3.2,")
r("Object.assign(T,o)}catch(e){}T.pop60=T.rest23=T.cool=1;","if(!o.easy)delete o.flick;Object.assign(T,o)}catch(e){}T.pop60=T.rest23=T.cool=T.easy=1;")
r("['flick','Flick speed needed to dodge',.5,3,.1,'px/ms']","['flick','Flick speed needed to dodge',.1,1.5,.1,'px/ms']")
# ---- where the thumb has been
r("samples:[],rip:0}","samples:[],/* the last flick that didn't wait for the thumb to let go, until when everything belongs to it, and how many ms a picture takes */did:null,spent:0,f:17,rip:0}")
r("}keepPace(now-last);const dt=","}keepPace(now-last);pad.f+=(Math.min(now-last,90)-pad.f)*.15;const dt=")
r("""  pad.samples.push([t,x,y]);
  while(pad.samples.length&&t-pad.samples[0][0]>160)pad.samples.shift();
""","  track(x,y,t);\n")
r("const gEl=$('game');\ngEl.addEventListener('pointerdown'",open(ROOT+'/page/flick.js').read()+"const gEl=$('game');\ngEl.addEventListener('pointerdown'")
r("pad.mode='walk';pad.ten=0;pad.samples=[];pad.from=[when(e),e.clientX,e.clientY];","pad.mode='walk';pad.ten=0;pad.samples=[];pad.spent=0;pad.did=null;pad.from=[when(e),e.clientX,e.clientY];")
# ---- the thumb is still down
r("gEl.addEventListener('pointermove',e=>{if(e.pointerId===pad.id)feed(e.clientX,e.clientY,when(e))});","gEl.addEventListener('pointermove',e=>{if(e.pointerId!==pad.id)return;const t=when(e);between(e);feed(e.clientX,e.clientY,t);if(hunted()){const f=jerked(t);if(f)startDodge(f.x,f.y)}});")
# ---- it lets go. If the phone takes it away there's no telling where it was
cut("  feed(e.clientX,e.clientY,when(e));\n  const s=pad.samples,last=s[s.length-1]","  const[t0,x0,y0]=pad.from||[0,0,0],short=","""  const t=when(e);if(e.type==='pointerup')feed(e.clientX,e.clientY,t);
  const f=flung(t,hunted());if(f)startDodge(f.x,f.y);
""")
# ---- a moment too early: she's still rolling, or stumbling. It comes as soon as she can
r("function startDodge(sx,sy,facing){\n  if(dg||cool>0||me.down||","/* a flick that came a moment too early, and until when it counts */\nlet soonRoll=null;\nfunction startDodge(sx,sy,facing){\n  if(me.down||")
r("const weak=st.v<=0;if(stag.t>0||weak&&!(T.wroll>0)){stag.no();return}\n","const weak=st.v<=0,s=stag.t>0;if(s||weak&&!(T.wroll>0))stag.no();if(weak&&!(T.wroll>0))return;if(dg||cool>0||s){soonRoll=[sx,sy,facing,now2+(s?.6:.5)];return}soonRoll=null;\n")
r("  cool=Math.max(0,cool-dt);\n","  cool=Math.max(0,cool-dt);if(soonRoll&&!dg&&cool<=0&&stag.t<=0){const q=soonRoll;soonRoll=null;if(now2<q[3])startDodge(q[0],q[1],q[2])}\n")
