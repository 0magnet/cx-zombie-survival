# 00205 R14: inline functions with one or two uses, system math

- Status: open
- Version: v8
- Kind: refactor (Synth rules 2026-12-16)
- Rule: R14, inline functions with one or two uses. See docs/rules/RULES.md.
- Plan step: 2 of docs/rules/REFACTOR-PLAN.md
- Found by: `scripts/scan.sh v8 R14`
- Count: 2 (line numbers count without the `// task` comments)

## Fix

Write the function into its callers and delete it. Delete this folder and the `// task 00205` comments in the commit that fixes the last line below, and update tasks/INDEX.md.

## Violations

- `math.cx:101` `boolF`: 1 use(s), inline
- `math.cx:52` `arcTangentUnit`: 2 use(s), inline
