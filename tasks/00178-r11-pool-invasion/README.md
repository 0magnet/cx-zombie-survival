# 00178 R11: every noun instance in a pool, no state outside a pool, no new, system invasion

- Status: open
- Version: v8
- Kind: refactor (Synth rules 2026-12-16)
- Rule: R11, every noun instance in a pool, no state outside a pool, no new. See docs/rules/RULES.md.
- Plan step: 4 of docs/rules/REFACTOR-PLAN.md
- Found by: `scripts/scan.sh v8 R11`
- Count: 35 (line numbers count without the `// task` comments)

## Fix

Move the global into a pool or singleton of SurvivalState; make local noun instances pool slots. Delete this folder and the `// task 00178` comments in the commit that fixes the last line below, and update tasks/INDEX.md.

## Violations

- `invasion.cx:1256` `trooperDraw`: local struct instance outside a pool
- `invasion.cx:1286` `trooperFarDraw`: local struct instance outside a pool
- `invasion.cx:1371` `moleDraw`: local struct instance outside a pool
- `invasion.cx:1392` `moleFarDraw`: local struct instance outside a pool
- `invasion.cx:1467` `zeppelinDraw`: local struct instance outside a pool
- `invasion.cx:14` `invaderLines`: global outside the state pools
- `invasion.cx:159` `invasion`: global outside the state pools
- `invasion.cx:160` `troopers`: global outside the state pools
- `invasion.cx:161` `moles`: global outside the state pools
- `invasion.cx:162` `zeppelins`: global outside the state pools
- `invasion.cx:163` `bombs`: global outside the state pools
- `rally.cx:237` `bannerSides`: global outside the state pools
- `rally.cx:238` `bannerCheap`: global outside the state pools
- `rally.cx:37` `rallyLightFirst`: global outside the state pools
- `rally.cx:38` `rallyLightX`: global outside the state pools
- `rally.cx:39` `rallyLightY`: global outside the state pools
- `rally.cx:40` `rallyLightPower`: global outside the state pools
- `rally.cx:411` `rallyBakeNext`: global outside the state pools
- `rally.cx:412` `rallyReady`: global outside the state pools
- `rally.cx:413` `rallyArray`: global outside the state pools
- `rally.cx:414` `rallyBuffer`: global outside the state pools
- `rally.cx:41` `rallyLightOn`: global outside the state pools
- `rally.cx:42` `rallyNear`: global outside the state pools
- `rally.cx:48` `emblemX`: global outside the state pools
- `rally.cx:49` `emblemY`: global outside the state pools
- `rally.cx:50` `emblemZ`: global outside the state pools
- `rally.cx:51` `emblemYaw`: global outside the state pools
- `rally.cx:52` `emblemPitch`: global outside the state pools
- `rally.cx:53` `emblemSize`: global outside the state pools
- `rally.cx:54` `emblemCp`: global outside the state pools
- `rally.cx:55` `emblemSp`: global outside the state pools
- `rally.cx:56` `emblemCy`: global outside the state pools
- `rally.cx:57` `emblemSy`: global outside the state pools
- `rally.cx:975` `rallyTorchGone`: global outside the state pools
- `rally.cx:976` `rallyRankGone`: global outside the state pools
