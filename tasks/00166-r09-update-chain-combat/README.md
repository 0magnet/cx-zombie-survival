# 00166 R09: update verbs called only from main, no update chaining, system combat

- Status: open
- Version: v8
- Kind: refactor (Synth rules 2026-12-16)
- Rule: R09, update verbs called only from main, no update chaining. See docs/rules/RULES.md.
- Plan step: 3 of docs/rules/REFACTOR-PLAN.md
- Found by: `scripts/scan.sh v8 R09`
- Count: 1 (line numbers count without the `// task` comments)

## Fix

Main calls the update verb directly, or the per object update is inlined into its system update. Delete this folder and the `// task 00166` comments in the commit that fixes the last line below, and update tasks/INDEX.md.

## Violations

- `combat.cx:443` `finisherUpdate`: calls finisherStompUpdate
