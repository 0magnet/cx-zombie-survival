# 00084 R01: Fof and Fon suffix on every function and its file, system world

- Status: open
- Version: v8
- Kind: refactor (Synth rules 2026-12-16)
- Rule: R01, Fof and Fon suffix on every function and its file. See docs/rules/RULES.md.
- Plan step: 6 of docs/rules/REFACTOR-PLAN.md
- Found by: `scripts/scan.sh v8 R01`
- Count: 41 (line numbers count without the `// task` comments)

## Fix

Rename each function with the suffix the scan asks for (Fon writes state, draws, prints or calls a Fon; Fof does none of these). Delete this folder and the `// task 00084` comments in the commit that fixes the last line below, and update tasks/INDEX.md.

## Violations

- `night.cx:137` `neonsDraw`: no suffix, wants Fon
- `night.cx:22` `lampAdd`: no suffix, wants Fon
- `night.cx:65` `neonAdd`: no suffix, wants Fon
- `night.cx:90` `nightBuild`: no suffix, wants Fon
- `outskirts.cx:11` `fenceAdd`: no suffix, wants Fon
- `outskirts.cx:139` `benchDraw`: no suffix, wants Fon
- `outskirts.cx:154` `gableDraw`: no suffix, wants Fon
- `outskirts.cx:177` `fenceDraw`: no suffix, wants Fon
- `outskirts.cx:18` `houseAdd`: no suffix, wants Fon
- `outskirts.cx:202` `logsDraw`: no suffix, wants Fon
- `outskirts.cx:231` `waterTowerDraw`: no suffix, wants Fon
- `outskirts.cx:247` `sawhorseDraw`: no suffix, wants Fon
- `outskirts.cx:38` `outskirtsBuild`: no suffix, wants Fon
- `vertical.cx:154` `verticalDraw`: no suffix, wants Fon
- `vertical.cx:33` `ladderAdd`: no suffix, wants Fon
- `vertical.cx:60` `gratingAdd`: no suffix, wants Fon
- `vertical.cx:65` `planksAdd`: no suffix, wants Fon
- `vertical.cx:70` `railAdd`: no suffix, wants Fon
- `vertical.cx:74` `poleAdd`: no suffix, wants Fon
- `vertical.cx:84` `verticalBuild`: no suffix, wants Fon
- `world.cx:103` `buildingAdd`: no suffix, wants Fon
- `world.cx:108` `carAdd`: no suffix, wants Fon
- `world.cx:117` `treeAdd`: no suffix, wants Fon
- `world.cx:121` `cityBuild`: no suffix, wants Fon
- `world.cx:251` `gridCellX`: no suffix, wants Fof
- `world.cx:262` `gridCellZ`: no suffix, wants Fof
- `world.cx:273` `gridBuild`: no suffix, wants Fon
- `world.cx:322` `solidAt`: no suffix, wants Fof
- `world.cx:340` `groundAt`: no suffix, wants Fof
- `world.cx:364` `bodyMove`: no suffix, wants Fof
- `world.cx:395` `lineClear`: no suffix, wants Fof
- `world.cx:412` `rayHitDistance`: no suffix, wants Fof
- `world.cx:436` `slabEnter`: no suffix, wants Fof
- `world.cx:453` `inView`: no suffix, wants Fof
- `world.cx:465` `worldMeshBuild`: no suffix, wants Fon
- `world.cx:504` `worldDraw`: no suffix, wants Fon
- `world.cx:512` `solidDraw`: no suffix, wants Fon
- `world.cx:605` `carDraw`: no suffix, wants Fon
- `world.cx:71` `solidAdd`: no suffix, wants Fon
- `world.cx:88` `solidLastSet`: no suffix, wants Fon
- `world.cx:97` `decorAdd`: no suffix, wants Fon
