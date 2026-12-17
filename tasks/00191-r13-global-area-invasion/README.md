# 00191 R13: global (singleton) data apart from area (instance) data, with load, unload, save and load, system invasion

- Status: open
- Version: v8
- Kind: refactor (Synth rules 2026-12-16)
- Rule: R13, global (singleton) data apart from area (instance) data, with load, unload, save and load. See docs/rules/RULES.md.
- Plan step: 4 of docs/rules/REFACTOR-PLAN.md
- Found by: `scripts/scan.sh v8 R13`
- Count: 30 (line numbers count without the `// task` comments)

## Fix

Classify the global as G or A (docs/rules/NAMING.md) and move it into SurvivalStateGlobal or SurvivalStateArea; add area load and unload and state save and load. Delete this folder and the `// task 00191` comments in the commit that fixes the last line below, and update tasks/INDEX.md.

## Violations

- `invasion.cx:14` `invaderLines`: unclassified global, not in SurvivalStateGlobal or SurvivalStateArea
- `invasion.cx:159` `invasion`: unclassified global, not in SurvivalStateGlobal or SurvivalStateArea
- `invasion.cx:160` `troopers`: unclassified global, not in SurvivalStateGlobal or SurvivalStateArea
- `invasion.cx:161` `moles`: unclassified global, not in SurvivalStateGlobal or SurvivalStateArea
- `invasion.cx:162` `zeppelins`: unclassified global, not in SurvivalStateGlobal or SurvivalStateArea
- `invasion.cx:163` `bombs`: unclassified global, not in SurvivalStateGlobal or SurvivalStateArea
- `rally.cx:237` `bannerSides`: unclassified global, not in SurvivalStateGlobal or SurvivalStateArea
- `rally.cx:238` `bannerCheap`: unclassified global, not in SurvivalStateGlobal or SurvivalStateArea
- `rally.cx:37` `rallyLightFirst`: unclassified global, not in SurvivalStateGlobal or SurvivalStateArea
- `rally.cx:38` `rallyLightX`: unclassified global, not in SurvivalStateGlobal or SurvivalStateArea
- `rally.cx:39` `rallyLightY`: unclassified global, not in SurvivalStateGlobal or SurvivalStateArea
- `rally.cx:40` `rallyLightPower`: unclassified global, not in SurvivalStateGlobal or SurvivalStateArea
- `rally.cx:411` `rallyBakeNext`: unclassified global, not in SurvivalStateGlobal or SurvivalStateArea
- `rally.cx:412` `rallyReady`: unclassified global, not in SurvivalStateGlobal or SurvivalStateArea
- `rally.cx:413` `rallyArray`: unclassified global, not in SurvivalStateGlobal or SurvivalStateArea
- `rally.cx:414` `rallyBuffer`: unclassified global, not in SurvivalStateGlobal or SurvivalStateArea
- `rally.cx:41` `rallyLightOn`: unclassified global, not in SurvivalStateGlobal or SurvivalStateArea
- `rally.cx:42` `rallyNear`: unclassified global, not in SurvivalStateGlobal or SurvivalStateArea
- `rally.cx:48` `emblemX`: unclassified global, not in SurvivalStateGlobal or SurvivalStateArea
- `rally.cx:49` `emblemY`: unclassified global, not in SurvivalStateGlobal or SurvivalStateArea
- `rally.cx:50` `emblemZ`: unclassified global, not in SurvivalStateGlobal or SurvivalStateArea
- `rally.cx:51` `emblemYaw`: unclassified global, not in SurvivalStateGlobal or SurvivalStateArea
- `rally.cx:52` `emblemPitch`: unclassified global, not in SurvivalStateGlobal or SurvivalStateArea
- `rally.cx:53` `emblemSize`: unclassified global, not in SurvivalStateGlobal or SurvivalStateArea
- `rally.cx:54` `emblemCp`: unclassified global, not in SurvivalStateGlobal or SurvivalStateArea
- `rally.cx:55` `emblemSp`: unclassified global, not in SurvivalStateGlobal or SurvivalStateArea
- `rally.cx:56` `emblemCy`: unclassified global, not in SurvivalStateGlobal or SurvivalStateArea
- `rally.cx:57` `emblemSy`: unclassified global, not in SurvivalStateGlobal or SurvivalStateArea
- `rally.cx:975` `rallyTorchGone`: unclassified global, not in SurvivalStateGlobal or SurvivalStateArea
- `rally.cx:976` `rallyRankGone`: unclassified global, not in SurvivalStateGlobal or SurvivalStateArea
