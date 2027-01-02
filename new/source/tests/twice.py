# functions that are declared twice in the story's scope. The browser doesn't complain about those, the second one simply wins
import re,glob,collections,sys
c=collections.defaultdict(list)
for f in sorted(glob.glob('/home/claude/work/new/src/54[b-g]*.js')):
    for i,l in enumerate(open(f),1):
        for m in re.finditer(r'^    (?:let [^;]*;)?function\*?\s*([A-Za-z_$][\w$]*)\(|(?:;|\})\s*function\*?\s*([A-Za-z_$][\w$]*)\(',l):c[m.group(1) or m.group(2)].append(f.split('/')[-1]+':'+str(i))
b=[(n,l) for n,l in c.items() if len(l)>1]
for n,l in b:print('TWICE',n,l)
sys.exit(1 if b else 0)
