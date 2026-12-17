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

- `render.cx:434` `shaderCompile`: no suffix, wants Fon
- `render.cx:447` `vertexAppend`: no suffix, wants Fon
- `render.cx:457` `quadAppend`: no suffix, wants Fon
- `render.cx:467` `corner`: no suffix, wants Fof
- `render.cx:471` `meshBytes`: no suffix, wants Fon
- `render.cx:495` `rendererInit`: no suffix, wants Fon
- `render.cx:531` `frameBegin`: no suffix, wants Fon
- `render.cx:552` `effectSet`: no suffix, wants Fon
- `render.cx:576` `lightAdd`: no suffix, wants Fon
- `render.cx:593` `lightLocationsFind`: no suffix, wants Fon
- `render.cx:604` `lightsPick`: no suffix, wants Fon
- `render.cx:653` `objectSet`: no suffix, wants Fon
- `render.cx:677` `modelDraw`: no suffix, wants Fon
- `render.cx:698` `modelBegin`: no suffix, wants Fon
- `render.cx:704` `modelEnd`: no suffix, wants Fon
- `render.cx:711` `meshUpload`: no suffix, wants Fon
- `render.cx:731` `partDraw`: no suffix, wants Fon
- `render.cx:745` `wedgeDraw`: no suffix, wants Fon
- `render.cx:755` `boxDraw`: no suffix, wants Fon
- `render.cx:760` `viewSpaceBegin`: no suffix, wants Fon
- `render.cx:789` `captureBegin`: no suffix, wants Fon
- `render.cx:797` `captureObjectSet`: no suffix, wants Fon
- `render.cx:812` `pointTurn`: no suffix, wants Fof
- `render.cx:826` `captureFacesSet`: no suffix, wants Fon
- `render.cx:832` `capturePart`: no suffix, wants Fon
- `render.cx:871` `captureEnd`: no suffix, wants Fon
- `render.cx:890` `worldMeshDraw`: no suffix, wants Fon
- `render.cx:905` `modelsBake`: no suffix, wants Fon
- `render.cx:924` `colorPack`: no suffix, wants Fof
- `signs.cx:100` `signPack`: no suffix, wants Fon
- `signs.cx:167` `signsPrepare`: no suffix, wants Fon
- `signs.cx:183` `signSet`: no suffix, wants Fon
- `signs.cx:58` `signGlyph`: no suffix, wants Fof
- `view.cx:15` `viewObject`: no suffix, wants Fon
- `view.cx:20` `handDraw`: no suffix, wants Fon
- `view.cx:227` `radioDraw`: no suffix, wants Fon
- `view.cx:242` `gliderBarDraw`: no suffix, wants Fon
- `view.cx:260` `finisherDraw`: no suffix, wants Fon
- `view.cx:28` `handPunchDraw`: no suffix, wants Fon
- `view.cx:37` `swingPose`: no suffix, wants Fof
- `view.cx:53` `stompKneeRaise`: no suffix, wants Fof
- `view.cx:59` `viewPointShown`: no suffix, wants Fof
- `view.cx:66` `legDraw`: no suffix, wants Fon
- `view.cx:72` `viewDraw`: no suffix, wants Fon
