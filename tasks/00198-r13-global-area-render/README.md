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

- `render.cx:135` `fragmentShaderSource`: unclassified global, not in SurvivalStateGlobal or SurvivalStateArea
- `render.cx:587` `lightX`: unclassified global, not in SurvivalStateGlobal or SurvivalStateArea
- `render.cx:588` `lightY`: unclassified global, not in SurvivalStateGlobal or SurvivalStateArea
- `render.cx:589` `lightZ`: unclassified global, not in SurvivalStateGlobal or SurvivalStateArea
- `render.cx:590` `lightRadius`: unclassified global, not in SurvivalStateGlobal or SurvivalStateArea
- `render.cx:591` `lightR`: unclassified global, not in SurvivalStateGlobal or SurvivalStateArea
- `render.cx:592` `lightG`: unclassified global, not in SurvivalStateGlobal or SurvivalStateArea
- `render.cx:593` `lightB`: unclassified global, not in SurvivalStateGlobal or SurvivalStateArea
- `render.cx:594` `lightPower`: unclassified global, not in SurvivalStateGlobal or SurvivalStateArea
- `render.cx:595` `lightCount`: unclassified global, not in SurvivalStateGlobal or SurvivalStateArea
- `render.cx:596` `lightPickWait`: unclassified global, not in SurvivalStateGlobal or SurvivalStateArea
- `render.cx:597` `lightPositionLocations`: unclassified global, not in SurvivalStateGlobal or SurvivalStateArea
- `render.cx:598` `lightColorLocations`: unclassified global, not in SurvivalStateGlobal or SurvivalStateArea
- `render.cx:647` `modelFirst`: unclassified global, not in SurvivalStateGlobal or SurvivalStateArea
- `render.cx:648` `modelCount`: unclassified global, not in SurvivalStateGlobal or SurvivalStateArea
- `render.cx:69` `renderer`: unclassified global, not in SurvivalStateGlobal or SurvivalStateArea
- `render.cx:71` `vertexShaderSource`: unclassified global, not in SurvivalStateGlobal or SurvivalStateArea
- `render.cx:783` `capture`: unclassified global, not in SurvivalStateGlobal or SurvivalStateArea
- `render.cx:787` `cubeCorners`: unclassified global, not in SurvivalStateGlobal or SurvivalStateArea
- `render.cx:802` `captureFaceFirst`: unclassified global, not in SurvivalStateGlobal or SurvivalStateArea
- `render.cx:803` `captureFaceCount`: unclassified global, not in SurvivalStateGlobal or SurvivalStateArea
- `render.cx:882` `cubeCornerPacked`: unclassified global, not in SurvivalStateGlobal or SurvivalStateArea
- `signs.cx:15` `signTexts`: unclassified global, not in SurvivalStateGlobal or SurvivalStateArea
- `signs.cx:34` `neonTexts`: unclassified global, not in SurvivalStateGlobal or SurvivalStateArea
- `signs.cx:49` `stationName`: unclassified global, not in SurvivalStateGlobal or SurvivalStateArea
- `signs.cx:55` `signFloats`: unclassified global, not in SurvivalStateGlobal or SurvivalStateArea
