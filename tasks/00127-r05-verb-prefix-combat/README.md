# 00127 R05: verbs named <System>[<Object>]<Verb>Fof|Fon, system combat

- Status: open
- Version: v8
- Kind: refactor (Synth rules 2026-12-16)
- Rule: R05, verbs named <System>[<Object>]<Verb>Fof|Fon. See docs/rules/RULES.md.
- Plan step: 6 of docs/rules/REFACTOR-PLAN.md
- Found by: `scripts/scan.sh v8 R05`
- Count: 12 (line numbers count without the `// task` comments)

## Fix

Rename each verb to <System>[<Object>]<Verb>Fof|Fon with the owning system of docs/rules/NAMING.md, and move it to that system's package. Delete this folder and the `// task 00127` comments in the commit that fixes the last line below, and update tasks/INDEX.md.

## Violations

- `combat.cx:107` `particlesDraw`: verb lacks system prefix Combat
- `combat.cx:129` `attackStart`: verb lacks system prefix Combat
- `combat.cx:287` `attackUpdate`: verb lacks system prefix Combat
- `combat.cx:334` `meleeHit`: verb lacks system prefix Combat
- `combat.cx:416` `raySphere`: verb lacks system prefix Combat
- `combat.cx:432` `finisherStart`: verb lacks system prefix Combat
- `combat.cx:465` `finisherUpdate`: verb lacks system prefix Combat
- `combat.cx:50` `particleAdd`: verb lacks system prefix Combat
- `combat.cx:571` `finisherStompUpdate`: verb lacks system prefix Combat
- `combat.cx:619` `jawDraw`: verb lacks system prefix Combat
- `combat.cx:64` `bloodBurst`: verb lacks system prefix Combat
- `combat.cx:71` `particlesUpdate`: verb lacks system prefix Combat
