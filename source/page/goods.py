# More to make than remedies: dyes for her clothes and potions for herself. What people give her for her help. Counts everywhere, and a list at the pot. Runs last.
# tale/goods.js has what there is (it goes into tale/bag.js), tale/gifts.js who gives her what, tale/sips.js eating and drinking
T_=ROOT+'/page/tale/'
r("/*GOODS*/",open(T_+'goods.js').read().rstrip('\n'))
r("const OUTFIT_=art.looks;\n",open(T_+'sips.js').read()+open(T_+'gifts.js').read()+"const OUTFIT_=art.looks;\n")
r("  WARD.step(dt);CALL.step(dt);","  WARD.step(dt);SIPS.step(dt);GIFTS.step();CALL.step(dt);")
r("stag.pose();HANDS.pose();","stag.pose();HANDS.pose();SIPS.pose();")
# ---- what the potions do
r("function spend(n){st.v=","function spend(n){if(SIPS.on('wind'))return;st.v=")
r("for(let i=0;i<4;i++){me.cd[i]=Math.max(0,me.cd[i]-dt);","for(let i=0;i<4;i++){me.cd[i]=Math.max(0,me.cd[i]-dt*(SIPS.on('quick')?2:1));")
# ---- a line somebody says can have a picture: what they're giving her
r("function line(q){TUTOR.line(q);const[t,mood,choices]=q;","function line(q){TUTOR.line(q);const[t,mood,choices,pic]=q;gift_.innerHTML=pic||'';gift_.hidden=!pic;inner.classList.toggle('has',!!pic);")
r("say_=$('tsay'),pick=$('tpick')","say_=$('tsay'),gift_=$('tgift'),pick=$('tpick')")
r('<div id="tin"><p id="tsay"></p>','<div id="tin"><div id="tgift" aria-hidden="true" hidden></div><p id="tsay"></p>')
# ---- who has something for her
r("{const j=JOBS.says(p);if(j)return j}if(WORRY.mine(p))","{const j=JOBS.says(p)||GIFTS.asks(p);if(j)return j}if(WORRY.mine(p))")
r("JOBS.sign(p)?JOBS.sign(p):","JOBS.sign(p)?JOBS.sign(p):GIFTS.asks(p)?'talk':")
# ---- what is kept. pages: recipes somebody gave her, news: the ones she hasn't looked at yet
r("/* what she got and hasn't looked at yet */fresh:[],","/* what she got and hasn't looked at yet */fresh:[],/* recipes people gave her, and the ones she hasn't looked at yet */pages:[],news:[],")
r("sv.fresh=Array.isArray(o.fresh)?o.fresh.filter(k=>sv.own.includes(k)):[];","sv.fresh=Array.isArray(o.fresh)?o.fresh.filter(k=>sv.own.includes(k)):[];sv.pages=Array.isArray(o.pages)?o.pages.filter((k,i,q)=>typeof k==='string'&&/^(dye:[a-z]+|wind|quick)$/.test(k)&&q.indexOf(k)===i):[];sv.news=Array.isArray(o.news)?o.news.filter(k=>sv.pages.includes(k)):[];")
r("'sneeze','cough','broth'])if(o.bag[k]>0)","'sneeze','cough','broth','heal','wind','quick','carrots','bread','pie','cheese','soup','apple','sausage','nuts','cake','biscuit'])if(o.bag[k]>0)")
# ---- in the wardrobe: the colors she can't make yet are there, too
r("...d.map(c=>dot(k+'C',c,[css(OUTFIT_.dye[c])],'',DYE[c]))])+(d.length?'':'<p>Dyes for it can be made in your pot.</p>')};",
  "...d.map(c=>dot(k+'C',c,[css(OUTFIT_.dye[c])],'',DYE[c])),...Object.keys(OUTFIT_.dye).filter(c=>!d.includes(c)).map(c=>`<button class=\"wc no\" data-dye=\"${c}\" style=\"--c:${css(OUTFIT_.dye[c])}\" aria-label=\"${DYE[c]}, not yours yet\"></button>`)])};")
r("if(b.dataset.no){let p=grid.querySelector('.hint');if(!p){p=document.createElement('p');p.className='hint';b.parentNode.after(p)}p.textContent='Not yours yet. People in town give you things like that when you help them.';return}",
  "if(b.dataset.no||b.dataset.dye){let p=grid.querySelector('.hint');if(!p){p=document.createElement('p');p.className='hint'}b.parentNode.after(p);const c=b.dataset.dye,o=c&&BAG.BOOK['dye:'+c];p.textContent=!c?'Not yours yet. People in town give you things like that when you help them.':BAG.knows('dye:'+c)?o.n+'. You can brew it in your pot, it’s in your recipe book.':o.n+'. You don’t know how to make it yet. Somebody in town might.';return}")
# ---- how it looks
i=s.index('<div id="veil"></div>');s=s[:i]+'''<style>
/* what she can eat and drink, right under her health */
#sips{display:flex;gap:7px;margin:9px 0 0 -3px;pointer-events:none}#sips[hidden],body.talks #sips,body.dressing #sips,body.cooks #sips{display:none}
#sips button{position:relative;pointer-events:auto;flex:none;width:46px;height:46px;margin:0;padding:0;border:2.5px solid var(--edge);border-radius:50%;background:radial-gradient(circle at 50% 38%,#6d5896,#43335f);box-shadow:inset 0 2px 0 #ffffff40,0 3px 8px #1a0d2a80;display:grid;place-items:center}#sips button::before{content:"";position:absolute;inset:-5px;border-radius:50%;background:conic-gradient(#ffd76a var(--u,0deg),#0000 0);-webkit-mask:radial-gradient(closest-side,#0000 calc(100% - 5px),#000 calc(100% - 4px));mask:radial-gradient(closest-side,#0000 calc(100% - 5px),#000 calc(100% - 4px))}#sips button:active{transform:scale(.92)}#sips button:disabled svg{opacity:.45}
#bars #sips svg{position:static;width:31px;height:31px;transform:none;stroke:none;stroke-width:initial}#sips b{position:absolute;right:-5px;bottom:-4px;min-width:19px;height:19px;padding:0 3px;box-sizing:border-box;border-radius:10px;background:#eeb062;border:2px solid var(--edge);font:600 12px/15px Fredoka,sans-serif;color:#2b1c3d;text-align:center}
/* what somebody is giving her, next to what they say */
#tgift{float:left;width:76px;height:76px;margin:0 14px 4px -4px;border-radius:16px;background:radial-gradient(circle,#ffe9a8,#ffd98a66 62%,#ffd98a00 74%);display:grid;place-items:center;animation:given .5s cubic-bezier(.2,1.7,.4,1)}#tgift[hidden]{display:none}@keyframes given{from{scale:.3;rotate:-14deg}}#tgift svg{overflow:visible}#tgift .wi{width:76px;height:76px;border:0;background:none;box-shadow:none}#tin.has::after{content:"";display:block;clear:both}#tin.has #tpick{clear:both}#tin.has #tsay{min-height:76px}
.wc.no{border:2.5px dashed #8a6a62;background:color-mix(in srgb,var(--c) 34%,#f1e1b6);box-shadow:none}
#gear{top:calc(env(safe-area-inset-top) + 160px)!important}
</style>
'''+s[i:]
# ---- for trying it out, on the page with the numbers
r("$('go').innerHTML=JUMPS.map(","JUMPS.unshift(['Everything to wear, all dyes and recipes',0,0,null,()=>{for(const k of['hat','coat','neck'])for(const v of OUTFIT_[k])if(v!=='none'&&!['hat:witch','coat:witch','neck:scarf'].includes(k+':'+v))gets(k+':'+v);for(const k in BAG.BOOK){if(BAG.BOOK[k].lock)BAG.teach(k);if(BAG.part(k)==='dye')gets(k)}say('It’s all yours. The wardrobe is upstairs at home.',4)}]);\n$('go').innerHTML=JUMPS.map(")
