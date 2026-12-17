# 00208 R14: inline functions with one or two uses, system npc

- Status: open
- Version: v8
- Kind: refactor (Synth rules 2026-12-16)
- Rule: R14, inline functions with one or two uses. See docs/rules/RULES.md.
- Plan step: 2 of docs/rules/REFACTOR-PLAN.md
- Found by: `scripts/scan.sh v8 R14`
- Count: 30 (line numbers count without the `// task` comments)

## Fix

Write the function into its callers and delete it. Delete this folder and the `// task 00208` comments in the commit that fixes the last line below, and update tasks/INDEX.md.

## Violations

- `protest.cx:147` `marcherClothes`: 2 use(s), inline
- `protest.cx:163` `marcherSkin`: 2 use(s), inline
- `protest.cx:282` `marchersFlee`: 1 use(s), inline
- `protest.cx:66` `loopPoint`: 1 use(s), inline
- `survivor.cx:100` `survivorTargetable`: 1 use(s), inline
- `survivor.cx:111` `survivorScream`: 2 use(s), inline
- `survivor.cx:132` `survivorHurt`: 1 use(s), inline
- `survivor.cx:156` `survivorNearestZombie`: 2 use(s), inline
- `survivor.cx:178` `survivorsOrder`: 2 use(s), inline
- `survivor.cx:245` `survivorFound`: 2 use(s), inline
- `survivor.cx:270` `survivorFollowPoint`: 2 use(s), inline
- `survivor.cx:356` `survivorCharge`: 2 use(s), inline
- `survivor.cx:382` `panDamage`: 1 use(s), inline
- `survivor.cx:434` `girlBossSpot`: 1 use(s), inline
- `survivor.cx:542` `survivorWalk`: 2 use(s), inline
- `survivor.cx:574` `survivorFall`: 1 use(s), inline
- `survivor.cx:801` `survivorDormant`: 2 use(s), inline
- `survivor.cx:886` `companionsSeat`: 1 use(s), inline
- `survivor.cx:906` `companionsRide`: 2 use(s), inline
- `survivor.cx:921` `companionsUnseat`: 1 use(s), inline
- `survivor.cx:939` `playerSees`: 1 use(s), inline
- `zombie.cx:152` `zombieRevive`: 1 use(s), inline
- `zombie.cx:162` `zombiesCalm`: 1 use(s), inline
- `zombie.cx:224` `zombieWeakInReach`: 1 use(s), inline
- `zombie.cx:529` `zombieFall`: 2 use(s), inline
- `zombie.cx:672` `zombieBodyParts`: 2 use(s), inline
- `zombie.cx:684` `zombieHeadParts`: 2 use(s), inline
- `zombie.cx:70` `zombiesSpawn`: 1 use(s), inline
- `zombie.cx:779` `zombiesStuckCheck`: 1 use(s), inline
- `zombie.cx:793` `zombieWakeNear`: 1 use(s), inline
