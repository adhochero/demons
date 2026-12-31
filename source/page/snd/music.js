/* ================= the music =================
   Every tune is written down as notes, and a handful of small instruments (instr.js) play it while you walk around. Nothing goes round without a pause: a tune comes, it ends, and then
   for a while there is only the wind. The one from the village comes back in other places: slow and asleep at home, and on a music box when somebody remembers something */
const MUSIC=(()=>{
  const STEP={C:0,D:2,E:4,F:5,G:7,A:9,B:11},KIND={'':[0,4,7],m:[0,3,7],7:[0,4,7,10],m7:[0,3,7,10],maj7:[0,4,7,11],dim:[0,3,6,9],sus4:[0,5,7],sus2:[0,2,7],m9:[0,3,7,14],add9:[0,4,7,14],6:[0,4,7,9],m6:[0,3,7,9]};
  const semi=(a,b)=>STEP[a]+(b==='#'?1:b==='b'?-1:0);
  /* "E4 - A B | C5 . ." one sign for each step: a note, - goes on, . nothing. The octave only when it changes */
  function notes(s){let o=4,t=0;const l=[];for(const w of s.split(/\s+/)){if(!w||w==='|')continue;if(w==='-'){if(l.length)l[l.length-1][1]++;t++;continue}if(w==='.'){t++;continue}const m=/^([A-G])([#b]?)(\d?)$/.exec(w);if(!m)throw new Error('note '+w);if(m[3])o=+m[3];l.push([t++,1,12*(o+1)+semi(m[1],m[2])])}return{l,n:t}}
  /* "Am F G/B" */
  const chords=s=>s.split(/\s+/).filter(w=>w&&w!=='|').map(w=>{const m=/^([A-G])([#b]?)([a-z]*\d*)(?:\/([A-G])([#b]?))?$/.exec(w);if(!m||!KIND[m[3]])throw new Error('chord '+w);const r=semi(m[1],m[2]);return{name:w,pc:KIND[m[3]].map(i=>(r+i)%12),root:(r+12)%12,bass:m[4]?(semi(m[4],m[5])+12)%12:(r+12)%12}});
  /* the notes of it around one height, moving as little as possible from the one before */
  function voice(c,mid_,n,last){const all=[];for(let m=mid_-11;m<=mid_+11;m++)if(c.pc.includes(((m%12)+12)%12))all.push(m);let b=null,bs=1e9;const go=(k,l)=>{if(l.length===n){const pcs=new Set(l.map(m=>m%12));let s=(c.pc.length>=3?Math.min(3,n)-Math.min(pcs.size,3):0)*14+Math.abs(l.reduce((a,m)=>a+m,0)/n-mid_)*.9;if(!l.some(m=>m%12===(c.pc[1]%12)))s+=9;if(last)for(let i=0;i<n;i++)s+=Math.abs(l[i]-(last[i]===undefined?mid_:last[i]));if(l[n-1]-l[0]>14)s+=6;if(s<bs){bs=s;b=l}return}for(let i=k;i<all.length;i++)if(!l.length||all[i]-l[l.length-1]>=3)go(i+1,[...l,all[i]])};go(0,[]);return b||all.slice(0,n)}
  const near=(pc,m)=>{let q=m-((m-pc)%12+12)%12;if(m-q>6)q+=12;return q};
  /* how one is put together: beats a bar, how fast, and who plays what from which bar on. Comes out as a list of notes with times */
  function compile(q){let sd=q.seed||5;const R=()=>(sd=sd*16807%2147483647)/2147483647,E=[],B=q.beats,bars=q.bars;
    const put=(b,i,m,d,v,p=0,h=.007)=>{if(b<-.001||b>=bars*B)return;E.push({b:b,o:(R()-.5)*2*h,i,m,d,v:v*(.92+.16*R()),p})};
    q.play({
      /* a melody. u: how long one step is, t: that much higher, len: how much of its length is held */
      tune(bar,i,s,v,{u=.5,t=0,len=.94,p=0,h=.008}={}){const n=notes(s);for(const[a,l,m]of n.l){/* it swells a little towards the middle of every four bars */const w=.88+.17*Math.sin(((a*u/B)%4)/4*Math.PI);put(bar*B+a*u,i,m+t,l*u*len,v*w*(a*u%B<.01?1.05:(a*u)%1<.01?1:.90),p,h)}return n.n*u/B},
      /* chords, one a bar, by a pattern: f(put here, the chord, its notes, which bar) */
      by(bar,s,f,{mid=60,n=3}={}){let last=null;chords(s).forEach((c,k)=>{const l=voice(c,mid,n,last);last=l;f((b,i,m,d,v,p,h)=>put((bar+k)*B+b,i,m,d,v,p,h),c,l,k)});return this},
      hit(bar,n,i,s,v,{u=.5,p=0}={}){/* drums: "x . o ." */const w=s.split(/\s+/).filter(w=>w&&w!=='|');for(let k=0;k<n;k++)w.forEach((c,j)=>{if(c!=='.')put((bar+k)*B+j*u,i,c==='x'?1:c==='X'?2:0,.2,v*(c==='X'?1.25:c==='o'?.6:1),p,.005)})},
      put,near,voice,chords,R});
    /* beats become seconds. rit: from this bar on it gets slower and slower */
    const s0=60/q.bpm,b0=(q.rit===undefined?bars:q.rit)*B,b1=bars*B,sec=b=>b<=b0?b*s0:s0*(b0+(b-b0)+(q.slow||.35)*(b-b0)*(b-b0)/(b1-b0)/2);
    for(const e of E){e.t=Math.max(0,sec(e.b)+e.o);e.d=sec(e.b+e.d)-sec(e.b)}E.sort((a,b)=>a.t-b.t);return{E,T:sec(b1)}}

  /* ---- the tune of the village. A slow waltz that would like to be a little spooky, and isn't ---- */
  const A1='E4 - A B C5 - | B4 - A - E - | F4 - A B C5 - | B4 - G - - - | D4 - F G A - | C5 - A4 - E - | G#4 - B C5 D - | B4 - - - . .',
    A2='E4 - A B C5 - | E5 - D C A4 - | F4 - A B C5 - | E5 - D C G4 - | A4 - D5 E F - | E5 - C - A4 - | B4 - C5 B4 G# - | A4 - - - . .',
    B1='F5 - - E D C | E5 - - D C G4 | D5 - - C A4 F | C5 - - - . . | F5 - - E D C | E5 - - G E C | D5 - B4 - G# - | E5 - - - . .',
    /* somebody else, a little lower, the last time */
    A2_='C4 - E G A - | C5 - B4 A E - | C4 - F G A - | C5 - B4 A E - | F4 - F G A - | C5 - A4 - E - | G#4 - A G# E - | E4 - - - . .',
    CA1='Am Am F C Dm Am E7 E7',CA2='Am Am F C Dm Am E7 Am',CB='F C Dm Am F C E7 E7',ALL=CA1+' '+CA2+' '+CB+' '+CA2;
  const oom=(bass,ch,vb,vc,{two=true}={})=>(put,c,l,k)=>{const r=MUSIC_.near(c.bass,43);put(0,bass,k%2&&c.pc.length<4?MUSIC_.near((c.root+7)%12,43):r,1.2,vb);l.forEach((m,j)=>{put(1,ch,m,.55,vc,-.12+.12*j);if(two)put(2,ch,m,.5,vc*.82,-.12+.12*j)})},
    hold=(i,v,d)=>(put,c,l)=>l.forEach((m,j)=>put(0,i,m,d,v,-.2+.2*j)),
    /* broken up, up and down */
    roll=(i,v,pat,u,p=.15)=>(put,c,l)=>{const r=MUSIC_.near(c.bass,45),w=[r,...l,l[0]+12,l[1]+12,l[2]+12];pat.forEach((k,j)=>{if(k>=0)put(j*u,i,w[k],1.6,v*(j?k>3?.82:.9:1.12),p*(j%2?1:-1),.010)})};
  const MUSIC_={near};

  const P={
    /* the square, the houses around it */
    village:{beats:3,bpm:112,bars:77,rit:72,slow:.6,seed:11,rest:[34,60],play(o){
      o.by(0,'Am Am F E7',oom('bass','harp',.42,.20));
      const a=4;o.by(a,ALL,oom('bass','harp',.44,.21));o.tune(a,'clar',A1,.30);o.tune(a+8,'clar',A2,.32);o.tune(a+8,'box',A2,.17,{t:12,p:.25});o.tune(a+16,'oca',B1,.30,{p:-.1});o.by(a+16,CB,hold('pad',.13,2.9),{mid:57});o.tune(a+24,'clar',A2,.32);o.tune(a+24,'box',A2,.17,{t:12,p:.25});
      o.by(a+32,'Am Am F E7',oom('bass','harp',.42,.20));
      const b=a+36;o.by(b,ALL,oom('bass','pizz',.46,.21));o.by(b,ALL,hold('acc',.085,2.7),{mid:58});o.hit(b,32,'shake','. . x . x .',.055,{p:.3});o.hit(b,32,'tek','. . o . . .',.05,{p:-.25});
      o.tune(b,'oca',A1,.29);o.tune(b+8,'oca',A2,.30);o.tune(b+8,'clar',A2_,.18,{p:-.2});o.tune(b+16,'clar',B1,.31);o.tune(b+16,'box','. . . . . . | . . . . E6 D | C6 - - - - - | . . A5 B C6 E | . . . . . . | . . . . G5 C6 | B5 - - - - - | . . G#5 B E6 -',.14,{p:.3});o.tune(b+24,'oca',A2,.30);o.tune(b+24,'clar',A2_,.18,{p:-.2});o.tune(b+24,'box',A2,.13,{t:12,p:.3});
      o.by(b+32,'Am F Am',oom('bass','harp',.40,.18));o.put((b+35)*3,'harp',45,3,.34);[57,60,64,69,72,76].forEach((m,j)=>o.put((b+35)*3+.12+j*.14,'harp',m,3,.22,-.3+.1*j))}},
    /* the same one at home, half asleep */
    home:{beats:3,bpm:80,bars:35,rit:31,slow:.7,seed:23,rest:[45,75],play(o){
      const br=[0,1,2,4,3,2];o.by(0,'Am F',roll('harp',.19,br,.5));o.by(2,CA1+' '+CB+' '+CA2,roll('harp',.18,br,.5));o.by(2,CA1+' '+CB+' '+CA2,hold('pad',.10,2.9),{mid:56});
      o.tune(2,'box',A1,.28,{t:12,h:.014});o.tune(10,'box',B1,.27,{h:.014});o.tune(18,'box',A2,.29,{t:12,h:.014});o.tune(18,'oca',A2_,.12,{p:-.15});o.by(26,'Am F Am F Am',roll('harp',.17,br,.5));o.tune(26,'box','. . . . E6 D | C6 - - - - - | . . . . E6 D | C6 - - - - - | A5 - - - - -',.20,{h:.014});o.by(26,'Am F Am F Am',hold('pad',.09,2.9),{mid:56});
      o.put(93,'harp',45,3,.26);[57,64,69,72].forEach((m,j)=>o.put(93.1+j*.2,'harp',m,3,.17))}},
    /* the woods, and whatever has no name. A few notes, and a lot of air */
    woods:{beats:4,bpm:64,bars:19,rit:17,slow:.5,seed:31,rest:[38,70],play(o){
      const C='Dm9 G/D Dm9 G/D Bb F/A Gm7 A',br=[0,1,2,3,5,3,2,1];o.by(0,'Dm9',roll('harp',.22,br,.5));for(const b of[1,9]){o.by(b,C,roll('harp',.21,br,.5));o.by(b,C,hold('pad',.12,3.9),{mid:57})}
      o.tune(1,'oca','. . A4 - D5 - E - | E5 - D - B4 - - - | . . A4 - D5 - E - | D5 - - - - - . . | F5 - - E D - C - | A4 - C5 - - - - - | Bb4 - A G A - Bb - | A4 - - - - - . .',.27);
      o.tune(9,'clar','. . A3 - D4 - E - | F4 - E D B3 - - - | . . A3 - D4 - F - | E4 - - - D - . . | F4 - G A Bb - A - | F4 - C - - - - - | Bb3 - D4 - G - F - | E4 - - - C# - . .',.25,{p:-.1});o.tune(9,'box','. . . . . . . . | . . . . . . D5 G | B5 - - - . . . . | . . . . . . A5 B | D6 - - - . . . . | . . . . C6 A5 F - | . . . . . . . . | . . . . A5 C#6 E -',.13,{p:.3});
      o.by(17,'Dm9 Dm',roll('harp',.18,[0,1,2,3,5,-1,-1,-1],.5))}},
    /* up on the hills with the sheep, and out at the farm */
    meadow:{beats:3,bpm:100,bars:36,rit:33,slow:.5,seed:41,rest:[36,64],play(o){
      const C1='F F Bb C F Dm C7 F',C2='Dm Am Bb C F Dm Gm C7',br=[0,2,3,4,3,2],M1='A4 - C5 D - C | A4 - - G A - | Bb4 - D5 F - D | C5 - - - . . | A4 - C5 D - F | E5 - D C - A4 | Bb4 - A G - E | F4 - - - . .',M2='F5 - E D - C | C5 - A4 C5 - - | D5 - C Bb4 - A | G4 - - - . . | A4 - C5 D - F | E5 - D C - A4 | Bb4 - A G - E | G4 - - - . .';
      o.by(0,'F F',roll('harp',.22,br,.5));o.by(2,C1+' '+C2+' '+C1,roll('harp',.21,br,.5));o.by(2,C1+' '+C2+' '+C1,(put,c,l,k)=>{put(0,'acc',53,2.95,.06,-.2,0);put(0,'acc',48,2.95,.05,.2,0)});
      o.tune(2,'oca',M1,.30);o.tune(10,'oca',M2,.30);o.tune(18,'oca',M1,.28);o.tune(18,'clar','F4 - A Bb - A | F4 - - E F - | D4 - F Bb - F | E4 - - - . . | F4 - A Bb - A | G4 - F E - F | D4 - F E - Bb3 | A3 - - - . .',.17,{p:-.2});
      o.by(26,C1,roll('harp',.19,br,.5));o.tune(26,'box',M1,.20,{t:12,p:.2});o.by(34,'F',roll('harp',.18,[0,1,2,3,4,5],.5))}},
    /* by the water */
    water:{beats:4,bpm:58,bars:18,rit:16,slow:.5,seed:53,rest:[40,70],play(o){
      const C='Em7 Cmaj7 G D Em7 Cmaj7 Am7 D',br=[0,2,3,4,5,4,3,2];for(const b of[0,8]){o.by(b,C,roll('harp',.16,br,.5));o.by(b,C,hold('pad',.12,3.9),{mid:57,n:3})}
      const M='B4 - E5 - G - - - | F#5 - E - B4 - - - | D5 - - B4 G - - - | A4 - - - - - . . | B4 - E5 - G - - - | A5 - G - E - - - | E5 - D - C - A4 - | B4 - A - - - . .';o.tune(0,'box',M,.24,{t:12,h:.014});/* and once more, from the other shore */o.tune(.25,'box',M,.08,{t:12,p:-.5,h:.014});o.tune(8,'oca',M,.26);o.tune(8,'box','. . . . . . B5 E6 | . . . . . . . . | . . . . D6 B5 - - | . . F#5 A D6 - - - | . . . . . . B5 E6 | . . . . . . G5 C6 | . . . . . . . . | . . D5 F# A - - -',.12,{t:0,p:.35});
      o.by(16,'Em Em',roll('harp',.15,[0,1,2,3,4,5,-1,-1],.5));o.put(64,'box',88,4,.14)}},
    /* the marsh, the ruin, the burnt fields, the graves. It only waits */
    dark:{beats:4,bpm:50,bars:14,rit:13,slow:.4,seed:61,rest:[30,55],play(o){
      const C='Dm Dm Bb A Dm Gm A Dm Dm Bb Gm A7 Dm Dm';o.by(0,C,hold('ooh',.115,3.9),{mid:55});for(const b of[0,4,8,12])o.put(b*4,'low',0,5,.20);
      o.by(0,C,(put,c,l,k)=>{put(0,'bass',MUSIC_.near(c.bass,38),3,.22);if(k%2)put(2.5,'bass',MUSIC_.near(c.root,38),1,.13)});
      o.tune(0,'box','. . . . . . A5 - | D6 - - - Eb - D - | . . . . F5 - - - | E5 - - - . . . . | . . D6 - C# - D - | . . . . Bb5 - G - | A5 - - - G# - A - | . . . . . . . . | . . . . . . A5 - | D6 - - - F - E - | Eb6 - D - Bb5 - - - | C#6 - - - A5 - - - | D6 - - - - - - - | . . . . . . . .',.17,{h:.02,p:.15});
      o.tune(4,'clar','D4 - - - - - E - | F4 - - - - E D - | E4 - - - C# - - - | D4 - - - - - . .',.16,{p:-.2})}},
    /* the church */
    church:{beats:4,bpm:52,bars:17,rit:15,slow:.5,seed:71,rest:[25,45],play(o){
      const C='Dm A Bb F Gm Dm Asus4 A Dm C Bb A Gm Dm A7 Dm Dm';o.by(0,C,hold('org',.15,3.95),{mid:58,n:4});o.by(0,C,(put,c)=>put(0,'org',MUSIC_.near(c.bass,45),3.95,.17,0,0));o.by(0,C,hold('ooh',.07,3.9),{mid:62});
      o.tune(0,'org','F4 - G A | A4 - - - | D5 - C Bb4 | A4 - C5 - | Bb4 - A G | A4 - - F | E4 - D - | E4 - - - | F4 - G A | C5 - - G4 | F4 - G - | E4 - - - | D4 - E F | A4 - - - | G4 - F E | D4 - - - | D4 - - -',.16,{u:1,t:12,h:.004})}},
    /* what's left of the show. The same waltz they always had, but nobody has turned the handle right for a long time */
    show:{beats:3,bpm:126,bars:42,rit:33,slow:2.2,seed:83,rest:[26,48],wob:.55,play(o){
      const C='C C G7 C C Am D7 G7 C C F Dm C G7 C C',D='Fm C G7 C Fm C D7 G7',M='G4 - F# G E5 - | D5 - C G4 - - | F4 - E F D5 - | C5 - B4 C5 - - | G4 - F# G E5 - | E5 - D C A4 - | A4 - G# A D5 - | B4 - - - . . | G4 - F# G E5 - | D5 - C G4 - - | A4 - G# A F5 - | E5 - D A4 - - | G4 - C5 - E - | D5 - B4 - G - | C5 - - - - - | . . . . . .';
      o.by(0,'C C',oom('pizz','org',.34,.075));o.by(2,C,oom('pizz','org',.34,.075));o.tune(2,'org',M,.16,{t:12});o.tune(2,'box',M,.13,{t:12,p:.2});o.by(18,D,oom('pizz','org',.32,.075));o.tune(18,'org','Ab4 - - C5 F - | E5 - D C - - | D5 - C# D B4 - | C5 - - - . . | Ab4 - - C5 F - | G5 - F# G E - | F#5 - E D C - | B4 - - - . .',.15,{t:12});
      o.by(26,C,oom('pizz','org',.30,.07));o.tune(26,'box',M,.17,{t:12})}},
    /* somebody remembers something */
    memory:{beats:3,bpm:70,bars:34,rit:30,slow:.6,seed:91,rest:[4,8],wob:.22,play(o){
      o.by(1,CA1+' '+CB+' '+CA2+' Am F Am Am',hold('ooh',.10,2.9),{mid:57});o.tune(1,'box',A1,.25,{t:12,h:.018});o.tune(9,'box',B1,.24,{h:.018});o.tune(17,'box',A2,.25,{t:12,h:.018});o.by(1,CA1+' '+CB+' '+CA2,(put,c,l,k)=>{if(k%2===0)put(0,'harp',MUSIC_.near(c.bass,45),4,.20)});o.tune(26,'box','. . . . E6 D | C6 - - - - - | . . . . E6 D | A5 - - - - -',.18,{h:.018})}},
    /* ---- something is after her. Quick and mischievous, more a chase than a war ---- */
    fight:{beats:2,bpm:132,bars:56,seed:17,loop:8,play(o){
      const u=1/3,A='Dm Dm Gm Dm Bb Gm A7 A7',B='Dm Dm Gm Dm Bb A7 Dm Dm',D='Dm Eb Dm Eb Gm Dm A7 A7';
      const MA='F5 E F D - A4 | F5 E F D - - | G5 F G D - Bb4 | A5 - G F - E | F5 - D Bb4 - D5 | G5 F E D - Bb4 | C#5 - E G - F | E5 - C# A4 - -',MB='F5 E F D - A4 | F5 E F A - - | G5 F G Bb - G | F5 - E D - A4 | Bb4 - D5 F - D | E5 D C# Bb4 - A | D5 - - - - A4 | D5 - - . . .',MD='D4 - D F - D | Eb4 - Eb G - Eb | D4 - D F - A | Bb4 - G Eb - - | G4 - Bb D5 - Bb4 | A4 - F D - F | E4 - G C#5 - E | G5 F E C# Bb4 A';
      const tar=(vb,vc)=>(put,c,l,k)=>{put(0,'bass',MUSIC_.near(c.bass,41),.5,vb);put(1,'bass',MUSIC_.near((c.root+7)%12,41),.45,vb*.8);l.slice(1).forEach((m,j)=>{put(2*u,'pizz',m,.2,vc,-.2+.4*j);put(1+2*u,'pizz',m,.2,vc*.9,-.2+.4*j)})};
      /* eight bars to get going, only the first time */
      o.by(0,'Dm Dm Dm Dm Dm Dm Eb A7',tar(.42,.20));o.tune(0,'clar','D4 . . . . . | . . . . . . | D4 . . F . . | E4 . . . . . | D4 . D F . F | A4 . A D5 . D | Eb5 - D Bb4 - G | A4 - C#5 E - G',.24,{u});
      const S=[[8,A,MA,'clar',0],[16,B,MB,'clar',0],[24,D,MD,'clar',0],[32,A,MA,'oca',0],[40,B,MB,'clar',0],[48,D,MD,'acc',0]];for(const[b,c,m,i,t]of S){o.by(b,c,tar(.46,.21));o.tune(b,i,m,i==='acc'?.20:.31,{u,t,len:.8})}
      o.tune(40,'box',MB,.13,{u,t:12,p:.3});o.by(24,D,hold('acc',.075,1.9),{mid:58});o.by(48,D,hold('acc',.06,1.9),{mid:58});
      o.hit(0,8,'doum','x . . . . .',.34,{u});o.hit(8,48,'doum','x . . o . .',.38,{u});o.hit(4,52,'tek','. . o x . o',.13,{u,p:-.2});o.hit(8,48,'shake','x . x x . x',.075,{u,p:.25});o.hit(24,8,'wood','x . . x . o',.09,{u,p:.3});o.hit(48,8,'wood','x . . x . o',.09,{u,p:.3})}},
    /* Death, and what waits at the end */
    grave:{beats:4,bpm:104,bars:36,seed:19,loop:4,play(o){
      const L='Dm Dm Bb Gm Dm Dm Eb A7',low=(v)=>(put,c,l,k)=>{const r=MUSIC_.near(c.bass,38);[0,0,7,0,1,0,7,6].forEach((d,j)=>{const m=r+(c.name==='Dm'?d:[0,0,7,0,0,0,7,0][j]);put(j*.5,j%2?'pizz':'bass',j%2?m+12:m,.4,v*(j%4?.8:1.1),0,.004)})};
      o.by(0,'Dm Dm Dm Dm',low(.34));for(const b of[4,12,20,28]){o.by(b,L,low(.40));o.by(b,L,hold('ooh',.16,3.9),{mid:58,n:4})}for(let b=0;b<36;b+=4)o.put(b*4,'low',0,5,.30);
      o.hit(0,4,'big','x . . . . . . .',.40);o.hit(4,32,'big','x . . o . . x .',.44);o.hit(4,32,'doum','. . x . . x . o',.24,{p:-.15});o.hit(12,24,'shake','x o x o x o x o',.07,{p:.25});
      /* the tune of the village, but it means it */
      o.tune(12,'acc','A4 - - - D5 - E - | F5 - - - - - - - | F5 - - - E - D - | D5 - - - Bb4 - - - | A4 - - - D5 - E - | F5 - - - A - - - | G5 - - - F - Eb - | E5 - - - C# - - -',.24);o.tune(20,'clar','D5 - A4 - F - A - | D5 - E F E - D - | D5 - Bb4 - F - Bb - | Bb4 - A G A - Bb - | A4 - F - D - F - | A4 - B C#5 D - E - | Eb5 - D - Bb4 - G - | A4 - C#5 - E - G -',.27);o.tune(28,'acc','D5 - - - A - - - | A5 - - - G - F - | F5 - - - D - - - | G5 - - - D - - - | F5 - - - D - - - | A5 - - - - - - - | Bb5 - - - G - Eb - | C#5 - - - E - - -',.24);o.tune(28,'clar','D5 - - - A - - - | A5 - - - G - F - | F5 - - - D - - - | G5 - - - D - - - | F5 - - - D - - - | A5 - - - - - - - | Bb5 - - - G - Eb - | C#5 - - - E - - -',.18,{t:-12})}}};
  /* after everything: the same tune, and this time the sun is out */
  const sun=s=>s.replace(/([A-G])(#?)/g,(m,a,b)=>b?m:a==='C'||a==='F'||a==='G'?a+'#':m);
  P.after={...P.village,seed:12,play(o){const CA='A A F#m E D A E E',CZ='A A F#m C#m D A E A',CC='F#m C#m D A D C#m E E',W=CA+' '+CZ+' '+CC+' '+CZ,a1=sun(A1),a2=sun(A2),b1=sun(B1),a3=sun(A2_);
      o.by(0,'A A D E',oom('bass','harp',.42,.20));const a=4;o.by(a,W,oom('bass','harp',.44,.21));o.tune(a,'oca',a1,.30);o.tune(a+8,'oca',a2,.31);o.tune(a+8,'box',a2,.17,{t:12,p:.25});o.tune(a+16,'clar',b1,.31,{p:-.1});o.by(a+16,CC,hold('pad',.13,2.9),{mid:57});o.tune(a+24,'oca',a2,.31);o.tune(a+24,'clar',a3,.18,{p:-.2});o.by(a+32,'A A D E',oom('bass','harp',.42,.20));
      const b=a+36;o.by(b,W,oom('bass','pizz',.46,.21));o.by(b,W,hold('acc',.09,2.7),{mid:58});o.hit(b,32,'shake','. . x . x .',.055,{p:.3});o.hit(b,32,'tek','. . o . . .',.05,{p:-.25});o.tune(b,'clar',a1,.31);o.tune(b+8,'clar',a2,.32);o.tune(b+8,'box',a2,.15,{t:12,p:.3});o.tune(b+16,'oca',b1,.30);o.tune(b+24,'clar',a2,.32);o.tune(b+24,'oca',a3,.18,{p:-.2});o.tune(b+24,'box',a2,.14,{t:12,p:.3});
      o.by(b+32,'A D A',oom('bass','harp',.40,.18));o.put((b+35)*3,'harp',45,3,.34);[57,61,64,69,73,76].forEach((m,j)=>o.put((b+35)*3+.12+j*.14,'harp',m,3,.22,-.3+.1*j))}};
  const done={};return{P,get:n=>done[n]||(done[n]=compile(P[n])),notes,chords,compile}})();
