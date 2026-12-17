# 00126 R05: verbs named <System>[<Object>]<Verb>Fof|Fon, system vehicle

- Status: open
- Version: v8
- Kind: refactor (Synth rules 2026-12-16)
- Rule: R05, verbs named <System>[<Object>]<Verb>Fof|Fon. See docs/rules/RULES.md.
- Plan step: 6 of docs/rules/REFACTOR-PLAN.md
- Found by: `scripts/scan.sh v8 R05`
- Count: 20 (line numbers count without the `// task` comments)

## Fix

Rename each verb to <System>[<Object>]<Verb>Fof|Fon with the owning system of docs/rules/NAMING.md, and move it to that system's package. Delete this folder and the `// task 00126` comments in the commit that fixes the last line below, and update tasks/INDEX.md.

## Violations

- `bus.cx:128` `busPlatesFit`: verb lacks system prefix Vehicle
- `bus.cx:139` `busBlocked`: verb lacks system prefix Vehicle
- `bus.cx:160` `busUpdate`: verb lacks system prefix Vehicle
- `bus.cx:218` `busRam`: verb lacks system prefix Vehicle
- `bus.cx:254` `busPushOut`: verb lacks system prefix Vehicle
- `bus.cx:279` `busWindows`: verb lacks system prefix Vehicle
- `bus.cx:324` `busDraw`: verb lacks system prefix Vehicle
- `bus.cx:38` `busReset`: verb lacks system prefix Vehicle
- `bus.cx:413` `busHurt`: verb lacks system prefix Vehicle
- `bus.cx:45` `busPointX`: verb lacks system prefix Vehicle
- `bus.cx:50` `busPointZ`: verb lacks system prefix Vehicle
- `bus.cx:55` `busDoorNear`: verb lacks system prefix Vehicle
- `bus.cx:65` `busMount`: verb lacks system prefix Vehicle
- `bus.cx:87` `busSeat`: verb lacks system prefix Vehicle
- `bus.cx:98` `busLeave`: verb lacks system prefix Vehicle
- `glider.cx:177` `gliderDraw`: verb lacks system prefix Vehicle
- `glider.cx:29` `gliderReset`: verb lacks system prefix Vehicle
- `glider.cx:34` `gliderMount`: verb lacks system prefix Vehicle
- `glider.cx:51` `gliderLeave`: verb lacks system prefix Vehicle
- `glider.cx:82` `gliderUpdate`: verb lacks system prefix Vehicle
