# 00183 R11: every noun instance in a pool, no state outside a pool, no new, system npc

- Status: open
- Version: v8
- Kind: refactor (Synth rules 2026-12-16)
- Rule: R11, every noun instance in a pool, no state outside a pool, no new. See docs/rules/RULES.md.
- Plan step: 4 of docs/rules/REFACTOR-PLAN.md
- Found by: `scripts/scan.sh v8 R11`
- Count: 20 (line numbers count without the `// task` comments)

## Fix

Move the global into a pool or singleton of SurvivalState; make local noun instances pool slots. Delete this folder and the `// task 00183` comments in the commit that fixes the last line below, and update tasks/INDEX.md.

## Violations

- `protest.cx:195` `marcherFarDraw`: local struct instance outside a pool
- `protest.cx:212` `marcherDraw`: local struct instance outside a pool
- `protest.cx:38` `protestGroups`: global outside the state pools
- `protest.cx:39` `marchers`: global outside the state pools
- `protest.cx:40` `protestScattered`: global outside the state pools
- `survivor.cx:631` `panickyDraw`: local struct instance outside a pool
- `survivor.cx:718` `girlBossDraw`: local struct instance outside a pool
- `survivor.cx:813` `survivorFarDraw`: local struct instance outside a pool
- `survivor.cx:81` `survivors`: global outside the state pools
- `survivor.cx:82` `survivorCount`: global outside the state pools
- `zombie.cx:49` `zombies`: global outside the state pools
- `zombie.cx:52` `preyX`: global outside the state pools
- `zombie.cx:53` `preyY`: global outside the state pools
- `zombie.cx:54` `preyZ`: global outside the state pools
- `zombie.cx:55` `preyIndex`: global outside the state pools
- `zombie.cx:56` `preyCount`: global outside the state pools
- `zombie.cx:57` `zombieCount`: global outside the state pools
- `zombie.cx:58` `groanWait`: global outside the state pools
- `zombie.cx:623` `zombieFarDraw`: local struct instance outside a pool
- `zombie.cx:699` `zombieDraw`: local struct instance outside a pool
