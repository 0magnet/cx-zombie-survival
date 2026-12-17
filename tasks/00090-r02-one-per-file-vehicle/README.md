# 00090 R02: one function, type, enum or constant group per file, system vehicle

- Status: open
- Version: v8
- Kind: refactor (Synth rules 2026-12-16)
- Rule: R02, one function, type, enum or constant group per file. See docs/rules/RULES.md.
- Plan step: 6 of docs/rules/REFACTOR-PLAN.md
- Found by: `scripts/scan.sh v8 R02`
- Count: 27 (line numbers count without the `// task` comments)

## Fix

Split each declaration into its own file, named as in docs/rules/NAMING.md. Delete this folder and the `// task 00090` comments in the commit that fixes the last line below, and update tasks/INDEX.md.

## Violations

- `bus.cx:128` `func busPlatesFit`: declaration 14 of 21 in the file
- `bus.cx:139` `func busBlocked`: declaration 15 of 21 in the file
- `bus.cx:14` `enum BusHalf`: declaration 2 of 21 in the file
- `bus.cx:160` `func busUpdate`: declaration 16 of 21 in the file
- `bus.cx:17` `enum BusTop`: declaration 3 of 21 in the file
- `bus.cx:18` `enum BusReverse`: declaration 4 of 21 in the file
- `bus.cx:20` `type Bus`: declaration 5 of 21 in the file
- `bus.cx:218` `func busRam`: declaration 17 of 21 in the file
- `bus.cx:254` `func busPushOut`: declaration 18 of 21 in the file
- `bus.cx:279` `func busWindows`: declaration 19 of 21 in the file
- `bus.cx:324` `func busDraw`: declaration 20 of 21 in the file
- `bus.cx:36` `var bus`: declaration 6 of 21 in the file
- `bus.cx:38` `func busReset`: declaration 7 of 21 in the file
- `bus.cx:413` `func busHurt`: declaration 21 of 21 in the file
- `bus.cx:45` `func busPointX`: declaration 8 of 21 in the file
- `bus.cx:50` `func busPointZ`: declaration 9 of 21 in the file
- `bus.cx:55` `func busDoorNear`: declaration 10 of 21 in the file
- `bus.cx:65` `func busMount`: declaration 11 of 21 in the file
- `bus.cx:87` `func busSeat`: declaration 12 of 21 in the file
- `bus.cx:98` `func busLeave`: declaration 13 of 21 in the file
- `glider.cx:10` `type Glider`: declaration 2 of 8 in the file
- `glider.cx:177` `func gliderDraw`: declaration 8 of 8 in the file
- `glider.cx:27` `var glider`: declaration 3 of 8 in the file
- `glider.cx:29` `func gliderReset`: declaration 4 of 8 in the file
- `glider.cx:34` `func gliderMount`: declaration 5 of 8 in the file
- `glider.cx:51` `func gliderLeave`: declaration 6 of 8 in the file
- `glider.cx:82` `func gliderUpdate`: declaration 7 of 8 in the file
