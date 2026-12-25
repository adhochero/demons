# the devil that goes along with her keeps the size it has in the wild. wild/beside.js has where it walks
i=s.index("const PERK={imp:");j=s.index("const SWAP=5,",i);s=s[:i]+re.sub(r",size:\.\d+","",s[i:j])+s[j:]
r("function unhop(d){",open(ROOT+'/page/wild/beside.js').read()+"function unhop(d){")
r("/* knocked out of the air, or called back */\n/* ================= the one that","/* ================= the one that");r("function unhop(d){","/* knocked out of the air, or called back */\nfunction unhop(d){")
i=s.index("/* the companion comes along: through doors, up ladders */\nfunction besideHer(o){");j=s.index("\n",s.index("function besideHer(o){",i))+1;s=s[:i]+s[j:]
r("pet.yaw=a;besideHer(pet)}}","pet.yaw=a;BESIDE.put(pet)}}")
# up a ladder she goes alone
r("{up=on?1:0;climb=null;if(pet){besideHer(pet);puff(pet.g.position.x,pet.g.position.z,0,0)}}}","{up=on?1:0;climb=null}}")
r("pet.g.scale.setScalar(PERK[kind].size);","pet.grow=0;pet.g.scale.setScalar(.05);")
# it pops up out of a ring of dust as wide as it is
r("for(let i=0;i<6;i++)puff(pet.g.position.x,pet.g.position.z,Math.sin(i)*1.2,Math.cos(i)*1.2)}","for(let i=0;i<9;i++){const a=i*.698,q=pet.k.r*.9;puff(pet.g.position.x+Math.sin(a)*q,pet.g.position.z+Math.cos(a)*q,Math.sin(a)*1.5,Math.cos(a)*1.5)}}")
r("pet.t-=dt;if(pet.mind)WILD.undress(pet);","pet.t-=dt;if(pet.mind)WILD.undress(pet);if(pet.grow<1){pet.grow=Math.min(1,pet.grow+dt/.3);const u=pet.grow-1;pet.g.scale.setScalar(Math.max(.05,1+2.5*u*u*u+1.5*u*u))}")
i=s.index("pet.g.position.set(P.position.x-Math.sin(yaw)*.9");j=s.index("if(room)besideHer(pet);",i)+len("if(room)besideHer(pet);");s=s[:i]+"BESIDE.put(pet);"+s[j:]
# the Bear jumps in front of her when a hit is about to land: round her, not through her, and not on top of her. The hit is blocked at once
r("pet.g.position.set(P.position.x+Math.sin(a)*.8,0,P.position.z+Math.cos(a)*.8);pet.yaw=a;pet.mode='hold';pet.t=.6;pet.sq=1;","BESIDE.leap(pet,a,1.05);pet.yaw=a;pet.mode='hold';pet.t=.6;")
r("float(pet.g.position.x,pet.g.position.z,1.7,'Guarded!','#7fd4ff');for(let i=0;i<6;i++)puff(pet.g.position.x,pet.g.position.z,Math.sin(i)*2,Math.cos(i)*2);return true}","float(P.position.x+Math.sin(a)*1.05,P.position.z+Math.cos(a)*1.05,2.2,'Guarded!','#7fd4ff');return true}")
r("  }else if(pet.mode==='hold'){sq=pet.t>.3?1:0;","  }else if(pet.mode==='hold'&&BESIDE.leaping(pet)){sq=pet.sq=-.35;\n  }else if(pet.mode==='hold'){sq=pet.t>.3?1:0;")
i=s.index("    const gx=P.position.x-Math.sin(yaw)*.9+");j=s.index("    /* Lightning waits until the devil starts something",i)
s=s[:i]+"""    run=BESIDE.step(pet,dt);
    /* locked on: keep eyes on that devil, even while moving. At home it watches her */
    if(target)pet.yaw=turn(pet.yaw,Math.atan2(target.g.position.x-p.x,target.g.position.z-p.z),1-Math.exp(-12*dt));
    else if(run>.7)pet.yaw=turn(pet.yaw,Math.atan2(pet.by.x,pet.by.z),1-Math.exp(-9*dt));
    else if(room&&pet.by.rest)pet.yaw=turn(pet.yaw,Math.atan2(P.position.x-p.x,P.position.z-p.z),1-Math.exp(-5*dt));
    else if(pet.by.rest)pet.yaw=turn(pet.yaw,yaw,1-Math.exp(-4*dt));
"""+s[j:]
r("sq=pet.t>.3?1:0;const y=ground(p.x,p.z);","sq=pet.t>.3?1:0;const y=BESIDE.floor(p.x,p.z);")
r("else{run=1;const v=20*dt;if(q>e.r+.45+v)","else{run=1;const v=20*dt;if(q>e.r+Math.max(.45,pet.k.r*.9)+v)")
# it moves like the wild ones
i=s.index("  const w=Math.sin(now2*(run?16:3))*(run?.07:.02);pet.b.scale.set(");j=s.index("art.act(pet,dt,now2,{wind:pet.mode==='wind'?1:0,dash:pet.mode==='dash'",i)
s=s[:i]+"  const w=Math.sin(now2*3)*.02,dash=pet.mode==='dash';pet.b.scale.set(1+.12*pet.sq,(dash?1.08:1-.2*pet.sq)+w,dash?1.3:1+.12*pet.sq);pet.b.rotation.x=dash?.35:0;"+s[j:]
r("art.act(pet,dt,now2,{wind:pet.mode==='wind'?1:0,dash:pet.mode==='dash',","art.act(pet,dt,now2,{wind:pet.mode==='wind'?1:0,dash,")
# no bubble around the Bear while its move is ready. The others don't show it either, they just do it when it's time
r("const guardM=art.shield(1.12,0x62c8f5);guardM.visible=false;scene.add(guardM);\n","")
r("  guardM.visible=false;if(!pet)return;\n","  if(!pet)return;\n")
r("  if(pet.kind==='brute'&&pet.cd<=0){guardM.visible=true;guardM.position.set(p.x,.55,p.z);guardM.scale.setScalar(.8);guardM.rotation.y+=dt}\n","")
# leaves and walls open up around it too, the way they do around her. In a fight the one she is locked on to comes first
r("art.frame(whole,camT,P.position,target?target.g.position:null,","art.frame(whole,camT,P.position,target?target.g.position:pet&&!room?pet.g.position:null,")
assert 'besideHer' not in s and 'guardM' not in s
