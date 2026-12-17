# 00086 R01: Fof and Fon suffix on every function and its file, system npc

- Status: open
- Version: v8
- Kind: refactor (Synth rules 2026-12-16)
- Rule: R01, Fof and Fon suffix on every function and its file. See docs/rules/RULES.md.
- Plan step: 6 of docs/rules/REFACTOR-PLAN.md
- Found by: `scripts/scan.sh v8 R01`
- Count: 64 (line numbers count without the `// task` comments)

## Fix

Rename each function with the suffix the scan asks for (Fon writes state, draws, prints or calls a Fon; Fof does none of these). Delete this folder and the `// task 00086` comments in the commit that fixes the last line below, and update tasks/INDEX.md.

## Violations

- `protest.cx:176` `marchersDraw`: no suffix, wants Fon
- `protest.cx:195` `marcherFarDraw`: no suffix, wants Fon
- `protest.cx:266` `marcherDraw`: no suffix, wants Fon
- `protest.cx:42` `protestReset`: no suffix, wants Fon
- `protest.cx:64` `protestUpdate`: no suffix, wants Fon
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
- `survivor.cx:886` `companionsSeat`: no suffix, wants Fon
- `survivor.cx:906` `companionsRide`: no suffix, wants Fon
- `survivor.cx:921` `companionsUnseat`: no suffix, wants Fon
- `survivor.cx:92` `survivorSay`: no suffix, wants Fon
- `survivor.cx:939` `playerSees`: no suffix, wants Fof
- `zombie.cx:132` `zombieAddAt`: no suffix, wants Fon
- `zombie.cx:140` `zombieSlot`: no suffix, wants Fon
- `zombie.cx:157` `zombieRevive`: no suffix, wants Fon
- `zombie.cx:167` `zombiesCalm`: no suffix, wants Fon
- `zombie.cx:178` `zombiesAlert`: no suffix, wants Fon
- `zombie.cx:188` `zombieHittable`: no suffix, wants Fof
- `zombie.cx:194` `zombieDamage`: no suffix, wants Fon
- `zombie.cx:216` `zombieKill`: no suffix, wants Fon
- `zombie.cx:229` `zombieWeakInReach`: no suffix, wants Fof
- `zombie.cx:247` `zombiesUpdate`: no suffix, wants Fon
- `zombie.cx:325` `zombieUpdate`: no suffix, wants Fon
- `zombie.cx:501` `zombieWalk`: no suffix, wants Fon
- `zombie.cx:519` `zombieSlide`: no suffix, wants Fon
- `zombie.cx:534` `zombieFall`: no suffix, wants Fon
- `zombie.cx:547` `zombieClothes`: no suffix, wants Fof
- `zombie.cx:572` `zombieSkinR`: no suffix, wants Fof
- `zombie.cx:577` `zombieSkinG`: no suffix, wants Fof
- `zombie.cx:581` `zombieSkinB`: no suffix, wants Fof
- `zombie.cx:588` `headDraw`: no suffix, wants Fon
- `zombie.cx:605` `zombiesDraw`: no suffix, wants Fon
- `zombie.cx:60` `zombieAdd`: no suffix, wants Fon
- `zombie.cx:628` `zombieFarDraw`: no suffix, wants Fon
- `zombie.cx:652` `zombiesBake`: no suffix, wants Fon
- `zombie.cx:677` `zombieBodyParts`: no suffix, wants Fon
- `zombie.cx:689` `zombieHeadParts`: no suffix, wants Fon
- `zombie.cx:704` `zombieDraw`: no suffix, wants Fon
- `zombie.cx:70` `zombiesSpawn`: no suffix, wants Fon
- `zombie.cx:784` `zombiesStuckCheck`: no suffix, wants Fon
- `zombie.cx:798` `zombieWakeNear`: no suffix, wants Fof
