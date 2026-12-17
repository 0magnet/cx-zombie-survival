# 00171 R10: teardown verbs called only from main, no teardown chaining, system site

- Status: open
- Version: v8
- Kind: refactor (Synth rules 2026-12-16)
- Rule: R10, teardown verbs called only from main, no teardown chaining. See docs/rules/RULES.md.
- Plan step: 3 of docs/rules/REFACTOR-PLAN.md
- Found by: `scripts/scan.sh v8 R10`
- Count: 2 (line numbers count without the `// task` comments)

## Fix

Main calls the teardown or unload verb directly; split a Reset into an unload and a load. Delete this folder and the `// task 00171` comments in the commit that fixes the last line below, and update tasks/INDEX.md.

## Violations

- `coast.cx:1007` `playThroughUpdate`: calls zombiesClear
- `coast.cx:903` `sceneSetupV6`: calls zombiesClear
