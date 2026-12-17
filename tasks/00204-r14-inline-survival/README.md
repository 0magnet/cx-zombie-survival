# 00204 R14: inline functions with one or two uses, system survival

- Status: open
- Version: v8
- Kind: refactor (Synth rules 2026-12-16)
- Rule: R14, inline functions with one or two uses. See docs/rules/RULES.md.
- Plan step: 2 of docs/rules/REFACTOR-PLAN.md
- Found by: `scripts/scan.sh v8 R14`
- Count: 5 (line numbers count without the `// task` comments)

## Fix

Write the function into its callers and delete it. Delete this folder and the `// task 00204` comments in the commit that fixes the last line below, and update tasks/INDEX.md.

## Violations

- `main.cx:1140` `sceneUpdateV5`: 1 use(s), inline
- `main.cx:450` `sceneSetupV4`: 1 use(s), inline
- `main.cx:726` `hudSendV4`: 1 use(s), inline
- `main.cx:930` `hudSendV5`: 1 use(s), inline
- `main.cx:938` `sceneSetupV5`: 1 use(s), inline
