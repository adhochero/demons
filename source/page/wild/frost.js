/* Frost: the cold slows a devil down. A snowflake of ice spreads on the ground under it, and now and then a flake comes off it.
   flake: the sign itself, only lines. The one on the wheel is the same */
const flake=(x,X,Y,R,forks=[.52])=>{for(let k=0;k<6;k++){const a=k*Math.PI/3,u=Math.sin(a),v=-Math.cos(a),at=(r,q)=>[X+(u*r-v*q)*R,Y+(v*r+u*q)*R];x.moveTo(X,Y);x.lineTo(...at(1,0));for(const f of forks)for(const s of[-1,1]){x.moveTo(...at(f,0));x.lineTo(...at(f+.34,s*.31))}}};
const COLD=(()=>{const all=[];let map=null;
  const ice=()=>{const n=128,c=document.createElement('canvas');c.width=c.height=n;const x=c.getContext('2d'),m=n/2,g=x.createRadialGradient(m,m,0,m,m,m);g.addColorStop(0,'rgba(190,236,255,.62)');g.addColorStop(.55,'rgba(170,226,252,.34)');g.addColorStop(1,'rgba(160,220,250,0)');x.fillStyle=g;x.fillRect(0,0,n,n);x.lineCap='round';for(const[w,s]of[[11,'rgba(118,200,238,.85)'],[5.5,'#f6fdff']]){x.lineWidth=w;x.strokeStyle=s;x.beginPath();flake(x,m,m,m*.86,[.24,.54]);x.stroke()}return new THREE.CanvasTexture(c)};
  return{
    on(d){d.cold=true;const p=d.g.position;art.spark(p.x,d.k.h*.55,p.z,0xffffff,7,2.6,.055);let q=all.find(q=>q.d===d);if(q){q.left=d.slow;return}
      q=all.find(q=>!q.d);if(!q){const m=new THREE.Mesh(new THREE.PlaneGeometry(1,1).rotateX(-Math.PI/2),new THREE.MeshBasicMaterial({map:map||(map=ice()),transparent:true,depthWrite:false}));m.rotation.y=.7854;m.renderOrder=2;scene.add(m);all.push(q={m})}q.d=d;q.left=d.slow;q.k=q.n=0},
    step(dt){for(const q of all){const d=q.d;if(!d)continue;q.left-=dt;const p=d.g.position,cold=d.cold&&q.left>0&&d.slow>0&&!d.stun&&!d.dead&&d.g.visible;q.k+=((cold?Math.min(1,q.left/.5):0)-q.k)*(1-Math.exp(-13*dt));
      if(!cold){d.cold=false;if(q.k<.03){q.m.visible=false;q.d=null;continue}}
      const s=(d.r+.56)*2*(.6+.4*q.k);q.m.visible=true;q.m.position.set(p.x,ground(p.x,p.z)+.05,p.z);q.m.scale.set(s,1,s);q.m.material.opacity=q.k*.74;
      if(cold&&(q.n-=dt)<0){q.n=.24;art.spark(p.x,p.y+d.k.h*.55,p.z,0xf2fbff,1,1.1,.04)}}},
    /* the ball leaves a few flakes behind */
    trail(s,dt){if((s.n=(s.n||0)-dt)<0){s.n=.045;const p=s.o.position;art.spark(p.x,p.y,p.z,0xeafaff,1,.5,.036)}}}})();
