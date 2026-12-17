# 00179 R11: every noun instance in a pool, no state outside a pool, no new, system survival

- Status: open
- Version: v8
- Kind: refactor (Synth rules 2026-12-16)
- Rule: R11, every noun instance in a pool, no state outside a pool, no new. See docs/rules/RULES.md.
- Plan step: 4 of docs/rules/REFACTOR-PLAN.md
- Found by: `scripts/scan.sh v8 R11`
- Count: 2 (line numbers count without the `// task` comments)

## Fix

Move the global into a pool or singleton of SurvivalState; make local noun instances pool slots. Delete this folder and the `// task 00179` comments in the commit that fixes the last line below, and update tasks/INDEX.md.

## Violations

- `main.cx:107` `game`: global outside the state pools
- `main.cx:1409` `perf`: global outside the state pools
