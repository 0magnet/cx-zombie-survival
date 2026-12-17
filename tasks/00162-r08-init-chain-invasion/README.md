# 00162 R08: init verbs called only from main, no init chaining, system invasion

- Status: open
- Version: v8
- Kind: refactor (Synth rules 2026-12-16)
- Rule: R08, init verbs called only from main, no init chaining. See docs/rules/RULES.md.
- Plan step: 3 of docs/rules/REFACTOR-PLAN.md
- Found by: `scripts/scan.sh v8 R08`
- Count: 1 (line numbers count without the `// task` comments)

## Fix

Main calls the init verb directly; the caller no longer chains it. Delete this folder and the `// task 00162` comments in the commit that fixes the last line below, and update tasks/INDEX.md.

## Violations

- `rally.cx:870` `sceneSetupV7`: calls hallSceneSetup
