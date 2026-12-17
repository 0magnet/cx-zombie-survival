# 00182 R11: every noun instance in a pool, no state outside a pool, no new, system player

- Status: open
- Version: v8
- Kind: refactor (Synth rules 2026-12-16)
- Rule: R11, every noun instance in a pool, no state outside a pool, no new. See docs/rules/RULES.md.
- Plan step: 4 of docs/rules/REFACTOR-PLAN.md
- Found by: `scripts/scan.sh v8 R11`
- Count: 5 (line numbers count without the `// task` comments)

## Fix

Move the global into a pool or singleton of SurvivalState; make local noun instances pool slots. Delete this folder and the `// task 00182` comments in the commit that fixes the last line below, and update tasks/INDEX.md.

## Violations

- `player.cx:133` `player`: global outside the state pools
- `player.cx:69` `input`: global outside the state pools
- `player.cx:70` `keyCodes`: global outside the state pools
- `player.cx:978` `axeTaken`: global outside the state pools
- `player.cx:979` `ammoTaken`: global outside the state pools
