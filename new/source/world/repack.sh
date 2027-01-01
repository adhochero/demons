#!/bin/bash
# only the last steps: after a change in clear.py
set -e
cd /home/claude/work/new/world; python3 clear.py | tail -1; python3 pack.py | tail -1
python3 - <<'P'
import base64,re
D='/home/claude/work/new/';b=open(D+'world/out/world.bin','rb').read();open(D+'data/world.b64','w').write(base64.b64encode(b).decode());open(D+'data/world.list.json','w').write(open(D+'world/out/world.meta.json').read());n=len(open(D+'world/out/world.raw','rb').read())
p=D+'src/00-head.html';s=open(p).read();s,k=re.subn(r'id="world-data" data-size="\d+"','id="world-data" data-size="%d"'%n,s);assert k==1;open(p,'w').write(s);print('raw',n)
P
