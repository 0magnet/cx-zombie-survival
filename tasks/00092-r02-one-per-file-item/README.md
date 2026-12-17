# 00092 R02: one function, type, enum or constant group per file, system item

- Status: open
- Version: v8
- Kind: refactor (Synth rules 2026-12-16)
- Rule: R02, one function, type, enum or constant group per file. See docs/rules/RULES.md.
- Plan step: 6 of docs/rules/REFACTOR-PLAN.md
- Found by: `scripts/scan.sh v8 R02`
- Count: 29 (line numbers count without the `// task` comments)

## Fix

Split each declaration into its own file, named as in docs/rules/NAMING.md. Delete this folder and the `// task 00092` comments in the commit that fixes the last line below, and update tasks/INDEX.md.

## Violations

- `craft.cx:114` `func itemSay`: declaration 17 of 30 in the file
- `craft.cx:149` `func pickupNear`: declaration 18 of 30 in the file
- `craft.cx:165` `func pickupTake`: declaration 19 of 30 in the file
- `craft.cx:176` `func benchNear`: declaration 20 of 30 in the file
- `craft.cx:187` `func recipeReady`: declaration 21 of 30 in the file
- `craft.cx:18` `enum ItemFuel`: declaration 2 of 30 in the file
- `craft.cx:202` `func recipeNext`: declaration 22 of 30 in the file
- `craft.cx:213` `func recipeCraft`: declaration 23 of 30 in the file
- `craft.cx:242` `func benchUse`: declaration 24 of 30 in the file
- `craft.cx:264` `func bandageUse`: declaration 25 of 30 in the file
- `craft.cx:284` `func panBest`: declaration 26 of 30 in the file
- `craft.cx:298` `func panGive`: declaration 27 of 30 in the file
- `craft.cx:29` `enum Recipe`: declaration 3 of 30 in the file
- `craft.cx:30` `enum RecipePan`: declaration 4 of 30 in the file
- `craft.cx:318` `func pickupsDrawAll`: declaration 28 of 30 in the file
- `craft.cx:339` `func itemDraw`: declaration 29 of 30 in the file
- `craft.cx:35` `enum Pickup`: declaration 5 of 30 in the file
- `craft.cx:36` `enum Bench`: declaration 6 of 30 in the file
- `craft.cx:38` `type Pickup`: declaration 7 of 30 in the file
- `craft.cx:393` `func panDraw`: declaration 30 of 30 in the file
- `craft.cx:46` `var pickups`: declaration 8 of 30 in the file
- `craft.cx:47` `var pickupCount`: declaration 9 of 30 in the file
- `craft.cx:48` `var inventory`: declaration 10 of 30 in the file
- `craft.cx:49` `var recipeChoice`: declaration 11 of 30 in the file
- `craft.cx:56` `var benchX`: declaration 12 of 30 in the file
- `craft.cx:57` `var benchZ`: declaration 13 of 30 in the file
- `craft.cx:58` `var benchY`: declaration 14 of 30 in the file
- `craft.cx:60` `func pickupAdd`: declaration 15 of 30 in the file
- `craft.cx:69` `func craftReset`: declaration 16 of 30 in the file
