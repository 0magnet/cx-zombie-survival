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
- `render.cx:136` `fragmentShaderSource`: var lacks system prefix Render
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
- `render.cx:38` `FogR`: const lacks system prefix Render
- `render.cx:39` `FogG`: const lacks system prefix Render
- `render.cx:40` `FogB`: const lacks system prefix Render
- `render.cx:41` `FogDensity`: const lacks system prefix Render
- `render.cx:560` `LightMax`: const lacks system prefix Render
- `render.cx:561` `LightShaderCount`: const lacks system prefix Render
- `render.cx:563` `lightX`: var lacks system prefix Render
- `render.cx:564` `lightY`: var lacks system prefix Render
- `render.cx:565` `lightZ`: var lacks system prefix Render
- `render.cx:566` `lightRadius`: var lacks system prefix Render
- `render.cx:567` `lightR`: var lacks system prefix Render
- `render.cx:568` `lightG`: var lacks system prefix Render
- `render.cx:569` `lightB`: var lacks system prefix Render
- `render.cx:570` `lightPower`: var lacks system prefix Render
- `render.cx:571` `lightCount`: var lacks system prefix Render
- `render.cx:572` `lightPickWait`: var lacks system prefix Render
- `render.cx:573` `lightPositionLocations`: var lacks system prefix Render
- `render.cx:574` `lightColorLocations`: var lacks system prefix Render
- `render.cx:671` `ModelMax`: const lacks system prefix Render
- `render.cx:673` `modelFirst`: var lacks system prefix Render
- `render.cx:674` `modelCount`: var lacks system prefix Render
- `render.cx:70` `renderer`: var lacks system prefix Render
- `render.cx:72` `vertexShaderSource`: var lacks system prefix Render
- `render.cx:768` `Capture`: type lacks system prefix Render
- `render.cx:784` `capture`: var lacks system prefix Render
- `render.cx:788` `cubeCorners`: var lacks system prefix Render
- `render.cx:824` `captureFaceFirst`: var lacks system prefix Render
- `render.cx:825` `captureFaceCount`: var lacks system prefix Render
- `render.cx:923` `cubeCornerPacked`: var lacks system prefix Render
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
