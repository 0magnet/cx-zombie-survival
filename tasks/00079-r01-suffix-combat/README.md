# 00079 R01: Fof and Fon suffix on every function and its file, system combat

- Status: open
- Version: v8
- Kind: refactor (Synth rules 2026-12-16)
- Rule: R01, Fof and Fon suffix on every function and its file. See docs/rules/RULES.md.
- Plan step: 6 of docs/rules/REFACTOR-PLAN.md
- Found by: `scripts/scan.sh v8 R01`
- Count: 17 (line numbers count without the `// task` comments)

## Fix

Rename each function with the suffix the scan asks for (Fon writes state, draws, prints or calls a Fon; Fof does none of these). Delete this folder and the `// task 00079` comments in the commit that fixes the last line below, and update tasks/INDEX.md.

## Violations

- `combat.cx:105` `particlesDraw`: no suffix, wants Fon
- `combat.cx:127` `attackStart`: no suffix, wants Fon
- `combat.cx:174` `swingDuration`: no suffix, wants Fof
- `combat.cx:190` `attackUpdate`: no suffix, wants Fon
- `combat.cx:226` `meleeHit`: no suffix, wants Fon
- `combat.cx:277` `meleeReachClear`: no suffix, wants Fof
- `combat.cx:288` `slideKicks`: no suffix, wants Fon
- `combat.cx:306` `pistolFire`: no suffix, wants Fon
- `combat.cx:378` `raySphere`: no suffix, wants Fof
- `combat.cx:394` `finisherStart`: no suffix, wants Fon
- `combat.cx:425` `finisherDuration`: no suffix, wants Fof
- `combat.cx:443` `finisherUpdate`: no suffix, wants Fon
- `combat.cx:48` `particleAdd`: no suffix, wants Fon
- `combat.cx:531` `finisherStompUpdate`: no suffix, wants Fon
- `combat.cx:576` `jawDraw`: no suffix, wants Fon
- `combat.cx:62` `bloodBurst`: no suffix, wants Fon
- `combat.cx:69` `particlesUpdate`: no suffix, wants Fon
