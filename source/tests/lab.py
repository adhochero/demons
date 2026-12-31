# plays a piece of the game and records what you'd hear, much faster than real time: lab.py PAGE OUT.wav SECONDS 'js that sets it up' ['js for every step, t is the time']
import sys,os,base64;os.environ.setdefault('KNOWS_CH','8')
import tl,shots2
shots2.HOOK=shots2.HOOK.replace("window.G={","window.G={RT,F,dash:(x,y)=>startDodge(x,y),EARS,cast,",1) if 'EARS,' not in shots2.HOOK else shots2.HOOK
page,out,sec,setup=sys.argv[1:5];each=sys.argv[5] if len(sys.argv)>5 else ''
SEC=float(sec)
LAB="""async([SEC,setup,each])=>{
 const all=[...SND.list.values()];if(!SND.list.size){for(let i=0;i<100&&!SND.list.size;i++)await new Promise(f=>setTimeout(f,100))}
 const t0=performance.now();SND.need([...SND.list.keys()]);for(let i=0;i<900;i++){let ok=true;for(const q of SND.list.values())if(q.raw.filter(Boolean).length+q.buf.filter(Boolean).length<q.n){ok=false;break}if(ok)break;await new Promise(f=>setTimeout(f,200))}
 const made=performance.now()-t0;SND.lab(SEC+1);const D=1/60;(0,eval)('window.__s=()=>{'+setup+'}');(0,eval)('window.__e=(t,i)=>{'+each+'}');window.__s();
 window.LOG=[];window.LEV=[];let peak=0;for(let i=0;i<SEC*60;i++){SND.tick(D);window.__e(i/60,i);G.run(1);G.EARS.frame(D);while(SND.waiting)await new Promise(f=>setTimeout(f,3));if(i%60===0)window.LEV.push([i/60,SND.playing||'',G.EARS.place,...SND.levels()]);peak=Math.max(peak,SND.stats().live)}
 const b=await SND.end(),L=b.getChannelData(0),R=b.getChannelData(1),n=Math.floor(SEC*b.sampleRate),o=new Int16Array(n*2);for(let i=0;i<n;i++){o[i*2]=Math.max(-1,Math.min(1,L[i]))*32767;o[i*2+1]=Math.max(-1,Math.min(1,R[i]))*32767}
 const u=new Uint8Array(o.buffer);let s='';for(let i=0;i<u.length;i+=32768)s+=String.fromCharCode.apply(null,u.subarray(i,i+32768));return[btoa(s),b.sampleRate,made,peak,JSON.stringify(SND.stats()),JSON.stringify([...SND.oops,...G.EARS.oops,...G.TUTOR.oops]).slice(0,1500)+JSON.stringify([window.LOG,window.LEV])]}"""
async def fn(pg):
    pg.set_default_timeout(560000)
    d,sr,made,peak,st,log=await pg.evaluate(LAB,[SEC,setup,each]);import wave
    w=wave.open(out,'wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(int(sr));w.writeframes(base64.b64decode(d));w.close();print('made in %.1fs, at most %d at once'%(made/1000,peak),st);
    import json
    i=log.index('][',1)+1 if '][' in log else len(log);print(log[:i][:1200]);json.dump(json.loads(log[i:]),open(out[:-4]+'.json','w'))
tl.go(page,fn,390,780,1)
