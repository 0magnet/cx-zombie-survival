# 00110 R03: files named survival.<system>[.<object>].<Name>.cx, system npc

- Status: open
- Version: v8
- Kind: refactor (Synth rules 2026-12-16)
- Rule: R03, files named survival.<system>[.<object>].<Name>.cx. See docs/rules/RULES.md.
- Plan step: 6 of docs/rules/REFACTOR-PLAN.md
- Found by: `scripts/scan.sh v8 R03`
- Count: 3 (line numbers count without the `// task` comments)

## Fix

Move the declarations of the file to survival.<system>[.<object>].<Name>.cx files and delete the old file. Delete this folder and the `// task 00110` comments in the commit that fixes the last line below, and update tasks/INDEX.md.

## Violations

- `protest.cx:1` `protest.cx`: not project.system[.object].Name.cx
- `survivor.cx:1` `survivor.cx`: not project.system[.object].Name.cx
- `zombie.cx:1` `zombie.cx`: not project.system[.object].Name.cx
