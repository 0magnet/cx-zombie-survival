# 00198 R13: global (singleton) data apart from area (instance) data, with load, unload, save and load, system render

- Status: open
- Version: v8
- Kind: refactor (Synth rules 2026-12-16)
- Rule: R13, global (singleton) data apart from area (instance) data, with load, unload, save and load. See docs/rules/RULES.md.
- Plan step: 4 of docs/rules/REFACTOR-PLAN.md
- Found by: `scripts/scan.sh v8 R13`
- Count: 26 (line numbers count without the `// task` comments)

## Fix

Classify the global as G or A (docs/rules/NAMING.md) and move it into SurvivalStateGlobal or SurvivalStateArea; add area load and unload and state save and load. Delete this folder and the `// task 00198` comments in the commit that fixes the last line below, and update tasks/INDEX.md.

## Violations

- `render.cx:136` `fragmentShaderSource`: unclassified global, not in SurvivalStateGlobal or SurvivalStateArea
- `render.cx:563` `lightX`: unclassified global, not in SurvivalStateGlobal or SurvivalStateArea
- `render.cx:564` `lightY`: unclassified global, not in SurvivalStateGlobal or SurvivalStateArea
- `render.cx:565` `lightZ`: unclassified global, not in SurvivalStateGlobal or SurvivalStateArea
- `render.cx:566` `lightRadius`: unclassified global, not in SurvivalStateGlobal or SurvivalStateArea
- `render.cx:567` `lightR`: unclassified global, not in SurvivalStateGlobal or SurvivalStateArea
- `render.cx:568` `lightG`: unclassified global, not in SurvivalStateGlobal or SurvivalStateArea
- `render.cx:569` `lightB`: unclassified global, not in SurvivalStateGlobal or SurvivalStateArea
- `render.cx:570` `lightPower`: unclassified global, not in SurvivalStateGlobal or SurvivalStateArea
- `render.cx:571` `lightCount`: unclassified global, not in SurvivalStateGlobal or SurvivalStateArea
- `render.cx:572` `lightPickWait`: unclassified global, not in SurvivalStateGlobal or SurvivalStateArea
- `render.cx:573` `lightPositionLocations`: unclassified global, not in SurvivalStateGlobal or SurvivalStateArea
- `render.cx:574` `lightColorLocations`: unclassified global, not in SurvivalStateGlobal or SurvivalStateArea
- `render.cx:673` `modelFirst`: unclassified global, not in SurvivalStateGlobal or SurvivalStateArea
- `render.cx:674` `modelCount`: unclassified global, not in SurvivalStateGlobal or SurvivalStateArea
- `render.cx:70` `renderer`: unclassified global, not in SurvivalStateGlobal or SurvivalStateArea
- `render.cx:72` `vertexShaderSource`: unclassified global, not in SurvivalStateGlobal or SurvivalStateArea
- `render.cx:784` `capture`: unclassified global, not in SurvivalStateGlobal or SurvivalStateArea
- `render.cx:788` `cubeCorners`: unclassified global, not in SurvivalStateGlobal or SurvivalStateArea
- `render.cx:824` `captureFaceFirst`: unclassified global, not in SurvivalStateGlobal or SurvivalStateArea
- `render.cx:825` `captureFaceCount`: unclassified global, not in SurvivalStateGlobal or SurvivalStateArea
- `render.cx:923` `cubeCornerPacked`: unclassified global, not in SurvivalStateGlobal or SurvivalStateArea
- `signs.cx:15` `signTexts`: unclassified global, not in SurvivalStateGlobal or SurvivalStateArea
- `signs.cx:34` `neonTexts`: unclassified global, not in SurvivalStateGlobal or SurvivalStateArea
- `signs.cx:49` `stationName`: unclassified global, not in SurvivalStateGlobal or SurvivalStateArea
- `signs.cx:55` `signFloats`: unclassified global, not in SurvivalStateGlobal or SurvivalStateArea
