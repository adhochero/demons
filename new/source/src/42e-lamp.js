/* ================= his lantern =================
   Once the gravedigger has given it to her she carries it at night, in her left hand, until it hangs next to her door again. It makes more light than she does by herself.
   k: how much of it is there */
const LAMP=(()=>{let g=null,pv=null,k=0,a=0,v=0;
  const on=()=>TUTOR.tale.lamp&&!me.down&&!climb&&!TUTOR.tale.lies&&(room?NAVE.in&&NAVE.kind==='hut':!DAY.day);
  function make(){pv=new THREE.Group();g=STAGE().lantern();g.lit(1);g.position.y=-.50;g.scale.setScalar(.92);pv.position.set(0,-.455,.04);pv.add(g);hero.arms[0].add(pv)}
  function step(dt){const q=!!on();k+=((q?1:0)-k)*(1-Math.exp(-10*dt));if(!q&&k<.02)k=0;if(!k){if(pv)pv.visible=false;return}if(!pv)make();pv.visible=k>.3;
    /* it swings a bit when she walks */const m=Math.hypot(vel.x,vel.z);v+=(-a*58-v*3.4+Math.sin(now2*(4+m))*m*1.5)*dt;a=Math.max(-.5,Math.min(.5,a+v*dt));g.halo.material.opacity=(.50+.06*Math.sin(now2*11)+.04*Math.sin(now2*17.3))*(room?.7:1)}
  function pose(){if(!k||!pv)return;const q=hero.arms[0],u=hero.up;q.rotation.x+=(-.98-q.rotation.x)*k;q.rotation.y+=(0-q.rotation.y)*k;q.rotation.z+=(.20-q.rotation.z)*k;pv.rotation.set(-q.rotation.x-u.rotation.x+a,0,-q.rotation.z-u.rotation.z)}
  return{step,pose,get k(){return k},/* somewhere else shows it right now */drop(){k=0;if(pv)pv.visible=false}}})();
