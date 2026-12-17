# 00086 R01: Fof and Fon suffix on every function and its file, system npc

- Status: open
- Version: v8
- Kind: refactor (Synth rules 2026-12-16)
- Rule: R01, Fof and Fon suffix on every function and its file. See docs/rules/RULES.md.
- Plan step: 6 of docs/rules/REFACTOR-PLAN.md
- Found by: `scripts/scan.sh v8 R01`
- Count: 39 (line numbers count without the `// task` comments)

## Fix

Rename each function with the suffix the scan asks for (Fon writes state, draws, prints or calls a Fon; Fof does none of these). Delete this folder and the `// task 00086` comments in the commit that fixes the last line below, and update tasks/INDEX.md.

## Violations

- `protest.cx:176` `marchersDraw`: no suffix, wants Fon
- `protest.cx:195` `marcherFarDraw`: no suffix, wants Fon
- `protest.cx:266` `marcherDraw`: no suffix, wants Fon
- `protest.cx:42` `protestReset`: no suffix, wants Fon
- `protest.cx:64` `protestUpdate`: no suffix, wants Fon
- `survivor.cx:1010` `companionsRide`: no suffix, wants Fon
- `survivor.cx:217` `panickyUpdate`: no suffix, wants Fon
- `survivor.cx:410` `survivorPanUpdate`: no suffix, wants Fon
- `survivor.cx:459` `girlBossUpdate`: no suffix, wants Fon
- `survivor.cx:613` `survivorStep`: no suffix, wants Fon
- `survivor.cx:725` `survivorsDraw`: no suffix, wants Fon
- `survivor.cx:748` `survivorPanDraw`: no suffix, wants Fon
- `survivor.cx:767` `panickyDraw`: no suffix, wants Fon
- `survivor.cx:84` `survivorsReset`: no suffix, wants Fon
- `survivor.cx:854` `girlBossDraw`: no suffix, wants Fon
- `survivor.cx:92` `survivorSay`: no suffix, wants Fon
- `survivor.cx:936` `survivorFarDraw`: no suffix, wants Fon
- `survivor.cx:981` `companionsBring`: no suffix, wants Fon
- `survivor.cx:98` `survivorsUpdate`: no suffix, wants Fon
- `zombie.cx:102` `zombiesAlert`: no suffix, wants Fon
- `zombie.cx:112` `zombieHittable`: no suffix, wants Fof
- `zombie.cx:118` `zombieDamage`: no suffix, wants Fon
- `zombie.cx:140` `zombieKill`: no suffix, wants Fon
- `zombie.cx:152` `zombiesUpdate`: no suffix, wants Fon
- `zombie.cx:241` `zombieUpdate`: no suffix, wants Fon
- `zombie.cx:492` `zombieWalk`: no suffix, wants Fon
- `zombie.cx:517` `zombieSlide`: no suffix, wants Fon
- `zombie.cx:540` `zombieClothes`: no suffix, wants Fof
- `zombie.cx:565` `zombieSkinR`: no suffix, wants Fof
- `zombie.cx:570` `zombieSkinG`: no suffix, wants Fof
- `zombie.cx:574` `zombieSkinB`: no suffix, wants Fof
- `zombie.cx:581` `headDraw`: no suffix, wants Fon
- `zombie.cx:598` `zombiesDraw`: no suffix, wants Fon
- `zombie.cx:60` `zombieAdd`: no suffix, wants Fon
- `zombie.cx:621` `zombieFarDraw`: no suffix, wants Fon
- `zombie.cx:645` `zombiesBake`: no suffix, wants Fon
- `zombie.cx:689` `zombieDraw`: no suffix, wants Fon
- `zombie.cx:72` `zombieAddAt`: no suffix, wants Fon
- `zombie.cx:80` `zombieSlot`: no suffix, wants Fon
