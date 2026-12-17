# 00156 R07: each noun owned and written by one system, system render

- Status: open
- Version: v8
- Kind: refactor (Synth rules 2026-12-16)
- Rule: R07, each noun owned and written by one system. See docs/rules/RULES.md.
- Plan step: 6 of docs/rules/REFACTOR-PLAN.md
- Found by: `scripts/scan.sh v8 R07`
- Count: 11 (line numbers count without the `// task` comments)

## Fix

Only the owning system writes the noun; other systems call a Fon of the owner. Delete this folder and the `// task 00156` comments in the commit that fixes the last line below, and update tasks/INDEX.md.

## Violations

- `render.cx:587` `lightX`: written by systems invasion render
- `render.cx:588` `lightY`: written by systems invasion render
- `render.cx:589` `lightZ`: written by systems invasion render
- `render.cx:591` `lightR`: written by systems site invasion render
- `render.cx:592` `lightG`: written by systems site invasion render
- `render.cx:593` `lightB`: written by systems site invasion render
- `render.cx:594` `lightPower`: written by systems combat site invasion render
- `render.cx:595` `lightCount`: written by systems render world
- `render.cx:596` `lightPickWait`: written by systems site invasion render
- `render.cx:69` `renderer`: written by systems site survival render world
- `render.cx:783` `capture`: written by systems invasion render world
