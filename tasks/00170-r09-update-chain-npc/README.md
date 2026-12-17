# 00170 R09: update verbs called only from main, no update chaining, system npc

- Status: open
- Version: v8
- Kind: refactor (Synth rules 2026-12-16)
- Rule: R09, update verbs called only from main, no update chaining. See docs/rules/RULES.md.
- Plan step: 3 of docs/rules/REFACTOR-PLAN.md
- Found by: `scripts/scan.sh v8 R09`
- Count: 8 (line numbers count without the `// task` comments)

## Fix

Main calls the update verb directly, or the per object update is inlined into its system update. Delete this folder and the `// task 00170` comments in the commit that fixes the last line below, and update tasks/INDEX.md.

## Violations

- `protest.cx:42` `protestReset`: calls protestUpdate
- `survivor.cx:216` `survivorsUpdate`: calls girlBossUpdate
- `survivor.cx:216` `survivorsUpdate`: calls panickyUpdate
- `survivor.cx:216` `survivorsUpdate`: calls survivorPanUpdate
- `survivor.cx:278` `panickyUpdate`: calls survivorStep
- `survivor.cx:356` `survivorCharge`: calls survivorStep
- `survivor.cx:462` `girlBossUpdate`: calls survivorStep
- `zombie.cx:247` `zombiesUpdate`: calls zombieUpdate
