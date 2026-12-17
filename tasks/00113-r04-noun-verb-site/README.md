# 00113 R04: a file holds nouns or verbs, never both, system site

- Status: open
- Version: v8
- Kind: refactor (Synth rules 2026-12-16)
- Rule: R04, a file holds nouns or verbs, never both. See docs/rules/RULES.md.
- Plan step: 6 of docs/rules/REFACTOR-PLAN.md
- Found by: `scripts/scan.sh v8 R04`
- Count: 6 (line numbers count without the `// task` comments)

## Fix

Put the nouns (types, constants, globals) and the verbs (functions) of the file in separate files. Delete this folder and the `// task 00113` comments in the commit that fixes the last line below, and update tasks/INDEX.md.

## Violations

- `base.cx:1` `base.cx`: 33 nouns and 23 verbs in one file
- `clues.cx:1` `clues.cx`: 29 nouns and 13 verbs in one file
- `coast.cx:1` `coast.cx`: 74 nouns and 32 verbs in one file
- `farm.cx:1` `farm.cx`: 19 nouns and 13 verbs in one file
- `hall.cx:1` `hall.cx`: 15 nouns and 8 verbs in one file
- `under.cx:1` `under.cx`: 9 nouns and 8 verbs in one file
