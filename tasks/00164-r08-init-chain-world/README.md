# 00164 R08: init verbs called only from main, no init chaining, system world

- Status: open
- Version: v8
- Kind: refactor (Synth rules 2026-12-16)
- Rule: R08, init verbs called only from main, no init chaining. See docs/rules/RULES.md.
- Plan step: 3 of docs/rules/REFACTOR-PLAN.md
- Found by: `scripts/scan.sh v8 R08`
- Count: 8 (line numbers count without the `// task` comments)

## Fix

Main calls the init verb directly; the caller no longer chains it. Delete this folder and the `// task 00164` comments in the commit that fixes the last line below, and update tasks/INDEX.md.

## Violations

- `world.cx:121` `cityBuild`: calls baseBuild
- `world.cx:121` `cityBuild`: calls cluesBuild
- `world.cx:121` `cityBuild`: calls coastBuild
- `world.cx:121` `cityBuild`: calls gridBuild
- `world.cx:121` `cityBuild`: calls nightBuild
- `world.cx:121` `cityBuild`: calls outskirtsBuild
- `world.cx:121` `cityBuild`: calls underBuild
- `world.cx:121` `cityBuild`: calls verticalBuild
