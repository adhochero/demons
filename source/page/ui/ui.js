/* one window at a time. The scene goes dim behind it, and a tap out there puts it away */
const lazy=matchMedia('(prefers-reduced-motion:reduce)'),deskSize=()=>{const r=$('desk').getBoundingClientRect();return[r.width,r.height]};
function openWin(w){for(const[q,b]of[[book,'bookb'],[chart,'mapb']]){q.hidden=q!==w;$(b).setAttribute('aria-expanded',q===w)}$('dim').classList.toggle('on',!!w);if(w){showPanel(false);w===book?openBook():openMap()}}
for(const[q,b]of[[book,'bookb'],[chart,'mapb']])$(b).addEventListener('click',()=>openWin(q.hidden?q:null));
$('dim').addEventListener('click',()=>openWin(null));for(const b of document.querySelectorAll('.seal'))b.addEventListener('click',()=>openWin(null));
addEventListener('keydown',e=>{if(e.code==='Escape')openWin(null)});
addEventListener('resize',()=>{if(!book.hidden)openBook(true);if(!chart.hidden)openMap(true)});

/* a small hop when something lands in the jar or in the book */
const nudge=i=>{const e=$(i);if(lazy.matches)return;if(e.hop)e.hop.cancel();e.hop=e.animate([{transform:'none'},{transform:'translateY(-4px) scale(1.12) rotate(-4deg)',offset:.35},{transform:'none'}],{duration:320,easing:'ease-out'})};

/* the picture on a devil's page is the devil itself. It holds still for a moment in good light and gets a contour in ink */
const PICS={},PIC=[300,340];
function picture(k){
  if(PICS[k])return PICS[k];
  const n=640,o=art.demon(k),u=art.U,e=art.EDGE.uRes.value,was=[u.uIn.value,u.tGlow.value,u.uGloom.value.w,u.uFar.value,scene.background,renderer.getClearAlpha(),e.x,e.y],bg=renderer.getClearColor(new THREE.Color()).clone(),off=[],none=new THREE.DataTexture(new Uint8Array(4),1,1,THREE.RGBAFormat);none.needsUpdate=true;
  o.g.children[1].visible=false;o.g.position.set(900,0,900);o.g.rotation.y=.52;scene.add(o.g);for(let i=0;i<50;i++)art.act(o,1/60,2+i/60,{calm:true});
  for(const q of scene.children)if(q!==o.g&&!q.isLight&&q.visible){q.visible=false;off.push(q)}
  const h=KINDS[k].h,d=Math.max(h,1.2)*4.6,c=new THREE.PerspectiveCamera(24,1,.1,200),t=.20;c.position.set(900+Math.sin(YAW)*Math.cos(t)*d,h*.5+Math.sin(t)*d,900+Math.cos(YAW)*Math.cos(t)*d);c.lookAt(900,h*.5,900);
  u.uIn.value=0;u.tGlow.value=none;u.uGloom.value.w=0;u.uFar.value=9000;e.set(n,n);scene.background=null;
  const rt=new(renderer.capabilities.isWebGL2?THREE.WebGLMultisampleRenderTarget:THREE.WebGLRenderTarget)(n,n),px=new Uint8Array(n*n*4);
  renderer.setClearColor(0,0);renderer.setRenderTarget(rt);renderer.clear();renderer.render(scene,c);renderer.readRenderTargetPixels(rt,0,0,n,n,px);renderer.setRenderTarget(null);renderer.setClearColor(bg,was[5]);
  [u.uIn.value,u.tGlow.value,u.uGloom.value.w,u.uFar.value,scene.background]=was;e.set(was[6],was[7]);for(const q of off)q.visible=true;
  scene.remove(o.g);o.g.traverse(m=>{if(m.geometry)m.geometry.dispose()});o.ms[0].dispose();rt.dispose();none.dispose();
  /* upside down and mixed with nothing at the edges: put that right, and find how big it is */
  const raw=document.createElement('canvas');raw.width=raw.height=n;const x=raw.getContext('2d'),im=x.createImageData(n,n),q=im.data;let x0=n,x1=0,y0=n,y1=0;const mean=[0,0,0];let m=0;
  for(let j=0;j<n;j++)for(let i=0;i<n;i++){const a=((n-1-j)*n+i)*4,b=(j*n+i)*4,A=px[a+3];if(!A)continue;for(let v=0;v<3;v++){q[b+v]=Math.min(255,px[a+v]*255/A);if(A>250)mean[v]+=px[a+v]}if(A>250)m++;q[b+3]=A;if(A>30){if(i<x0)x0=i;if(i>x1)x1=i;if(j<y0)y0=j;if(j>y1)y1=j}}
  x.putImageData(im,0,0);
  const[W,H]=PIC,s=Math.min(W*.90/(x1-x0),H*.84/(y1-y0)),w2=(x1-x0)*s,h2=(y1-y0)*s,X=(W-w2)/2,Y=H*.90-h2,pic=document.createElement('canvas'),g=pic.getContext('2d');pic.width=W*2;pic.height=H*2;g.scale(2,2);
  const put=(c,dx=0,dy=0)=>g.drawImage(c,x0,y0,x1-x0+1,y1-y0+1,X+dx,Y+dy,w2,h2);
  /* a wash of its color, a circle in ink, and a few strokes of shade under it */
  const f=g.createRadialGradient(W/2,H*.47,20,W/2,H*.47,W*.52);f.addColorStop(0,`rgba(${mean.map(v=>v/m|0)},.34)`);f.addColorStop(.72,`rgba(${mean.map(v=>v/m|0)},.20)`);f.addColorStop(1,`rgba(${mean.map(v=>v/m|0)},0)`);g.fillStyle=f;g.fillRect(0,0,W,H);
  g.strokeStyle='#6b4a5c';g.lineCap='round';g.globalAlpha=.75;for(const[r,l]of[[W*.455,2],[W*.425,1.1]]){g.lineWidth=l;g.beginPath();g.arc(W/2,H*.47,r,0,6.2832);g.stroke()}
  g.fillStyle='#6b4a5c';for(let i=0;i<8;i++){const a=i*.7854+.3927,r=W*.455,cx=W/2+Math.cos(a)*r,cy=H*.47+Math.sin(a)*r,R=i%2?6:9;g.beginPath();for(let v=0;v<8;v++){const b=a+v*.7854,l=v%2?R*.36:R;g.lineTo(cx+Math.cos(b)*l,cy+Math.sin(b)*l)}g.closePath();g.fill()}
  g.globalAlpha=.7;g.lineWidth=2;for(let i=0;i<9;i++){const v=i/8*2-1,l=w2*.46*Math.sqrt(1-v*v*.86);g.beginPath();g.moveTo(W/2-l*(.86+.14*Math.sin(i*7)),H*.905+v*8);g.lineTo(W/2+l*(.9+.1*Math.cos(i*5)),H*.900+v*8);g.stroke()}g.globalAlpha=1;
  const ink=document.createElement('canvas');ink.width=ink.height=n;const y=ink.getContext('2d');y.drawImage(raw,0,0);y.globalCompositeOperation='source-in';y.fillStyle='#251b38';y.fillRect(0,0,n,n);
  for(let i=0;i<16;i++)put(ink,Math.cos(i*.3927)*2.6,Math.sin(i*.3927)*2.6);put(raw);return PICS[k]=pic}

/* the grimoire: on the left the devil, on the right what it does. Each one you have bound gets a page and a tab */
let leaf=null,turning=null,fresh=null;const[pageL,pageR]=document.querySelectorAll('#spread>.page'),leafEl=$('leaf');
function pagesOf(k){if(!k)return['<svg class="pic" viewBox="0 0 150 170" fill="none" stroke="#8a6a62" stroke-width="1.6" stroke-linecap="round" stroke-dasharray="7 6" aria-hidden="true"><circle cx="75" cy="85" r="60"/><circle cx="75" cy="85" r="53" stroke-dasharray="none" stroke-width=".9"/></svg>','<h2>No devils yet</h2><p>Weaken one, then draw a circle around it to bind it.</p>'];
  const on=sv.active===k,p=PERK[k];return[`<canvas class="pic" width="${PIC[0]*2}" height="${PIC[1]*2}" role="img" aria-label="${KINDS[k].n}"></canvas><p class="tale">${p.l}</p>`,`<h2>${KINDS[k].n}</h2><p><b>${p.n}</b>${p.d}.</p><button class="call" data-k="${on?'':k}" ${!on&&pet&&sv.soot<SWAP?'disabled':''}>${on?'Send away':pet?`Summon<small>${SWAP} wisps</small>`:'Summon'}</button>`]}
const lay=(el,html,k)=>{el.innerHTML=html;const c=el.querySelector('canvas');if(c)c.getContext('2d').drawImage(picture(k),0,0)};
function paintBook(){
  $('soot').textContent=sv.soot;$('jar').setAttribute('aria-label',sv.soot+' wisps');[...$('puffs').children].forEach((q,i)=>q.style.display=sv.soot>[0,9,24][i]?'':'none');
  $('pet').hidden=!pet;if(pet&&$('petf').dataset.k!==pet.kind){$('petf').dataset.k=pet.kind;$('petf').innerHTML=badge(pet.kind);$('pet').setAttribute('aria-label',pet.k.n)}
  if(book.hidden)return;if(!sv.bound.includes(leaf))leaf=sv.active||sv.bound[0]||null;
  $('freeall').hidden=!sv.bound.length;$('tabs').classList.toggle('many',sv.bound.length>6);$('tabs').innerHTML=sv.bound.map(k=>`<button class="tab${k===sv.active?' out':''}" role="tab" data-k="${k}" aria-selected="${k===leaf}" aria-label="${KINDS[k].n}">${badge(k)}${k===sv.active?'<svg class="on" viewBox="0 0 20 20" aria-hidden="true"><path fill="#ffc46b" stroke="#251b38" stroke-width="2" stroke-linejoin="round" d="M10 2l2.100 5.900L18 10l-5.900 2.100L10 18l-2.100-5.900L2 10l5.900-2.100Z"/></svg>':''}</button>`).join('');
  if(!turning){const[a,b]=pagesOf(leaf);lay(pageL,a,leaf);lay(pageR,b,leaf)}}
/* going on, the right page lifts and lands on the left. Going back, the left one lands on the right */
function turnTo(k){if(!k||k===leaf||turning)return;const old=leaf,on=sv.bound.indexOf(k)>sv.bound.indexOf(old),[oa,ob]=pagesOf(old),[na,nb]=pagesOf(k);leaf=k;if(lazy.matches)return paintBook();
  const[f,b]=leafEl.children;f.innerHTML='<div class="page r"></div>';b.innerHTML='<div class="page l"></div>';lay(f.firstChild,on?ob:nb,on?old:k);lay(b.firstChild,on?na:oa,on?k:old);
  lay(pageL,on?oa:na,on?old:k);lay(pageR,on?nb:ob,on?k:old);leafEl.hidden=false;turning=leafEl.animate([{transform:`rotateY(${on?0:-180}deg)`},{transform:`rotateY(${on?-180:0}deg)`}],{duration:430,easing:'cubic-bezier(.45,.05,.35,1)'});turning.onfinish=()=>{turning=null;leafEl.hidden=true;paintBook()};paintBook()}
/* leather, gold corners, a ribbon, and two pages with a few more under them */
function binding(w,h){const m=w/2,side=s=>(d,e)=>{const x=m+s*(m-12+d),a=m+s*w*.12,b=m+s*w*.30,t=11+e,u=h-13+e;return`M${m} ${t+8}C${a} ${t-3} ${b} ${t-3} ${x} ${t+2}V${u+2}C${b} ${u-3} ${a} ${u-3} ${m} ${u+8}Z`},c=(x,y,a,b)=>`<path transform="translate(${x} ${y})scale(${a} ${b})" fill="#eeb062" stroke="#251b38" stroke-width="1.800" d="M2 27V13A11 11 0 0 1 13 2H27C25.500 9 21 10.500 17 13 13.500 16 13 24 2 27Z"/><circle cx="${x+a*9.500}" cy="${y+b*9.500}" r="1.900" fill="#a86a35"/>`;
  return`<defs><linearGradient id="lea" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#8260b4"/><stop offset=".5" stop-color="#6d4c9e"/><stop offset="1" stop-color="#4f3680"/></linearGradient>${['a','b'].map((q,i)=>`<linearGradient id="pg${q}" x1="${i}" x2="${1-i}"><stop offset="0" stop-color="#f2e1b6"/><stop offset=".55" stop-color="#f7ecd0"/><stop offset=".84" stop-color="#efdcae"/><stop offset="1" stop-color="#c9a873"/></linearGradient>`).join('')}</defs>
<rect x="1.300" y="1.300" width="${w-2.6}" height="${h-2.6}" rx="13" fill="url(#lea)" stroke="#251b38" stroke-width="2.600"/><path fill="#402c66" d="M${m-12} 2.600h24v${h-5.2}h-24Z"/><path fill="none" stroke="#eeb062" stroke-width="1.700" d="M${m-12} 6.500h24M${m-12} ${h-6.5}h24"/><path fill="#cf4a72" stroke="#251b38" stroke-width="2.200" stroke-linejoin="round" d="M${m-7} ${h-22}v42l6.500-5.500 6.500 5.500v-42Z"/>
${[-1,1].map(s=>[[4.500,3,'#c9a56b'],[3,2,'#dabb84'],[1.500,1,'#e9d3a2'],[0,0,s<0?'url(#pga)':'url(#pgb)']].map(([d,e,f])=>`<path fill="${f}" stroke="#7d5945" stroke-width="${d?.8:1.3}" d="${side(s)(d,e)}"/>`).join('')).join('')}<path fill="none" stroke="#7d5945" stroke-width="1.200" d="M${m} 19V${h-5}"/>${c(0,0,1,1)}${c(w,0,-1,1)}${c(0,h,1,-1)}${c(w,h,-1,-1)}`}
function openBook(again){const[w,h]=deskSize(),W=Math.round(Math.min(w-4,540)),free=sv.bound.length?52:0,H=Math.round(Math.max(236,Math.min(W*.80,340,h-46-free)));$('spread').style.width=W+'px';$('spread').style.height=H+'px';$('book').style.width=W+'px';const c=$('cover');c.setAttribute('viewBox',`0 0 ${W} ${H}`);c.innerHTML=binding(W,H);
  if(!again){leaf=fresh||sv.active||leaf;fresh=null;if(!lazy.matches)book.animate([{transform:'translateY(26px) scale(.9)',opacity:0},{transform:'none',opacity:1}],{duration:210,easing:'cubic-bezier(.2,.9,.3,1.15)'})}paintBook()}
$('tabs').addEventListener('click',e=>{const b=e.target.closest('.tab');if(b)turnTo(b.dataset.k)});
{let x=null;const s=$('spread');s.addEventListener('pointerdown',e=>{x=e.clientX});s.addEventListener('pointerup',e=>{const d=e.clientX-x;if(x!==null&&Math.abs(d)>36)turnTo(sv.bound[sv.bound.indexOf(leaf)+(d<0?1:-1)]);x=null})}
$('spread').addEventListener('click',e=>{const b=e.target.closest('.call');if(!b)return;const k=b.dataset.k;if(k&&pet){if(sv.soot<SWAP)return;sv.soot-=SWAP}summon(k||null)});
/* TEMPORARY, for testing: empties the grimoire so devils can be bound again. Wisps are kept */
$('freeall').addEventListener('click',()=>{sv.bound=[];summon(null);openBook(true)});

/* the map: she unrolls it, and her hat stands where she is */
let inked=0;
/* it is drawn once for the size of the screen. On a phone held sideways it is wider than high, and slides up and down between its ends */
function inkMap(){const[w,h]=deskSize(),A=CHART.H/CHART.W;let W=Math.min(w-22,(h-34)/A,760);const roll=W<300;if(roll)W=Math.min(w-22,470);W=Math.round(W);const k=W/CHART.W*Math.min(devicePixelRatio||1,3);if(Math.abs(inked-k)>.02){CHART.draw($('ink'),k);inked=k}return[W,Math.round(Math.min(W*A,h-34)),Math.round(W*A),roll]}
function openMap(again){const[W,H,L,roll]=inkMap();$('sheet').style.width=W+'px';$('sheet').style.height=H+'px';$('land').style.height=L+'px';mapStep();if(!again||roll)$('sheet').scrollTop=parseFloat($('hat').style.top)/100*L-H/2;
  if(!again&&!lazy.matches)$('sheet').animate([{height:'26px'},{height:H+'px'}],{duration:360,easing:'cubic-bezier(.22,.85,.3,1)'})}
/* inside the coven the hat hangs over the house */
function mapStep(){if(chart.hidden)return;const p=P.position,r=room?-91:RT.x*p.x+RT.z*p.z,f=room?-88:F.x*p.x+F.z*p.z,s=$('hat').style;s.left=CHART.X(r)/CHART.W*100+'%';s.top=(CHART.Y(f)-(room?25:0))/CHART.H*100+'%'}
/* tap the map to put a cross on it, and tap the cross to take it away. A name takes you to that place */
function cross(){const m=TRAIL.mark,e=$('cross');e.style.display=m?'':'none';$('maphint').textContent=m?'Follow the lights. Tap the cross to remove it.':'Tap a place you want to go to.';if(!m)return;e.style.left=CHART.X(m.r)/CHART.W*100+'%';e.style.top=CHART.Y(m.f)/CHART.H*100+'%';if(!chart.hidden&&!lazy.matches)for(const[i,q]of[...e.querySelectorAll('.x')].entries())q.animate([{strokeDashoffset:30},{strokeDashoffset:0}],{duration:150,delay:i%2*130,fill:'backwards',easing:'ease-out'})}
$('land').addEventListener('click',e=>{const b=$('land').getBoundingClientRect(),x=(e.clientX-b.left)/b.width*CHART.W,y=(e.clientY-b.top)/b.height*CHART.H,m=TRAIL.mark;if(m&&Math.hypot(x-CHART.X(m.r),y-CHART.Y(m.f))*b.width/CHART.W<24)return TRAIL.clear();const n=CHART.nameAt(x,y);TRAIL.set(...(n?[n.r,n.f]:CHART.world(x,y)),n&&n.n)});
/* the letters are drawn too, so it waits for their font. Then it is ready before she first unrolls it */
try{document.fonts.load('700 20px "Almendra"').then(()=>{inked=0;chart.hidden?inkMap():openMap(true)})}catch(e){}
