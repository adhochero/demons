/* ================= the camera comes down to her =================
   In the wardrobe, on the home screen, and while somebody makes a new character. It looks at her from close by and from almost as low as she is, so you see her and not her hat.
   at: where her feet are, yaw: from which side, pitch: from how high up, tall and wide: how many metres have to fit, mid: how high the middle of that is, open: what's between her and the camera goes away, near: nothing in the way right in front of the camera, like the leaves of a tree, free: the part of the screen that nothing lies over, left, top, right, bottom, in pixels.
   k: how far the camera has come over from where it usually is */
const VIEW={k:0,on:false,q:null,s:1.5,fov:0,p:new THREE.Vector3(),r:new THREE.Vector3(),u:new THREE.Vector3(),d:new THREE.Vector3(),m:new THREE.Matrix4(),o:new THREE.Quaternion(),/* where on the screen she is, and how big: it changes softly */f:null,
  /* now: without the way over there */
  to(q,now){VIEW.q=q;VIEW.on=true;VIEW.f=null;if(now)VIEW.k=1},free(now){VIEW.on=false;if(now)VIEW.k=0},
  step(dt){VIEW.k=Math.max(0,Math.min(1,VIEW.k+(VIEW.on?dt:-dt)*VIEW.s));const q=VIEW.q;if(!q||!VIEW.k)return;if(VIEW.on||!VIEW.f){const w=[...q.free(),q.tall,q.mid===undefined?.95:q.mid],f=VIEW.f,e=1-Math.exp(-11*dt);VIEW.f=f?f.map((v,i)=>v+(w[i]-v)*e):w}},
  apply(){const q=VIEW.q;if(!VIEW.k||!q){if(VIEW.fov){cam.fov=VIEW.fov;VIEW.fov=0;cam.near=2;coven.gone.y=hero.skin.uniforms.uAir.value=0;cam.updateProjectionMatrix()}return}
    if(!VIEW.fov)VIEW.fov=cam.fov;const e=VIEW.k*VIEW.k*(3-2*VIEW.k),[x0,y0,x1,y1,tall,mid]=VIEW.f||[...q.free(),q.tall,q.mid===undefined?.95:q.mid],W=innerWidth,H=innerHeight,F_=q.fov||24,m=Math.min((y1-y0)/tall,(x1-x0)/(q.wide||1.5)),D=H/2/Math.tan(F_*Math.PI/360)/m,y=q.yaw,p=q.pitch||.14,{d,r,u}=VIEW;
    d.set(Math.sin(y)*Math.cos(p),Math.sin(p),Math.cos(y)*Math.cos(p));r.set(Math.cos(y),0,-Math.sin(y));u.crossVectors(d,r);
    const a=q.at,P_=VIEW.p.set(a.x,a.y+mid,a.z).addScaledVector(r,(W/2-(x0+x1)/2)/m).addScaledVector(u,((y0+y1)/2-H/2)/m);
    VIEW.m.lookAt(d,VIEW.r.set(0,0,0),VIEW.u.set(0,1,0));VIEW.o.setFromRotationMatrix(VIEW.m);
    cam.position.lerp(P_.addScaledVector(d,D),e);cam.quaternion.slerp(VIEW.o,e);if(q.open){coven.gone.set(a.y,e);hero.skin.uniforms.uAir.value=e*q.open}/* as far as the ground starts at the bottom of the picture */if(q.near)cam.near=Math.max(2,.8*(D*Math.sin(p)+mid)/Math.tan(p+F_*Math.PI/360));cam.fov=VIEW.fov+(F_-VIEW.fov)*e;cam.updateProjectionMatrix()}};
