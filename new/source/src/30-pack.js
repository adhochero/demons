<script>
{
const $=i=>document.getElementById(i);
const D={R:64,pop:60,give:8,walk:3,sprint:6,flick:1,far:40,dodge:3.2,
  drain:13,rest:23,rwait:2,dcost:20,tired:4.4,wroll:50,wstag:.5,
  swipe:28,tele:1,edmg:1,cut:1,ehp:1,aim:.4,rage:.5,ccd:1,crowd:.42,back:7,last:2,jobs:1,visits:100,linger:90,gift:10,cheer:5,k0:.9,d0:9,k1:7,d1:45,k3:8,k2:10};
const T=Object.assign({},D);
/* the pop-through distance went from 80 to 60: that replaces an older saved one, once. After that the slider is remembered as before */
try{const o=JSON.parse(localStorage.getItem('wm-tune2')||'{}');if(!o.pop60)delete o.pop;if(!o.rest23){delete o.drain;delete o.rest}if(!o.cool)for(const k of['k0','k1','k2','k3','d0','d1','ehp','crowd','back','gift','cheer'])delete o[k];if(!o.snap)delete o.flick;Object.assign(T,o)}catch(e){}T.pop60=T.rest23=T.cool=T.snap=1;
/* what the player owns */
const sv={bound:[],active:null,mark:null,mill:0,/* how she looks, see OUTFIT */look:{},/* when it was saved, and how long somebody has played it, in seconds */at:0,time:0,/* what she got and hasn't looked at yet */fresh:[],/* recipes people gave her, and the ones she hasn't looked at yet */pages:[],news:[],/* what she has been given to wear */own:[],worry:null,tut:0,road:0,know:[],free:[],/* the one that's with her is missing out there: for each kind the number of its home, like in free */from:{},/* the ones from the story live out there, too. A game from before that doesn't know yet where */kin:1,seen:[],/* the kinds she has calmed down at least once */met:[],vow:null,/* what lies where she went down, and how often the hunter has carried her */lost:[],/* where the one from the river lies, right and up */left:null,camp:0,/* which of his spots he's at */fire:0,/* what people are waiting for, see JOBS */jobs:[],cures:0,heard:[],read:[],/* the story: the chapter, what has happened, the bag, the recipe she's working on */ch:0,did:[],bag:{},brew:null,/* 0 day, 1 it's getting dark, 2 night, and which day it is, see DAY */hour:0,day:0};
/* everything there is to get and to learn, see TUTOR */
const KNOW=['stick','run','roll','stam','heart','s0','s1','s2','s3','map','book','smoke','circle','hide','call','read','home','bag','odd','cure',/* hints she has seen */'bar','cloth','crawl','ring','night','eat','hug','watch'];
/* older saves: Wickhorn became Fire, Widowillow became The Dark */
const okSave=o=>{if(!o)return;const K=['imp','brute','hexer','boss','fire','dark','snake','spider','knife','storm','cherub'],now=k=>({wick:'fire',widow:'dark'})[k]||k,a=now(o.active);sv.bound=(Array.isArray(o.bound)?o.bound:[]).map(now).filter((k,i,q)=>K.includes(k)&&q.indexOf(k)===i);sv.active=sv.bound.includes(a)?a:null;sv.mill=o.mill===2?3:[1,3,4].includes(o.mill)?o.mill:0;sv.own=Array.isArray(o.own)?o.own.filter((k,i,q)=>typeof k==='string'&&/^(hat|coat|neck|dye):[a-z]+$/.test(k)&&q.indexOf(k)===i):[];sv.look=o.look&&typeof o.look==='object'?{...o.look}:{};sv.at=o.at>0?+o.at:0;sv.time=o.time>0?+o.time:0;sv.fresh=Array.isArray(o.fresh)?o.fresh.filter(k=>sv.own.includes(k)):[];sv.pages=Array.isArray(o.pages)?o.pages.filter((k,i,q)=>typeof k==='string'&&/^(dye:[a-z]+|wind|quick)$/.test(k)&&q.indexOf(k)===i):[];sv.news=Array.isArray(o.news)?o.news.filter(k=>sv.pages.includes(k)):[];/* a game from before that */if(o.scarf==='silk'){if(!sv.own.includes('neck:silk'))sv.own.push('neck:silk');if(!sv.look.neck)sv.look.neck='silk'}sv.worry=o.worry||null;const nums=l=>Array.isArray(l)?l.filter(n=>Number.isInteger(n)&&n>=0&&n<4096):[];sv.free=nums(o.free);sv.kin=o.kin?1:0;sv.from={};if(o.from&&typeof o.from==='object')for(const k of K)if(nums([o.from[k]]).length)sv.from[k]=o.from[k];sv.met=Array.isArray(o.met)?o.met.filter(k=>K.includes(k)):null;sv.seen=nums(o.seen);sv.road=o.road>0&&o.road<200?+o.road:0;
  /* a game from before you had to learn all this: whoever has done something in it knows it already. Whoever hasn't starts at the beginning */
  if(Array.isArray(o.know)){sv.know=o.know.filter(k=>KNOW.includes(k));sv.tut=isFinite(o.tut)&&o.tut!==null?+o.tut:0}else{const old=sv.bound.length||sv.mill||o.tut>=99;sv.know=old?[...KNOW]:[];sv.tut=old?99:0}
  /* a game from before there was a story: it begins at her place, and what that smoke is she has yet to find out */
  if(o.ch>0||sv.tut<99)sv.ch=o.ch>0&&o.ch<13?Math.floor(o.ch):0;else{sv.ch=1;if(sv.mill<4)sv.mill=0;sv.know=sv.know.filter(k=>!['smoke','odd','why','home','bag','map'].includes(k))}sv.did=Array.isArray(o.did)?o.did.filter(k=>typeof k==='string'&&k.length<20).slice(0,99):[];sv.bag={};if(o.bag&&typeof o.bag==='object')for(const k in o.bag)if(/^[a-z]{2,12}$/.test(k))if(o.bag[k]>0)sv.bag[k]=Math.min(99,Math.floor(o.bag[k]));sv.brew=typeof o.brew==='string'&&/^[a-z]{2,12}$/.test(o.brew)?o.brew:null;sv.hour=[1,2].includes(o.hour)?o.hour:0;sv.day=o.day>0?Math.floor(o.day):0;sv.lost=(Array.isArray(o.lost)?o.lost:[]).filter(q=>q&&q.x===+q.x&&q.z===+q.z&&q.bag&&typeof q.bag==='object').slice(0,6).map(q=>{const b={};for(const k in q.bag)if(/^[a-z]{2,12}$/.test(k))if(q.bag[k]>0)b[k]=Math.min(99,Math.floor(q.bag[k]));return{x:+q.x,z:+q.z,bag:b}}).filter(q=>Object.keys(q.bag).length);sv.left=Array.isArray(o.left)&&o.left.length===2&&o.left.every(v=>v===+v&&Math.abs(v)<400)?[+o.left[0],+o.left[1]]:null;sv.camp=o.camp>0?Math.floor(o.camp):0;sv.fire=o.fire>0&&o.fire<8?Math.floor(o.fire):0;sv.jobs=o.jobs;sv.cures=o.cures;sv.heard=o.heard;sv.read=o.read;
  /* the page was closed while she was binding this one. It has found its way to the coven */
  if(K.includes(o.vow)&&!sv.bound.includes(o.vow)){sv.bound.push(o.vow);for(const k of['book','circle'])if(!sv.know.includes(k))sv.know.push(k)}sv.mark=Array.isArray(o.mark)&&o.mark.length===3&&isFinite(o.mark[0])&&isFinite(o.mark[1])?[+o.mark[0],+o.mark[1],String(o.mark[2]).slice(0,40)]:null};
/* ?new at the end of the address: a new game in a drawer of its own, the other one stays as it is. It starts over every time you open it, and goes on after a reload */
const NEW=/[?&#]new\b/.test(location.search+location.hash),GAMES=['demons2-save',...[2,3,4,5,6].map(n=>'demons2-save-'+n)],read_=k=>{try{const o=JSON.parse(localStorage.getItem(k)||'null');return o&&typeof o==='object'?o:null}catch(e){return null}},
  GO=(()=>{try{const k=sessionStorage.getItem('demons2-go');sessionStorage.removeItem('demons2-go');return GAMES.includes(k)?k:null}catch(e){return null}})(),/* and a new witch comes first */MAKE=(()=>{try{const k=sessionStorage.getItem('demons2-make');sessionStorage.removeItem('demons2-make');return!!k&&!!GO}catch(e){return false}})(),SAVE=NEW?'demons2-new':GO||(GAMES.map(k=>[k,read_(k)]).filter(q=>q[1]).sort((a,b)=>(b[1].at||0)-(a[1].at||0))[0]||GAMES)[0];if(NEW)try{const n=performance.getEntriesByType('navigation')[0];if(!n||n.type==='navigate')localStorage.removeItem(SAVE)}catch(e){}
/* a game from before there was a story starts over with it. What was there is put aside */
try{const o=JSON.parse(localStorage.getItem(SAVE)||'null');if(o&&o.ch===undefined){localStorage.setItem('demons2-before',JSON.stringify(o));localStorage.removeItem(SAVE)}else okSave(o)}catch(e){console.warn('save:',e)}
/* wiped: this game is gone, nothing may write it down again before the page has closed */
let wiped=false;const anew=()=>{wiped=true;try{localStorage.removeItem(SAVE)}catch(e){}location.reload()};
const keep=()=>{if(wiped)return;sv.at=Date.now();try{localStorage.setItem(SAVE,JSON.stringify(sv))}catch(e){}};
const save=()=>{try{localStorage.setItem('wm-tune2',JSON.stringify(T))}catch(e){}};

/* ---------- unpacking ---------- */
/* The world and the coven come packed at the end of this page: a plain "deflate" block, written out as text */
const PACK=(()=>{
  const inflate=(u,n)=>{const o=new Uint8Array(n);let p=0,b=0,k=0,w=0;
    const bits=c=>{while(k<c){b|=u[p++]<<k;k+=8}const v=b&(1<<c)-1;b>>>=c;k-=c;return v};
    const table=L=>{let m=1,c=0;for(const l of L)if(l>m)m=l;const T=new Uint16Array(1<<m);for(let l=1;l<=m;l++,c<<=1)for(let i=0;i<L.length;i++)if(L[i]===l){let r=0;for(let j=0;j<l;j++)r|=(c>>j&1)<<l-1-j;for(let j=r;j<1<<m;j+=1<<l)T[j]=i<<4|l;c++}return[T,(1<<m)-1]};
    const sym=T=>{while(k<15){b|=u[p++]<<k;k+=8}const v=T[0][b&T[1]];b>>>=v&15;k-=v&15;return v>>4};
    const LB=[],LX=[],DB=[],DX=[];for(let i=0,l=3;i<28;i++){LX[i]=i<4?0:(i>>2)-1;LB[i]=l;l+=1<<LX[i]}LB[28]=258;LX[28]=0;for(let i=0,d=1;i<30;i++){DX[i]=i<2?0:(i>>1)-1;DB[i]=d;d+=1<<DX[i]}
    for(let end=0;!end;){end=bits(1);const t=bits(2);
      if(t===0){k=b=0;const l=u[p]|u[p+1]<<8;p+=4;o.set(u.subarray(p,p+l),w);p+=l;w+=l;continue}
      let A,B;if(t===1){const l=new Uint8Array(288).fill(8);l.fill(9,144,256);l.fill(7,256,280);A=table(l);B=table(new Uint8Array(30).fill(5))}
      else{const a=bits(5)+257,c=bits(5)+1,h=bits(4)+4,q=new Uint8Array(19);[16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15].slice(0,h).forEach(i=>q[i]=bits(3));const H=table(q),l=new Uint8Array(a+c);
        for(let i=0;i<a+c;){const s=sym(H);if(s<16)l[i++]=s;else{const v=s===16?l[i-1]:0;let r=s===16?3+bits(2):s===17?3+bits(3):11+bits(7);while(r--)l[i++]=v}}A=table(l.subarray(0,a));B=table(l.subarray(a))}
      for(;;){const s=sym(A);if(s<256)o[w++]=s;else if(s===256)break;else{let l=LB[s-257]+bits(LX[s-257]);const e=sym(B),d=DB[e]+bits(DX[e]);while(l--){o[w]=o[w-d];w++}}}}
    return o};
  return id=>{const el=document.getElementById(id),s=atob(el.textContent.trim()),u=new Uint8Array(s.length);for(let i=0;i<s.length;i++)u[i]=s.charCodeAt(i);const o=inflate(u,+el.dataset.size);el.remove();return o}})();

