# 00154 R07: each noun owned and written by one system, system player

- Status: open
- Version: v8
- Kind: refactor (Synth rules 2026-12-16)
- Rule: R07, each noun owned and written by one system. See docs/rules/RULES.md.
- Plan step: 6 of docs/rules/REFACTOR-PLAN.md
- Found by: `scripts/scan.sh v8 R07`
- Count: 4 (line numbers count without the `// task` comments)

## Fix

Only the owning system writes the noun; other systems call a Fon of the owner. Delete this folder and the `// task 00154` comments in the commit that fixes the last line below, and update tasks/INDEX.md.

## Violations

- `player.cx:133` `player`: written by systems vehicle site combat item invasion survival player radio world npc
- `player.cx:69` `input`: written by systems combat survival player
- `player.cx:723` `axeTaken`: written by systems survival player
- `player.cx:724` `ammoTaken`: written by systems survival player
