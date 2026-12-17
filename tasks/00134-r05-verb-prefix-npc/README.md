# 00134 R05: verbs named <System>[<Object>]<Verb>Fof|Fon, system npc

- Status: open
- Version: v8
- Kind: refactor (Synth rules 2026-12-16)
- Rule: R05, verbs named <System>[<Object>]<Verb>Fof|Fon. See docs/rules/RULES.md.
- Plan step: 6 of docs/rules/REFACTOR-PLAN.md
- Found by: `scripts/scan.sh v8 R05`
- Count: 39 (line numbers count without the `// task` comments)

## Fix

Rename each verb to <System>[<Object>]<Verb>Fof|Fon with the owning system of docs/rules/NAMING.md, and move it to that system's package. Delete this folder and the `// task 00134` comments in the commit that fixes the last line below, and update tasks/INDEX.md.

## Violations

- `protest.cx:176` `marchersDraw`: verb lacks system prefix Npc
- `protest.cx:195` `marcherFarDraw`: verb lacks system prefix Npc
- `protest.cx:266` `marcherDraw`: verb lacks system prefix Npc
- `protest.cx:42` `protestReset`: verb lacks system prefix Npc
- `protest.cx:64` `protestUpdate`: verb lacks system prefix Npc
- `survivor.cx:1010` `companionsRide`: verb lacks system prefix Npc
- `survivor.cx:217` `panickyUpdate`: verb lacks system prefix Npc
- `survivor.cx:410` `survivorPanUpdate`: verb lacks system prefix Npc
- `survivor.cx:459` `girlBossUpdate`: verb lacks system prefix Npc
- `survivor.cx:613` `survivorStep`: verb lacks system prefix Npc
- `survivor.cx:725` `survivorsDraw`: verb lacks system prefix Npc
- `survivor.cx:748` `survivorPanDraw`: verb lacks system prefix Npc
- `survivor.cx:767` `panickyDraw`: verb lacks system prefix Npc
- `survivor.cx:84` `survivorsReset`: verb lacks system prefix Npc
- `survivor.cx:854` `girlBossDraw`: verb lacks system prefix Npc
- `survivor.cx:92` `survivorSay`: verb lacks system prefix Npc
- `survivor.cx:936` `survivorFarDraw`: verb lacks system prefix Npc
- `survivor.cx:981` `companionsBring`: verb lacks system prefix Npc
- `survivor.cx:98` `survivorsUpdate`: verb lacks system prefix Npc
- `zombie.cx:102` `zombiesAlert`: verb lacks system prefix Npc
- `zombie.cx:112` `zombieHittable`: verb lacks system prefix Npc
- `zombie.cx:118` `zombieDamage`: verb lacks system prefix Npc
- `zombie.cx:140` `zombieKill`: verb lacks system prefix Npc
- `zombie.cx:152` `zombiesUpdate`: verb lacks system prefix Npc
- `zombie.cx:241` `zombieUpdate`: verb lacks system prefix Npc
- `zombie.cx:492` `zombieWalk`: verb lacks system prefix Npc
- `zombie.cx:517` `zombieSlide`: verb lacks system prefix Npc
- `zombie.cx:540` `zombieClothes`: verb lacks system prefix Npc
- `zombie.cx:565` `zombieSkinR`: verb lacks system prefix Npc
- `zombie.cx:570` `zombieSkinG`: verb lacks system prefix Npc
- `zombie.cx:574` `zombieSkinB`: verb lacks system prefix Npc
- `zombie.cx:581` `headDraw`: verb lacks system prefix Npc
- `zombie.cx:598` `zombiesDraw`: verb lacks system prefix Npc
- `zombie.cx:60` `zombieAdd`: verb lacks system prefix Npc
- `zombie.cx:621` `zombieFarDraw`: verb lacks system prefix Npc
- `zombie.cx:645` `zombiesBake`: verb lacks system prefix Npc
- `zombie.cx:689` `zombieDraw`: verb lacks system prefix Npc
- `zombie.cx:72` `zombieAddAt`: verb lacks system prefix Npc
- `zombie.cx:80` `zombieSlot`: verb lacks system prefix Npc
