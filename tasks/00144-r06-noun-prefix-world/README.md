# 00144 R06: nouns named <System>[<Object>]<Noun>, system world

- Status: open
- Version: v8
- Kind: refactor (Synth rules 2026-12-16)
- Rule: R06, nouns named <System>[<Object>]<Noun>. See docs/rules/RULES.md.
- Plan step: 6 of docs/rules/REFACTOR-PLAN.md
- Found by: `scripts/scan.sh v8 R06`
- Count: 70 (line numbers count without the `// task` comments)

## Fix

Rename each noun to <System>[<Object>]<Noun> with its owning system, and move it to that system's package. Delete this folder and the `// task 00144` comments in the commit that fixes the last line below, and update tasks/INDEX.md.

## Violations

- `night.cx:10` `neonY`: var lacks system prefix World
- `night.cx:11` `neonZ`: var lacks system prefix World
- `night.cx:12` `neonYaw`: var lacks system prefix World
- `night.cx:13` `neonW`: var lacks system prefix World
- `night.cx:14` `neonH`: var lacks system prefix World
- `night.cx:15` `neonR`: var lacks system prefix World
- `night.cx:16` `neonG`: var lacks system prefix World
- `night.cx:17` `neonB`: var lacks system prefix World
- `night.cx:18` `neonCount`: var lacks system prefix World
- `night.cx:7` `NeonMax`: const lacks system prefix World
- `night.cx:9` `neonX`: var lacks system prefix World
- `outskirts.cx:8` `OutskirtsStartX`: const lacks system prefix World
- `vertical.cx:10` `KindGrate`: const lacks system prefix World
- `vertical.cx:11` `KindCatwalk`: const lacks system prefix World
- `vertical.cx:12` `KindLedge`: const lacks system prefix World
- `vertical.cx:13` `KindPole`: const lacks system prefix World
- `vertical.cx:15` `LadderMax`: const lacks system prefix World
- `vertical.cx:16` `LadderClimbSpeed`: const lacks system prefix World
- `vertical.cx:17` `LadderZombieSpeed`: const lacks system prefix World
- `vertical.cx:18` `LadderSurvivorSpeed`: const lacks system prefix World
- `vertical.cx:22` `ladderX`: var lacks system prefix World
- `vertical.cx:23` `ladderZ`: var lacks system prefix World
- `vertical.cx:24` `ladderBottom`: var lacks system prefix World
- `vertical.cx:25` `ladderTop`: var lacks system prefix World
- `vertical.cx:26` `ladderFaceX`: var lacks system prefix World
- `vertical.cx:27` `ladderFaceZ`: var lacks system prefix World
- `vertical.cx:28` `ladderExitX`: var lacks system prefix World
- `vertical.cx:29` `ladderExitZ`: var lacks system prefix World
- `vertical.cx:30` `ladderCount`: var lacks system prefix World
- `vertical.cx:8` `KindLadder`: const lacks system prefix World
- `vertical.cx:9` `KindRail`: const lacks system prefix World
- `world.cx:10` `KindTree`: const lacks system prefix World
- `world.cx:11` `KindPump`: const lacks system prefix World
- `world.cx:12` `KindSandbags`: const lacks system prefix World
- `world.cx:13` `KindAwning`: const lacks system prefix World
- `world.cx:14` `KindWaterTank`: const lacks system prefix World
- `world.cx:15` `KindHydrant`: const lacks system prefix World
- `world.cx:16` `KindBench`: const lacks system prefix World
- `world.cx:17` `KindGable`: const lacks system prefix World
- `world.cx:18` `KindFence`: const lacks system prefix World
- `world.cx:19` `KindLogs`: const lacks system prefix World
- `world.cx:20` `KindWaterTower`: const lacks system prefix World
- `world.cx:21` `KindSawhorse`: const lacks system prefix World
- `world.cx:22` `KindMailbox`: const lacks system prefix World
- `world.cx:246` `GridCellsX`: const lacks system prefix World
- `world.cx:247` `GridCellsZ`: const lacks system prefix World
- `world.cx:248` `GridSize`: const lacks system prefix World
- `world.cx:249` `GridItemMax`: const lacks system prefix World
- `world.cx:251` `gridStart`: var lacks system prefix World
- `world.cx:252` `gridItems`: var lacks system prefix World
- `world.cx:26` `RegionCity`: const lacks system prefix World
- `world.cx:27` `RegionOutskirts`: const lacks system prefix World
- `world.cx:28` `RegionCountryside`: const lacks system prefix World
- `world.cx:31` `SolidMax`: const lacks system prefix World
- `world.cx:32` `MapMinX`: const lacks system prefix World
- `world.cx:33` `MapMaxX`: const lacks system prefix World
- `world.cx:34` `MapMinZ`: const lacks system prefix World
- `world.cx:35` `MapMaxZ`: const lacks system prefix World
- `world.cx:38` `RoofHeight`: const lacks system prefix World
- `world.cx:42` `RegionUnderground`: const lacks system prefix World
- `world.cx:43` `RegionBase`: const lacks system prefix World
- `world.cx:44` `UnderFloor`: const lacks system prefix World
- `world.cx:45` `UnderVoid`: const lacks system prefix World
- `world.cx:47` `Solid`: type lacks system prefix World
- `world.cx:63` `solids`: var lacks system prefix World
- `world.cx:64` `solidCount`: var lacks system prefix World
- `world.cx:69` `solidAdded`: var lacks system prefix World
- `world.cx:7` `KindBox`: const lacks system prefix World
- `world.cx:8` `KindCar`: const lacks system prefix World
- `world.cx:9` `KindLamp`: const lacks system prefix World
