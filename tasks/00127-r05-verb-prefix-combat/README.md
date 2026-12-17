# 00127 R05: verbs named <System>[<Object>]<Verb>Fof|Fon, system combat

- Status: open
- Version: v8
- Kind: refactor (Synth rules 2026-12-16)
- Rule: R05, verbs named <System>[<Object>]<Verb>Fof|Fon. See docs/rules/RULES.md.
- Plan step: 6 of docs/rules/REFACTOR-PLAN.md
- Found by: `scripts/scan.sh v8 R05`
- Count: 17 (line numbers count without the `// task` comments)

## Fix

Rename each verb to <System>[<Object>]<Verb>Fof|Fon with the owning system of docs/rules/NAMING.md, and move it to that system's package. Delete this folder and the `// task 00127` comments in the commit that fixes the last line below, and update tasks/INDEX.md.

## Violations

- `combat.cx:105` `particlesDraw`: verb lacks system prefix Combat
- `combat.cx:127` `attackStart`: verb lacks system prefix Combat
- `combat.cx:174` `swingDuration`: verb lacks system prefix Combat
- `combat.cx:190` `attackUpdate`: verb lacks system prefix Combat
- `combat.cx:226` `meleeHit`: verb lacks system prefix Combat
- `combat.cx:277` `meleeReachClear`: verb lacks system prefix Combat
- `combat.cx:288` `slideKicks`: verb lacks system prefix Combat
- `combat.cx:306` `pistolFire`: verb lacks system prefix Combat
- `combat.cx:378` `raySphere`: verb lacks system prefix Combat
- `combat.cx:394` `finisherStart`: verb lacks system prefix Combat
- `combat.cx:425` `finisherDuration`: verb lacks system prefix Combat
- `combat.cx:443` `finisherUpdate`: verb lacks system prefix Combat
- `combat.cx:48` `particleAdd`: verb lacks system prefix Combat
- `combat.cx:531` `finisherStompUpdate`: verb lacks system prefix Combat
- `combat.cx:576` `jawDraw`: verb lacks system prefix Combat
- `combat.cx:62` `bloodBurst`: verb lacks system prefix Combat
- `combat.cx:69` `particlesUpdate`: verb lacks system prefix Combat
