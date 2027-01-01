/* ================= the candle in the church window =================
   He's awake all night, every night. So as soon as it gets dark there's light in the narrow window next to the church doors, and when somebody moves behind it you can see that from outside.
   out: he has blown it out, that lasts until the next evening. who: where he is behind the glass, -1 at its left edge, 1 at the right one. Beyond that nobody is there. to, v: where he goes, and how fast */
const CANDLE=(()=>{let m=null,halo=null,k=0,near=false;const s={far:false,out:false,who:3,to:3,v:1.4},U={k:{value:0},w:{value:3},t:{value:0}},at=(u,v)=>{const[x,z]=art.fromChurch(u,v);return{x,z}},P0=at(3.5,4.9);
  /* the same shape as the glass, right in front of it. The bars stay free */
  function make(){const w=.36,h=1.55,l=[[-w,0],[w,0],[w,h-w*.9]];for(let i=1;i<7;i++){const a=i/7*Math.PI;l.push([Math.cos(a)*w,h-w*.9+Math.sin(a)*w*.9])}l.push([-w,h-w*.9]);const p=[],ix=[];for(const[x,y]of l)p.push(x,y,0);for(let i=1;i<l.length-1;i++)ix.push(0,i,i+1);
    const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setIndex(ix);
    m=new THREE.Mesh(g,new THREE.ShaderMaterial({transparent:true,depthWrite:false,uniforms:U,vertexShader:'varying vec2 q;void main(){q=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader:`varying vec2 q;uniform float k,w,t;void main(){if(abs(q.x)<.034||abs(q.y-.743)<.034)discard;
        float f=.93+.05*sin(t*9.)+.03*sin(t*15.7),b=1.-clamp(length((q-vec2(-.13,.34))*vec2(1.,.62))/1.25,0.,1.);vec3 c=mix(vec3(.93,.47,.16),vec3(1.,.87,.52),b*f);
        /* somebody stands behind it: shoulders, a collar, a head */
        float x=q.x-w*.42,y=q.y,e=.018,a=1.-smoothstep(-e,e,length(vec2(x,(y-.98)*.92))-.185);a=max(a,1.-smoothstep(-e,e,length(vec2(x*.60,(y-.42)*.55))-.215));
        float r=1.-smoothstep(-e,e,length(vec2(x*.75,(y-.765)*1.9))-.145);c=mix(c,vec3(.20,.085,.075),max(a,0.)*.90);c=mix(c,vec3(.50,.27,.16),r*.75);
        gl_FragColor=vec4(c,k);}`}));
    const a=at(4.5,4.9),b=at(3.5,5.9);m.rotation.y=Math.atan2(b.x-P0.x,b.z-P0.z);const o=at(3.5,5.013);m.position.set(o.x,art.lift(o.x,o.z)+.95,o.z);m.renderOrder=2;scene.add(m);
    const q=at(3.5,5.3);halo=STAGE().halo(scene,q.x,m.position.y+.75,q.z,2.6,.0);const i=STAGE().mine.indexOf(halo);if(i>=0)STAGE().mine.splice(i,1)}
  function step(dt){near=!room&&(/* the camera is there, but she isn't */s.far||Math.hypot(P0.x-P.position.x,P0.z-P.position.z)<46);if(DAY.day){s.out=false;s.who=s.to=3}
    const on=near&&!DAY.day&&!s.out&&!TUTOR.tale.nobody;k+=((on?1:0)-k)*(1-Math.exp(-(on?1.5:11)*dt));if(k<.004)k=0;if(!k){if(m)m.visible=halo.visible=false;if(EVE.church)EVE.church=null;return}
    if(!m)make();const d=s.to-s.who;s.who+=Math.sign(d)*Math.min(Math.abs(d),s.v*dt);U.w.value=s.who;U.t.value=now2;U.k.value=k*.97;m.visible=halo.visible=true;halo.material.opacity=.34*k;const g=at(3.5,6.2);EVE.church={x:g.x,z:g.z,R:3.6,k:.42*k}}
  return{s,step,at:P0,get k(){return k}}})();

