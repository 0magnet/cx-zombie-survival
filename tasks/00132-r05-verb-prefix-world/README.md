# 00132 R05: verbs named <System>[<Object>]<Verb>Fof|Fon, system world

- Status: open
- Version: v8
- Kind: refactor (Synth rules 2026-12-16)
- Rule: R05, verbs named <System>[<Object>]<Verb>Fof|Fon. See docs/rules/RULES.md.
- Plan step: 6 of docs/rules/REFACTOR-PLAN.md
- Found by: `scripts/scan.sh v8 R05`
- Count: 41 (line numbers count without the `// task` comments)

## Fix

Rename each verb to <System>[<Object>]<Verb>Fof|Fon with the owning system of docs/rules/NAMING.md, and move it to that system's package. Delete this folder and the `// task 00132` comments in the commit that fixes the last line below, and update tasks/INDEX.md.

## Violations

- `night.cx:137` `neonsDraw`: verb lacks system prefix World
- `night.cx:22` `lampAdd`: verb lacks system prefix World
- `night.cx:65` `neonAdd`: verb lacks system prefix World
- `night.cx:90` `nightBuild`: verb lacks system prefix World
- `outskirts.cx:11` `fenceAdd`: verb lacks system prefix World
- `outskirts.cx:139` `benchDraw`: verb lacks system prefix World
- `outskirts.cx:154` `gableDraw`: verb lacks system prefix World
- `outskirts.cx:177` `fenceDraw`: verb lacks system prefix World
- `outskirts.cx:18` `houseAdd`: verb lacks system prefix World
- `outskirts.cx:202` `logsDraw`: verb lacks system prefix World
- `outskirts.cx:231` `waterTowerDraw`: verb lacks system prefix World
- `outskirts.cx:247` `sawhorseDraw`: verb lacks system prefix World
- `outskirts.cx:38` `outskirtsBuild`: verb lacks system prefix World
- `vertical.cx:154` `verticalDraw`: verb lacks system prefix World
- `vertical.cx:33` `ladderAdd`: verb lacks system prefix World
- `vertical.cx:60` `gratingAdd`: verb lacks system prefix World
- `vertical.cx:65` `planksAdd`: verb lacks system prefix World
- `vertical.cx:70` `railAdd`: verb lacks system prefix World
- `vertical.cx:74` `poleAdd`: verb lacks system prefix World
- `vertical.cx:84` `verticalBuild`: verb lacks system prefix World
- `world.cx:103` `buildingAdd`: verb lacks system prefix World
- `world.cx:108` `carAdd`: verb lacks system prefix World
- `world.cx:117` `treeAdd`: verb lacks system prefix World
- `world.cx:121` `cityBuild`: verb lacks system prefix World
- `world.cx:251` `gridCellX`: verb lacks system prefix World
- `world.cx:262` `gridCellZ`: verb lacks system prefix World
- `world.cx:273` `gridBuild`: verb lacks system prefix World
- `world.cx:322` `solidAt`: verb lacks system prefix World
- `world.cx:340` `groundAt`: verb lacks system prefix World
- `world.cx:364` `bodyMove`: verb lacks system prefix World
- `world.cx:395` `lineClear`: verb lacks system prefix World
- `world.cx:412` `rayHitDistance`: verb lacks system prefix World
- `world.cx:436` `slabEnter`: verb lacks system prefix World
- `world.cx:453` `inView`: verb lacks system prefix World
- `world.cx:465` `worldMeshBuild`: verb lacks system prefix World
- `world.cx:504` `worldDraw`: verb lacks system prefix World
- `world.cx:512` `solidDraw`: verb lacks system prefix World
- `world.cx:605` `carDraw`: verb lacks system prefix World
- `world.cx:71` `solidAdd`: verb lacks system prefix World
- `world.cx:88` `solidLastSet`: verb lacks system prefix World
- `world.cx:97` `decorAdd`: verb lacks system prefix World
