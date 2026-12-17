# 00091 R02: one function, type, enum or constant group per file, system combat

- Status: open
- Version: v8
- Kind: refactor (Synth rules 2026-12-16)
- Rule: R02, one function, type, enum or constant group per file. See docs/rules/RULES.md.
- Plan step: 6 of docs/rules/REFACTOR-PLAN.md
- Found by: `scripts/scan.sh v8 R02`
- Count: 25 (line numbers count without the `// task` comments)

## Fix

Split each declaration into its own file, named as in docs/rules/NAMING.md. Delete this folder and the `// task 00091` comments in the commit that fixes the last line below, and update tasks/INDEX.md.

## Violations

- `combat.cx:105` `func particlesDraw`: declaration 13 of 26 in the file
- `combat.cx:127` `func attackStart`: declaration 14 of 26 in the file
- `combat.cx:12` `enum Finisher`: declaration 3 of 26 in the file
- `combat.cx:174` `func swingDuration`: declaration 15 of 26 in the file
- `combat.cx:190` `func attackUpdate`: declaration 16 of 26 in the file
- `combat.cx:19` `enum Particle`: declaration 4 of 26 in the file
- `combat.cx:21` `type Particle`: declaration 5 of 26 in the file
- `combat.cx:226` `func meleeHit`: declaration 17 of 26 in the file
- `combat.cx:277` `func meleeReachClear`: declaration 18 of 26 in the file
- `combat.cx:288` `func slideKicks`: declaration 19 of 26 in the file
- `combat.cx:306` `func pistolFire`: declaration 20 of 26 in the file
- `combat.cx:378` `func raySphere`: declaration 21 of 26 in the file
- `combat.cx:394` `func finisherStart`: declaration 22 of 26 in the file
- `combat.cx:39` `var particles`: declaration 6 of 26 in the file
- `combat.cx:40` `var particleNext`: declaration 7 of 26 in the file
- `combat.cx:425` `func finisherDuration`: declaration 23 of 26 in the file
- `combat.cx:443` `func finisherUpdate`: declaration 24 of 26 in the file
- `combat.cx:45` `var particleLive`: declaration 8 of 26 in the file
- `combat.cx:46` `var particleLast`: declaration 9 of 26 in the file
- `combat.cx:48` `func particleAdd`: declaration 10 of 26 in the file
- `combat.cx:531` `func finisherStompUpdate`: declaration 25 of 26 in the file
- `combat.cx:576` `func jawDraw`: declaration 26 of 26 in the file
- `combat.cx:62` `func bloodBurst`: declaration 11 of 26 in the file
- `combat.cx:69` `func particlesUpdate`: declaration 12 of 26 in the file
- `combat.cx:8` `enum SwingSlide`: declaration 2 of 26 in the file
