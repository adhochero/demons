# the models the live game needs, without the ones nothing uses.  -> models.js
import os
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
import json,subprocess,os
os.chdir(ROOT+'/page');m=json.load(open('world.meta.json'));json.dump([b[0] for b in m['builds']],open('/tmp/need.json','w'));f=open('../world/fill.js').read()
def grab(a,b):i=f.index(a);j=f.index(b,i);return f[i:j]
x=grab("BUILD.home=()=>","const covenHouse")+grab("M_.cauldron=","/* a smouldering camp fire */")+grab("M_.gateleaf=","M_.ladder=")+grab("M_.ladder=","/* the town: fifteen houses")
k=f.index("{const o=clay(),n=9;for(let i=0;i<n;i++){const x0=-3+i*6/n");e=f.index("M_.fall=o;",k);x+="M_.fall=(()=>"+f[k:e]+"return o})();\n"
open('fill_models.js','w').write(x);W=ROOT+'/world/'
print(subprocess.run(['node','shake.js','models.js','/tmp/need.json']+[W+n for n in('props.js','props2.js','props3.js','town.js','kit.js','houses.js')]+['fill_models.js'],capture_output=True,text=True).stdout[:200])
