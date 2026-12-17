# 00088 R01: Fof and Fon suffix on every function and its file, system render

- Status: open
- Version: v8
- Kind: refactor (Synth rules 2026-12-16)
- Rule: R01, Fof and Fon suffix on every function and its file. See docs/rules/RULES.md.
- Plan step: 6 of docs/rules/REFACTOR-PLAN.md
- Found by: `scripts/scan.sh v8 R01`
- Count: 44 (line numbers count without the `// task` comments)

## Fix

Rename each function with the suffix the scan asks for (Fon writes state, draws, prints or calls a Fon; Fof does none of these). Delete this folder and the `// task 00088` comments in the commit that fixes the last line below, and update tasks/INDEX.md.

## Violations

- `render.cx:435` `shaderCompile`: no suffix, wants Fon
- `render.cx:448` `vertexAppend`: no suffix, wants Fon
- `render.cx:458` `quadAppend`: no suffix, wants Fon
- `render.cx:468` `corner`: no suffix, wants Fof
- `render.cx:472` `meshBytes`: no suffix, wants Fon
- `render.cx:496` `rendererInit`: no suffix, wants Fon
- `render.cx:532` `frameBegin`: no suffix, wants Fon
- `render.cx:553` `effectSet`: no suffix, wants Fon
- `render.cx:577` `lightAdd`: no suffix, wants Fon
- `render.cx:594` `lightLocationsFind`: no suffix, wants Fon
- `render.cx:605` `lightsPick`: no suffix, wants Fon
- `render.cx:654` `objectSet`: no suffix, wants Fon
- `render.cx:678` `modelDraw`: no suffix, wants Fon
- `render.cx:699` `modelBegin`: no suffix, wants Fon
- `render.cx:705` `modelEnd`: no suffix, wants Fon
- `render.cx:712` `meshUpload`: no suffix, wants Fon
- `render.cx:732` `partDraw`: no suffix, wants Fon
- `render.cx:746` `wedgeDraw`: no suffix, wants Fon
- `render.cx:756` `boxDraw`: no suffix, wants Fon
- `render.cx:761` `viewSpaceBegin`: no suffix, wants Fon
- `render.cx:790` `captureBegin`: no suffix, wants Fon
- `render.cx:798` `captureObjectSet`: no suffix, wants Fon
- `render.cx:813` `pointTurn`: no suffix, wants Fof
- `render.cx:827` `captureFacesSet`: no suffix, wants Fon
- `render.cx:833` `capturePart`: no suffix, wants Fon
- `render.cx:872` `captureEnd`: no suffix, wants Fon
- `render.cx:891` `worldMeshDraw`: no suffix, wants Fon
- `render.cx:906` `modelsBake`: no suffix, wants Fon
- `render.cx:925` `colorPack`: no suffix, wants Fof
- `signs.cx:100` `signPack`: no suffix, wants Fon
- `signs.cx:167` `signsPrepare`: no suffix, wants Fon
- `signs.cx:183` `signSet`: no suffix, wants Fon
- `signs.cx:58` `signGlyph`: no suffix, wants Fof
- `view.cx:15` `viewObject`: no suffix, wants Fon
- `view.cx:20` `handDraw`: no suffix, wants Fon
- `view.cx:213` `radioDraw`: no suffix, wants Fon
- `view.cx:228` `gliderBarDraw`: no suffix, wants Fon
- `view.cx:246` `finisherDraw`: no suffix, wants Fon
- `view.cx:28` `handPunchDraw`: no suffix, wants Fon
- `view.cx:37` `swingPose`: no suffix, wants Fof
- `view.cx:53` `stompKneeRaise`: no suffix, wants Fof
- `view.cx:59` `viewPointShown`: no suffix, wants Fof
- `view.cx:66` `legDraw`: no suffix, wants Fon
- `view.cx:72` `viewDraw`: no suffix, wants Fon
