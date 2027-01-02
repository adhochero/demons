# "Thorsten emotional" (CC0), a voice that was recorded angry, happy, tired …: says made-up words with a real feeling. How to get it is in models.py
import os,json,numpy as np,onnxruntime as ort
ort.set_seed(11);D=os.environ.get('KOKORO','/home/claude/voice')+'/vits-piper-de_DE-thorsten_emotional-medium/';_o=ort.SessionOptions();_o.intra_op_num_threads=int(os.environ.get('OMP_NUM_THREADS','2'));_o.enable_cpu_mem_arena=False
S=ort.InferenceSession(D+'de_DE-thorsten_emotional-medium.dur.onnx',_o,providers=['CPUExecutionProvider']);J=json.load(open(D+'de_DE-thorsten_emotional-medium.onnx.json'));PM=J['phoneme_id_map'];WHO=J['speaker_id_map'];SR=22050
def ids(p):
    out=[1,0]
    for c in p:
        if c not in PM:raise KeyError(c)
        out+=[*PM[c],0]
    return out+[2]
def thor(p,mood='neutral',speed=1.,noise=.667,nw=.8,seed=None):
    t=np.array([ids(p)],np.int64);return S.run(None,{'input':t,'input_lengths':np.array([t.shape[1]],np.int64),'scales':np.array([noise,1/speed,nw],np.float32),'sid':np.array([WHO[mood]],np.int64)})[0].reshape(-1).astype(float)
def acted(p,mood='neutral',speed=1.,noise=.667,nw=.8):
    """the sound, and for every sign of p when it begins and when it's over (seconds)"""
    i=ids(p);t=np.array([i],np.int64);a,w=S.run(None,{'input':t,'input_lengths':np.array([t.shape[1]],np.int64),'scales':np.array([noise,1/speed,nw],np.float32),'sid':np.array([WHO[mood]],np.int64)});e=np.concatenate([[0],np.cumsum(w.reshape(-1))])*256/SR;n=[];k=2
    for c in p:l=len(PM[c]);n.append((e[k],e[k+l+1]));k+=l+1
    return a.reshape(-1).astype(float),n
