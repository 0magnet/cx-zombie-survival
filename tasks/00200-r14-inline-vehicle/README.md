# 00200 R14: inline functions with one or two uses, system vehicle

- Status: open
- Version: v8
- Kind: refactor (Synth rules 2026-12-16)
- Rule: R14, inline functions with one or two uses. See docs/rules/RULES.md.
- Plan step: 2 of docs/rules/REFACTOR-PLAN.md
- Found by: `scripts/scan.sh v8 R14`
- Count: 9 (line numbers count without the `// task` comments)

## Fix

Write the function into its callers and delete it. Delete this folder and the `// task 00200` comments in the commit that fixes the last line below, and update tasks/INDEX.md.

## Violations

- `bus.cx:128` `busPlatesFit`: 1 use(s), inline
- `bus.cx:139` `busBlocked`: 1 use(s), inline
- `bus.cx:218` `busRam`: 2 use(s), inline
- `bus.cx:254` `busPushOut`: 1 use(s), inline
- `bus.cx:279` `busWindows`: 1 use(s), inline
- `bus.cx:413` `busHurt`: 2 use(s), inline
- `bus.cx:55` `busDoorNear`: 1 use(s), inline
- `bus.cx:65` `busMount`: 2 use(s), inline
- `bus.cx:87` `busSeat`: 2 use(s), inline
