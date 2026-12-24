# a quick look for typing mistakes in the finished page. python3 check.py page.html
import re,subprocess,sys,tempfile,os
s=open(sys.argv[1]).read();b=re.findall(r'<script>\n(.*?)</script>',s,re.S);f=os.path.join(tempfile.mkdtemp(),'page.js');open(f,'w').write(b[-1])
e=subprocess.run(['node','--check',f],capture_output=True,text=True).stderr;print(e[:1500] or 'syntax ok');sys.exit(bool(e))
