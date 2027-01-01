# puts the page together: src/ in the order of the numbers, data/ where it belongs. python3 build.py OUT.html
import sys,re,glob,os
D=os.path.dirname(os.path.abspath(__file__))+'/'
s=''.join(open(f,encoding='utf8').read() for f in sorted(glob.glob(D+'src/*')))
s=re.sub(r'@@DATA:([\w.]+)@@',lambda m:open(D+'data/'+m[1],encoding='utf8').read(),s)
open(sys.argv[1],'w',encoding='utf8').write(s);print(len(s))
