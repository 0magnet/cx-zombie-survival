# 00235 R18: files numbered SS-FF in import and dependency order, no import or call cycles, system site

- Status: open
- Version: v8
- Kind: refactor (Synth rules 2026-12-16)
- Rule: R18, files numbered SS-FF in import and dependency order, no import or call cycles. See docs/rules/RULES.md.
- Plan step: 6 of docs/rules/REFACTOR-PLAN.md
- Found by: `scripts/scan.sh v8 R18`
- Count: 6 (line numbers count without the `// task` comments)

## Fix

Number the files SS-FF in import and dependency order; break each call cycle (a lower system writes a request to its own outbox pool, the higher one reads it in its update). Delete this folder and the `// task 00235` comments in the commit that fixes the last line below, and update tasks/INDEX.md.

## Violations

- `base.cx:1` `base.cx`: not numbered SS-FF-
- `clues.cx:1` `clues.cx`: not numbered SS-FF-
- `coast.cx:1` `coast.cx`: not numbered SS-FF-
- `farm.cx:1` `farm.cx`: not numbered SS-FF-
- `hall.cx:1` `hall.cx`: not numbered SS-FF-
- `under.cx:1` `under.cx`: not numbered SS-FF-
