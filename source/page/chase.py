# How a devil goes after her, and what happens when it gives up. Runs last
# ---- it turns back when the fight has moved too far from its home, or when she has run off. It used to be as good as new right away, even with her next to it. Now it stays hurt for as long as she's around, and gets better once she has been gone for a while
r("{d.mad=false;if(d.whole){d.max=d.whole;d.whole=d.many=0}d.hp=d.max;d.rage=0;d.run=null;","{d.mad=false;d.sore=5;if(d.whole){d.hp*=d.whole/d.max;d.max=d.whole;d.whole=d.many=0}d.run=null;")
r("    if(d.mad&&!me.down){\n      if(gap>LEASH+3||","    if(!d.mad&&d.hp<d.max&&(gap>14||me.down>0)&&(d.sore=(d.sore||0)-dt)<0){d.hp=Math.min(d.max,d.hp+d.max*.2*dt);if(d.rage&&d.hp>d.max*T.rage)d.rage=0}\n    if(d.mad&&!me.down){\n      if(gap>LEASH+3||")
# ---- a rock or a tree in between: it walks around it instead of running on the spot. Only then, everything else about a fight stays as it is
r("""        const a=toMe(d);d.yaw=turn(d.yaw,a,1-Math.exp(-7*q));
        let v=gap>d.k.near+.3?1:(d.k.keep&&gap<d.k.near-1.5?-.8:0);""","""        let v=gap>d.k.near+.3?1:(d.k.keep&&gap<d.k.near-1.5?-.8:0);
        const past=v>0?detour(d,p,q):null,a=past===null?toMe(d):past;d.yaw=turn(d.yaw,a,1-Math.exp(-7*q));""")
r("side=top?Math.max(-top,Math.min(top,d.sx*Math.cos(a)-d.sz*Math.sin(a))):0;\n        if(top)v*=1-.4*Math.abs(side)/top;","side=top&&past===null?Math.max(-top,Math.min(top,d.sx*Math.cos(a)-d.sz*Math.sin(a))):0;\n        if(top)v*=1-.4*Math.abs(side)/top;")
r("function reset(d){d.hp=d.max=tough(d);","""/* on its way to her. Every .4 s it looks how far that has got it. Next to nothing, and something solid right in front of it: then it takes the short way around, corner by corner. Is it too wide for that it tries one side, then the other. null: straight at her */
function detour(d,p,q){const h=P.position,o=d.past||(d.past={t:.4,x:p.x,z:p.z,at:now2,way:null,side:1,left:0,hx:0,hz:0});
  /* an attack in between, and it's somewhere else now */if(now2-o.at>.3){o.t=.4;o.x=p.x;o.z=p.z;if(o.way){const l=TRAIL.around(p.x,p.z,h.x,h.z);o.way=l&&l.length?l:null;o.hx=h.x;o.hz=h.z}}o.at=now2;
  if(o.way&&((o.left-=q)<=0||Math.hypot(o.hx-h.x,o.hz-h.z)>3.5))o.way=null;
  if((o.t-=q)<=0){const l=Math.hypot(p.x-o.x,p.z-o.z);o.t=.4;o.x=p.x;o.z=p.z;
    if(l<d.k.spd*.1){const a=toMe(d),t={x:p.x+Math.sin(a)*.3,y:p.y,z:p.z+Math.cos(a)*.3},x=t.x,z=t.z;solid(t,d.r);
      if(o.way||Math.hypot(t.x-x,t.z-z)>.1){o.way=!o.way&&TRAIL.around(p.x,p.z,h.x,h.z)||[];o.left=o.way.length?6:.6;o.side*=-1;o.hx=h.x;o.hz=h.z}}}
  while(o.way&&o.way.length){const[x,z]=o.way[0];if(Math.hypot(x-p.x,z-p.z)>.5)return Math.atan2(x-p.x,z-p.z);o.way.shift();if(!o.way.length)o.way=null}
  if(o.way)return toMe(d)+1.25*o.side;
  return null}
function reset(d){d.past=null;d.hp=d.max=tough(d);""")
