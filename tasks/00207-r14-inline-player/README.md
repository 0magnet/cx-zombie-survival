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

- `player.cx:267` `obstacleAhead`: 1 use(s), inline
- `player.cx:276` `parkourStart`: 1 use(s), inline
- `player.cx:332` `wallBeside`: 2 use(s), inline
- `player.cx:347` `playerLook`: 1 use(s), inline
- `player.cx:421` `parkourMove`: 1 use(s), inline
- `player.cx:453` `walkMove`: 1 use(s), inline
- `player.cx:567` `slideMove`: 1 use(s), inline
- `player.cx:579` `wallRunMove`: 1 use(s), inline
- `player.cx:718` `companionForPan`: 1 use(s), inline
