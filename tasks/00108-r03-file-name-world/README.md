# 00108 R03: files named survival.<system>[.<object>].<Name>.cx, system world

- Status: open
- Version: v8
- Kind: refactor (Synth rules 2026-12-16)
- Rule: R03, files named survival.<system>[.<object>].<Name>.cx. See docs/rules/RULES.md.
- Plan step: 6 of docs/rules/REFACTOR-PLAN.md
- Found by: `scripts/scan.sh v8 R03`
- Count: 4 (line numbers count without the `// task` comments)

## Fix

Move the declarations of the file to survival.<system>[.<object>].<Name>.cx files and delete the old file. Delete this folder and the `// task 00108` comments in the commit that fixes the last line below, and update tasks/INDEX.md.

## Violations

- `night.cx:1` `night.cx`: not project.system[.object].Name.cx
- `outskirts.cx:1` `outskirts.cx`: not project.system[.object].Name.cx
- `vertical.cx:1` `vertical.cx`: not project.system[.object].Name.cx
- `world.cx:1` `world.cx`: not project.system[.object].Name.cx
