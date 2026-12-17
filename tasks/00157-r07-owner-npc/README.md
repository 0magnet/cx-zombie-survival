# 00157 R07: each noun owned and written by one system, system npc

- Status: open
- Version: v8
- Kind: refactor (Synth rules 2026-12-16)
- Rule: R07, each noun owned and written by one system. See docs/rules/RULES.md.
- Plan step: 6 of docs/rules/REFACTOR-PLAN.md
- Found by: `scripts/scan.sh v8 R07`
- Count: 2 (line numbers count without the `// task` comments)

## Fix

Only the owning system writes the noun; other systems call a Fon of the owner. Delete this folder and the `// task 00157` comments in the commit that fixes the last line below, and update tasks/INDEX.md.

## Violations

- `survivor.cx:81` `survivors`: written by systems item survival invasion npc world
- `zombie.cx:49` `zombies`: written by systems vehicle site combat survival player npc world
