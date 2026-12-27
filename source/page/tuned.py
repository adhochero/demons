# What came up while playing the rough version of the story. Runs after story.py

# ---- magic only in a fight: the compass comes when something is after her or she has locked on to one, and goes when that's over
r("function cast(i){\n","""/* is she in a fight? Something is after her, or she has locked on to one. left: the compass stays a moment longer, so it doesn't flicker. k: how much of it you see */
const DUEL={left:0,k:0,
  get on(){return !!target&&!target.dead&&!target.stun||demons.some(d=>d.mad&&!d.dead&&!d.stun)},
  step(dt){this.left=this.on?.8:Math.max(0,this.left-dt)},
  show(dt){const to=this.left>0||this.on?1:0;this.k=dt>0?Math.max(0,Math.min(1,this.k+(to?dt/.16:-dt/.35))):to;return this.k}};
function cast(i){
  /* no fight, no magic: no bubble in the middle of the village because a finger slipped */
  if(!DUEL.on)return;
""")
r("  if(!target)target=nearest(RANGE,1);\n  if(!target){say('No berserk devil close enough.');me.bad[i]=.35;return}\n","  if(!target)target=nearest(RANGE,1);\n  if(!target)return deny(i,'Too far');\n")
r("  const foes=demons.reduce((n,d)=>n+(d.mad&&!d.dead&&!d.stun?1:0),0),fighting=foes>0;\n","  const foes=demons.reduce((n,d)=>n+(d.mad&&!d.dead&&!d.stun?1:0),0),fighting=foes>0;DUEL.step(dt);\n")
# the first one that has gone berserk: the hint comes together with the compass
r("if(!(told&2))for(const d of demons)if(d.fear&&!d.stun&&dist2(d.g.position,P.position)<12.5){","if(!(told&2))for(const d of demons)if(d.fear&&d.mad&&!d.stun&&dist2(d.g.position,P.position)<12.5){")
# where it was, a tap means whatever is under the finger
r("if(!g||g.done||when(e)-g.t>450||inWheel(g.x,g.y))return;","if(!g||g.done||when(e)-g.t>450||DUEL.k>.3&&inWheel(g.x,g.y))return;")
# ---- drawing it
i=s.index("  const[wx,wy]=wh;\n  /* swipe compass:");j=s.index("  $('hp').style.width=me.hp+'%';",i);w=s[i:j]
def q(a,b,n=1):
    global w
    assert w.count(a)==n,(w.count(a),a);w=w.replace(a,b)
q("  const[wx,wy]=wh;\n","  const[wx,wy]=wh,K=DUEL.show(dt);if(K>0){\n")
q("ctx.translate(0,TUTOR.sunk);if(!TUTOR.no('s0')){ctx.fillStyle=glow;","ctx.translate(0,TUTOR.sunk);{const z=.86+.14*(1-(1-K)**3);ctx.translate(wx,wy);ctx.scale(z,z);ctx.translate(-wx,-wy)}ctx.globalAlpha=K;if(!TUTOR.no('s0')){ctx.fillStyle=glow;")
q("ctx.globalAlpha=.85;arrow();","ctx.globalAlpha=.85*K;arrow();")
q("ctx.globalAlpha=.28;ctx.fill();","ctx.globalAlpha=.28*K;ctx.fill();")
q("ctx.globalAlpha=p>0||aim===i||me.bad[i]>0?1:ok?.92:.4;","ctx.globalAlpha=(p>0||aim===i||me.bad[i]>0?1:ok?.92:.4)*K;")
q("ctx.globalAlpha=.95;words(","ctx.globalAlpha=.95*K;words(")
q("ctx.globalAlpha=ok||p>0?1:.42;","ctx.globalAlpha=(ok||p>0?1:.42)*K;")
q("    ctx.globalAlpha=1}\n  if(!TUTOR.no('s0')){ctx.fillStyle='rgba(255,241,217,.7)';","    ctx.globalAlpha=K}\n  if(!TUTOR.no('s0')){ctx.fillStyle='rgba(255,241,217,.7)';")
q("ctx.fill()}ctx.setTransform(dpr,0,0,dpr,0,0);","ctx.fill()}ctx.globalAlpha=1;ctx.setTransform(dpr,0,0,dpr,0,0)}")
s=s[:i]+w+s[j:]

# ---- several of the same kind, all of them calm and asking: one is enough. As soon as she draws the circle for one, the others stop asking
r("let left=TUTOR.no('circle')?40:16,far=0;while(left>0&&far<1.2){","let left=TUTOR.no('circle')?40:16,far=0;while(left>0&&far<1.2&&!owns(d.kind)&&sv.vow!==d.kind){")

# when the bell rings they all walk to church. One count for everybody, and not one for each of them
r("    /* for testing */\n    dbg:()=>({leads,","    /* a few of them, all to the same place */\n    ways(l,r,f){look();const c=near(land,NR,NF,Math.floor(r-R1),Math.floor(f-F1)),was=risk;dodge(...spot(c));const D=count(land,NR,c,more),o=l.map(p=>{const q=pieces(land,D,NR,NF,cellOf,spot,p.x,p.z,2400,spot(c));return q?soften(q,1e9,2).map(([x,z])=>({x,z})):null});if(was)risk=was;return o},\n    /* for testing */\n    dbg:()=>({leads,")
# and on the way there they only wave
r("function ask(p){if(e||emb||me.down||trip||climb||dg||","function ask(p){if(e||emb||me.down||trip||climb||dg||TUTOR.tale.off(p)||")

# ---- several at once: all of them together are one good fight, and not three in a row. One alone is as tough as ever
r("regen:9,c0:15,","regen:9,crowd:.5,back:45,c0:15,")
r("function harm(d,n){","""/* two of them: two thirds of their health each. Three: half of it. d.whole: how much it can take on its own, d.many: with how many it has been at her so far */
function thin(d,n){const full=d.whole||(d.whole=d.max),m=Math.min(full,d.k.hp*T.ehp*(n>2?T.crowd:(1+2*T.crowd)/3));d.many=n;if(m<d.max){d.hp*=m/d.max;d.max=m}}
/* and each one that goes down while the others go on gives her back what the next Blast costs. It flies over to her */
const gifts=[];
function giveBack(d){if(T.back>0)for(let i=0;i<7;i++)gifts.push({x:d.g.position.x,y:d.g.position.y+d.k.h*.6,z:d.g.position.z,t:-i*.07,a:i*2.4,n:T.back/7})}
function giftStep(dt){for(let i=gifts.length;i--;){const g=gifts[i],h=P.position;g.t+=dt/.5;if(g.t<0)continue;const u=Math.min(1,g.t),k=u*u*(3-2*u),w=Math.sin(u*Math.PI)*.75;
  if(dice()<dt*48)art.spark(g.x+(h.x-g.x)*k+Math.sin(g.a)*w,g.y+(h.y+1.05-g.y)*k+w*.8,g.z+(h.z-g.z)*k+Math.cos(g.a)*w,i%2?0x9fb2ff:0xd8ddff,1,.4,.095);
  if(u>=1){gifts.splice(i,1);if(!me.down)me.mp=Math.min(100,me.mp+g.n);art.spark(h.x,h.y+1.05,h.z,0xc3ceff,2,1.5,.06)}}}
function harm(d,n){""")
r("else if(d.fear&&!d.rage&&!d.easy&&d.hp<=d.max*T.rage)enrage(d)}","else if(d.fear&&!d.rage&&!d.easy&&d.hp<=d.max*T.rage&&/* only the last one goes wild */!demons.some(o=>o!==d&&o.mad&&!o.dead&&!o.stun))enrage(d)}")
r("  if(target===d)target=nearest(RANGE);if(!unrest())for(const o of demons)if(o.mind&&o.fear&&!o.stun)o.mind.rest=Math.max(o.mind.rest||0,8)}","  if(target===d)target=nearest(RANGE);if(unrest())giveBack(d);else for(const o of demons)if(o.mind&&o.fear&&!o.stun)o.mind.rest=Math.max(o.mind.rest||0,8)}")
r("fighting=foes>0;DUEL.step(dt);\n","fighting=foes>0;DUEL.step(dt);giftStep(dt);\n  if(foes>1)for(const d of demons)if(d.mad&&!d.dead&&!d.stun&&(d.many||1)<Math.min(3,foes))thin(d,Math.min(3,foes));\n")
r("function reset(d){d.hp=d.max=tough(d);","function reset(d){d.hp=d.max=tough(d);d.whole=d.many=0;")
r("function relieve(d){d.fear=0;d.easy=false;d.hp=d.max=tough(d);","function relieve(d){d.fear=0;d.easy=false;d.hp=d.max=tough(d);d.whole=d.many=0;")
r(">LEASH+4){d.mad=false;d.hp=d.max;",">LEASH+4){d.mad=false;if(d.whole){d.max=d.whole;d.whole=d.many=0}d.hp=d.max;")
r("['ehp','Devil health',.3,3,.1,'×'],","['ehp','Devil health',.3,3,.1,'×'],['crowd','Health each, three at once',.2,1,.05,'×'],['back','Mana back when one of several goes down',0,100,5,''],")

# the door stays shut while the angel is after her: running inside used to count as beating it
r("locked(){if(!on||open_)return false;","locked(){if(TALE.shut())return true;if(!on||open_)return false;")
