# 00243 R18: files numbered SS-FF in import and dependency order, no import or call cycles, system player

- Status: open
- Version: v8
- Kind: refactor (Synth rules 2026-12-16)
- Rule: R18, files numbered SS-FF in import and dependency order, no import or call cycles. See docs/rules/RULES.md.
- Plan step: 6 of docs/rules/REFACTOR-PLAN.md
- Found by: `scripts/scan.sh v8 R18`
- Count: 2 (line numbers count without the `// task` comments)

## Fix

Number the files SS-FF in import and dependency order; break each call cycle (a lower system writes a request to its own outbox pool, the higher one reads it in its update). Delete this folder and the `// task 00243` comments in the commit that fixes the last line below, and update tasks/INDEX.md.

## Violations

- `player.cx:1` `player.cx`: not numbered SS-FF-
- `player.cx:232` `playerHurt`: in a call cycle
