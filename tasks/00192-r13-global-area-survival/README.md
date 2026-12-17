# 00192 R13: global (singleton) data apart from area (instance) data, with load, unload, save and load, system survival

- Status: open
- Version: v8
- Kind: refactor (Synth rules 2026-12-16)
- Rule: R13, global (singleton) data apart from area (instance) data, with load, unload, save and load. See docs/rules/RULES.md.
- Plan step: 4 of docs/rules/REFACTOR-PLAN.md
- Found by: `scripts/scan.sh v8 R13`
- Count: 4 (line numbers count without the `// task` comments)

## Fix

Classify the global as G or A (docs/rules/NAMING.md) and move it into SurvivalStateGlobal or SurvivalStateArea; add area load and unload and state save and load. Delete this folder and the `// task 00192` comments in the commit that fixes the last line below, and update tasks/INDEX.md.

## Violations

- `main.cx:107` `game`: unclassified global, not in SurvivalStateGlobal or SurvivalStateArea
- `main.cx:1409` `perf`: unclassified global, not in SurvivalStateGlobal or SurvivalStateArea
- `main.cx:1` `SurvivalStateArea`: no area load and unload
- `main.cx:1` `SurvivalState`: no state save and load
