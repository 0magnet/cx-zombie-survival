# 00203 R14: inline functions with one or two uses, system invasion

- Status: open
- Version: v8
- Kind: refactor (Synth rules 2026-12-16)
- Rule: R14, inline functions with one or two uses. See docs/rules/RULES.md.
- Plan step: 2 of docs/rules/REFACTOR-PLAN.md
- Found by: `scripts/scan.sh v8 R14`
- Count: 32 (line numbers count without the `// task` comments)

## Fix

Write the function into its callers and delete it. Delete this folder and the `// task 00203` comments in the commit that fixes the last line below, and update tasks/INDEX.md.

## Violations

- `invasion.cx:1012` `invasionMelee`: 2 use(s), inline
- `invasion.cx:1038` `invasionShot`: 1 use(s), inline
- `invasion.cx:1304` `moleParts`: 2 use(s), inline
- `invasion.cx:1403` `zeppelinParts`: 2 use(s), inline
- `invasion.cx:1519` `molesActive`: 1 use(s), inline
- `invasion.cx:1531` `zeppelinsActive`: 1 use(s), inline
- `invasion.cx:1565` `invasionMusicNear`: 1 use(s), inline
- `invasion.cx:202` `invasionStart`: 2 use(s), inline
- `invasion.cx:219` `invasionSpot`: 2 use(s), inline
- `invasion.cx:338` `squadSpawn`: 1 use(s), inline
- `invasion.cx:551` `trooperInReach`: 1 use(s), inline
- `invasion.cx:575` `moleSpawn`: 1 use(s), inline
- `invasion.cx:722` `moleInReach`: 1 use(s), inline
- `invasion.cx:771` `zeppelinSpawn`: 1 use(s), inline
- `invasion.cx:803` `zeppelinFly`: 1 use(s), inline
- `invasion.cx:819` `zeppelinFall`: 1 use(s), inline
- `invasion.cx:845` `zeppelinShot`: 1 use(s), inline
- `invasion.cx:868` `zeppelinDamage`: 1 use(s), inline
- `invasion.cx:889` `bombSlot`: 1 use(s), inline
- `invasion.cx:900` `shellFire`: 1 use(s), inline
- `rally.cx:1029` `rallyMarcherShot`: 1 use(s), inline
- `rally.cx:486` `rallyBakeFinish`: 1 use(s), inline
- `rally.cx:494` `rallyRankParts`: 1 use(s), inline
- `rally.cx:507` `rallyUpload`: 1 use(s), inline
- `rally.cx:530` `rallyGroundParts`: 2 use(s), inline
- `rally.cx:608` `rallyCrowdParts`: 1 use(s), inline
- `rally.cx:612` `rallyTorchParts`: 1 use(s), inline
- `rally.cx:617` `rallyInnerAngle`: 1 use(s), inline
- `rally.cx:650` `rallyFlamesParts`: 1 use(s), inline
- `rally.cx:724` `farmDressingParts`: 1 use(s), inline
- `rally.cx:870` `sceneSetupV7`: 1 use(s), inline
- `rally.cx:99` `emblemRing`: 2 use(s), inline
