# 00177 R11: every noun instance in a pool, no state outside a pool, no new, system item

- Status: open
- Version: v8
- Kind: refactor (Synth rules 2026-12-16)
- Rule: R11, every noun instance in a pool, no state outside a pool, no new. See docs/rules/RULES.md.
- Plan step: 4 of docs/rules/REFACTOR-PLAN.md
- Found by: `scripts/scan.sh v8 R11`
- Count: 7 (line numbers count without the `// task` comments)

## Fix

Move the global into a pool or singleton of SurvivalState; make local noun instances pool slots. Delete this folder and the `// task 00177` comments in the commit that fixes the last line below, and update tasks/INDEX.md.

## Violations

- `craft.cx:46` `pickups`: global outside the state pools
- `craft.cx:47` `pickupCount`: global outside the state pools
- `craft.cx:48` `inventory`: global outside the state pools
- `craft.cx:49` `recipeChoice`: global outside the state pools
- `craft.cx:56` `benchX`: global outside the state pools
- `craft.cx:57` `benchZ`: global outside the state pools
- `craft.cx:58` `benchY`: global outside the state pools
