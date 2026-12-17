# 00181 R11: every noun instance in a pool, no state outside a pool, no new, system world

- Status: open
- Version: v8
- Kind: refactor (Synth rules 2026-12-16)
- Rule: R11, every noun instance in a pool, no state outside a pool, no new. See docs/rules/RULES.md.
- Plan step: 4 of docs/rules/REFACTOR-PLAN.md
- Found by: `scripts/scan.sh v8 R11`
- Count: 25 (line numbers count without the `// task` comments)

## Fix

Move the global into a pool or singleton of SurvivalState; make local noun instances pool slots. Delete this folder and the `// task 00181` comments in the commit that fixes the last line below, and update tasks/INDEX.md.

## Violations

- `night.cx:10` `neonY`: global outside the state pools
- `night.cx:11` `neonZ`: global outside the state pools
- `night.cx:12` `neonYaw`: global outside the state pools
- `night.cx:13` `neonW`: global outside the state pools
- `night.cx:14` `neonH`: global outside the state pools
- `night.cx:15` `neonR`: global outside the state pools
- `night.cx:16` `neonG`: global outside the state pools
- `night.cx:17` `neonB`: global outside the state pools
- `night.cx:18` `neonCount`: global outside the state pools
- `night.cx:9` `neonX`: global outside the state pools
- `vertical.cx:22` `ladderX`: global outside the state pools
- `vertical.cx:23` `ladderZ`: global outside the state pools
- `vertical.cx:24` `ladderBottom`: global outside the state pools
- `vertical.cx:25` `ladderTop`: global outside the state pools
- `vertical.cx:26` `ladderFaceX`: global outside the state pools
- `vertical.cx:27` `ladderFaceZ`: global outside the state pools
- `vertical.cx:28` `ladderExitX`: global outside the state pools
- `vertical.cx:29` `ladderExitZ`: global outside the state pools
- `vertical.cx:30` `ladderCount`: global outside the state pools
- `world.cx:251` `gridStart`: global outside the state pools
- `world.cx:252` `gridItems`: global outside the state pools
- `world.cx:504` `solidDraw`: local struct instance outside a pool
- `world.cx:63` `solids`: global outside the state pools
- `world.cx:64` `solidCount`: global outside the state pools
- `world.cx:69` `solidAdded`: global outside the state pools
