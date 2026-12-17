# 00196 R13: global (singleton) data apart from area (instance) data, with load, unload, save and load, system npc

- Status: open
- Version: v8
- Kind: refactor (Synth rules 2026-12-16)
- Rule: R13, global (singleton) data apart from area (instance) data, with load, unload, save and load. See docs/rules/RULES.md.
- Plan step: 4 of docs/rules/REFACTOR-PLAN.md
- Found by: `scripts/scan.sh v8 R13`
- Count: 13 (line numbers count without the `// task` comments)

## Fix

Classify the global as G or A (docs/rules/NAMING.md) and move it into SurvivalStateGlobal or SurvivalStateArea; add area load and unload and state save and load. Delete this folder and the `// task 00196` comments in the commit that fixes the last line below, and update tasks/INDEX.md.

## Violations

- `protest.cx:38` `protestGroups`: unclassified global, not in SurvivalStateGlobal or SurvivalStateArea
- `protest.cx:39` `marchers`: unclassified global, not in SurvivalStateGlobal or SurvivalStateArea
- `protest.cx:40` `protestScattered`: unclassified global, not in SurvivalStateGlobal or SurvivalStateArea
- `survivor.cx:81` `survivors`: unclassified global, not in SurvivalStateGlobal or SurvivalStateArea
- `survivor.cx:82` `survivorCount`: unclassified global, not in SurvivalStateGlobal or SurvivalStateArea
- `zombie.cx:49` `zombies`: unclassified global, not in SurvivalStateGlobal or SurvivalStateArea
- `zombie.cx:52` `preyX`: unclassified global, not in SurvivalStateGlobal or SurvivalStateArea
- `zombie.cx:53` `preyY`: unclassified global, not in SurvivalStateGlobal or SurvivalStateArea
- `zombie.cx:54` `preyZ`: unclassified global, not in SurvivalStateGlobal or SurvivalStateArea
- `zombie.cx:55` `preyIndex`: unclassified global, not in SurvivalStateGlobal or SurvivalStateArea
- `zombie.cx:56` `preyCount`: unclassified global, not in SurvivalStateGlobal or SurvivalStateArea
- `zombie.cx:57` `zombieCount`: unclassified global, not in SurvivalStateGlobal or SurvivalStateArea
- `zombie.cx:58` `groanWait`: unclassified global, not in SurvivalStateGlobal or SurvivalStateArea
