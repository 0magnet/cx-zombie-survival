# 00202 R14: inline functions with one or two uses, system item

- Status: open
- Version: v8
- Kind: refactor (Synth rules 2026-12-16)
- Rule: R14, inline functions with one or two uses. See docs/rules/RULES.md.
- Plan step: 2 of docs/rules/REFACTOR-PLAN.md
- Found by: `scripts/scan.sh v8 R14`
- Count: 10 (line numbers count without the `// task` comments)

## Fix

Write the function into its callers and delete it. Delete this folder and the `// task 00202` comments in the commit that fixes the last line below, and update tasks/INDEX.md.

## Violations

- `craft.cx:114` `itemSay`: 1 use(s), inline
- `craft.cx:149` `pickupNear`: 1 use(s), inline
- `craft.cx:165` `pickupTake`: 1 use(s), inline
- `craft.cx:176` `benchNear`: 1 use(s), inline
- `craft.cx:187` `recipeReady`: 1 use(s), inline
- `craft.cx:202` `recipeNext`: 2 use(s), inline
- `craft.cx:213` `recipeCraft`: 1 use(s), inline
- `craft.cx:242` `benchUse`: 1 use(s), inline
- `craft.cx:284` `panBest`: 2 use(s), inline
- `craft.cx:298` `panGive`: 1 use(s), inline
