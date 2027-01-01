# runs a bit of JavaScript in the game and prints what comes out: python3 ev.py PAGE "JS expression"
import sys,json;sys.path.insert(0,'/home/claude/work/new/t')
import nl
async def fn(pg):print(json.dumps(await pg.evaluate("()=>{const r=(()=>{"+sys.argv[2]+"})();return r===undefined?null:r}"),ensure_ascii=False))
nl.go(sys.argv[1],fn)
