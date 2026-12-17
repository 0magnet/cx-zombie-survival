# 00185 R11: every noun instance in a pool, no state outside a pool, no new, system render

- Status: open
- Version: v8
- Kind: refactor (Synth rules 2026-12-16)
- Rule: R11, every noun instance in a pool, no state outside a pool, no new. See docs/rules/RULES.md.
- Plan step: 4 of docs/rules/REFACTOR-PLAN.md
- Found by: `scripts/scan.sh v8 R11`
- Count: 26 (line numbers count without the `// task` comments)

## Fix

Move the global into a pool or singleton of SurvivalState; make local noun instances pool slots. Delete this folder and the `// task 00185` comments in the commit that fixes the last line below, and update tasks/INDEX.md.

## Violations

- `render.cx:135` `fragmentShaderSource`: global outside the state pools
- `render.cx:587` `lightX`: global outside the state pools
- `render.cx:588` `lightY`: global outside the state pools
- `render.cx:589` `lightZ`: global outside the state pools
- `render.cx:590` `lightRadius`: global outside the state pools
- `render.cx:591` `lightR`: global outside the state pools
- `render.cx:592` `lightG`: global outside the state pools
- `render.cx:593` `lightB`: global outside the state pools
- `render.cx:594` `lightPower`: global outside the state pools
- `render.cx:595` `lightCount`: global outside the state pools
- `render.cx:596` `lightPickWait`: global outside the state pools
- `render.cx:597` `lightPositionLocations`: global outside the state pools
- `render.cx:598` `lightColorLocations`: global outside the state pools
- `render.cx:647` `modelFirst`: global outside the state pools
- `render.cx:648` `modelCount`: global outside the state pools
- `render.cx:69` `renderer`: global outside the state pools
- `render.cx:71` `vertexShaderSource`: global outside the state pools
- `render.cx:783` `capture`: global outside the state pools
- `render.cx:787` `cubeCorners`: global outside the state pools
- `render.cx:802` `captureFaceFirst`: global outside the state pools
- `render.cx:803` `captureFaceCount`: global outside the state pools
- `render.cx:882` `cubeCornerPacked`: global outside the state pools
- `signs.cx:15` `signTexts`: global outside the state pools
- `signs.cx:34` `neonTexts`: global outside the state pools
- `signs.cx:49` `stationName`: global outside the state pools
- `signs.cx:55` `signFloats`: global outside the state pools
