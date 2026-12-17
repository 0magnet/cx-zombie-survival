# 00140 R06: nouns named <System>[<Object>]<Noun>, system item

- Status: open
- Version: v8
- Kind: refactor (Synth rules 2026-12-16)
- Rule: R06, nouns named <System>[<Object>]<Noun>. See docs/rules/RULES.md.
- Plan step: 6 of docs/rules/REFACTOR-PLAN.md
- Found by: `scripts/scan.sh v8 R06`
- Count: 15 (line numbers count without the `// task` comments)

## Fix

Rename each noun to <System>[<Object>]<Noun> with its owning system, and move it to that system's package. Delete this folder and the `// task 00140` comments in the commit that fixes the last line below, and update tasks/INDEX.md.

## Violations

- `craft.cx:29` `RecipeBandage`: const lacks system prefix Item
- `craft.cx:30` `RecipePanBladed`: const lacks system prefix Item
- `craft.cx:31` `RecipePanChainsaw`: const lacks system prefix Item
- `craft.cx:32` `RecipePlates`: const lacks system prefix Item
- `craft.cx:33` `RecipeCount`: const lacks system prefix Item
- `craft.cx:35` `PickupMax`: const lacks system prefix Item
- `craft.cx:36` `BenchCount`: const lacks system prefix Item
- `craft.cx:38` `Pickup`: type lacks system prefix Item
- `craft.cx:46` `pickups`: var lacks system prefix Item
- `craft.cx:47` `pickupCount`: var lacks system prefix Item
- `craft.cx:48` `inventory`: var lacks system prefix Item
- `craft.cx:49` `recipeChoice`: var lacks system prefix Item
- `craft.cx:56` `benchX`: var lacks system prefix Item
- `craft.cx:57` `benchZ`: var lacks system prefix Item
- `craft.cx:58` `benchY`: var lacks system prefix Item
