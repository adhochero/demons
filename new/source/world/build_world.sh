#!/bin/bash
# the world, from core.js and fill.js to what's in the page: ./build_world.sh
set -e
cd /home/claude/work/new/world; python3 wbuild.py out/cook_src.html '[]' 0 fill.js; python3 cook_make.py; python3 cook2.py; python3 merge.py; python3 clear.py; python3 pack.py
python3 - <<'P'
import base64
D='/home/claude/work/new/';b=open(D+'world/out/world.bin','rb').read();open(D+'data/world.b64','w').write(base64.b64encode(b).decode());open(D+'data/world.list.json','w').write(open(D+'world/out/world.meta.json').read());n=len(open(D+'world/out/world.raw','rb').read())
import re;p=D+'src/00-head.html';s=open(p).read();s,k=re.subn(r'id="world-data" data-size="\d+"','id="world-data" data-size="%d"'%n,s);assert k==1;open(p,'w').write(s);print('raw',n)
P
# the models of the story are the same in the page
python3 - <<'P'
D='/home/claude/work/new/';p=D+'src/32-buildings.js';s=open(p).read();i=s.index("/* ================= what the story needs: the church by the lane");s=s[:i]+open(D+'world/story_models.js').read();open(p,'w').write(s)
P
