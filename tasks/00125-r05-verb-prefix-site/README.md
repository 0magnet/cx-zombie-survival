# 00125 R05: verbs named <System>[<Object>]<Verb>Fof|Fon, system site

- Status: open
- Version: v8
- Kind: refactor (Synth rules 2026-12-16)
- Rule: R05, verbs named <System>[<Object>]<Verb>Fof|Fon. See docs/rules/RULES.md.
- Plan step: 6 of docs/rules/REFACTOR-PLAN.md
- Found by: `scripts/scan.sh v8 R05`
- Count: 59 (line numbers count without the `// task` comments)

## Fix

Rename each verb to <System>[<Object>]<Verb>Fof|Fon with the owning system of docs/rules/NAMING.md, and move it to that system's package. Delete this folder and the `// task 00125` comments in the commit that fixes the last line below, and update tasks/INDEX.md.

## Violations

- `base.cx:166` `soldierAdd`: verb lacks system prefix Site
- `base.cx:175` `soldiersReset`: verb lacks system prefix Site
- `base.cx:198` `soldiersUpdate`: verb lacks system prefix Site
- `base.cx:339` `soldiersDraw`: verb lacks system prefix Site
- `base.cx:363` `soldierDraw`: verb lacks system prefix Site
- `base.cx:381` `soldiersBake`: verb lacks system prefix Site
- `base.cx:410` `v4KindDraw`: verb lacks system prefix Site
- `base.cx:468` `wireDraw`: verb lacks system prefix Site
- `base.cx:503` `truckDraw`: verb lacks system prefix Site
- `base.cx:526` `jeepDraw`: verb lacks system prefix Site
- `base.cx:541` `trainCarDraw`: verb lacks system prefix Site
- `base.cx:560` `soldierFarDraw`: verb lacks system prefix Site
- `base.cx:69` `wireAdd`: verb lacks system prefix Site
- `base.cx:73` `tableAdd`: verb lacks system prefix Site
- `base.cx:77` `baseBuild`: verb lacks system prefix Site
- `clues.cx:102` `undergroundSet`: verb lacks system prefix Site
- `clues.cx:126` `foodUpdate`: verb lacks system prefix Site
- `clues.cx:166` `cluesDraw`: verb lacks system prefix Site
- `clues.cx:184` `cluesBuild`: verb lacks system prefix Site
- `clues.cx:44` `cluesReset`: verb lacks system prefix Site
- `clues.cx:57` `cluesUpdate`: verb lacks system prefix Site
- `coast.cx:149` `coastReset`: verb lacks system prefix Site
- `coast.cx:163` `seaBlocked`: verb lacks system prefix Site
- `coast.cx:181` `coastLampAdd`: verb lacks system prefix Site
- `coast.cx:191` `coastBuild`: verb lacks system prefix Site
- `coast.cx:229` `coveBuild`: verb lacks system prefix Site
- `coast.cx:246` `rigBuild`: verb lacks system prefix Site
- `coast.cx:306` `secretBaseBuild`: verb lacks system prefix Site
- `coast.cx:365` `v6KindDraw`: verb lacks system prefix Site
- `coast.cx:399` `v6Bake`: verb lacks system prefix Site
- `coast.cx:437` `coastUpdate`: verb lacks system prefix Site
- `coast.cx:505` `storySay`: verb lacks system prefix Site
- `coast.cx:511` `goalSet`: verb lacks system prefix Site
- `coast.cx:524` `boatSeat`: verb lacks system prefix Site
- `coast.cx:533` `boatNearDock`: verb lacks system prefix Site
- `coast.cx:544` `boatUpdate`: verb lacks system prefix Site
- `coast.cx:617` `secretBaseEnter`: verb lacks system prefix Site
- `coast.cx:647` `trooperAddAt`: verb lacks system prefix Site
- `coast.cx:659` `coastDraw`: verb lacks system prefix Site
- `coast.cx:678` `signBoardDraw`: verb lacks system prefix Site
- `coast.cx:684` `coastSignsPrepare`: verb lacks system prefix Site
- `coast.cx:707` `guardsHold`: verb lacks system prefix Site
- `coast.cx:719` `playThroughUpdate`: verb lacks system prefix Site
- `farm.cx:122` `farmInside`: verb lacks system prefix Site
- `farm.cx:129` `farmUpdate`: verb lacks system prefix Site
- `farm.cx:191` `farmDestroy`: verb lacks system prefix Site
- `farm.cx:228` `farmDraw`: verb lacks system prefix Site
- `farm.cx:279` `farmTankDraw`: verb lacks system prefix Site
- `farm.cx:42` `farmReset`: verb lacks system prefix Site
- `farm.cx:70` `farmBuild`: verb lacks system prefix Site
- `hall.cx:203` `hallDraw`: verb lacks system prefix Site
- `hall.cx:225` `hallSceneSetup`: verb lacks system prefix Site
- `hall.cx:27` `hallGalleryParts`: verb lacks system prefix Site
- `hall.cx:48` `hallParts`: verb lacks system prefix Site
- `under.cx:148` `generatorUpdate`: verb lacks system prefix Site
- `under.cx:189` `underDraw`: verb lacks system prefix Site
- `under.cx:213` `generatorDraw`: verb lacks system prefix Site
- `under.cx:31` `generatorReset`: verb lacks system prefix Site
- `under.cx:42` `underBuild`: verb lacks system prefix Site
