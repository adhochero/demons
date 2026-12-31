# Speaks made-up words with an open speech model: Kokoro-82M by hexgrad (Apache License 2.0), as an ONNX file from github.com/thewh1teagle/kokoro-onnx, release "model-files-v1.0".
# The model isn't in the repo (350 MB). MODEL says where the two files are. Needs: pip install kokoro-onnx onnxruntime praat-parselmouth scipy, and ffmpeg
import os,numpy as np,onnxruntime as ort
from kokoro_onnx.config import DEFAULT_VOCAB as V
MODEL=os.environ.get('KOKORO','/home/claude/voice')+'/'
_o=ort.SessionOptions();_o.intra_op_num_threads=int(os.environ.get('OMP_NUM_THREADS','2'))
_S=ort.InferenceSession(MODEL+'kokoro-v1.0.onnx',_o,providers=['CPUExecutionProvider']);_B=np.load(MODEL+'voices-v1.0.bin');SR=24000
def mix(d,i):return sum(w*_B[k][i] for k,w in d.items())/sum(d.values())
def say(p,look,move=None,speed=1.):
    """p: how it's pronounced. look: whose voice, a blend of a few, so it's nobody's in particular. move: who says it, how they go up and down and how long they take for what"""
    bad=[c for c in p if c not in V];assert not bad,(bad,p)
    t=[V[c] for c in p];a=mix(look,len(t))[0];b=mix(move or look,len(t))[0]
    return _S.run(None,{'tokens':np.array([[0,*t,0]],np.int64),'style':np.concatenate([a[:128],b[128:]])[None].astype(np.float32),'speed':np.array([speed],np.float32)})[0].reshape(-1).astype(float)
