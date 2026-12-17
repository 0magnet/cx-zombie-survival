# 00160 R08: init verbs called only from main, no init chaining, system survival

- Status: open
- Version: v8
- Kind: refactor (Synth rules 2026-12-16)
- Rule: R08, init verbs called only from main, no init chaining. See docs/rules/RULES.md.
- Plan step: 3 of docs/rules/REFACTOR-PLAN.md
- Found by: `scripts/scan.sh v8 R08`
- Count: 17 (line numbers count without the `// task` comments)

## Fix

Main calls the init verb directly; the caller no longer chains it. Delete this folder and the `// task 00160` comments in the commit that fixes the last line below, and update tasks/INDEX.md.

## Violations

- `main.cx:123` `worldReset`: calls busReset
- `main.cx:123` `worldReset`: calls cityBuild
- `main.cx:123` `worldReset`: calls cluesReset
- `main.cx:123` `worldReset`: calls coastReset
- `main.cx:123` `worldReset`: calls craftReset
- `main.cx:123` `worldReset`: calls farmReset
- `main.cx:123` `worldReset`: calls generatorReset
- `main.cx:123` `worldReset`: calls gliderReset
- `main.cx:123` `worldReset`: calls invasionReset
- `main.cx:123` `worldReset`: calls playerReset
- `main.cx:123` `worldReset`: calls protestReset
- `main.cx:123` `worldReset`: calls radioReset
- `main.cx:123` `worldReset`: calls rallyReset
- `main.cx:123` `worldReset`: calls soldiersReset
- `main.cx:123` `worldReset`: calls survivorsReset
- `main.cx:123` `worldReset`: calls worldMeshBuild
- `main.cx:253` `sceneSetup`: calls hallSceneSetup
