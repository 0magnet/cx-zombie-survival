# 00165 R09: update verbs called only from main, no update chaining, system site

- Status: open
- Version: v8
- Kind: refactor (Synth rules 2026-12-16)
- Rule: R09, update verbs called only from main, no update chaining. See docs/rules/RULES.md.
- Plan step: 3 of docs/rules/REFACTOR-PLAN.md
- Found by: `scripts/scan.sh v8 R09`
- Count: 2 (line numbers count without the `// task` comments)

## Fix

Main calls the update verb directly, or the per object update is inlined into its system update. Delete this folder and the `// task 00165` comments in the commit that fixes the last line below, and update tasks/INDEX.md.

## Violations

- `coast.cx:445` `coastUpdate`: calls boatUpdate
- `coast.cx:951` `sceneUpdateV6`: calls playThroughUpdate
