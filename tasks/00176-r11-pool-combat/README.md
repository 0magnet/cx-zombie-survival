# 00176 R11: every noun instance in a pool, no state outside a pool, no new, system combat

- Status: open
- Version: v8
- Kind: refactor (Synth rules 2026-12-16)
- Rule: R11, every noun instance in a pool, no state outside a pool, no new. See docs/rules/RULES.md.
- Plan step: 4 of docs/rules/REFACTOR-PLAN.md
- Found by: `scripts/scan.sh v8 R11`
- Count: 6 (line numbers count without the `// task` comments)

## Fix

Move the global into a pool or singleton of SurvivalState; make local noun instances pool slots. Delete this folder and the `// task 00176` comments in the commit that fixes the last line below, and update tasks/INDEX.md.

## Violations

- `combat.cx:105` `particlesDraw`: local struct instance outside a pool
- `combat.cx:39` `particles`: global outside the state pools
- `combat.cx:40` `particleNext`: global outside the state pools
- `combat.cx:45` `particleLive`: global outside the state pools
- `combat.cx:46` `particleLast`: global outside the state pools
- `combat.cx:69` `particlesUpdate`: local struct instance outside a pool
