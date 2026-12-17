# 00190 R13: global (singleton) data apart from area (instance) data, with load, unload, save and load, system item

- Status: open
- Version: v8
- Kind: refactor (Synth rules 2026-12-16)
- Rule: R13, global (singleton) data apart from area (instance) data, with load, unload, save and load. See docs/rules/RULES.md.
- Plan step: 4 of docs/rules/REFACTOR-PLAN.md
- Found by: `scripts/scan.sh v8 R13`
- Count: 7 (line numbers count without the `// task` comments)

## Fix

Classify the global as G or A (docs/rules/NAMING.md) and move it into SurvivalStateGlobal or SurvivalStateArea; add area load and unload and state save and load. Delete this folder and the `// task 00190` comments in the commit that fixes the last line below, and update tasks/INDEX.md.

## Violations

- `craft.cx:46` `pickups`: unclassified global, not in SurvivalStateGlobal or SurvivalStateArea
- `craft.cx:47` `pickupCount`: unclassified global, not in SurvivalStateGlobal or SurvivalStateArea
- `craft.cx:48` `inventory`: unclassified global, not in SurvivalStateGlobal or SurvivalStateArea
- `craft.cx:49` `recipeChoice`: unclassified global, not in SurvivalStateGlobal or SurvivalStateArea
- `craft.cx:56` `benchX`: unclassified global, not in SurvivalStateGlobal or SurvivalStateArea
- `craft.cx:57` `benchZ`: unclassified global, not in SurvivalStateGlobal or SurvivalStateArea
- `craft.cx:58` `benchY`: unclassified global, not in SurvivalStateGlobal or SurvivalStateArea
