# 00120 R04: a file holds nouns or verbs, never both, system world

- Status: open
- Version: v8
- Kind: refactor (Synth rules 2026-12-16)
- Rule: R04, a file holds nouns or verbs, never both. See docs/rules/RULES.md.
- Plan step: 6 of docs/rules/REFACTOR-PLAN.md
- Found by: `scripts/scan.sh v8 R04`
- Count: 4 (line numbers count without the `// task` comments)

## Fix

Put the nouns (types, constants, globals) and the verbs (functions) of the file in separate files. Delete this folder and the `// task 00120` comments in the commit that fixes the last line below, and update tasks/INDEX.md.

## Violations

- `night.cx:1` `night.cx`: 11 nouns and 4 verbs in one file
- `outskirts.cx:1` `outskirts.cx`: 1 nouns and 10 verbs in one file
- `vertical.cx:1` `vertical.cx`: 19 nouns and 19 verbs in one file
- `world.cx:1` `world.cx`: 39 nouns and 23 verbs in one file
