# 00148 R06: nouns named <System>[<Object>]<Noun>, system render

- Status: open
- Version: v8
- Kind: refactor (Synth rules 2026-12-16)
- Rule: R06, nouns named <System>[<Object>]<Noun>. See docs/rules/RULES.md.
- Plan step: 6 of docs/rules/REFACTOR-PLAN.md
- Found by: `scripts/scan.sh v8 R06`
- Count: 72 (line numbers count without the `// task` comments)

## Fix

Rename each noun to <System>[<Object>]<Noun> with its owning system, and move it to that system's package. Delete this folder and the `// task 00148` comments in the commit that fixes the last line below, and update tasks/INDEX.md.

## Violations

- `render.cx:10` `MeshCubeFirst`: const lacks system prefix Render
- `render.cx:11` `MeshCubeCount`: const lacks system prefix Render
- `render.cx:12` `MeshWedgeFirst`: const lacks system prefix Render
- `render.cx:135` `fragmentShaderSource`: var lacks system prefix Render
- `render.cx:13` `MeshWedgeCount`: const lacks system prefix Render
- `render.cx:15` `MaterialPlain`: const lacks system prefix Render
- `render.cx:16` `MaterialFacade`: const lacks system prefix Render
- `render.cx:17` `MaterialRoad`: const lacks system prefix Render
- `render.cx:18` `MaterialGlow`: const lacks system prefix Render
- `render.cx:19` `MaterialPavement`: const lacks system prefix Render
- `render.cx:20` `MaterialRoof`: const lacks system prefix Render
- `render.cx:21` `MaterialSky`: const lacks system prefix Render
- `render.cx:22` `MaterialSkin`: const lacks system prefix Render
- `render.cx:23` `MaterialRoadAcross`: const lacks system prefix Render
- `render.cx:24` `MaterialBlood`: const lacks system prefix Render
- `render.cx:25` `MaterialPoster`: const lacks system prefix Render
- `render.cx:26` `MaterialSign`: const lacks system prefix Render
- `render.cx:27` `MaterialNeon`: const lacks system prefix Render
- `render.cx:28` `MaterialMetal`: const lacks system prefix Render
- `render.cx:29` `MaterialWood`: const lacks system prefix Render
- `render.cx:31` `MaterialTile`: const lacks system prefix Render
- `render.cx:32` `MaterialWater`: const lacks system prefix Render
- `render.cx:33` `MaterialCanvas`: const lacks system prefix Render
- `render.cx:37` `FogR`: const lacks system prefix Render
- `render.cx:38` `FogG`: const lacks system prefix Render
- `render.cx:39` `FogB`: const lacks system prefix Render
- `render.cx:40` `FogDensity`: const lacks system prefix Render
- `render.cx:584` `LightMax`: const lacks system prefix Render
- `render.cx:585` `LightShaderCount`: const lacks system prefix Render
- `render.cx:587` `lightX`: var lacks system prefix Render
- `render.cx:588` `lightY`: var lacks system prefix Render
- `render.cx:589` `lightZ`: var lacks system prefix Render
- `render.cx:590` `lightRadius`: var lacks system prefix Render
- `render.cx:591` `lightR`: var lacks system prefix Render
- `render.cx:592` `lightG`: var lacks system prefix Render
- `render.cx:593` `lightB`: var lacks system prefix Render
- `render.cx:594` `lightPower`: var lacks system prefix Render
- `render.cx:595` `lightCount`: var lacks system prefix Render
- `render.cx:596` `lightPickWait`: var lacks system prefix Render
- `render.cx:597` `lightPositionLocations`: var lacks system prefix Render
- `render.cx:598` `lightColorLocations`: var lacks system prefix Render
- `render.cx:645` `ModelMax`: const lacks system prefix Render
- `render.cx:647` `modelFirst`: var lacks system prefix Render
- `render.cx:648` `modelCount`: var lacks system prefix Render
- `render.cx:69` `renderer`: var lacks system prefix Render
- `render.cx:71` `vertexShaderSource`: var lacks system prefix Render
- `render.cx:767` `Capture`: type lacks system prefix Render
- `render.cx:783` `capture`: var lacks system prefix Render
- `render.cx:787` `cubeCorners`: var lacks system prefix Render
- `render.cx:802` `captureFaceFirst`: var lacks system prefix Render
- `render.cx:803` `captureFaceCount`: var lacks system prefix Render
- `render.cx:882` `cubeCornerPacked`: var lacks system prefix Render
- `signs.cx:15` `signTexts`: var lacks system prefix Render
- `signs.cx:29` `SignCount`: const lacks system prefix Render
- `signs.cx:30` `SignColumns`: const lacks system prefix Render
- `signs.cx:34` `neonTexts`: var lacks system prefix Render
- `signs.cx:45` `NeonSignFirst`: const lacks system prefix Render
- `signs.cx:46` `NeonSignCount`: const lacks system prefix Render
- `signs.cx:49` `stationName`: var lacks system prefix Render
- `signs.cx:50` `StationSignFirst`: const lacks system prefix Render
- `signs.cx:51` `SignTotal`: const lacks system prefix Render
- `signs.cx:55` `signFloats`: var lacks system prefix Render
- `view.cx:10` `HandG`: const lacks system prefix Render
- `view.cx:11` `HandB`: const lacks system prefix Render
- `view.cx:47` `StompHipX`: const lacks system prefix Render
- `view.cx:48` `StompHipY`: const lacks system prefix Render
- `view.cx:49` `StompHipZ`: const lacks system prefix Render
- `view.cx:50` `LegLength`: const lacks system prefix Render
- `view.cx:6` `SleeveR`: const lacks system prefix Render
- `view.cx:7` `SleeveG`: const lacks system prefix Render
- `view.cx:8` `SleeveB`: const lacks system prefix Render
- `view.cx:9` `HandR`: const lacks system prefix Render
