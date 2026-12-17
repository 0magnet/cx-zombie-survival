# 00092 R02: one function, type, enum or constant group per file, system item

- Status: open
- Version: v8
- Kind: refactor (Synth rules 2026-12-16)
- Rule: R02, one function, type, enum or constant group per file. See docs/rules/RULES.md.
- Plan step: 6 of docs/rules/REFACTOR-PLAN.md
- Found by: `scripts/scan.sh v8 R02`
- Count: 19 (line numbers count without the `// task` comments)

## Fix

Split each declaration into its own file, named as in docs/rules/NAMING.md. Delete this folder and the `// task 00092` comments in the commit that fixes the last line below, and update tasks/INDEX.md.

## Violations

- `craft.cx:114` `func bandageUse`: declaration 17 of 20 in the file
- `craft.cx:133` `func pickupsDrawAll`: declaration 18 of 20 in the file
- `craft.cx:154` `func itemDraw`: declaration 19 of 20 in the file
- `craft.cx:18` `enum ItemFuel`: declaration 2 of 20 in the file
- `craft.cx:208` `func panDraw`: declaration 20 of 20 in the file
- `craft.cx:29` `enum Recipe`: declaration 3 of 20 in the file
- `craft.cx:30` `enum RecipePan`: declaration 4 of 20 in the file
- `craft.cx:35` `enum Pickup`: declaration 5 of 20 in the file
- `craft.cx:36` `enum Bench`: declaration 6 of 20 in the file
- `craft.cx:38` `type Pickup`: declaration 7 of 20 in the file
- `craft.cx:46` `var pickups`: declaration 8 of 20 in the file
- `craft.cx:47` `var pickupCount`: declaration 9 of 20 in the file
- `craft.cx:48` `var inventory`: declaration 10 of 20 in the file
- `craft.cx:49` `var recipeChoice`: declaration 11 of 20 in the file
- `craft.cx:56` `var benchX`: declaration 12 of 20 in the file
- `craft.cx:57` `var benchZ`: declaration 13 of 20 in the file
- `craft.cx:58` `var benchY`: declaration 14 of 20 in the file
- `craft.cx:60` `func pickupAdd`: declaration 15 of 20 in the file
- `craft.cx:69` `func craftReset`: declaration 16 of 20 in the file
