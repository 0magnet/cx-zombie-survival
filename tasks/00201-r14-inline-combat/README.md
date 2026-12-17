# 00201 R14: inline functions with one or two uses, system combat

- Status: open
- Version: v8
- Kind: refactor (Synth rules 2026-12-16)
- Rule: R14, inline functions with one or two uses. See docs/rules/RULES.md.
- Plan step: 2 of docs/rules/REFACTOR-PLAN.md
- Found by: `scripts/scan.sh v8 R14`
- Count: 5 (line numbers count without the `// task` comments)

## Fix

Write the function into its callers and delete it. Delete this folder and the `// task 00201` comments in the commit that fixes the last line below, and update tasks/INDEX.md.

## Violations

- `combat.cx:189` `swingDuration`: 2 use(s), inline
- `combat.cx:292` `meleeReachClear`: 2 use(s), inline
- `combat.cx:303` `slideKicks`: 1 use(s), inline
- `combat.cx:321` `pistolFire`: 2 use(s), inline
- `combat.cx:440` `finisherDuration`: 1 use(s), inline
