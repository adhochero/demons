# What the voices need, once: python3 models.py  (about 700 MB, in the folder MODEL says, see vox.py. pip install onnx)
# From github.com: Kokoro-82M by hexgrad (Apache License 2.0) as an ONNX file, thewh1teagle/kokoro-onnx, release "model-files-v1.0": kokoro-v1.0.onnx, voices-v1.0.bin
#                  "Thorsten emotional" from the recordings of Thorsten Müller (CC0), k2-fsa/sherpa-onnx, release "tts-models": vits-piper-de_DE-thorsten_emotional-medium.tar.bz2, unpacked into a folder of that name
# Out of the first one come two: tells.onnx also says how long, how high and how strong every sound is, and told.onnx lets us say that. The second one also says when each sound begins
import os,onnx
from onnx import helper as h,TensorProto as T
MODEL=os.environ.get('KOKORO','/home/claude/voice')+'/'
DU,F0,EN='/encoder/Cast_output_0','/encoder/Squeeze_output_0','/encoder/Squeeze_1_output_0'
if __name__=='__main__':
    m=onnx.load(MODEL+'kokoro-v1.0.onnx');g=m.graph;kind={DU:T.INT64,F0:T.FLOAT,EN:T.FLOAT}
    for n in(DU,F0,EN):g.output.append(h.make_tensor_value_info(n,kind[n],None))
    onnx.save(m,MODEL+'tells.onnx')
    m=onnx.load(MODEL+'kokoro-v1.0.onnx');g=m.graph
    for n in g.node:
        for i,o in enumerate(n.output):
            if o in kind:n.output[i]=o+'_own'
    for n in(DU,F0,EN):g.input.append(h.make_tensor_value_info(n,kind[n],[None,None]))
    g.output.append(h.make_tensor_value_info(EN+'_own',T.FLOAT,None));onnx.save(m,MODEL+'told.onnx')
    p=MODEL+'vits-piper-de_DE-thorsten_emotional-medium/de_DE-thorsten_emotional-medium.onnx';m=onnx.load(p);c=[n for n in m.graph.node if n.op_type=='Ceil'][0].output[0];m.graph.output.append(h.make_tensor_value_info(c,T.FLOAT,None));onnx.save(m,p.replace('.onnx','.dur.onnx'));print('done')
