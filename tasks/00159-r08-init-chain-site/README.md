# 00159 R08: init verbs called only from main, no init chaining, system site

- Status: open
- Version: v8
- Kind: refactor (Synth rules 2026-12-16)
- Rule: R08, init verbs called only from main, no init chaining. See docs/rules/RULES.md.
- Plan step: 3 of docs/rules/REFACTOR-PLAN.md
- Found by: `scripts/scan.sh v8 R08`
- Count: 6 (line numbers count without the `// task` comments)

## Fix

Main calls the init verb directly; the caller no longer chains it. Delete this folder and the `// task 00159` comments in the commit that fixes the last line below, and update tasks/INDEX.md.

## Violations

- `coast.cx:193` `coastBuild`: calls coveBuild
- `coast.cx:193` `coastBuild`: calls rigBuild
- `coast.cx:193` `coastBuild`: calls secretBaseBuild
- `under.cx:42` `underBuild`: calls farmBuild
- `under.cx:42` `underBuild`: calls invasionBuild
- `under.cx:42` `underBuild`: calls rallyBuild
