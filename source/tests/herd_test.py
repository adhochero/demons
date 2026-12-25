# the animals: do they stay where they belong, make way, and never stop her. python3 herd_test.py page.html
import os
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
import asyncio,sys,json
sys.path.insert(0,ROOT+'/tests')
import shots2
shots2.HOOK=shots2.HOOK.replace("window.G={","window.G={upd:update,HERD,TOWN,MILL,berserk,F_:F,RT_:RT,",1)
JS=r"""()=>{const P=G.P.position,H=G.HERD;window.K={
 /* anything wrong with how they stand */
 look(){const o=[];for(const b of H.near){if(![b.x,b.z,b.yaw,b.nod,b.look].every(isFinite))o.push(b.kind+' is nowhere');for(const v of b.m)if(!isFinite(v)){o.push(b.kind+' is torn');break}
   const w=G.art.waterAt(b.x,b.z);if(b.k==='duck'&&w>-.35)o.push('duck on land '+w.toFixed(2));if((b.k==='sheep'||b.k==='hen')&&w<-.05)o.push(b.kind+' in the water '+w.toFixed(2));
   const T={x:b.x,z:b.z};if(b.k==='sheep'||b.k==='hen'){G.art.bump(T,.1);if(Math.hypot(T.x-b.x,T.z-b.z)>.12)o.push(b.kind+' inside of something')}
   const h=Math.hypot(b.x-b.home.x,b.z-b.home.z);if(h>14)o.push(b.kind+' got lost, '+h.toFixed(0)+' m from home')}return o},
 count(l){const c={};for(const q of l)c[q.replace(/[-\d.]+/g,'#')]=(c[q.replace(/[-\d.]+/g,'#')]||0)+1;return c}}}"""
async def main(pg):
    e=pg.evaluate;await e(open(ROOT+'/tests/play.js').read());await e(JS)
    print('models',await e("()=>JSON.stringify([G.HERD.all.length,G.art.beasts.wrong])"))
    SP=dict(meadow=(121,66),pond=(48,-50.5),farm=(155.5,-26),square=(1.5,-5.5),geese=(-10,32),river=(-44,-7),lake=(38,-132),home=(17,-46.5))
    # ---- on their own for three minutes: what they get up to, and whether everybody stays where they belong
    for n,(r,f) in SP.items():
        print('%-7s'%n,await e("""([r,f])=>{G.sv.mill=4;G.goOut(...G.at(r,f),.8);const o=[],a=new Map(G.HERD.all.map(b=>[b,{x:b.x,z:b.z,d:0,nod:0,lie:0,far:0}]));let g=0;for(let i=0;i<10800;i++){G.me.hp=100;G.run(1);if(i%30===0){o.push(...K.look());for(const b of G.HERD.near){const q=a.get(b);q.d+=Math.hypot(b.x-q.x,b.z-q.z);q.x=b.x;q.z=b.z;if(b.nod>.5||b.dip>.5)q.nod++;if(b.lie>.5)q.lie++;q.far=Math.max(q.far,Math.hypot(b.x-b.home.x,b.z-b.home.z))}g++}}
          const by={};for(const b of G.HERD.near){const q=a.get(b),k=by[b.k]||(by[b.k]=[0,0,0,0,0]);k[0]++;k[1]+=q.d;k[2]+=q.nod/g;k[3]+=q.lie/g;k[4]=Math.max(k[4],q.far)}
          return JSON.stringify(Object.fromEntries(Object.entries(by).map(([k,v])=>[k,v[0]+' of them, walked '+(v[1]/v[0]).toFixed(0)+' m, head down '+(v[2]/v[0]*100).toFixed(0)+'%, lying '+(v[3]/v[0]*100).toFixed(0)+'%, up to '+v[4].toFixed(1)+' m from home'])))+' wrong: '+JSON.stringify(K.count(o))}""",(r,f)))
    # ---- she runs and walks straight through them: is she as fast as without them, and do they get out of the way
    for n,k in(('meadow','sheep'),('farm','hen'),('geese','goose')):
        for fast in(True,False):
            print('through the',k,'running' if fast else 'walking',await e("""([r,f,k,fast])=>{let slow=0,on=0,n=0,o=[];const P=G.P.position;for(let t=0;t<14;t++){G.goOut(...G.at(r,f),.8);G.run(40);const l=G.HERD.near.filter(b=>b.k===k),b=l[t%l.length];let q={x:b.x,z:b.z};let x=P.x,z=P.z;for(let i=0;i<(fast?90:170);i++){G.me.hp=100;G.st.v=100;PLAY.steer(q.x,q.z,fast);G.run(1);const v=Math.hypot(P.x-x,P.z-z)*60;x=P.x;z=P.z;n++;if(i>25&&Math.hypot(P.x-q.x,P.z-q.z)>.8&&v<(fast?5:2.4))slow++;for(const b of G.HERD.near)if(b.k!=='cat'&&Math.hypot(b.x-P.x,b.z-P.z)<.3)on++;if(Math.hypot(P.x-q.x,P.z-q.z)<.5){const c=l[(t+1+i)%l.length];q={x:c.x,z:c.z}}}PLAY.stop();o.push(...K.look())}return{steps:n,slowed:slow,'inside one':on,wrong:K.count(o)}}""",(*SP[n],k,fast)))
    # ---- a fight next to them
    print('a fight',await e("""()=>{G.goOut(...G.at(124,66),.8);G.run(60);const P=G.P.position;G.spawn('imp',9,P.x+2,P.z);const d=G.demons[G.demons.length-1];d.mad=true;d.wait=99;for(let i=0;i<240;i++){G.me.hp=100;G.run(1)}const l=G.HERD.near.filter(b=>b.k==='sheep').map(b=>+Math.hypot(b.x-P.x,b.z-P.z).toFixed(1)).sort((a,b)=>a-b);d.mad=false;return l}"""))
    # ---- the same three minutes at other frame rates
    for fps in(20,30,60,120):
        print(fps,await e("""fps=>{G.goOut(...G.at(121,66),.8);const n=Math.max(1,Math.ceil(60/fps-1e-6)),a=new Map(G.HERD.all.map(b=>[b,[b.x,b.z,0,0]]));let c=0;const o=[];for(let i=0;i<180*fps;i++){G.me.hp=100;for(let j=1;j<=n;j++)G.upd(1/fps/n,j===n?1/fps:null);if(i%(fps/2|0)===0){c++;o.push(...K.look());for(const b of G.HERD.near){const q=a.get(b);q[2]+=Math.hypot(b.x-q[0],b.z-q[1]);q[0]=b.x;q[1]=b.z;q[3]+=b.nod>.5?1:0}}}const l=G.HERD.near.filter(b=>b.k==='sheep').map(b=>a.get(b));return'walked '+(l.reduce((s,q)=>s+q[2],0)/l.length).toFixed(1)+' m, head down '+(l.reduce((s,q)=>s+q[3],0)/l.length/c*100).toFixed(0)+'%, wrong '+JSON.stringify(K.count(o))}""",fps))
    # ---- the coven: the cat, the brew
    print('coven',await e("""()=>{G.goHome(-.3,1.2,0,.75);G.run(600);G.draw();return[G.room,G.HERD.near.length]}"""));print('mistakes',await e("G.WILD.oops"))
asyncio.run(shots2.session(sys.argv[1],main,390,844,.5,init="localStorage.setItem('demons-save',JSON.stringify({soot:3,bound:['imp'],active:null,mill:4,scarf:'silk'}))"))
