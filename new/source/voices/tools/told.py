# the speech model, told exactly how long, how high and how strong
# (two versions of the same one, models.py makes them)
import os
import numpy as np,onnxruntime as ort
from kokoro_onnx.config import DEFAULT_VOCAB as V
_o=ort.SessionOptions();_o.intra_op_num_threads=int(os.environ.get('OMP_NUM_THREADS','2'));_o.enable_cpu_mem_arena=False
MODEL=os.environ.get('KOKORO','/home/claude/voice')+'/'
A=ort.InferenceSession(MODEL+'tells.onnx',_o,providers=['CPUExecutionProvider']);T=ort.InferenceSession(MODEL+'told.onnx',_o,providers=['CPUExecutionProvider']);B=np.load(MODEL+'voices-v1.0.bin');SR=24000
DU,F0,EN='/encoder/Cast_output_0','/encoder/Squeeze_output_0','/encoder/Squeeze_1_output_0'
def mix(d,i):return sum(w*B[k][i] for k,w in d.items())/sum(d.values())
def style(look,move,i):return np.concatenate([mix(look,i)[0][:128],mix(move,i)[0][128:]])[None].astype(np.float32)
def toks(p):return np.array([[0,*[V[c] for c in p if c in V],0]],np.int64)
def tells(p,look,move=None,speed=1.):
    t=toks(p);a,d,f,n=A.run(None,{'tokens':t,'style':style(look,move or look,t.shape[1]-2),'speed':np.array([speed],np.float32)});return a.reshape(-1),d[0],f[0],n[0]
def told(p,look,dur,f,n=None,move=None,own=False):
    """dur: frames of 25 ms for every token (one before and one after them), f: Hz, 80 a second, n: how strong, or as it thinks itself"""
    t=toks(p);d=np.array(dur,np.int64)[None];assert d.shape[1]==t.shape[1],(d.shape,t.shape);L=int(d.sum())*2;f=np.interp(np.arange(L),np.linspace(0,L-1,len(f)),f).astype(np.float32)[None];q=dict(tokens=t,style=style(look,move or look,t.shape[1]-2),speed=np.array([1.],np.float32));q[DU]=d;q[F0]=f
    if n is None:q[EN]=np.zeros((1,L),np.float32);n=T.run([EN+'_own'],q)[0][0]
    n=np.interp(np.arange(L),np.linspace(0,L-1,len(n)),n).astype(np.float32);q[EN]=n[None];a=T.run(['audio'],q)[0].reshape(-1);return (a,n) if own else a
