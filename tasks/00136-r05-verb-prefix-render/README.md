# 00136 R05: verbs named <System>[<Object>]<Verb>Fof|Fon, system render

- Status: open
- Version: v8
- Kind: refactor (Synth rules 2026-12-16)
- Rule: R05, verbs named <System>[<Object>]<Verb>Fof|Fon. See docs/rules/RULES.md.
- Plan step: 6 of docs/rules/REFACTOR-PLAN.md
- Found by: `scripts/scan.sh v8 R05`
- Count: 44 (line numbers count without the `// task` comments)

## Fix

Rename each verb to <System>[<Object>]<Verb>Fof|Fon with the owning system of docs/rules/NAMING.md, and move it to that system's package. Delete this folder and the `// task 00136` comments in the commit that fixes the last line below, and update tasks/INDEX.md.

## Violations

- `render.cx:435` `shaderCompile`: verb lacks system prefix Render
- `render.cx:448` `vertexAppend`: verb lacks system prefix Render
- `render.cx:458` `quadAppend`: verb lacks system prefix Render
- `render.cx:468` `corner`: verb lacks system prefix Render
- `render.cx:472` `meshBytes`: verb lacks system prefix Render
- `render.cx:496` `rendererInit`: verb lacks system prefix Render
- `render.cx:532` `frameBegin`: verb lacks system prefix Render
- `render.cx:553` `effectSet`: verb lacks system prefix Render
- `render.cx:577` `lightAdd`: verb lacks system prefix Render
- `render.cx:594` `lightLocationsFind`: verb lacks system prefix Render
- `render.cx:605` `lightsPick`: verb lacks system prefix Render
- `render.cx:654` `objectSet`: verb lacks system prefix Render
- `render.cx:678` `modelDraw`: verb lacks system prefix Render
- `render.cx:699` `modelBegin`: verb lacks system prefix Render
- `render.cx:705` `modelEnd`: verb lacks system prefix Render
- `render.cx:712` `meshUpload`: verb lacks system prefix Render
- `render.cx:732` `partDraw`: verb lacks system prefix Render
- `render.cx:746` `wedgeDraw`: verb lacks system prefix Render
- `render.cx:756` `boxDraw`: verb lacks system prefix Render
- `render.cx:761` `viewSpaceBegin`: verb lacks system prefix Render
- `render.cx:790` `captureBegin`: verb lacks system prefix Render
- `render.cx:798` `captureObjectSet`: verb lacks system prefix Render
- `render.cx:813` `pointTurn`: verb lacks system prefix Render
- `render.cx:827` `captureFacesSet`: verb lacks system prefix Render
- `render.cx:833` `capturePart`: verb lacks system prefix Render
- `render.cx:872` `captureEnd`: verb lacks system prefix Render
- `render.cx:891` `worldMeshDraw`: verb lacks system prefix Render
- `render.cx:906` `modelsBake`: verb lacks system prefix Render
- `render.cx:925` `colorPack`: verb lacks system prefix Render
- `signs.cx:100` `signPack`: verb lacks system prefix Render
- `signs.cx:167` `signsPrepare`: verb lacks system prefix Render
- `signs.cx:183` `signSet`: verb lacks system prefix Render
- `signs.cx:58` `signGlyph`: verb lacks system prefix Render
- `view.cx:15` `viewObject`: verb lacks system prefix Render
- `view.cx:20` `handDraw`: verb lacks system prefix Render
- `view.cx:213` `radioDraw`: verb lacks system prefix Render
- `view.cx:228` `gliderBarDraw`: verb lacks system prefix Render
- `view.cx:246` `finisherDraw`: verb lacks system prefix Render
- `view.cx:28` `handPunchDraw`: verb lacks system prefix Render
- `view.cx:37` `swingPose`: verb lacks system prefix Render
- `view.cx:53` `stompKneeRaise`: verb lacks system prefix Render
- `view.cx:59` `viewPointShown`: verb lacks system prefix Render
- `view.cx:66` `legDraw`: verb lacks system prefix Render
- `view.cx:72` `viewDraw`: verb lacks system prefix Render
