# 00194 R13: global (singleton) data apart from area (instance) data, with load, unload, save and load, system world

- Status: open
- Version: v8
- Kind: refactor (Synth rules 2026-12-16)
- Rule: R13, global (singleton) data apart from area (instance) data, with load, unload, save and load. See docs/rules/RULES.md.
- Plan step: 4 of docs/rules/REFACTOR-PLAN.md
- Found by: `scripts/scan.sh v8 R13`
- Count: 24 (line numbers count without the `// task` comments)

## Fix

Classify the global as G or A (docs/rules/NAMING.md) and move it into SurvivalStateGlobal or SurvivalStateArea; add area load and unload and state save and load. Delete this folder and the `// task 00194` comments in the commit that fixes the last line below, and update tasks/INDEX.md.

## Violations

- `night.cx:10` `neonY`: unclassified global, not in SurvivalStateGlobal or SurvivalStateArea
- `night.cx:11` `neonZ`: unclassified global, not in SurvivalStateGlobal or SurvivalStateArea
- `night.cx:12` `neonYaw`: unclassified global, not in SurvivalStateGlobal or SurvivalStateArea
- `night.cx:13` `neonW`: unclassified global, not in SurvivalStateGlobal or SurvivalStateArea
- `night.cx:14` `neonH`: unclassified global, not in SurvivalStateGlobal or SurvivalStateArea
- `night.cx:15` `neonR`: unclassified global, not in SurvivalStateGlobal or SurvivalStateArea
- `night.cx:16` `neonG`: unclassified global, not in SurvivalStateGlobal or SurvivalStateArea
- `night.cx:17` `neonB`: unclassified global, not in SurvivalStateGlobal or SurvivalStateArea
- `night.cx:18` `neonCount`: unclassified global, not in SurvivalStateGlobal or SurvivalStateArea
- `night.cx:9` `neonX`: unclassified global, not in SurvivalStateGlobal or SurvivalStateArea
- `vertical.cx:22` `ladderX`: unclassified global, not in SurvivalStateGlobal or SurvivalStateArea
- `vertical.cx:23` `ladderZ`: unclassified global, not in SurvivalStateGlobal or SurvivalStateArea
- `vertical.cx:24` `ladderBottom`: unclassified global, not in SurvivalStateGlobal or SurvivalStateArea
- `vertical.cx:25` `ladderTop`: unclassified global, not in SurvivalStateGlobal or SurvivalStateArea
- `vertical.cx:26` `ladderFaceX`: unclassified global, not in SurvivalStateGlobal or SurvivalStateArea
- `vertical.cx:27` `ladderFaceZ`: unclassified global, not in SurvivalStateGlobal or SurvivalStateArea
- `vertical.cx:28` `ladderExitX`: unclassified global, not in SurvivalStateGlobal or SurvivalStateArea
- `vertical.cx:29` `ladderExitZ`: unclassified global, not in SurvivalStateGlobal or SurvivalStateArea
- `vertical.cx:30` `ladderCount`: unclassified global, not in SurvivalStateGlobal or SurvivalStateArea
- `world.cx:251` `gridStart`: unclassified global, not in SurvivalStateGlobal or SurvivalStateArea
- `world.cx:252` `gridItems`: unclassified global, not in SurvivalStateGlobal or SurvivalStateArea
- `world.cx:63` `solids`: unclassified global, not in SurvivalStateGlobal or SurvivalStateArea
- `world.cx:64` `solidCount`: unclassified global, not in SurvivalStateGlobal or SurvivalStateArea
- `world.cx:69` `solidAdded`: unclassified global, not in SurvivalStateGlobal or SurvivalStateArea
