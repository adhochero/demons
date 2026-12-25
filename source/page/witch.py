# the witch, made the way the devils are. wild/witch.js has her model and her faces
i=s.index("/* ---- the witch ---- */\n");j=s.index("  return w}\n",s.index("function witch(){",i))+len("  return w}\n");s=s[:i]+"/* ---- the witch ---- */\n"+open(ROOT+'/page/wild/witch.js').read()+s[j:]
# what happens to her shows on her face
r("  hero.blink(dt);if(hk>.65&&hs.hat<.3)hero.skin.uniforms.uShift.value=.5}","  hero.mood=hk>.65&&hs.hat<.3?'happy':me.down>0||me.hit>0||st.slop>.5?'hurt':target||me.cast>0?'focus':'calm';hero.blink(dt);\n  hero.lean(Math.cos(rig.rotation.y-YAW),hk)}")
# her old face was moved along on its sheet to blink. Nothing needs that now
r("uShift:{value:0},","");r("uniform sampler2D tMap;uniform float uShift;","uniform sampler2D tMap;");r("texture2D(tMap,vUv+vec2(uShift*step(.5626,vUv.y),0.))","texture2D(tMap,vUv)")
assert 'witchMap' not in s and 'uShift' not in s
