# 00091 R02: one function, type, enum or constant group per file, system combat

- Status: open
- Version: v8
- Kind: refactor (Synth rules 2026-12-16)
- Rule: R02, one function, type, enum or constant group per file. See docs/rules/RULES.md.
- Plan step: 6 of docs/rules/REFACTOR-PLAN.md
- Found by: `scripts/scan.sh v8 R02`
- Count: 26 (line numbers count without the `// task` comments)

## Fix

Split each declaration into its own file, named as in docs/rules/NAMING.md. Delete this folder and the `// task 00091` comments in the commit that fixes the last line below, and update tasks/INDEX.md.

## Violations

- `combat.cx:107` `func particlesDraw`: declaration 14 of 27 in the file
- `combat.cx:10` `enum SwingSlide`: declaration 3 of 27 in the file
- `combat.cx:129` `func attackStart`: declaration 15 of 27 in the file
- `combat.cx:14` `enum Finisher`: declaration 4 of 27 in the file
- `combat.cx:189` `func swingDuration`: declaration 16 of 27 in the file
- `combat.cx:205` `func attackUpdate`: declaration 17 of 27 in the file
- `combat.cx:21` `enum Particle`: declaration 5 of 27 in the file
- `combat.cx:23` `type Particle`: declaration 6 of 27 in the file
- `combat.cx:241` `func meleeHit`: declaration 18 of 27 in the file
- `combat.cx:292` `func meleeReachClear`: declaration 19 of 27 in the file
- `combat.cx:303` `func slideKicks`: declaration 20 of 27 in the file
- `combat.cx:321` `func pistolFire`: declaration 21 of 27 in the file
- `combat.cx:393` `func raySphere`: declaration 22 of 27 in the file
- `combat.cx:409` `func finisherStart`: declaration 23 of 27 in the file
- `combat.cx:41` `var particles`: declaration 7 of 27 in the file
- `combat.cx:42` `var particleNext`: declaration 8 of 27 in the file
- `combat.cx:440` `func finisherDuration`: declaration 24 of 27 in the file
- `combat.cx:458` `func finisherUpdate`: declaration 25 of 27 in the file
- `combat.cx:47` `var particleLive`: declaration 9 of 27 in the file
- `combat.cx:48` `var particleLast`: declaration 10 of 27 in the file
- `combat.cx:50` `func particleAdd`: declaration 11 of 27 in the file
- `combat.cx:555` `func finisherStompUpdate`: declaration 26 of 27 in the file
- `combat.cx:603` `func jawDraw`: declaration 27 of 27 in the file
- `combat.cx:64` `func bloodBurst`: declaration 12 of 27 in the file
- `combat.cx:71` `func particlesUpdate`: declaration 13 of 27 in the file
- `combat.cx:9` `enum RifleDamage`: declaration 2 of 27 in the file
