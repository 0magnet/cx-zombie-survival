# 00203 R14: inline functions with one or two uses, system invasion

- Status: open
- Version: v8
- Kind: refactor (Synth rules 2026-12-16)
- Rule: R14, inline functions with one or two uses. See docs/rules/RULES.md.
- Plan step: 2 of docs/rules/REFACTOR-PLAN.md
- Found by: `scripts/scan.sh v8 R14`
- Count: 34 (line numbers count without the `// task` comments)

## Fix

Write the function into its callers and delete it. Delete this folder and the `// task 00203` comments in the commit that fixes the last line below, and update tasks/INDEX.md.

## Violations

- `invasion.cx:1188` `moleParts`: 2 use(s), inline
- `invasion.cx:1263` `zeppelinParts`: 2 use(s), inline
- `invasion.cx:1379` `molesActive`: 1 use(s), inline
- `invasion.cx:1391` `zeppelinsActive`: 1 use(s), inline
- `invasion.cx:1425` `invasionMusicNear`: 1 use(s), inline
- `invasion.cx:167` `invasionStart`: 2 use(s), inline
- `invasion.cx:184` `invasionSpot`: 2 use(s), inline
- `invasion.cx:262` `troopersActive`: 2 use(s), inline
- `invasion.cx:300` `squadSpawn`: 1 use(s), inline
- `invasion.cx:461` `trooperInReach`: 1 use(s), inline
- `invasion.cx:485` `moleSpawn`: 1 use(s), inline
- `invasion.cx:615` `moleInReach`: 1 use(s), inline
- `invasion.cx:659` `zeppelinSpawn`: 1 use(s), inline
- `invasion.cx:691` `zeppelinFly`: 1 use(s), inline
- `invasion.cx:713` `zeppelinFall`: 1 use(s), inline
- `invasion.cx:735` `zeppelinShot`: 1 use(s), inline
- `invasion.cx:758` `zeppelinDamage`: 1 use(s), inline
- `invasion.cx:779` `bombSlot`: 2 use(s), inline
- `invasion.cx:790` `bombDrop`: 1 use(s), inline
- `invasion.cx:801` `shellFire`: 1 use(s), inline
- `invasion.cx:913` `invasionMelee`: 2 use(s), inline
- `invasion.cx:939` `invasionShot`: 1 use(s), inline
- `rally.cx:486` `rallyBakeFinish`: 1 use(s), inline
- `rally.cx:494` `rallyRankParts`: 1 use(s), inline
- `rally.cx:507` `rallyUpload`: 1 use(s), inline
- `rally.cx:530` `rallyGroundParts`: 2 use(s), inline
- `rally.cx:608` `rallyCrowdParts`: 1 use(s), inline
- `rally.cx:612` `rallyTorchParts`: 1 use(s), inline
- `rally.cx:617` `rallyInnerAngle`: 1 use(s), inline
- `rally.cx:621` `rallyOuterAngle`: 1 use(s), inline
- `rally.cx:647` `rallyFlamesParts`: 1 use(s), inline
- `rally.cx:721` `farmDressingParts`: 1 use(s), inline
- `rally.cx:850` `sceneSetupV7`: 1 use(s), inline
- `rally.cx:99` `emblemRing`: 2 use(s), inline
