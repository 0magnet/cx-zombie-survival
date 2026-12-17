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

- `combat.cx:107` `particlesDraw`: verb lacks system prefix Combat
- `combat.cx:129` `attackStart`: verb lacks system prefix Combat
- `combat.cx:189` `swingDuration`: verb lacks system prefix Combat
- `combat.cx:205` `attackUpdate`: verb lacks system prefix Combat
- `combat.cx:241` `meleeHit`: verb lacks system prefix Combat
- `combat.cx:292` `meleeReachClear`: verb lacks system prefix Combat
- `combat.cx:303` `slideKicks`: verb lacks system prefix Combat
- `combat.cx:321` `pistolFire`: verb lacks system prefix Combat
- `combat.cx:393` `raySphere`: verb lacks system prefix Combat
- `combat.cx:409` `finisherStart`: verb lacks system prefix Combat
- `combat.cx:440` `finisherDuration`: verb lacks system prefix Combat
- `combat.cx:458` `finisherUpdate`: verb lacks system prefix Combat
- `combat.cx:50` `particleAdd`: verb lacks system prefix Combat
- `combat.cx:555` `finisherStompUpdate`: verb lacks system prefix Combat
- `combat.cx:603` `jawDraw`: verb lacks system prefix Combat
- `combat.cx:64` `bloodBurst`: verb lacks system prefix Combat
- `combat.cx:71` `particlesUpdate`: verb lacks system prefix Combat
