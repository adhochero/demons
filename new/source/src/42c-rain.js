/* ================= rain =================
   Only over one place, and only while the story wants it: thin lines that fall around her, small splashes where they land, and steam where the ground is still hot.
   RAIN.over(x, z, how far, hot places) starts it, RAIN.stop() lets it pass. k: how much of it there is where she is right now */
const RAIN=(()=>{const N=150,W=17,H=10;let m=null,at=null,k=0,drip=0,lit=false;
  function make(){const p=new Float32Array(N*6),q=new Float32Array(N*2);for(let i=0;i<N;i++){const x=Math.random()*W,y=Math.random()*H,z=Math.random()*W;for(let j=0;j<2;j++){p.set([x,y,z],(i*2+j)*3);q[i*2+j]=j}}
    const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(p,3));g.setAttribute('e',new THREE.BufferAttribute(q,1));
    m=new THREE.LineSegments(g,new THREE.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{t:{value:0},k:{value:0},o:{value:new THREE.Vector3()}},
      /* the lines stay where they are in the world, whoever walks through them */
      vertexShader:'attribute float e;uniform float t;uniform vec3 o;varying float a;void main(){vec3 p=position;p.x=o.x+mod(p.x-o.x,17.)-8.5;p.z=o.z+mod(p.z-o.z,17.)-8.5;p.y=o.y+mod(p.y-t*9.,10.);p.y+=e*.46;p.x+=e*.05;a=(.35+.65*e)*smoothstep(0.,.5,p.y-o.y);gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}',
      fragmentShader:'uniform float k;varying float a;void main(){gl_FragColor=vec4(.86,.91,1.,a*k*.80);}'}));m.frustumCulled=false;m.renderOrder=8;scene.add(m)}
  function step(dt){const p=P.position,d=at&&!room?Math.hypot(at.x-p.x,at.z-p.z):1e9,to=at&&!at.end?Math.max(0,Math.min(1,(at.R+9-d)/9)):0;k+=Math.max(-dt*.42,Math.min(dt*.55,to-k));if(k<=.001){k=0;if(m)m.visible=false;if(at&&at.end)at=null;if(lit){lit=false;if(!DAY.hour&&!DAY.dusk&&!DAY.night)EVE.to(0,0,.5)}return}
    if(!m)make();m.visible=true;const u=m.material.uniforms,c=SCENE.on?SCENE.s:p;u.t.value=now2;u.k.value=k;u.o.value.set(c.x,ground(p.x,p.z)-.1,c.z);SND.loop('rain',k*.9,0,1,.8);
    /* it gets a bit darker under it */if(DAY.day){lit=true;EVE.to(.30*k,1,.4)}
    drip-=dt*k*34;while(drip<0){drip++;const a=dice()*6.283,r=Math.sqrt(dice())*7.5,x=c.x+Math.sin(a)*r,z=c.z+Math.cos(a)*r;art.spark(x,ground(x,z)+.05,z,0xe6eefa,1,.7,.032)}
    for(const h of at&&at.hot||[])if(dice()<dt*3.2*k&&Math.hypot(h[0]-p.x,h[1]-p.z)<15){const a=dice()*6.283,r=Math.sqrt(dice())*h[2];puff(h[0]+Math.sin(a)*r,h[1]+Math.cos(a)*r,(dice()-.5)*.3,(dice()-.5)*.3)}}
  return{step,over(x,z,R=26,hot=[]){at={x,z,R,hot}},stop(){if(at)at.end=true},off(){at=null},get k(){return k},get on(){return!!at&&!at.end}}})();

