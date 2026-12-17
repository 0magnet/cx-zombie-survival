# 00134 R05: verbs named <System>[<Object>]<Verb>Fof|Fon, system npc

- Status: open
- Version: v8
- Kind: refactor (Synth rules 2026-12-16)
- Rule: R05, verbs named <System>[<Object>]<Verb>Fof|Fon. See docs/rules/RULES.md.
- Plan step: 6 of docs/rules/REFACTOR-PLAN.md
- Found by: `scripts/scan.sh v8 R05`
- Count: 68 (line numbers count without the `// task` comments)

## Fix

Rename each verb to <System>[<Object>]<Verb>Fof|Fon with the owning system of docs/rules/NAMING.md, and move it to that system's package. Delete this folder and the `// task 00134` comments in the commit that fixes the last line below, and update tasks/INDEX.md.

## Violations

- `protest.cx:147` `marcherClothes`: verb lacks system prefix Npc
- `protest.cx:163` `marcherSkin`: verb lacks system prefix Npc
- `protest.cx:176` `marchersDraw`: verb lacks system prefix Npc
- `protest.cx:195` `marcherFarDraw`: verb lacks system prefix Npc
- `protest.cx:212` `marcherDraw`: verb lacks system prefix Npc
- `protest.cx:282` `marchersFlee`: verb lacks system prefix Npc
- `protest.cx:42` `protestReset`: verb lacks system prefix Npc
- `protest.cx:66` `loopPoint`: verb lacks system prefix Npc
- `protest.cx:96` `protestUpdate`: verb lacks system prefix Npc
- `survivor.cx:100` `survivorTargetable`: verb lacks system prefix Npc
- `survivor.cx:111` `survivorScream`: verb lacks system prefix Npc
- `survivor.cx:132` `survivorHurt`: verb lacks system prefix Npc
- `survivor.cx:156` `survivorNearestZombie`: verb lacks system prefix Npc
- `survivor.cx:178` `survivorsOrder`: verb lacks system prefix Npc
- `survivor.cx:216` `survivorsUpdate`: verb lacks system prefix Npc
- `survivor.cx:245` `survivorFound`: verb lacks system prefix Npc
- `survivor.cx:270` `survivorFollowPoint`: verb lacks system prefix Npc
- `survivor.cx:278` `panickyUpdate`: verb lacks system prefix Npc
- `survivor.cx:356` `survivorCharge`: verb lacks system prefix Npc
- `survivor.cx:382` `panDamage`: verb lacks system prefix Npc
- `survivor.cx:392` `survivorPanUpdate`: verb lacks system prefix Npc
- `survivor.cx:434` `girlBossSpot`: verb lacks system prefix Npc
- `survivor.cx:462` `girlBossUpdate`: verb lacks system prefix Npc
- `survivor.cx:527` `survivorStep`: verb lacks system prefix Npc
- `survivor.cx:542` `survivorWalk`: verb lacks system prefix Npc
- `survivor.cx:574` `survivorFall`: verb lacks system prefix Npc
- `survivor.cx:589` `survivorsDraw`: verb lacks system prefix Npc
- `survivor.cx:612` `survivorPanDraw`: verb lacks system prefix Npc
- `survivor.cx:631` `panickyDraw`: verb lacks system prefix Npc
- `survivor.cx:718` `girlBossDraw`: verb lacks system prefix Npc
- `survivor.cx:801` `survivorDormant`: verb lacks system prefix Npc
- `survivor.cx:813` `survivorFarDraw`: verb lacks system prefix Npc
- `survivor.cx:84` `survivorsReset`: verb lacks system prefix Npc
- `survivor.cx:858` `companionsBring`: verb lacks system prefix Npc
- `survivor.cx:880` `companionsSeat`: verb lacks system prefix Npc
- `survivor.cx:900` `companionsRide`: verb lacks system prefix Npc
- `survivor.cx:915` `companionsUnseat`: verb lacks system prefix Npc
- `survivor.cx:92` `survivorSay`: verb lacks system prefix Npc
- `survivor.cx:933` `playerSees`: verb lacks system prefix Npc
- `zombie.cx:127` `zombieAddAt`: verb lacks system prefix Npc
- `zombie.cx:135` `zombieSlot`: verb lacks system prefix Npc
- `zombie.cx:152` `zombieRevive`: verb lacks system prefix Npc
- `zombie.cx:162` `zombiesCalm`: verb lacks system prefix Npc
- `zombie.cx:173` `zombiesAlert`: verb lacks system prefix Npc
- `zombie.cx:183` `zombieHittable`: verb lacks system prefix Npc
- `zombie.cx:189` `zombieDamage`: verb lacks system prefix Npc
- `zombie.cx:211` `zombieKill`: verb lacks system prefix Npc
- `zombie.cx:224` `zombieWeakInReach`: verb lacks system prefix Npc
- `zombie.cx:242` `zombiesUpdate`: verb lacks system prefix Npc
- `zombie.cx:320` `zombieUpdate`: verb lacks system prefix Npc
- `zombie.cx:496` `zombieWalk`: verb lacks system prefix Npc
- `zombie.cx:514` `zombieSlide`: verb lacks system prefix Npc
- `zombie.cx:529` `zombieFall`: verb lacks system prefix Npc
- `zombie.cx:542` `zombieClothes`: verb lacks system prefix Npc
- `zombie.cx:567` `zombieSkinR`: verb lacks system prefix Npc
- `zombie.cx:572` `zombieSkinG`: verb lacks system prefix Npc
- `zombie.cx:576` `zombieSkinB`: verb lacks system prefix Npc
- `zombie.cx:583` `headDraw`: verb lacks system prefix Npc
- `zombie.cx:600` `zombiesDraw`: verb lacks system prefix Npc
- `zombie.cx:60` `zombieAdd`: verb lacks system prefix Npc
- `zombie.cx:623` `zombieFarDraw`: verb lacks system prefix Npc
- `zombie.cx:647` `zombiesBake`: verb lacks system prefix Npc
- `zombie.cx:672` `zombieBodyParts`: verb lacks system prefix Npc
- `zombie.cx:684` `zombieHeadParts`: verb lacks system prefix Npc
- `zombie.cx:699` `zombieDraw`: verb lacks system prefix Npc
- `zombie.cx:70` `zombiesSpawn`: verb lacks system prefix Npc
- `zombie.cx:779` `zombiesStuckCheck`: verb lacks system prefix Npc
- `zombie.cx:793` `zombieWakeNear`: verb lacks system prefix Npc
