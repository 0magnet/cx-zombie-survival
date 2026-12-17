# 00163 R08: init verbs called only from main, no init chaining, system render

- Status: open
- Version: v8
- Kind: refactor (Synth rules 2026-12-16)
- Rule: R08, init verbs called only from main, no init chaining. See docs/rules/RULES.md.
- Plan step: 3 of docs/rules/REFACTOR-PLAN.md
- Found by: `scripts/scan.sh v8 R08`
- Count: 5 (line numbers count without the `// task` comments)

## Fix

Main calls the init verb directly; the caller no longer chains it. Delete this folder and the `// task 00163` comments in the commit that fixes the last line below, and update tasks/INDEX.md.

## Violations

- `render.cx:905` `modelsBake`: calls invadersBake
- `render.cx:905` `modelsBake`: calls rallyBake
- `render.cx:905` `modelsBake`: calls soldiersBake
- `render.cx:905` `modelsBake`: calls v6Bake
- `render.cx:905` `modelsBake`: calls zombiesBake
