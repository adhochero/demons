# Starting over: nothing of the old game may be left, not in what's saved and not in what's going on right now. Runs last
r("sv.lost=[];sv.camp=sv.fire=0}TALE.halt();","sv.lost=[];sv.camp=sv.fire=0;sv.jobs=[];sv.heard=[];sv.read=[];sv.cures=0;sv.seen=[];SEEN.clear();sv.free=[];for(const h of haunts){h.free=h.friend=false;h.back=0}for(const i in berserk)berserk[i].seen=false;EVE.now(0)}TALE.halt();")
# "First day: the boat" in the list wipes this game and opens the page again, so it's exactly what a new player gets
r("const keep=()=>{try{localStorage.setItem(SAVE,","/* wiped: this game is gone, nothing may write it down again before the page has closed */\nlet wiped=false;const anew=()=>{wiped=true;try{localStorage.removeItem(SAVE)}catch(e){}location.reload()};\nconst keep=()=>{if(wiped)return;try{localStorage.setItem(SAVE,")
r("0,0,null,()=>{sv.bound=[];summon(null);MILL.again();TUTOR.begin(i)}]),","0,0,null,()=>{if(!i)return anew();sv.bound=[];summon(null);MILL.again();TUTOR.begin(i)}]),")
# a save that can't be read says so. What's behind the mistake would be lost without a word
r("localStorage.removeItem(SAVE)}else okSave(o)}catch(e){}","localStorage.removeItem(SAVE)}else okSave(o)}catch(e){console.warn('save:',e)}")
