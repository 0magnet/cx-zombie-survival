# 00078 R01: Fof and Fon suffix on every function and its file, system vehicle

- Status: open
- Version: v8
- Kind: refactor (Synth rules 2026-12-16)
- Rule: R01, Fof and Fon suffix on every function and its file. See docs/rules/RULES.md.
- Plan step: 6 of docs/rules/REFACTOR-PLAN.md
- Found by: `scripts/scan.sh v8 R01`
- Count: 20 (line numbers count without the `// task` comments)

## Fix

Rename each function with the suffix the scan asks for (Fon writes state, draws, prints or calls a Fon; Fof does none of these). Delete this folder and the `// task 00078` comments in the commit that fixes the last line below, and update tasks/INDEX.md.

## Violations

- `bus.cx:128` `busPlatesFit`: no suffix, wants Fon
- `bus.cx:139` `busBlocked`: no suffix, wants Fof
- `bus.cx:160` `busUpdate`: no suffix, wants Fon
- `bus.cx:218` `busRam`: no suffix, wants Fon
- `bus.cx:254` `busPushOut`: no suffix, wants Fon
- `bus.cx:279` `busWindows`: no suffix, wants Fon
- `bus.cx:324` `busDraw`: no suffix, wants Fon
- `bus.cx:38` `busReset`: no suffix, wants Fon
- `bus.cx:413` `busHurt`: no suffix, wants Fon
- `bus.cx:45` `busPointX`: no suffix, wants Fof
- `bus.cx:50` `busPointZ`: no suffix, wants Fof
- `bus.cx:55` `busDoorNear`: no suffix, wants Fof
- `bus.cx:65` `busMount`: no suffix, wants Fon
- `bus.cx:87` `busSeat`: no suffix, wants Fon
- `bus.cx:98` `busLeave`: no suffix, wants Fon
- `glider.cx:177` `gliderDraw`: no suffix, wants Fon
- `glider.cx:29` `gliderReset`: no suffix, wants Fon
- `glider.cx:34` `gliderMount`: no suffix, wants Fon
- `glider.cx:51` `gliderLeave`: no suffix, wants Fon
- `glider.cx:82` `gliderUpdate`: no suffix, wants Fon
