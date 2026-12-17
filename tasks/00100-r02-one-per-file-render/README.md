# 00100 R02: one function, type, enum or constant group per file, system render

- Status: open
- Version: v8
- Kind: refactor (Synth rules 2026-12-16)
- Rule: R02, one function, type, enum or constant group per file. See docs/rules/RULES.md.
- Plan step: 6 of docs/rules/REFACTOR-PLAN.md
- Found by: `scripts/scan.sh v8 R02`
- Count: 70 (line numbers count without the `// task` comments)

## Fix

Split each declaration into its own file, named as in docs/rules/NAMING.md. Delete this folder and the `// task 00100` comments in the commit that fixes the last line below, and update tasks/INDEX.md.

## Violations

- `render.cx:12` `enum MeshWedge`: declaration 2 of 50 in the file
- `render.cx:135` `var fragmentShaderSource`: declaration 9 of 50 in the file
- `render.cx:15` `enum Material`: declaration 3 of 50 in the file
- `render.cx:23` `enum MaterialRoad`: declaration 4 of 50 in the file
- `render.cx:37` `enum Fog`: declaration 5 of 50 in the file
- `render.cx:42` `type Renderer`: declaration 6 of 50 in the file
- `render.cx:437` `func vertexAppend`: declaration 10 of 50 in the file
- `render.cx:447` `func quadAppend`: declaration 11 of 50 in the file
- `render.cx:457` `func corner`: declaration 12 of 50 in the file
- `render.cx:461` `func rendererInit`: declaration 13 of 50 in the file
- `render.cx:513` `func frameBegin`: declaration 14 of 50 in the file
- `render.cx:577` `func effectSet`: declaration 15 of 50 in the file
- `render.cx:584` `enum Light`: declaration 16 of 50 in the file
- `render.cx:585` `enum LightShader`: declaration 17 of 50 in the file
- `render.cx:587` `var lightX`: declaration 18 of 50 in the file
- `render.cx:588` `var lightY`: declaration 19 of 50 in the file
- `render.cx:589` `var lightZ`: declaration 20 of 50 in the file
- `render.cx:590` `var lightRadius`: declaration 21 of 50 in the file
- `render.cx:591` `var lightR`: declaration 22 of 50 in the file
- `render.cx:592` `var lightG`: declaration 23 of 50 in the file
- `render.cx:593` `var lightB`: declaration 24 of 50 in the file
- `render.cx:594` `var lightPower`: declaration 25 of 50 in the file
- `render.cx:595` `var lightCount`: declaration 26 of 50 in the file
- `render.cx:596` `var lightPickWait`: declaration 27 of 50 in the file
- `render.cx:597` `var lightPositionLocations`: declaration 28 of 50 in the file
- `render.cx:598` `var lightColorLocations`: declaration 29 of 50 in the file
- `render.cx:601` `func lightAdd`: declaration 30 of 50 in the file
- `render.cx:620` `func objectSet`: declaration 31 of 50 in the file
- `render.cx:645` `enum Model`: declaration 32 of 50 in the file
- `render.cx:647` `var modelFirst`: declaration 33 of 50 in the file
- `render.cx:648` `var modelCount`: declaration 34 of 50 in the file
- `render.cx:652` `func modelDraw`: declaration 35 of 50 in the file
- `render.cx:675` `func modelBegin`: declaration 36 of 50 in the file
- `render.cx:689` `func modelEnd`: declaration 37 of 50 in the file
- `render.cx:697` `func partDraw`: declaration 38 of 50 in the file
- `render.cx:69` `var renderer`: declaration 7 of 50 in the file
- `render.cx:71` `var vertexShaderSource`: declaration 8 of 50 in the file
- `render.cx:749` `func wedgeDraw`: declaration 39 of 50 in the file
- `render.cx:759` `func boxDraw`: declaration 40 of 50 in the file
- `render.cx:767` `type Capture`: declaration 41 of 50 in the file
- `render.cx:783` `var capture`: declaration 42 of 50 in the file
- `render.cx:787` `var cubeCorners`: declaration 43 of 50 in the file
- `render.cx:791` `func pointTurn`: declaration 44 of 50 in the file
- `render.cx:802` `var captureFaceFirst`: declaration 45 of 50 in the file
- `render.cx:803` `var captureFaceCount`: declaration 46 of 50 in the file
- `render.cx:805` `func captureFacesSet`: declaration 47 of 50 in the file
- `render.cx:812` `func worldMeshDraw`: declaration 48 of 50 in the file
- `render.cx:827` `func modelsBake`: declaration 49 of 50 in the file
- `render.cx:882` `var cubeCornerPacked`: declaration 50 of 50 in the file
- `signs.cx:156` `func signsPrepare`: declaration 9 of 10 in the file
- `signs.cx:172` `func signSet`: declaration 10 of 10 in the file
- `signs.cx:29` `enum Sign`: declaration 2 of 10 in the file
- `signs.cx:34` `var neonTexts`: declaration 3 of 10 in the file
- `signs.cx:45` `enum NeonSign`: declaration 4 of 10 in the file
- `signs.cx:49` `var stationName`: declaration 5 of 10 in the file
- `signs.cx:50` `enum StationSign`: declaration 6 of 10 in the file
- `signs.cx:55` `var signFloats`: declaration 7 of 10 in the file
- `signs.cx:59` `func signPack`: declaration 8 of 10 in the file
- `view.cx:15` `func viewObject`: declaration 3 of 13 in the file
- `view.cx:20` `func handDraw`: declaration 4 of 13 in the file
- `view.cx:224` `func radioDraw`: declaration 11 of 13 in the file
- `view.cx:239` `func gliderBarDraw`: declaration 12 of 13 in the file
- `view.cx:257` `func finisherDraw`: declaration 13 of 13 in the file
- `view.cx:28` `func handPunchDraw`: declaration 5 of 13 in the file
- `view.cx:37` `func swingPose`: declaration 6 of 13 in the file
- `view.cx:47` `enum StompHip`: declaration 7 of 13 in the file
- `view.cx:50` `enum Leg`: declaration 8 of 13 in the file
- `view.cx:52` `func legDraw`: declaration 9 of 13 in the file
- `view.cx:58` `func viewDraw`: declaration 10 of 13 in the file
- `view.cx:9` `enum Hand`: declaration 2 of 13 in the file
