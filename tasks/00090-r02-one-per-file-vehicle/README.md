# 00090 R02: one function, type, enum or constant group per file, system vehicle

- Status: open
- Version: v8
- Kind: refactor (Synth rules 2026-12-16)
- Rule: R02, one function, type, enum or constant group per file. See docs/rules/RULES.md.
- Plan step: 6 of docs/rules/REFACTOR-PLAN.md
- Found by: `scripts/scan.sh v8 R02`
- Count: 18 (line numbers count without the `// task` comments)

## Fix

Split each declaration into its own file, named as in docs/rules/NAMING.md. Delete this folder and the `// task 00090` comments in the commit that fixes the last line below, and update tasks/INDEX.md.

## Violations

- `bus.cx:14` `enum BusHalf`: declaration 2 of 12 in the file
- `bus.cx:17` `enum BusTop`: declaration 3 of 12 in the file
- `bus.cx:18` `enum BusReverse`: declaration 4 of 12 in the file
- `bus.cx:20` `type Bus`: declaration 5 of 12 in the file
- `bus.cx:309` `func busDraw`: declaration 12 of 12 in the file
- `bus.cx:36` `var bus`: declaration 6 of 12 in the file
- `bus.cx:38` `func busReset`: declaration 7 of 12 in the file
- `bus.cx:45` `func busPointX`: declaration 8 of 12 in the file
- `bus.cx:50` `func busPointZ`: declaration 9 of 12 in the file
- `bus.cx:57` `func busLeave`: declaration 10 of 12 in the file
- `bus.cx:99` `func busUpdate`: declaration 11 of 12 in the file
- `glider.cx:10` `type Glider`: declaration 2 of 8 in the file
- `glider.cx:177` `func gliderDraw`: declaration 8 of 8 in the file
- `glider.cx:27` `var glider`: declaration 3 of 8 in the file
- `glider.cx:29` `func gliderReset`: declaration 4 of 8 in the file
- `glider.cx:34` `func gliderMount`: declaration 5 of 8 in the file
- `glider.cx:51` `func gliderLeave`: declaration 6 of 8 in the file
- `glider.cx:82` `func gliderUpdate`: declaration 7 of 8 in the file
