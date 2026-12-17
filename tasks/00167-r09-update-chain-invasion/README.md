# 00167 R09: update verbs called only from main, no update chaining, system invasion

- Status: open
- Version: v8
- Kind: refactor (Synth rules 2026-12-16)
- Rule: R09, update verbs called only from main, no update chaining. See docs/rules/RULES.md.
- Plan step: 3 of docs/rules/REFACTOR-PLAN.md
- Found by: `scripts/scan.sh v8 R09`
- Count: 8 (line numbers count without the `// task` comments)

## Fix

Main calls the update verb directly, or the per object update is inlined into its system update. Delete this folder and the `// task 00167` comments in the commit that fixes the last line below, and update tasks/INDEX.md.

## Violations

- `invasion.cx:236` `invasionUpdate`: calls bombsUpdate
- `invasion.cx:236` `invasionUpdate`: calls molesUpdate
- `invasion.cx:236` `invasionUpdate`: calls troopersUpdate
- `invasion.cx:236` `invasionUpdate`: calls zeppelinsUpdate
- `invasion.cx:595` `molesUpdate`: calls moleUpdate
- `rally.cx:486` `rallyBakeFinish`: calls rallyBakeStep
- `rally.cx:794` `rallyUpdate`: calls rallyBakeStep
- `rally.cx:794` `rallyUpdate`: calls rallyMarchersUpdate
