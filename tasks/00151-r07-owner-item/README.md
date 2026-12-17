# 00151 R07: each noun owned and written by one system, system item

- Status: open
- Version: v8
- Kind: refactor (Synth rules 2026-12-16)
- Rule: R07, each noun owned and written by one system. See docs/rules/RULES.md.
- Plan step: 6 of docs/rules/REFACTOR-PLAN.md
- Found by: `scripts/scan.sh v8 R07`
- Count: 3 (line numbers count without the `// task` comments)

## Fix

Only the owning system writes the noun; other systems call a Fon of the owner. Delete this folder and the `// task 00151` comments in the commit that fixes the last line below, and update tasks/INDEX.md.

## Violations

- `craft.cx:46` `pickups`: written by systems item player
- `craft.cx:48` `inventory`: written by systems site item invasion survival player
- `craft.cx:49` `recipeChoice`: written by systems item player
