# 00212 R15: clear verbose names, no abbreviations, system math

- Status: open
- Version: v8
- Kind: refactor (Synth rules 2026-12-16)
- Rule: R15, clear verbose names, no abbreviations. See docs/rules/RULES.md.
- Plan step: 6 of docs/rules/REFACTOR-PLAN.md
- Found by: `scripts/scan.sh v8 R15`
- Count: 5 (line numbers count without the `// task` comments)

## Fix

Rename with whole words. Delete this folder and the `// task 00212` comments in the commit that fixes the last line below, and update tasks/INDEX.md.

## Violations

- `math.cx:101` `boolF`: unclear or abbreviated name
- `math.cx:10` `random01`: unclear or abbreviated name
- `math.cx:20` `clampF`: unclear or abbreviated name
- `math.cx:30` `mixF`: unclear or abbreviated name
- `math.cx:35` `easeF`: unclear or abbreviated name
