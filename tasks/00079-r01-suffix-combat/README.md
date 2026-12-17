# 00079 R01: Fof and Fon suffix on every function and its file, system combat

- Status: open
- Version: v8
- Kind: refactor (Synth rules 2026-12-16)
- Rule: R01, Fof and Fon suffix on every function and its file. See docs/rules/RULES.md.
- Plan step: 6 of docs/rules/REFACTOR-PLAN.md
- Found by: `scripts/scan.sh v8 R01`
- Count: 12 (line numbers count without the `// task` comments)

## Fix

Rename each function with the suffix the scan asks for (Fon writes state, draws, prints or calls a Fon; Fof does none of these). Delete this folder and the `// task 00079` comments in the commit that fixes the last line below, and update tasks/INDEX.md.

## Violations

- `combat.cx:107` `particlesDraw`: no suffix, wants Fon
- `combat.cx:129` `attackStart`: no suffix, wants Fon
- `combat.cx:473` `attackUpdate`: no suffix, wants Fon
- `combat.cx:50` `particleAdd`: no suffix, wants Fon
- `combat.cx:520` `meleeHit`: no suffix, wants Fon
- `combat.cx:64` `bloodBurst`: no suffix, wants Fon
- `combat.cx:716` `raySphere`: no suffix, wants Fof
- `combat.cx:71` `particlesUpdate`: no suffix, wants Fon
- `combat.cx:732` `finisherStart`: no suffix, wants Fon
- `combat.cx:765` `finisherUpdate`: no suffix, wants Fon
- `combat.cx:871` `finisherStompUpdate`: no suffix, wants Fon
- `combat.cx:919` `jawDraw`: no suffix, wants Fon
