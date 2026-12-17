# 00174 R11: every noun instance in a pool, no state outside a pool, no new, system site

- Status: open
- Version: v8
- Kind: refactor (Synth rules 2026-12-16)
- Rule: R11, every noun instance in a pool, no state outside a pool, no new. See docs/rules/RULES.md.
- Plan step: 4 of docs/rules/REFACTOR-PLAN.md
- Found by: `scripts/scan.sh v8 R11`
- Count: 31 (line numbers count without the `// task` comments)

## Fix

Move the global into a pool or singleton of SurvivalState; make local noun instances pool slots. Delete this folder and the `// task 00174` comments in the commit that fixes the last line below, and update tasks/INDEX.md.

## Violations

- `base.cx:205` `soldierCandidates`: global outside the state pools
- `base.cx:206` `soldierCandidateCount`: global outside the state pools
- `base.cx:207` `soldierCandidateWait`: global outside the state pools
- `base.cx:404` `soldierDraw`: local struct instance outside a pool
- `base.cx:50` `soldiers`: global outside the state pools
- `base.cx:51` `soldierCount`: global outside the state pools
- `base.cx:52` `soldierLineWait`: global outside the state pools
- `base.cx:53` `soldierLineLast`: global outside the state pools
- `base.cx:58` `soldierLines`: global outside the state pools
- `base.cx:605` `soldierFarDraw`: local struct instance outside a pool
- `clues.cx:17` `clueFound`: global outside the state pools
- `clues.cx:18` `clueX`: global outside the state pools
- `clues.cx:19` `clueY`: global outside the state pools
- `clues.cx:20` `clueZ`: global outside the state pools
- `clues.cx:21` `cluesFound`: global outside the state pools
- `clues.cx:22` `tremorDone`: global outside the state pools
- `clues.cx:252` `foodNames`: global outside the state pools
- `clues.cx:259` `foodNext`: global outside the state pools
- `clues.cx:28` `manholeWait`: global outside the state pools
- `coast.cx:134` `story`: global outside the state pools
- `coast.cx:150` `boat`: global outside the state pools
- `coast.cx:23` `storyLines`: global outside the state pools
- `coast.cx:32` `leninLines`: global outside the state pools
- `coast.cx:38` `goalLines`: global outside the state pools
- `farm.cx:35` `farm`: global outside the state pools
- `farm.cx:36` `farmTankHp`: global outside the state pools
- `farm.cx:37` `farmTankX`: global outside the state pools
- `farm.cx:38` `farmTankZ`: global outside the state pools
- `farm.cx:39` `farmVatX`: global outside the state pools
- `farm.cx:40` `farmVatZ`: global outside the state pools
- `under.cx:24` `generator`: global outside the state pools
