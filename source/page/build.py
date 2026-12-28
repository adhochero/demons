# build15, then the story, then what came up while playing it, her job, walls that only open when they have to, the hunter's fire, what's different after the end, and smaller things from later. python3 build.py out.html
import os
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
import sys
q=open(ROOT+'/page/base_page.py').read();i=q.index("open(sys.argv[1],'w').write(s)");exec(q[:i])
exec(open(ROOT+'/page/story.py').read())
exec(open(ROOT+'/page/tuned.py').read())
exec(open(ROOT+'/page/job.py').read())
exec(open(ROOT+'/page/walls.py').read())
exec(open(ROOT+'/page/camp.py').read())
exec(open(ROOT+'/page/after.py').read())
exec(open(ROOT+'/page/anew.py').read())
exec(open(ROOT+'/page/tips.py').read())
exec(open(ROOT+'/page/words.py').read())
exec(open(ROOT+'/page/sides.py').read())
exec(open(ROOT+'/page/chase.py').read())
exec(open(ROOT+'/page/grim.py').read())
open(sys.argv[1],'w').write(s);print(len(s))
