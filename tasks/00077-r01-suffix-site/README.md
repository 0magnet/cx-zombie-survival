# 00077 R01: Fof and Fon suffix on every function and its file, system site

- Status: open
- Version: v8
- Kind: refactor (Synth rules 2026-12-16)
- Rule: R01, Fof and Fon suffix on every function and its file. See docs/rules/RULES.md.
- Plan step: 6 of docs/rules/REFACTOR-PLAN.md
- Found by: `scripts/scan.sh v8 R01`
- Count: 59 (line numbers count without the `// task` comments)

## Fix

Rename each function with the suffix the scan asks for (Fon writes state, draws, prints or calls a Fon; Fof does none of these). Delete this folder and the `// task 00077` comments in the commit that fixes the last line below, and update tasks/INDEX.md.

## Violations

- `base.cx:166` `soldierAdd`: no suffix, wants Fon
- `base.cx:175` `soldiersReset`: no suffix, wants Fon
- `base.cx:198` `soldiersUpdate`: no suffix, wants Fon
- `base.cx:339` `soldiersDraw`: no suffix, wants Fon
- `base.cx:363` `soldierDraw`: no suffix, wants Fon
- `base.cx:381` `soldiersBake`: no suffix, wants Fon
- `base.cx:410` `v4KindDraw`: no suffix, wants Fon
- `base.cx:468` `wireDraw`: no suffix, wants Fon
- `base.cx:503` `truckDraw`: no suffix, wants Fon
- `base.cx:526` `jeepDraw`: no suffix, wants Fon
- `base.cx:541` `trainCarDraw`: no suffix, wants Fon
- `base.cx:560` `soldierFarDraw`: no suffix, wants Fon
- `base.cx:69` `wireAdd`: no suffix, wants Fon
- `base.cx:73` `tableAdd`: no suffix, wants Fon
- `base.cx:77` `baseBuild`: no suffix, wants Fon
- `clues.cx:102` `undergroundSet`: no suffix, wants Fon
- `clues.cx:126` `foodUpdate`: no suffix, wants Fon
- `clues.cx:166` `cluesDraw`: no suffix, wants Fon
- `clues.cx:184` `cluesBuild`: no suffix, wants Fon
- `clues.cx:44` `cluesReset`: no suffix, wants Fon
- `clues.cx:57` `cluesUpdate`: no suffix, wants Fon
- `coast.cx:149` `coastReset`: no suffix, wants Fon
- `coast.cx:163` `seaBlocked`: no suffix, wants Fof
- `coast.cx:181` `coastLampAdd`: no suffix, wants Fon
- `coast.cx:191` `coastBuild`: no suffix, wants Fon
- `coast.cx:229` `coveBuild`: no suffix, wants Fon
- `coast.cx:246` `rigBuild`: no suffix, wants Fon
- `coast.cx:306` `secretBaseBuild`: no suffix, wants Fon
- `coast.cx:365` `v6KindDraw`: no suffix, wants Fon
- `coast.cx:399` `v6Bake`: no suffix, wants Fon
- `coast.cx:437` `coastUpdate`: no suffix, wants Fon
- `coast.cx:505` `storySay`: no suffix, wants Fon
- `coast.cx:511` `goalSet`: no suffix, wants Fon
- `coast.cx:524` `boatSeat`: no suffix, wants Fon
- `coast.cx:533` `boatNearDock`: no suffix, wants Fof
- `coast.cx:544` `boatUpdate`: no suffix, wants Fon
- `coast.cx:617` `secretBaseEnter`: no suffix, wants Fon
- `coast.cx:647` `trooperAddAt`: no suffix, wants Fon
- `coast.cx:659` `coastDraw`: no suffix, wants Fon
- `coast.cx:678` `signBoardDraw`: no suffix, wants Fon
- `coast.cx:684` `coastSignsPrepare`: no suffix, wants Fon
- `coast.cx:707` `guardsHold`: no suffix, wants Fon
- `coast.cx:719` `playThroughUpdate`: no suffix, wants Fon
- `farm.cx:122` `farmInside`: no suffix, wants Fof
- `farm.cx:129` `farmUpdate`: no suffix, wants Fon
- `farm.cx:191` `farmDestroy`: no suffix, wants Fon
- `farm.cx:228` `farmDraw`: no suffix, wants Fon
- `farm.cx:279` `farmTankDraw`: no suffix, wants Fon
- `farm.cx:42` `farmReset`: no suffix, wants Fon
- `farm.cx:70` `farmBuild`: no suffix, wants Fon
- `hall.cx:203` `hallDraw`: no suffix, wants Fon
- `hall.cx:225` `hallSceneSetup`: no suffix, wants Fon
- `hall.cx:27` `hallGalleryParts`: no suffix, wants Fon
- `hall.cx:48` `hallParts`: no suffix, wants Fon
- `under.cx:148` `generatorUpdate`: no suffix, wants Fon
- `under.cx:189` `underDraw`: no suffix, wants Fon
- `under.cx:213` `generatorDraw`: no suffix, wants Fon
- `under.cx:31` `generatorReset`: no suffix, wants Fon
- `under.cx:42` `underBuild`: no suffix, wants Fon
