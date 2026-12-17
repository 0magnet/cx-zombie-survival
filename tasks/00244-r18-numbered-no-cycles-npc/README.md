# 00244 R18: files numbered SS-FF in import and dependency order, no import or call cycles, system npc

- Status: open
- Version: v8
- Kind: refactor (Synth rules 2026-12-16)
- Rule: R18, files numbered SS-FF in import and dependency order, no import or call cycles. See docs/rules/RULES.md.
- Plan step: 6 of docs/rules/REFACTOR-PLAN.md
- Found by: `scripts/scan.sh v8 R18`
- Count: 3 (line numbers count without the `// task` comments)

## Fix

Number the files SS-FF in import and dependency order; break each call cycle (a lower system writes a request to its own outbox pool, the higher one reads it in its update). Delete this folder and the `// task 00244` comments in the commit that fixes the last line below, and update tasks/INDEX.md.

## Violations

- `protest.cx:1` `protest.cx`: not numbered SS-FF-
- `survivor.cx:1` `survivor.cx`: not numbered SS-FF-
- `zombie.cx:1` `zombie.cx`: not numbered SS-FF-
