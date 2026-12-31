    /* ================= the village at her door =================
       He has brought them all. Whoever she has shown what they're really like doesn't stay on his side: one after the other they walk over to her. He has seen that before, and it scares him more than anything */
    const HERE_=[-92.1,-89.9],SKY=[-89.7,-88.9],MOB=[['priest',-88.75,-90.9,null],['farmer',-87.6,-89.4,'fork'],['baker',-86.4,-90.7,'torch'],['shepherd',-87.2,-92.2,'fork'],['digger',-88.4,-93.5,'fork'],['seamstress',-85.6,-88.6,'torch'],['innkeeper',-86.7,-87.9,null],['woodcutter',-85.6,-92.4,null],['hunter',-85.0,-90.2,null]],
      EDGE_={farmer:[-85.6,-91.6],baker:[-86.0,-94.6],shepherd:[-94.6,-92.6],innkeeper:[-84.2,-89.6],digger:[-88.2,-96.2],woodcutter:[-84.4,-93.6],seamstress:[-83.8,-87.6],hunter:[-86.6,-86.4],girl:[-87.6,-95.4]},
      /* over to her. What they say on the way */
      SIDE_=[['girl',[-91.35,-91.35],null,'So what? They’re nice!'],['woodcutter',[-90.45,-90.2],'wood','One of them brought me my axe back.'],['innkeeper',[-93.45,-90.75],'show','And I can sleep again, love.'],['hunter',[-90.75,-88.75],'marsh','The old one was right. The whole time.']];
    const mine_=k=>k==='girl'||!!SIDE_.find(q=>q[0]===k&&did(q[2]));
