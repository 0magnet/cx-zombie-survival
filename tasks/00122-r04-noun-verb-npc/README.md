# 00122 R04: a file holds nouns or verbs, never both, system npc

- Status: open
- Version: v8
- Kind: refactor (Synth rules 2026-12-16)
- Rule: R04, a file holds nouns or verbs, never both. See docs/rules/RULES.md.
- Plan step: 6 of docs/rules/REFACTOR-PLAN.md
- Found by: `scripts/scan.sh v8 R04`
- Count: 3 (line numbers count without the `// task` comments)

## Fix

Put the nouns (types, constants, globals) and the verbs (functions) of the file in separate files. Delete this folder and the `// task 00122` comments in the commit that fixes the last line below, and update tasks/INDEX.md.

## Violations

- `protest.cx:1` `protest.cx`: 8 nouns and 5 verbs in one file
- `survivor.cx:1` `survivor.cx`: 24 nouns and 30 verbs in one file
- `zombie.cx:1` `zombie.cx`: 20 nouns and 29 verbs in one file
