# 00246 R18: files numbered SS-FF in import and dependency order, no import or call cycles, system render

- Status: open
- Version: v8
- Kind: refactor (Synth rules 2026-12-16)
- Rule: R18, files numbered SS-FF in import and dependency order, no import or call cycles. See docs/rules/RULES.md.
- Plan step: 6 of docs/rules/REFACTOR-PLAN.md
- Found by: `scripts/scan.sh v8 R18`
- Count: 3 (line numbers count without the `// task` comments)

## Fix

Number the files SS-FF in import and dependency order; break each call cycle (a lower system writes a request to its own outbox pool, the higher one reads it in its update). Delete this folder and the `// task 00246` comments in the commit that fixes the last line below, and update tasks/INDEX.md.

## Violations

- `render.cx:1` `render.cx`: not numbered SS-FF-
- `signs.cx:1` `signs.cx`: not numbered SS-FF-
- `view.cx:1` `view.cx`: not numbered SS-FF-
