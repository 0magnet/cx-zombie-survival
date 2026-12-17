# 00080 R01: Fof and Fon suffix on every function and its file, system item

- Status: open
- Version: v8
- Kind: refactor (Synth rules 2026-12-16)
- Rule: R01, Fof and Fon suffix on every function and its file. See docs/rules/RULES.md.
- Plan step: 6 of docs/rules/REFACTOR-PLAN.md
- Found by: `scripts/scan.sh v8 R01`
- Count: 16 (line numbers count without the `// task` comments)

## Fix

Rename each function with the suffix the scan asks for (Fon writes state, draws, prints or calls a Fon; Fof does none of these). Delete this folder and the `// task 00080` comments in the commit that fixes the last line below, and update tasks/INDEX.md.

## Violations

- `craft.cx:114` `itemSay`: no suffix, wants Fon
- `craft.cx:149` `pickupNear`: no suffix, wants Fof
- `craft.cx:165` `pickupTake`: no suffix, wants Fon
- `craft.cx:176` `benchNear`: no suffix, wants Fof
- `craft.cx:187` `recipeReady`: no suffix, wants Fof
- `craft.cx:202` `recipeNext`: no suffix, wants Fof
- `craft.cx:213` `recipeCraft`: no suffix, wants Fon
- `craft.cx:242` `benchUse`: no suffix, wants Fon
- `craft.cx:264` `bandageUse`: no suffix, wants Fon
- `craft.cx:284` `panBest`: no suffix, wants Fof
- `craft.cx:298` `panGive`: no suffix, wants Fon
- `craft.cx:318` `pickupsDrawAll`: no suffix, wants Fon
- `craft.cx:339` `itemDraw`: no suffix, wants Fon
- `craft.cx:393` `panDraw`: no suffix, wants Fon
- `craft.cx:60` `pickupAdd`: no suffix, wants Fon
- `craft.cx:69` `craftReset`: no suffix, wants Fon
