# 00138 R06: nouns named <System>[<Object>]<Noun>, system vehicle

- Status: open
- Version: v8
- Kind: refactor (Synth rules 2026-12-16)
- Rule: R06, nouns named <System>[<Object>]<Noun>. See docs/rules/RULES.md.
- Plan step: 6 of docs/rules/REFACTOR-PLAN.md
- Found by: `scripts/scan.sh v8 R06`
- Count: 12 (line numbers count without the `// task` comments)

## Fix

Rename each noun to <System>[<Object>]<Noun> with its owning system, and move it to that system's package. Delete this folder and the `// task 00138` comments in the commit that fixes the last line below, and update tasks/INDEX.md.

## Violations

- `bus.cx:13` `BusLength`: const lacks system prefix Vehicle
- `bus.cx:14` `BusHalfWidth`: const lacks system prefix Vehicle
- `bus.cx:15` `BusFront`: const lacks system prefix Vehicle
- `bus.cx:16` `BusBack`: const lacks system prefix Vehicle
- `bus.cx:17` `BusTopSpeed`: const lacks system prefix Vehicle
- `bus.cx:18` `BusReverseSpeed`: const lacks system prefix Vehicle
- `bus.cx:20` `Bus`: type lacks system prefix Vehicle
- `bus.cx:36` `bus`: var lacks system prefix Vehicle
- `glider.cx:10` `Glider`: type lacks system prefix Vehicle
- `glider.cx:27` `glider`: var lacks system prefix Vehicle
- `glider.cx:7` `GliderFuelStart`: const lacks system prefix Vehicle
- `glider.cx:8` `GliderFuelBurn`: const lacks system prefix Vehicle
