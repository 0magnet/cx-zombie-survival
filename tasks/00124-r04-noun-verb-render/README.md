# 00124 R04: a file holds nouns or verbs, never both, system render

- Status: open
- Version: v8
- Kind: refactor (Synth rules 2026-12-16)
- Rule: R04, a file holds nouns or verbs, never both. See docs/rules/RULES.md.
- Plan step: 6 of docs/rules/REFACTOR-PLAN.md
- Found by: `scripts/scan.sh v8 R04`
- Count: 3 (line numbers count without the `// task` comments)

## Fix

Put the nouns (types, constants, globals) and the verbs (functions) of the file in separate files. Delete this folder and the `// task 00124` comments in the commit that fixes the last line below, and update tasks/INDEX.md.

## Violations

- `render.cx:1` `render.cx`: 53 nouns and 29 verbs in one file
- `signs.cx:1` `signs.cx`: 10 nouns and 4 verbs in one file
- `view.cx:1` `view.cx`: 10 nouns and 11 verbs in one file
