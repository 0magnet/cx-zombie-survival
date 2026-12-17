# 00086 R01: Fof and Fon suffix on every function and its file, system npc

- Status: open
- Version: v8
- Kind: refactor (Synth rules 2026-12-16)
- Rule: R01, Fof and Fon suffix on every function and its file. See docs/rules/RULES.md.
- Plan step: 6 of docs/rules/REFACTOR-PLAN.md
- Found by: `scripts/scan.sh v8 R01`
- Count: 68 (line numbers count without the `// task` comments)

## Fix

Rename each function with the suffix the scan asks for (Fon writes state, draws, prints or calls a Fon; Fof does none of these). Delete this folder and the `// task 00086` comments in the commit that fixes the last line below, and update tasks/INDEX.md.

## Violations

- `protest.cx:147` `marcherClothes`: no suffix, wants Fof
- `protest.cx:163` `marcherSkin`: no suffix, wants Fof
- `protest.cx:176` `marchersDraw`: no suffix, wants Fon
- `protest.cx:195` `marcherFarDraw`: no suffix, wants Fon
- `protest.cx:212` `marcherDraw`: no suffix, wants Fon
- `protest.cx:282` `marchersFlee`: no suffix, wants Fon
- `protest.cx:42` `protestReset`: no suffix, wants Fon
- `protest.cx:66` `loopPoint`: no suffix, wants Fof
- `protest.cx:96` `protestUpdate`: no suffix, wants Fon
- `survivor.cx:100` `survivorTargetable`: no suffix, wants Fof
- `survivor.cx:111` `survivorScream`: no suffix, wants Fon
- `survivor.cx:132` `survivorHurt`: no suffix, wants Fon
- `survivor.cx:156` `survivorNearestZombie`: no suffix, wants Fof
- `survivor.cx:178` `survivorsOrder`: no suffix, wants Fon
- `survivor.cx:216` `survivorsUpdate`: no suffix, wants Fon
- `survivor.cx:245` `survivorFound`: no suffix, wants Fon
- `survivor.cx:270` `survivorFollowPoint`: no suffix, wants Fof
- `survivor.cx:278` `panickyUpdate`: no suffix, wants Fon
- `survivor.cx:356` `survivorCharge`: no suffix, wants Fon
- `survivor.cx:382` `panDamage`: no suffix, wants Fof
- `survivor.cx:392` `survivorPanUpdate`: no suffix, wants Fon
- `survivor.cx:434` `girlBossSpot`: no suffix, wants Fof
- `survivor.cx:462` `girlBossUpdate`: no suffix, wants Fon
- `survivor.cx:527` `survivorStep`: no suffix, wants Fon
- `survivor.cx:542` `survivorWalk`: no suffix, wants Fon
- `survivor.cx:574` `survivorFall`: no suffix, wants Fon
- `survivor.cx:589` `survivorsDraw`: no suffix, wants Fon
- `survivor.cx:612` `survivorPanDraw`: no suffix, wants Fon
- `survivor.cx:631` `panickyDraw`: no suffix, wants Fon
- `survivor.cx:718` `girlBossDraw`: no suffix, wants Fon
- `survivor.cx:801` `survivorDormant`: no suffix, wants Fof
- `survivor.cx:813` `survivorFarDraw`: no suffix, wants Fon
- `survivor.cx:84` `survivorsReset`: no suffix, wants Fon
- `survivor.cx:858` `companionsBring`: no suffix, wants Fon
- `survivor.cx:880` `companionsSeat`: no suffix, wants Fon
- `survivor.cx:900` `companionsRide`: no suffix, wants Fon
- `survivor.cx:915` `companionsUnseat`: no suffix, wants Fon
- `survivor.cx:92` `survivorSay`: no suffix, wants Fon
- `survivor.cx:933` `playerSees`: no suffix, wants Fof
- `zombie.cx:127` `zombieAddAt`: no suffix, wants Fon
- `zombie.cx:135` `zombieSlot`: no suffix, wants Fon
- `zombie.cx:152` `zombieRevive`: no suffix, wants Fon
- `zombie.cx:162` `zombiesCalm`: no suffix, wants Fon
- `zombie.cx:173` `zombiesAlert`: no suffix, wants Fon
- `zombie.cx:183` `zombieHittable`: no suffix, wants Fof
- `zombie.cx:189` `zombieDamage`: no suffix, wants Fon
- `zombie.cx:211` `zombieKill`: no suffix, wants Fon
- `zombie.cx:224` `zombieWeakInReach`: no suffix, wants Fof
- `zombie.cx:242` `zombiesUpdate`: no suffix, wants Fon
- `zombie.cx:320` `zombieUpdate`: no suffix, wants Fon
- `zombie.cx:496` `zombieWalk`: no suffix, wants Fon
- `zombie.cx:514` `zombieSlide`: no suffix, wants Fon
- `zombie.cx:529` `zombieFall`: no suffix, wants Fon
- `zombie.cx:542` `zombieClothes`: no suffix, wants Fof
- `zombie.cx:567` `zombieSkinR`: no suffix, wants Fof
- `zombie.cx:572` `zombieSkinG`: no suffix, wants Fof
- `zombie.cx:576` `zombieSkinB`: no suffix, wants Fof
- `zombie.cx:583` `headDraw`: no suffix, wants Fon
- `zombie.cx:600` `zombiesDraw`: no suffix, wants Fon
- `zombie.cx:60` `zombieAdd`: no suffix, wants Fon
- `zombie.cx:623` `zombieFarDraw`: no suffix, wants Fon
- `zombie.cx:647` `zombiesBake`: no suffix, wants Fon
- `zombie.cx:672` `zombieBodyParts`: no suffix, wants Fon
- `zombie.cx:684` `zombieHeadParts`: no suffix, wants Fon
- `zombie.cx:699` `zombieDraw`: no suffix, wants Fon
- `zombie.cx:70` `zombiesSpawn`: no suffix, wants Fon
- `zombie.cx:779` `zombiesStuckCheck`: no suffix, wants Fon
- `zombie.cx:793` `zombieWakeNear`: no suffix, wants Fof
