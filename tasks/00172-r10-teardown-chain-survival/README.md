# 00172 R10: teardown verbs called only from main, no teardown chaining, system survival

- Status: open
- Version: v8
- Kind: refactor (Synth rules 2026-12-16)
- Rule: R10, teardown verbs called only from main, no teardown chaining. See docs/rules/RULES.md.
- Plan step: 3 of docs/rules/REFACTOR-PLAN.md
- Found by: `scripts/scan.sh v8 R10`
- Count: 3 (line numbers count without the `// task` comments)

## Fix

Main calls the teardown or unload verb directly; split a Reset into an unload and a load. Delete this folder and the `// task 00172` comments in the commit that fixes the last line below, and update tasks/INDEX.md.

## Violations

- `main.cx:184` `sceneSetup`: calls zombiesClear
- `main.cx:452` `sceneSetupV4`: calls zombiesClear
- `main.cx:924` `sceneSetupV5`: calls zombiesClear
