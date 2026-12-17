# 00207 R14: inline functions with one or two uses, system player

- Status: open
- Version: v8
- Kind: refactor (Synth rules 2026-12-16)
- Rule: R14, inline functions with one or two uses. See docs/rules/RULES.md.
- Plan step: 2 of docs/rules/REFACTOR-PLAN.md
- Found by: `scripts/scan.sh v8 R14`
- Count: 9 (line numbers count without the `// task` comments)

## Fix

Write the function into its callers and delete it. Delete this folder and the `// task 00207` comments in the commit that fixes the last line below, and update tasks/INDEX.md.

## Violations

- `player.cx:262` `obstacleAhead`: 1 use(s), inline
- `player.cx:271` `parkourStart`: 1 use(s), inline
- `player.cx:327` `wallBeside`: 2 use(s), inline
- `player.cx:342` `playerLook`: 1 use(s), inline
- `player.cx:392` `parkourMove`: 1 use(s), inline
- `player.cx:424` `walkMove`: 1 use(s), inline
- `player.cx:538` `slideMove`: 1 use(s), inline
- `player.cx:550` `wallRunMove`: 1 use(s), inline
- `player.cx:689` `companionForPan`: 1 use(s), inline
