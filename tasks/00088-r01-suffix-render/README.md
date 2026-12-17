# 00088 R01: Fof and Fon suffix on every function and its file, system render

- Status: open
- Version: v8
- Kind: refactor (Synth rules 2026-12-16)
- Rule: R01, Fof and Fon suffix on every function and its file. See docs/rules/RULES.md.
- Plan step: 6 of docs/rules/REFACTOR-PLAN.md
- Found by: `scripts/scan.sh v8 R01`
- Count: 30 (line numbers count without the `// task` comments)

## Fix

Rename each function with the suffix the scan asks for (Fon writes state, draws, prints or calls a Fon; Fof does none of these). Delete this folder and the `// task 00088` comments in the commit that fixes the last line below, and update tasks/INDEX.md.

## Violations

- `render.cx:437` `vertexAppend`: no suffix, wants Fon
- `render.cx:447` `quadAppend`: no suffix, wants Fon
- `render.cx:457` `corner`: no suffix, wants Fof
- `render.cx:461` `rendererInit`: no suffix, wants Fon
- `render.cx:513` `frameBegin`: no suffix, wants Fon
- `render.cx:577` `effectSet`: no suffix, wants Fon
- `render.cx:601` `lightAdd`: no suffix, wants Fon
- `render.cx:620` `objectSet`: no suffix, wants Fon
- `render.cx:652` `modelDraw`: no suffix, wants Fon
- `render.cx:675` `modelBegin`: no suffix, wants Fon
- `render.cx:689` `modelEnd`: no suffix, wants Fon
- `render.cx:697` `partDraw`: no suffix, wants Fon
- `render.cx:749` `wedgeDraw`: no suffix, wants Fon
- `render.cx:759` `boxDraw`: no suffix, wants Fon
- `render.cx:791` `pointTurn`: no suffix, wants Fof
- `render.cx:805` `captureFacesSet`: no suffix, wants Fon
- `render.cx:812` `worldMeshDraw`: no suffix, wants Fon
- `render.cx:827` `modelsBake`: no suffix, wants Fon
- `signs.cx:156` `signsPrepare`: no suffix, wants Fon
- `signs.cx:172` `signSet`: no suffix, wants Fon
- `signs.cx:59` `signPack`: no suffix, wants Fon
- `view.cx:15` `viewObject`: no suffix, wants Fon
- `view.cx:20` `handDraw`: no suffix, wants Fon
- `view.cx:224` `radioDraw`: no suffix, wants Fon
- `view.cx:239` `gliderBarDraw`: no suffix, wants Fon
- `view.cx:257` `finisherDraw`: no suffix, wants Fon
- `view.cx:28` `handPunchDraw`: no suffix, wants Fon
- `view.cx:37` `swingPose`: no suffix, wants Fof
- `view.cx:52` `legDraw`: no suffix, wants Fon
- `view.cx:58` `viewDraw`: no suffix, wants Fon
