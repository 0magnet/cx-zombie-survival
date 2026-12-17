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

- `render.cx:136` `fragmentShaderSource`: global outside the state pools
- `render.cx:563` `lightX`: global outside the state pools
- `render.cx:564` `lightY`: global outside the state pools
- `render.cx:565` `lightZ`: global outside the state pools
- `render.cx:566` `lightRadius`: global outside the state pools
- `render.cx:567` `lightR`: global outside the state pools
- `render.cx:568` `lightG`: global outside the state pools
- `render.cx:569` `lightB`: global outside the state pools
- `render.cx:570` `lightPower`: global outside the state pools
- `render.cx:571` `lightCount`: global outside the state pools
- `render.cx:572` `lightPickWait`: global outside the state pools
- `render.cx:573` `lightPositionLocations`: global outside the state pools
- `render.cx:574` `lightColorLocations`: global outside the state pools
- `render.cx:673` `modelFirst`: global outside the state pools
- `render.cx:674` `modelCount`: global outside the state pools
- `render.cx:70` `renderer`: global outside the state pools
- `render.cx:72` `vertexShaderSource`: global outside the state pools
- `render.cx:784` `capture`: global outside the state pools
- `render.cx:788` `cubeCorners`: global outside the state pools
- `render.cx:824` `captureFaceFirst`: global outside the state pools
- `render.cx:825` `captureFaceCount`: global outside the state pools
- `render.cx:923` `cubeCornerPacked`: global outside the state pools
- `signs.cx:15` `signTexts`: global outside the state pools
- `signs.cx:34` `neonTexts`: global outside the state pools
- `signs.cx:49` `stationName`: global outside the state pools
- `signs.cx:55` `signFloats`: global outside the state pools
