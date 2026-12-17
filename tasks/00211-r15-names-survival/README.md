# 00211 R15: clear verbose names, no abbreviations, system survival

- Status: open
- Version: v8
- Kind: refactor (Synth rules 2026-12-16)
- Rule: R15, clear verbose names, no abbreviations. See docs/rules/RULES.md.
- Plan step: 6 of docs/rules/REFACTOR-PLAN.md
- Found by: `scripts/scan.sh v8 R15`
- Count: 1 (line numbers count without the `// task` comments)

## Fix

Rename with whole words. Delete this folder and the `// task 00211` comments in the commit that fixes the last line below, and update tasks/INDEX.md.

## Violations

- `main.cx:1435` `roundI`: unclear or abbreviated name
