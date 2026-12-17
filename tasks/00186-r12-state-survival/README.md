# 00186 R12: one state class holds the pools, main holds its instance, system survival

- Status: open
- Version: v8
- Kind: refactor (Synth rules 2026-12-16)
- Rule: R12, one state class holds the pools, main holds its instance. See docs/rules/RULES.md.
- Plan step: 4 of docs/rules/REFACTOR-PLAN.md
- Found by: `scripts/scan.sh v8 R12`
- Count: 2 (line numbers count without the `// task` comments)

## Fix

Add SurvivalState, SurvivalStateGlobal and SurvivalStateArea, and var survivalState in main. Delete this folder and the `// task 00186` comments in the commit that fixes the last line below, and update tasks/INDEX.md.

## Violations

- `main.cx:1` `SurvivalState`: no state type
- `main.cx:1` `survivalState`: main holds no state instance
