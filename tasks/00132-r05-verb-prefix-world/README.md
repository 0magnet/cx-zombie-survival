# 00132 R05: verbs named <System>[<Object>]<Verb>Fof|Fon, system world

- Status: open
- Version: v8
- Kind: refactor (Synth rules 2026-12-16)
- Rule: R05, verbs named <System>[<Object>]<Verb>Fof|Fon. See docs/rules/RULES.md.
- Plan step: 6 of docs/rules/REFACTOR-PLAN.md
- Found by: `scripts/scan.sh v8 R05`
- Count: 56 (line numbers count without the `// task` comments)

## Fix

Rename each verb to <System>[<Object>]<Verb>Fof|Fon with the owning system of docs/rules/NAMING.md, and move it to that system's package. Delete this folder and the `// task 00132` comments in the commit that fixes the last line below, and update tasks/INDEX.md.

## Violations

- `night.cx:137` `neonsDraw`: verb lacks system prefix World
- `night.cx:22` `lampAdd`: verb lacks system prefix World
- `night.cx:65` `neonAdd`: verb lacks system prefix World
- `night.cx:90` `nightBuild`: verb lacks system prefix World
- `outskirts.cx:10` `gableAdd`: verb lacks system prefix World
- `outskirts.cx:136` `benchDraw`: verb lacks system prefix World
- `outskirts.cx:151` `gableDraw`: verb lacks system prefix World
- `outskirts.cx:174` `fenceDraw`: verb lacks system prefix World
- `outskirts.cx:199` `logsDraw`: verb lacks system prefix World
- `outskirts.cx:20` `fenceAdd`: verb lacks system prefix World
- `outskirts.cx:228` `waterTowerDraw`: verb lacks system prefix World
- `outskirts.cx:244` `sawhorseDraw`: verb lacks system prefix World
- `outskirts.cx:27` `houseAdd`: verb lacks system prefix World
- `outskirts.cx:41` `outskirtsBuild`: verb lacks system prefix World
- `vertical.cx:155` `ladderFor`: verb lacks system prefix World
- `vertical.cx:174` `ladderGrabTry`: verb lacks system prefix World
- `vertical.cx:201` `ladderDownNear`: verb lacks system prefix World
- `vertical.cx:212` `ladderDownStart`: verb lacks system prefix World
- `vertical.cx:229` `ladderMove`: verb lacks system prefix World
- `vertical.cx:280` `ledgeGrabTry`: verb lacks system prefix World
- `vertical.cx:33` `ladderAdd`: verb lacks system prefix World
- `vertical.cx:349` `hangMove`: verb lacks system prefix World
- `vertical.cx:413` `solidUnder`: verb lacks system prefix World
- `vertical.cx:431` `surfaceCheck`: verb lacks system prefix World
- `vertical.cx:455` `zombieLadderClimb`: verb lacks system prefix World
- `vertical.cx:472` `survivorLadderClimb`: verb lacks system prefix World
- `vertical.cx:492` `survivorUpward`: verb lacks system prefix World
- `vertical.cx:521` `verticalDraw`: verb lacks system prefix World
- `vertical.cx:60` `gratingAdd`: verb lacks system prefix World
- `vertical.cx:65` `planksAdd`: verb lacks system prefix World
- `vertical.cx:70` `railAdd`: verb lacks system prefix World
- `vertical.cx:74` `poleAdd`: verb lacks system prefix World
- `vertical.cx:84` `verticalBuild`: verb lacks system prefix World
- `world.cx:103` `buildingAdd`: verb lacks system prefix World
- `world.cx:108` `parapetAdd`: verb lacks system prefix World
- `world.cx:115` `carAdd`: verb lacks system prefix World
- `world.cx:124` `treeAdd`: verb lacks system prefix World
- `world.cx:128` `cityBuild`: verb lacks system prefix World
- `world.cx:254` `gridCellX`: verb lacks system prefix World
- `world.cx:265` `gridCellZ`: verb lacks system prefix World
- `world.cx:276` `gridBuild`: verb lacks system prefix World
- `world.cx:325` `solidAt`: verb lacks system prefix World
- `world.cx:343` `groundAt`: verb lacks system prefix World
- `world.cx:367` `bodyMove`: verb lacks system prefix World
- `world.cx:398` `lineClear`: verb lacks system prefix World
- `world.cx:415` `rayHitDistance`: verb lacks system prefix World
- `world.cx:430` `slabEnter`: verb lacks system prefix World
- `world.cx:445` `rayBoxDistance`: verb lacks system prefix World
- `world.cx:462` `inView`: verb lacks system prefix World
- `world.cx:474` `worldMeshBuild`: verb lacks system prefix World
- `world.cx:491` `worldDraw`: verb lacks system prefix World
- `world.cx:499` `solidDraw`: verb lacks system prefix World
- `world.cx:592` `carDraw`: verb lacks system prefix World
- `world.cx:71` `solidAdd`: verb lacks system prefix World
- `world.cx:88` `solidLastSet`: verb lacks system prefix World
- `world.cx:97` `decorAdd`: verb lacks system prefix World
