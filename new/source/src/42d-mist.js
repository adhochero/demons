/* ================= fog =================
   Two thin layers right above the ground that drift past each other. MIST.over(x, z, R): it comes up there, MIST.off(): it goes away again. It's thinner where she walks */
const MIST=(()=>{let g=null,k=0,to=0,c=null;const U={t:{value:0},k:{value:0},c:{value:new THREE.Vector3()},p:{value:new THREE.Vector2()}};
  function make(){g=new THREE.Group();const geo=new THREE.PlaneGeometry(2,2);geo.rotateX(-Math.PI/2);
    for(let i=0;i<2;i++){const m=new THREE.Mesh(geo,new THREE.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{...U,i:{value:i}},vertexShader:'varying vec2 q;void main(){vec4 w=modelMatrix*vec4(position,1.);q=w.xz;gl_Position=projectionMatrix*viewMatrix*w;}',
      fragmentShader:`precision mediump float;varying vec2 q;uniform float t,k,i;uniform vec3 c;uniform vec2 p;
        float h(vec2 a){a=fract(a*vec2(.1031,.1130));a+=dot(a,a.yx+33.33);return fract((a.x+a.y)*a.x*7.);}
        float n(vec2 a){vec2 e=floor(a),f=fract(a);f=f*f*(3.-2.*f);return mix(mix(h(e),h(e+vec2(1,0)),f.x),mix(h(e+vec2(0,1)),h(e+vec2(1,1)),f.x),f.y);}
        void main(){vec2 d=q-c.xy;float r=1.-smoothstep(.45,1.,length(d)/c.z);if(r<.01)discard;vec2 w=vec2(t*(.34+.22*i),t*(.10-.26*i));float v=n(q*.16+w*.5+i*17.)*.62+n(q*.41-w*.6+i*5.)*.38;
          float a=smoothstep(.34,.80,v)*r*k*(.58-.16*i)*(1.-.55*exp(-dot(q-p,q-p)/5.));gl_FragColor=vec4(mix(vec3(.44,.42,.66),vec3(.70,.68,.88),v),a);}`}));m.renderOrder=5+i;m.frustumCulled=false;g.add(m)}scene.add(g)}
  function step(dt){if(!c&&!k)return;k+=((c&&!room?to:0)-k)*(1-Math.exp(-(room?9:.8)*dt));if(k<.01&&(!c||room))k=0;if(!g)make();g.visible=k>0;if(!k){if(!c&&g)g.visible=false;return}
    U.t.value+=dt;U.k.value=k;U.p.value.set(P.position.x,P.position.z)}
  return{step,over(x,z,R,a=1){c=[x,z,R];to=a;if(!g)make();U.c.value.set(x,z,R);const y=ground(x,z);g.children.forEach((m,i)=>{m.position.set(x,y+.34+i*.42,z);m.scale.setScalar(R)})},off(){c=null},get on(){return!!c}}})();
