# 00084 R01: Fof and Fon suffix on every function and its file, system world

- Status: open
- Version: v8
- Kind: refactor (Synth rules 2026-12-16)
- Rule: R01, Fof and Fon suffix on every function and its file. See docs/rules/RULES.md.
- Plan step: 6 of docs/rules/REFACTOR-PLAN.md
- Found by: `scripts/scan.sh v8 R01`
- Count: 56 (line numbers count without the `// task` comments)

## Fix

Rename each function with the suffix the scan asks for (Fon writes state, draws, prints or calls a Fon; Fof does none of these). Delete this folder and the `// task 00084` comments in the commit that fixes the last line below, and update tasks/INDEX.md.

## Violations

- `night.cx:137` `neonsDraw`: no suffix, wants Fon
- `night.cx:22` `lampAdd`: no suffix, wants Fon
- `night.cx:65` `neonAdd`: no suffix, wants Fon
- `night.cx:90` `nightBuild`: no suffix, wants Fon
- `outskirts.cx:10` `gableAdd`: no suffix, wants Fon
- `outskirts.cx:136` `benchDraw`: no suffix, wants Fon
- `outskirts.cx:151` `gableDraw`: no suffix, wants Fon
- `outskirts.cx:174` `fenceDraw`: no suffix, wants Fon
- `outskirts.cx:199` `logsDraw`: no suffix, wants Fon
- `outskirts.cx:20` `fenceAdd`: no suffix, wants Fon
- `outskirts.cx:228` `waterTowerDraw`: no suffix, wants Fon
- `outskirts.cx:244` `sawhorseDraw`: no suffix, wants Fon
- `outskirts.cx:27` `houseAdd`: no suffix, wants Fon
- `outskirts.cx:41` `outskirtsBuild`: no suffix, wants Fon
- `vertical.cx:155` `ladderFor`: no suffix, wants Fof
- `vertical.cx:174` `ladderGrabTry`: no suffix, wants Fon
- `vertical.cx:201` `ladderDownNear`: no suffix, wants Fof
- `vertical.cx:212` `ladderDownStart`: no suffix, wants Fon
- `vertical.cx:229` `ladderMove`: no suffix, wants Fon
- `vertical.cx:280` `ledgeGrabTry`: no suffix, wants Fon
- `vertical.cx:33` `ladderAdd`: no suffix, wants Fon
- `vertical.cx:349` `hangMove`: no suffix, wants Fon
- `vertical.cx:413` `solidUnder`: no suffix, wants Fof
- `vertical.cx:431` `surfaceCheck`: no suffix, wants Fon
- `vertical.cx:455` `zombieLadderClimb`: no suffix, wants Fon
- `vertical.cx:472` `survivorLadderClimb`: no suffix, wants Fon
- `vertical.cx:492` `survivorUpward`: no suffix, wants Fon
- `vertical.cx:521` `verticalDraw`: no suffix, wants Fon
- `vertical.cx:60` `gratingAdd`: no suffix, wants Fon
- `vertical.cx:65` `planksAdd`: no suffix, wants Fon
- `vertical.cx:70` `railAdd`: no suffix, wants Fon
- `vertical.cx:74` `poleAdd`: no suffix, wants Fon
- `vertical.cx:84` `verticalBuild`: no suffix, wants Fon
- `world.cx:103` `buildingAdd`: no suffix, wants Fon
- `world.cx:108` `parapetAdd`: no suffix, wants Fon
- `world.cx:115` `carAdd`: no suffix, wants Fon
- `world.cx:124` `treeAdd`: no suffix, wants Fon
- `world.cx:128` `cityBuild`: no suffix, wants Fon
- `world.cx:254` `gridCellX`: no suffix, wants Fof
- `world.cx:265` `gridCellZ`: no suffix, wants Fof
- `world.cx:276` `gridBuild`: no suffix, wants Fon
- `world.cx:325` `solidAt`: no suffix, wants Fof
- `world.cx:343` `groundAt`: no suffix, wants Fof
- `world.cx:367` `bodyMove`: no suffix, wants Fof
- `world.cx:398` `lineClear`: no suffix, wants Fof
- `world.cx:415` `rayHitDistance`: no suffix, wants Fof
- `world.cx:430` `slabEnter`: no suffix, wants Fof
- `world.cx:445` `rayBoxDistance`: no suffix, wants Fof
- `world.cx:462` `inView`: no suffix, wants Fof
- `world.cx:474` `worldMeshBuild`: no suffix, wants Fon
- `world.cx:496` `worldDraw`: no suffix, wants Fon
- `world.cx:504` `solidDraw`: no suffix, wants Fon
- `world.cx:597` `carDraw`: no suffix, wants Fon
- `world.cx:71` `solidAdd`: no suffix, wants Fon
- `world.cx:88` `solidLastSet`: no suffix, wants Fon
- `world.cx:97` `decorAdd`: no suffix, wants Fon
