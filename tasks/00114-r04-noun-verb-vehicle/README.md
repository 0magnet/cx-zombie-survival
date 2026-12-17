# 00114 R04: a file holds nouns or verbs, never both, system vehicle

- Status: open
- Version: v8
- Kind: refactor (Synth rules 2026-12-16)
- Rule: R04, a file holds nouns or verbs, never both. See docs/rules/RULES.md.
- Plan step: 6 of docs/rules/REFACTOR-PLAN.md
- Found by: `scripts/scan.sh v8 R04`
- Count: 2 (line numbers count without the `// task` comments)

## Fix

Put the nouns (types, constants, globals) and the verbs (functions) of the file in separate files. Delete this folder and the `// task 00114` comments in the commit that fixes the last line below, and update tasks/INDEX.md.

## Violations

- `bus.cx:1` `bus.cx`: 8 nouns and 15 verbs in one file
- `glider.cx:1` `glider.cx`: 4 nouns and 5 verbs in one file
