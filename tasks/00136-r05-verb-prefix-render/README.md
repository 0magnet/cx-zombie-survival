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

- `render.cx:434` `shaderCompile`: verb lacks system prefix Render
- `render.cx:447` `vertexAppend`: verb lacks system prefix Render
- `render.cx:457` `quadAppend`: verb lacks system prefix Render
- `render.cx:467` `corner`: verb lacks system prefix Render
- `render.cx:471` `meshBytes`: verb lacks system prefix Render
- `render.cx:495` `rendererInit`: verb lacks system prefix Render
- `render.cx:531` `frameBegin`: verb lacks system prefix Render
- `render.cx:552` `effectSet`: verb lacks system prefix Render
- `render.cx:576` `lightAdd`: verb lacks system prefix Render
- `render.cx:593` `lightLocationsFind`: verb lacks system prefix Render
- `render.cx:604` `lightsPick`: verb lacks system prefix Render
- `render.cx:653` `objectSet`: verb lacks system prefix Render
- `render.cx:677` `modelDraw`: verb lacks system prefix Render
- `render.cx:698` `modelBegin`: verb lacks system prefix Render
- `render.cx:704` `modelEnd`: verb lacks system prefix Render
- `render.cx:711` `meshUpload`: verb lacks system prefix Render
- `render.cx:731` `partDraw`: verb lacks system prefix Render
- `render.cx:745` `wedgeDraw`: verb lacks system prefix Render
- `render.cx:755` `boxDraw`: verb lacks system prefix Render
- `render.cx:760` `viewSpaceBegin`: verb lacks system prefix Render
- `render.cx:789` `captureBegin`: verb lacks system prefix Render
- `render.cx:797` `captureObjectSet`: verb lacks system prefix Render
- `render.cx:812` `pointTurn`: verb lacks system prefix Render
- `render.cx:826` `captureFacesSet`: verb lacks system prefix Render
- `render.cx:832` `capturePart`: verb lacks system prefix Render
- `render.cx:871` `captureEnd`: verb lacks system prefix Render
- `render.cx:890` `worldMeshDraw`: verb lacks system prefix Render
- `render.cx:905` `modelsBake`: verb lacks system prefix Render
- `render.cx:924` `colorPack`: verb lacks system prefix Render
- `signs.cx:100` `signPack`: verb lacks system prefix Render
- `signs.cx:167` `signsPrepare`: verb lacks system prefix Render
- `signs.cx:183` `signSet`: verb lacks system prefix Render
- `signs.cx:58` `signGlyph`: verb lacks system prefix Render
- `view.cx:15` `viewObject`: verb lacks system prefix Render
- `view.cx:20` `handDraw`: verb lacks system prefix Render
- `view.cx:227` `radioDraw`: verb lacks system prefix Render
- `view.cx:242` `gliderBarDraw`: verb lacks system prefix Render
- `view.cx:260` `finisherDraw`: verb lacks system prefix Render
- `view.cx:28` `handPunchDraw`: verb lacks system prefix Render
- `view.cx:37` `swingPose`: verb lacks system prefix Render
- `view.cx:53` `stompKneeRaise`: verb lacks system prefix Render
- `view.cx:59` `viewPointShown`: verb lacks system prefix Render
- `view.cx:66` `legDraw`: verb lacks system prefix Render
- `view.cx:72` `viewDraw`: verb lacks system prefix Render
