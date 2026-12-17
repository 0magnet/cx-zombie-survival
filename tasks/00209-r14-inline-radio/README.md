# 00209 R14: inline functions with one or two uses, system radio

- Status: open
- Version: v8
- Kind: refactor (Synth rules 2026-12-16)
- Rule: R14, inline functions with one or two uses. See docs/rules/RULES.md.
- Plan step: 2 of docs/rules/REFACTOR-PLAN.md
- Found by: `scripts/scan.sh v8 R14`
- Count: 1 (line numbers count without the `// task` comments)

## Fix

Write the function into its callers and delete it. Delete this folder and the `// task 00209` comments in the commit that fixes the last line below, and update tasks/INDEX.md.

## Violations

- `radio.cx:28` `radioSignal`: 1 use(s), inline
