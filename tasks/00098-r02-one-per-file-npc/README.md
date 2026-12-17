# 00098 R02: one function, type, enum or constant group per file, system npc

- Status: open
- Version: v8
- Kind: refactor (Synth rules 2026-12-16)
- Rule: R02, one function, type, enum or constant group per file. See docs/rules/RULES.md.
- Plan step: 6 of docs/rules/REFACTOR-PLAN.md
- Found by: `scripts/scan.sh v8 R02`
- Count: 69 (line numbers count without the `// task` comments)

## Fix

Split each declaration into its own file, named as in docs/rules/NAMING.md. Delete this folder and the `// task 00098` comments in the commit that fixes the last line below, and update tasks/INDEX.md.

## Violations

- `protest.cx:10` `enum MarcherPer`: declaration 2 of 13 in the file
- `protest.cx:11` `enum Marcher`: declaration 3 of 13 in the file
- `protest.cx:13` `type ProtestGroup`: declaration 4 of 13 in the file
- `protest.cx:176` `func marchersDraw`: declaration 11 of 13 in the file
- `protest.cx:195` `func marcherFarDraw`: declaration 12 of 13 in the file
- `protest.cx:23` `type Marcher`: declaration 5 of 13 in the file
- `protest.cx:266` `func marcherDraw`: declaration 13 of 13 in the file
- `protest.cx:38` `var protestGroups`: declaration 6 of 13 in the file
- `protest.cx:39` `var marchers`: declaration 7 of 13 in the file
- `protest.cx:40` `var protestScattered`: declaration 8 of 13 in the file
- `protest.cx:42` `func protestReset`: declaration 9 of 13 in the file
- `protest.cx:64` `func protestUpdate`: declaration 10 of 13 in the file
- `survivor.cx:1010` `func companionsRide`: declaration 26 of 26 in the file
- `survivor.cx:14` `enum SurvivorGirl`: declaration 2 of 26 in the file
- `survivor.cx:15` `enum Hair`: declaration 3 of 26 in the file
- `survivor.cx:19` `enum PanTier`: declaration 4 of 26 in the file
- `survivor.cx:217` `func panickyUpdate`: declaration 16 of 26 in the file
- `survivor.cx:23` `enum Order`: declaration 5 of 26 in the file
- `survivor.cx:26` `enum Burst`: declaration 6 of 26 in the file
- `survivor.cx:35` `enum SurvivorStart`: declaration 7 of 26 in the file
- `survivor.cx:40` `enum GirlBossRed`: declaration 8 of 26 in the file
- `survivor.cx:410` `func survivorPanUpdate`: declaration 17 of 26 in the file
- `survivor.cx:42` `enum GirlBossBlue`: declaration 9 of 26 in the file
- `survivor.cx:459` `func girlBossUpdate`: declaration 18 of 26 in the file
- `survivor.cx:45` `type Survivor`: declaration 10 of 26 in the file
- `survivor.cx:613` `func survivorStep`: declaration 19 of 26 in the file
- `survivor.cx:725` `func survivorsDraw`: declaration 20 of 26 in the file
- `survivor.cx:748` `func survivorPanDraw`: declaration 21 of 26 in the file
- `survivor.cx:767` `func panickyDraw`: declaration 22 of 26 in the file
- `survivor.cx:81` `var survivors`: declaration 11 of 26 in the file
- `survivor.cx:82` `var survivorCount`: declaration 12 of 26 in the file
- `survivor.cx:84` `func survivorsReset`: declaration 13 of 26 in the file
- `survivor.cx:854` `func girlBossDraw`: declaration 23 of 26 in the file
- `survivor.cx:92` `func survivorSay`: declaration 14 of 26 in the file
- `survivor.cx:936` `func survivorFarDraw`: declaration 24 of 26 in the file
- `survivor.cx:981` `func companionsBring`: declaration 25 of 26 in the file
- `survivor.cx:98` `func survivorsUpdate`: declaration 15 of 26 in the file
- `zombie.cx:102` `func zombiesAlert`: declaration 15 of 33 in the file
- `zombie.cx:112` `func zombieHittable`: declaration 16 of 33 in the file
- `zombie.cx:118` `func zombieDamage`: declaration 17 of 33 in the file
- `zombie.cx:13` `enum ZombieWeak`: declaration 2 of 33 in the file
- `zombie.cx:140` `func zombieKill`: declaration 18 of 33 in the file
- `zombie.cx:152` `func zombiesUpdate`: declaration 19 of 33 in the file
- `zombie.cx:15` `type Zombie`: declaration 3 of 33 in the file
- `zombie.cx:241` `func zombieUpdate`: declaration 20 of 33 in the file
- `zombie.cx:492` `func zombieWalk`: declaration 21 of 33 in the file
- `zombie.cx:49` `var zombies`: declaration 4 of 33 in the file
- `zombie.cx:517` `func zombieSlide`: declaration 22 of 33 in the file
- `zombie.cx:52` `var preyX`: declaration 5 of 33 in the file
- `zombie.cx:53` `var preyY`: declaration 6 of 33 in the file
- `zombie.cx:540` `func zombieClothes`: declaration 23 of 33 in the file
- `zombie.cx:54` `var preyZ`: declaration 7 of 33 in the file
- `zombie.cx:55` `var preyIndex`: declaration 8 of 33 in the file
- `zombie.cx:565` `func zombieSkinR`: declaration 24 of 33 in the file
- `zombie.cx:56` `var preyCount`: declaration 9 of 33 in the file
- `zombie.cx:570` `func zombieSkinG`: declaration 25 of 33 in the file
- `zombie.cx:574` `func zombieSkinB`: declaration 26 of 33 in the file
- `zombie.cx:57` `var zombieCount`: declaration 10 of 33 in the file
- `zombie.cx:581` `func headDraw`: declaration 27 of 33 in the file
- `zombie.cx:58` `var groanWait`: declaration 11 of 33 in the file
- `zombie.cx:598` `func zombiesDraw`: declaration 28 of 33 in the file
- `zombie.cx:60` `func zombieAdd`: declaration 12 of 33 in the file
- `zombie.cx:621` `func zombieFarDraw`: declaration 29 of 33 in the file
- `zombie.cx:638` `enum Model`: declaration 30 of 33 in the file
- `zombie.cx:639` `enum ModelZombie`: declaration 31 of 33 in the file
- `zombie.cx:645` `func zombiesBake`: declaration 32 of 33 in the file
- `zombie.cx:689` `func zombieDraw`: declaration 33 of 33 in the file
- `zombie.cx:72` `func zombieAddAt`: declaration 13 of 33 in the file
- `zombie.cx:80` `func zombieSlot`: declaration 14 of 33 in the file
