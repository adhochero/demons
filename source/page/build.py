# build15, then the story, and then what came up while playing it. python3 build.py out.html
import os
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
import sys
q=open(ROOT+'/page/base_page.py').read();i=q.index("open(sys.argv[1],'w').write(s)");exec(q[:i])
exec(open(ROOT+'/page/story.py').read())
exec(open(ROOT+'/page/tuned.py').read())
open(sys.argv[1],'w').write(s);print(len(s))
