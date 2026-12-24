
/* ---------- inside the coven ---------- */
/* The room was modelled and lit beforehand: only what the camera can see is stored, each point with its finished color.
   x runs down to the right, z down to the left. Floors: LOW the way in, CEL the cellar, MID the main floor, BAL the dressing balcony, TOP the book gallery */
const coven=(()=>{
  const Q=JSON.parse($('coven-list').textContent),B=PACK('coven-data');$('coven-list').remove();
  const col=n=>{const[o,l,t]=Q.at[n],a=new Int32Array(l);if(t==='b')for(let i=0;i<l;i++)a[i]=B[o+i];else for(let i=0;i<l;i++)a[i]=B[o+i]|B[o+l+i]<<8;return a},home=new THREE.Group();home.visible=false;home.matrixAutoUpdate=false;scene.add(home);
  const LOW=-1.2,CEL=-2.05,MID=1.5,BAL=4.35,TOP=4.7;
  const X=col('x'),Y=col('y'),Z=col('z'),n=X.length,P=new Float32Array(n*3);{let a=0,b=0,c=0;const un=v=>v&1?-(v+1)/2:v/2;for(let i=0;i<n;i++){a+=un(X[i]);b+=un(Y[i]);c+=un(Z[i]);P[i*3]=a/1000-7;P[i*3+1]=b/1000-4;P[i*3+2]=c/1000-7}}
  const tones=(k,g)=>{const r=col(k+'r'),e=col(k+'g'),b=col(k+'b'),o=new Uint8Array(e.length*4);let R=0,G=0,H=0;for(let i=0;i<e.length;i++){G=G+e[i]&255;R=R+r[i]&255;H=H+b[i]&255;o[i*4]=G+R&255;o[i*4+1]=G;o[i*4+2]=G+H&255;o[i*4+3]=g?g[i]:0}return o};
  const C=tones('c',col('gl')),E=tones('e'),code=col('ix'),I=new Uint32Array(code.length);for(const[i,v]of Q.far)code[i]=v;for(let i=0,top=0;i<code.length;i++){I[i]=top-code[i];if(!code[i])top++}
  const at=new THREE.BufferAttribute(P,3),V={tNoise:U.tNoise,uRes:EDGE.uRes};
  const VS=`attribute vec4 tint;varying vec4 c;varying vec3 p;uniform vec2 uRes;void main(){c=tint;p=position;vec4 v=viewMatrix*vec4(position,1.);
#ifdef EDGE
  v.z-=.03;gl_Position=projectionMatrix*v;gl_Position.xy+=vec2(-.75,.62)*3.2/uRes*gl_Position.w;
#else
  gl_Position=projectionMatrix*v;
#endif
}`,FS=`varying vec4 c;varying vec3 p;uniform sampler2D tNoise;
void main(){
#ifdef EDGE
  gl_FragColor=vec4(c.rgb,1.);
#else
  /* the same brushwork as outside, laid on whichever way the surface faces */
  vec3 a=abs(normalize(cross(dFdx(p),dFdy(p))));vec2 q=a.y>.5?p.xz:a.x>a.z?p.zy:p.xy;float n=((texture2D(tNoise,q*.23).b-.5)*.26+(texture2D(tNoise,q*.11+.3).g-.5)*.16)*(1.-c.a);
  gl_FragColor=vec4(c.rgb*(1.+n*(SLOPE)),1.);
#endif
}`.replace('SLOPE','.60+c.rgb*(1.14-c.rgb*(3.12-c.rgb*1.42))');
  const G=new THREE.BufferGeometry();G.setAttribute('position',at);G.setAttribute('tint',new THREE.BufferAttribute(C,4,true));G.setIndex(new THREE.BufferAttribute(I,1));
  const L=new THREE.BufferGeometry();L.setAttribute('position',at);L.setAttribute('tint',new THREE.BufferAttribute(E,4,true));L.setIndex(new THREE.BufferAttribute(I.slice(0,Q.nte*3),1));
  const put=(g,m,o)=>{const q=new THREE.Mesh(g,m);q.frustumCulled=q.matrixAutoUpdate=false;q.renderOrder=o;home.add(q);return q};
  put(G,new THREE.ShaderMaterial({uniforms:V,vertexShader:VS,fragmentShader:FS,side:THREE.DoubleSide,extensions:{derivatives:true}}),0);put(L,new THREE.ShaderMaterial({uniforms:V,vertexShader:VS,fragmentShader:FS,side:THREE.DoubleSide,defines:{EDGE:1}}),2);
  /* leaves of the ivy and the potted plants */
  {const K=Q.cards,p=[],o=[],u=[],h=[],l=[],ix=[];K.forEach(([x,y,z,s,k,hr,hg,hb,lr,lg,lb,rot,rr],i)=>{const c=Math.cos(rot)*s*.5,d=Math.sin(rot)*s*.5,a=(k%2)*.5+.004,v=(k>>1)*.5+.004,w=clamp(.5+(rr-.5)*.55);for(const[e,f]of[[-1,-1],[1,-1],[1,1],[-1,1]]){p.push(x,y,z);o.push(e*c-f*d,e*d+f*c);u.push(a+(e+1)*.246,v+(f+1)*.246);h.push(hr/255,hg/255,hb/255,w);l.push(lr/255,lg/255,lb/255)}ix.push(i*4,i*4+1,i*4+2,i*4,i*4+2,i*4+3)});
    const g=new THREE.BufferGeometry(),A=(a,c)=>new THREE.BufferAttribute(new Float32Array(a),c);g.setAttribute('position',A(p,3));g.setAttribute('off',A(o,2));g.setAttribute('uv',A(u,2));g.setAttribute('hi',A(h,4));g.setAttribute('lo',A(l,3));g.setIndex(ix);
    put(g,new THREE.ShaderMaterial({uniforms:{tLeaf:U.tLeaf,uTime:U.uTime},side:THREE.DoubleSide,alphaToCoverage:true,extensions:{derivatives:true},vertexShader:'uniform float uTime;attribute vec2 off;attribute vec4 hi;attribute vec3 lo;varying vec2 q;varying vec4 h;varying vec3 l;void main(){q=uv;h=hi;l=lo;vec4 v=viewMatrix*vec4(position,1.);v.xy+=off+vec2(sin(uTime*.9+position.x*2.+position.y),0.)*.012;gl_Position=projectionMatrix*v;}',
      fragmentShader:'varying vec2 q;varying vec4 h;varying vec3 l;uniform sampler2D tLeaf;void main(){vec4 t=texture2D(tLeaf,q);float c=clamp((t.a-.5)/max(fwidth(t.a),.001)+.5,0.,1.);if(c<.05)discard;gl_FragColor=vec4(mix(l,h.rgb,clamp(h.a+(t.r-.86)*2.2,0.,1.)),c);}'}),0)}
  /* soft lights that hang in the air. live: how much one flickers or drifts about */
  const lights=(list,order)=>{const p=[],o=[],k=[],w=[],ix=[];list.forEach(([x,y,z,s,r,g,b,fl=0,dr=0],i)=>{const h=(x*7.3+z*3.1+y)%1;for(const[a,c]of[[-1,-1],[1,-1],[1,1],[-1,1]]){p.push(x,y,z);o.push(a*s,c*s);k.push(r,g,b);w.push(fl,dr,h)}ix.push(i*4,i*4+1,i*4+2,i*4,i*4+2,i*4+3)});const g=new THREE.BufferGeometry(),A=(a,c)=>new THREE.BufferAttribute(new Float32Array(a),c);g.setAttribute('position',A(p,3));g.setAttribute('off',A(o,2));g.setAttribute('k',A(k,3));g.setAttribute('live',A(w,3));g.setIndex(ix);
    put(g,new THREE.ShaderMaterial({uniforms:{uTime:U.uTime},transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,vertexShader:`uniform float uTime;attribute vec2 off;attribute vec3 k,live;varying vec3 c;varying vec2 q;void main(){float t=uTime+live.z*40.;c=k*(1.+live.x*(sin(t*7.)*.6+sin(t*13.3)*.4));vec3 p=position+live.y*vec3(sin(t*.31),sin(t*.23+2.)*1.3,cos(t*.27));c*=1.-step(.001,live.y)*.55*(.5+.5*sin(t*1.1));
q=off/max(length(off),.0001)*1.41421;vec4 v=viewMatrix*vec4(p,1.);v.xy+=off;v.z+=length(off)*.62;gl_Position=projectionMatrix*v;}`,fragmentShader:'varying vec3 c;varying vec2 q;void main(){float d=length(q),a=pow(max(0.,1.-d),2.2);gl_FragColor=vec4(c*a,1.);}'}),order)};
  const GC={w:[1.,.60,.24,.34,.05],s:[1.,.70,.38,.31,0],v:[.56,.18,.86,.30,.07],p:[.95,.55,1.,.22,.07],f:[1.,.42,.12,.42,.13],b:[.32,.46,1.,.26,.03]};
  lights(Q.glow.map(([x,y,z,s,k,c])=>{const q=GC[c];return[x,y,z,s,q[0]*q[3]*k,q[1]*q[3]*k,q[2]*q[3]*k,q[4]]}),8);
  /* dust in the sunbeam, sparks over the brew */
  {let s=11;const r=()=>(s=(s*16807)%2147483647)/2147483647,l=[],[bx,by,bz]=Q.brew;for(let i=0;i<46;i++){const t=r()*7,x=3.05-.44*t+(r()-.5)*1.2,y=7-.735*t+(r()-.5)*1.4,z=-5+t,q=.035+r()*.035,m=[0,0,0].map(()=>.35+r()*.45);l.push([x,Math.max(1.8,y),z,q,m[0],.74*m[1],.40*m[2],0,.28])}for(let i=0;i<20;i++){const t=r(),q=.03+r()*.035,m=[0,0,0].map(()=>(.4+r()*.5)*(1-t*.6));l.push([bx+(r()-.5)*1.7+t*.9,by+t*3.2,bz+(r()-.5)*1.4-t*.4,q,.8*m[0],.46*m[1],m[2],0,.35])}lights(l,8)}
  {const p=[],k=[],ix=[];Q.beam.forEach((q,i)=>{for(const[v,a]of q){p.push(...v);k.push(a)}ix.push(i*4,i*4+1,i*4+2,i*4,i*4+2,i*4+3)});const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(new Float32Array(p),3));g.setAttribute('a',new THREE.BufferAttribute(new Float32Array(k),1));g.setIndex(ix);
    put(g,new THREE.ShaderMaterial({uniforms:{uTime:U.uTime},transparent:true,depthWrite:false,side:THREE.DoubleSide,blending:THREE.AdditiveBlending,vertexShader:'attribute float a;varying float k;void main(){k=a;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}',fragmentShader:'uniform float uTime;varying float k;void main(){gl_FragColor=vec4(vec3(.060,.042,.022)*k*(.92+.08*sin(uTime*.7)),1.);}'}),7)}
  /* steam: soft puffs, torn by noise, that lean to one side as they rise */
  for(const[[bx,by,bz],w,h,sd]of[[Q.brew,1,1,7],[Q.top,1.05,.62,23]]){const p=[],o=[],k=[],ix=[],N=15;let s=sd;const r=()=>(s=(s*16807)%2147483647)/2147483647;for(let i=0;i<N;i++){const t=i/(N-1),z=(.34+t*.62)*w*(sd>9?.72:1),x=bx+.05+t*t*1.15+(r()-.5)*.34,y=by-.05+t*3.1*h,q=bz-t*t*.55+(r()-.5)*.34;for(const[a,c]of[[-1,-1],[1,-1],[1,1],[-1,1]]){p.push(x,y,q);o.push(a*z,c*z);k.push(i*.37,(1-t)*(1-t)*.9+.10*(1-t),t)}ix.push(i*4,i*4+1,i*4+2,i*4,i*4+2,i*4+3)}
    const g=new THREE.BufferGeometry(),A=(a,c)=>new THREE.BufferAttribute(new Float32Array(a),c);g.setAttribute('position',A(p,3));g.setAttribute('off',A(o,2));g.setAttribute('k',A(k,3));g.setIndex(ix);
    put(g,new THREE.ShaderMaterial({uniforms:{tNoise:U.tNoise,uTime:U.uTime},transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,vertexShader:'attribute vec2 off;attribute vec3 k;varying vec2 q,w;varying vec3 h;void main(){q=off/max(abs(off.x),.0001);h=k;vec4 v=viewMatrix*vec4(position,1.);w=position.xy*vec2(.7,1.)+off;v.xy+=off;v.z+=.7;gl_Position=projectionMatrix*v;}',fragmentShader:'varying vec2 q,w;varying vec3 h;uniform sampler2D tNoise;uniform float uTime;void main(){float d=length(q),t=uTime*.05,n=texture2D(tNoise,w*vec2(.115,.060)+vec2(h.x+t*.2,-t)).r*.65+texture2D(tNoise,w*vec2(.27,.15)-vec2(h.x,t*2.2)).g*.35,a=pow(max(0.,1.-d),1.5)*smoothstep(.36,.72,n+.10*(1.-h.z));gl_FragColor=vec4(mix(vec3(.62,.30,.80),vec3(.36,.24,.52),h.z)*a*h.y*.42,1.);}'}),7)}

  /* how high the floor is here. up: on the balcony or the gallery */
  const floor=(x,z,up)=>{if(up)return z>-1.3?BAL:TOP;const r=Math.hypot(x-.4,z),a=Math.atan2(x-.4,z)*180/Math.PI;
    if(r<=5&&r>3.72&&a>8&&a<80)return LOW+(MID-LOW)*clamp((a-10)/69);
    if(x>-4.4&&z>-4.4&&(x<=-.55&&z<=3.42||r<=3.77||x>0&&x<=5.2&&z<=.75&&z>=-1.7||x<=5&&z<=-1.2))return MID;
    if(x>4.75&&z<1.9||a>65)return CEL;if(a>54.4)return LOW+(CEL-LOW)*(a-54.4)/10.6;return LOW};
  /* distance to the nearest thing that stops you, every five centimetres */
  const NX=270,NZ=260,walk=col('walk');for(let j=0;j<NZ*2;j++)for(let i=1,o=j*NX+1;i<NX;i++,o++)walk[o]=walk[o]+walk[o-1]&255;
  const room=(x,z,up)=>{const u=clamp((x+5)/.05-.5,0,NX-1.01),v=clamp((z+5.5)/.05-.5,0,NZ-1.01),i=u|0,j=v|0,p=u-i,q=v-j,o=(j+(up?NZ:0))*NX+i;return((walk[o]*(1-p)+walk[o+1]*p)*(1-q)+(walk[o+NX]*(1-p)+walk[o+NX+1]*p)*q)/100};
  const bump=(p,r,up)=>{for(let k=0;k<3;k++){const d=room(p.x,p.z,up);if(d>=r)return;const e=.08,gx=room(p.x+e,p.z,up)-room(p.x-e,p.z,up),gz=room(p.x,p.z+e,up)-room(p.x,p.z-e,up),g=Math.hypot(gx,gz);if(g<1e-3)return;p.x+=gx/g*(r-d);p.z+=gz/g*(r-d)}};

  /* the light in the air, for whoever walks around in here: six directions at two heights on both storeys, and how high the floor is */
  {const a=B.subarray(Q.at.pr[0],Q.at.pr[0]+Q.at.pr[1]),W=156,H=96,d=new Uint8Array(W*H*4),M=2*2*24*26;/* color, direction, storey, height, z, x */
    for(let c=0;c<3;c++)for(let q=0;q<6;q++)for(let s=0;s<2;s++)for(let h=0;h<2;h++)for(let j=0;j<24;j++)for(let i=0;i<26;i++)d[(((s*2+h)*24+j)*W+q*26+i)*4+c]=a[(c*6+q)*M+((s*2+h)*24+j)*26+i];
    for(let s=0;s<2;s++)for(let h=0;h<2;h++)for(let q=0;q<6;q++)for(let j=0;j<24;j++)for(let i=0;i<26;i++)d[(((s*2+h)*24+j)*W+q*26+i)*4+3]=(floor(-4.2+i*.48,-4.2+j*.48,s===1)+2.2)/7*255;
    const t=new THREE.DataTexture(d,W,H,THREE.RGBAFormat);t.magFilter=t.minFilter=THREE.LinearFilter;t.needsUpdate=true;U.tAir.value=t}
  return{home,floor,bump,room,LOW,CEL,MID,BAL,TOP,tris:I.length/3}})();
/* outside or inside: only one of the two is there */
const HAZY=scene.background,NIGHT=new THREE.Color(0x1d1838);
function goIn(v){country.visible=!v;coven.home.visible=v;U.uIn.value=v?1:0;scene.background=v?NIGHT:HAZY}
