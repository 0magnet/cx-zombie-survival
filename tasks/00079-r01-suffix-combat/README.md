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

- `combat.cx:107` `particlesDraw`: no suffix, wants Fon
- `combat.cx:129` `attackStart`: no suffix, wants Fon
- `combat.cx:189` `swingDuration`: no suffix, wants Fof
- `combat.cx:205` `attackUpdate`: no suffix, wants Fon
- `combat.cx:241` `meleeHit`: no suffix, wants Fon
- `combat.cx:292` `meleeReachClear`: no suffix, wants Fof
- `combat.cx:303` `slideKicks`: no suffix, wants Fon
- `combat.cx:321` `pistolFire`: no suffix, wants Fon
- `combat.cx:393` `raySphere`: no suffix, wants Fof
- `combat.cx:409` `finisherStart`: no suffix, wants Fon
- `combat.cx:440` `finisherDuration`: no suffix, wants Fof
- `combat.cx:458` `finisherUpdate`: no suffix, wants Fon
- `combat.cx:50` `particleAdd`: no suffix, wants Fon
- `combat.cx:555` `finisherStompUpdate`: no suffix, wants Fon
- `combat.cx:600` `jawDraw`: no suffix, wants Fon
- `combat.cx:64` `bloodBurst`: no suffix, wants Fon
- `combat.cx:71` `particlesUpdate`: no suffix, wants Fon
