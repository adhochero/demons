# test helper for the new version: like live/tl.py, with a few more things in G
import sys,os
os.environ.setdefault('KNOWS_CH','12');sys.path.insert(0,'/home/claude/work/live')
import tl,shots2
shots2.HOOK=shots2.HOOK.replace("window.G={","window.G={QUEST:typeof QUEST==='undefined'?null:QUEST,HERD:typeof HERD==='undefined'?null:HERD,PLACES:typeof PLACES==='undefined'?null:PLACES,MIND:typeof MIND==='undefined'?null:MIND,dc:t=>drawCombat(t),HUG,SCENE,EVE,STAGE,NOTES,JOBS,WORRY,NEWS_:typeof SLIP==='undefined'?null:SLIP,SEES:typeof SEES==='undefined'?null:SEES,DUEL,wake,tough:typeof tough==='undefined'?null:tough,wheel:()=>wh,solid,DAY,RT_:RT,F_:F,dens:DENS,homes:HOMES,",1)
go=tl.go
