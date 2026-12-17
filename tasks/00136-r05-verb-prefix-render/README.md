# 00136 R05: verbs named <System>[<Object>]<Verb>Fof|Fon, system render

- Status: open
- Version: v8
- Kind: refactor (Synth rules 2026-12-16)
- Rule: R05, verbs named <System>[<Object>]<Verb>Fof|Fon. See docs/rules/RULES.md.
- Plan step: 6 of docs/rules/REFACTOR-PLAN.md
- Found by: `scripts/scan.sh v8 R05`
- Count: 30 (line numbers count without the `// task` comments)

## Fix

Rename each verb to <System>[<Object>]<Verb>Fof|Fon with the owning system of docs/rules/NAMING.md, and move it to that system's package. Delete this folder and the `// task 00136` comments in the commit that fixes the last line below, and update tasks/INDEX.md.

## Violations

- `render.cx:437` `vertexAppend`: verb lacks system prefix Render
- `render.cx:447` `quadAppend`: verb lacks system prefix Render
- `render.cx:457` `corner`: verb lacks system prefix Render
- `render.cx:461` `rendererInit`: verb lacks system prefix Render
- `render.cx:513` `frameBegin`: verb lacks system prefix Render
- `render.cx:577` `effectSet`: verb lacks system prefix Render
- `render.cx:601` `lightAdd`: verb lacks system prefix Render
- `render.cx:620` `objectSet`: verb lacks system prefix Render
- `render.cx:652` `modelDraw`: verb lacks system prefix Render
- `render.cx:675` `modelBegin`: verb lacks system prefix Render
- `render.cx:689` `modelEnd`: verb lacks system prefix Render
- `render.cx:697` `partDraw`: verb lacks system prefix Render
- `render.cx:749` `wedgeDraw`: verb lacks system prefix Render
- `render.cx:759` `boxDraw`: verb lacks system prefix Render
- `render.cx:791` `pointTurn`: verb lacks system prefix Render
- `render.cx:805` `captureFacesSet`: verb lacks system prefix Render
- `render.cx:812` `worldMeshDraw`: verb lacks system prefix Render
- `render.cx:827` `modelsBake`: verb lacks system prefix Render
- `signs.cx:156` `signsPrepare`: verb lacks system prefix Render
- `signs.cx:172` `signSet`: verb lacks system prefix Render
- `signs.cx:59` `signPack`: verb lacks system prefix Render
- `view.cx:15` `viewObject`: verb lacks system prefix Render
- `view.cx:20` `handDraw`: verb lacks system prefix Render
- `view.cx:224` `radioDraw`: verb lacks system prefix Render
- `view.cx:239` `gliderBarDraw`: verb lacks system prefix Render
- `view.cx:257` `finisherDraw`: verb lacks system prefix Render
- `view.cx:28` `handPunchDraw`: verb lacks system prefix Render
- `view.cx:37` `swingPose`: verb lacks system prefix Render
- `view.cx:52` `legDraw`: verb lacks system prefix Render
- `view.cx:58` `viewDraw`: verb lacks system prefix Render
