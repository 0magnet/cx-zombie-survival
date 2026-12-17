# 00215 R15: clear verbose names, no abbreviations, system render

- Status: open
- Version: v8
- Kind: refactor (Synth rules 2026-12-16)
- Rule: R15, clear verbose names, no abbreviations. See docs/rules/RULES.md.
- Plan step: 6 of docs/rules/REFACTOR-PLAN.md
- Found by: `scripts/scan.sh v8 R15`
- Count: 1 (line numbers count without the `// task` comments)

## Fix

Rename with whole words. Delete this folder and the `// task 00215` comments in the commit that fixes the last line below, and update tasks/INDEX.md.

## Violations

- `render.cx:468` `corner`: unclear or abbreviated name
