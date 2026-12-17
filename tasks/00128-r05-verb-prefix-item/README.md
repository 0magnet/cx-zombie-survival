# 00128 R05: verbs named <System>[<Object>]<Verb>Fof|Fon, system item

- Status: open
- Version: v8
- Kind: refactor (Synth rules 2026-12-16)
- Rule: R05, verbs named <System>[<Object>]<Verb>Fof|Fon. See docs/rules/RULES.md.
- Plan step: 6 of docs/rules/REFACTOR-PLAN.md
- Found by: `scripts/scan.sh v8 R05`
- Count: 16 (line numbers count without the `// task` comments)

## Fix

Rename each verb to <System>[<Object>]<Verb>Fof|Fon with the owning system of docs/rules/NAMING.md, and move it to that system's package. Delete this folder and the `// task 00128` comments in the commit that fixes the last line below, and update tasks/INDEX.md.

## Violations

- `craft.cx:114` `itemSay`: verb lacks system prefix Item
- `craft.cx:149` `pickupNear`: verb lacks system prefix Item
- `craft.cx:165` `pickupTake`: verb lacks system prefix Item
- `craft.cx:176` `benchNear`: verb lacks system prefix Item
- `craft.cx:187` `recipeReady`: verb lacks system prefix Item
- `craft.cx:202` `recipeNext`: verb lacks system prefix Item
- `craft.cx:213` `recipeCraft`: verb lacks system prefix Item
- `craft.cx:242` `benchUse`: verb lacks system prefix Item
- `craft.cx:264` `bandageUse`: verb lacks system prefix Item
- `craft.cx:284` `panBest`: verb lacks system prefix Item
- `craft.cx:298` `panGive`: verb lacks system prefix Item
- `craft.cx:318` `pickupsDrawAll`: verb lacks system prefix Item
- `craft.cx:339` `itemDraw`: verb lacks system prefix Item
- `craft.cx:393` `panDraw`: verb lacks system prefix Item
- `craft.cx:60` `pickupAdd`: verb lacks system prefix Item
- `craft.cx:69` `craftReset`: verb lacks system prefix Item
