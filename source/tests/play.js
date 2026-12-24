// steers the witch with the thumbstick, from point to point. Points are the room's or the world's own x and z
window.PLAY={log:[],
 steer(tx,tz,fast){const p=G.P.position,dx=tx-p.x,dz=tz-p.z,q=Math.hypot(dx,dz)||1,ix=(dx-dz)/q*.70711,iy=(dx+dz)/q*.70711,R=G.T.R;G.pad.id=1;G.pad.mode=fast?'sprint':'walk';const k=fast?1.6:1;G.pad.x=ix*R*k;G.pad.y=iy*R*k;return q},
 stop(){G.pad.id=null;G.pad.x=G.pad.y=0;G.pad.mode='walk'},
 // walk to each point; gives up on one after max seconds. Returns what happened
 go(pts,{fast=false,max=12,near=.18,watch=null}={}){const out=[];for(const[x,z]of pts){let t=0,ok=false,room=G.room;while(t<max){const q=PLAY.steer(x,z,fast);if(q<near){ok=true;break}G.run(1);t+=1/60;if(watch)watch(t);if(G.room!==room){ok='door';break}if(G.climb){let k=0;while(G.climb&&k++<300)G.run(1);ok='ladder';break}}
   out.push([x,z,ok,+t.toFixed(1),G.P.position.toArray().map(v=>+v.toFixed(2)).join()]);if(ok==='door'||ok==='ladder')break}PLAY.stop();return out}};
