# What the game tells her is a caption, not a button: no box, no edge, no shadow. A soft dark band that fades out to both sides, between two thin gold lines. Only what can be tapped has a plate. Runs last
import re as re_t
CAP=("border:0;border-radius:0;box-shadow:none;color:#fff6e2;text-shadow:0 1px 2px #1c1130;"
 "background:linear-gradient(90deg,#ffd98a00,#ffd98ae0 30%,#ffd98ae0 70%,#ffd98a00) 50% 0/100% 1.5px no-repeat,linear-gradient(90deg,#ffd98a00,#ffd98ae0 30%,#ffd98ae0 70%,#ffd98a00) 50% 100%/100% 1.5px no-repeat,linear-gradient(90deg,#24163a00,#24163ad9 15%,#24163ad9 85%,#24163a00);")
STAR='content:"";position:absolute;left:50%;top:-7.5px;width:16px;height:16px;margin-left:-8px;background:#ffe2a0;clip-path:polygon(50% 0,59% 41%,100% 50%,59% 59%,50% 100%,41% 59%,0 50%,41% 41%)'
r('<p id="tip" class="plate">','<p id="tip">')
r("margin:0;width:min(92vw,420px);text-align:center;border-radius:16px;padding:12px 18px;transition:opacity .6s;pointer-events:none;text-wrap:balance}",
  "margin:0;width:min(96vw,450px);box-sizing:border-box;text-align:center;padding:12px 34px 13px;"+CAP+"transition:opacity .6s;pointer-events:none;text-wrap:balance}\n/* a little star on the line says it, too: this is only to be read */\n#tip::before,#cook p::before{"+STAR+"}")
r("#tip.now{font-size:18px;font-weight:600;padding:14px 18px;","#tip.now{font-size:18px;font-weight:600;padding:14px 34px 15px;")
# the two lines at the pot
r("width:min(calc(100vw - 32px),358px);box-sizing:border-box;margin:0;padding:13px 16px;border:2px solid ${EDGE};border-radius:14px;background:linear-gradient(#4f4069,#3b2e55);color:#fff1d9;font:500 16px/1.3 Fredoka,sans-serif;text-align:center}",
  "width:min(96vw,450px);box-sizing:border-box;margin:0;padding:12px 34px 13px;"+CAP+"font:500 16px/1.3 Fredoka,sans-serif;text-align:center}")
