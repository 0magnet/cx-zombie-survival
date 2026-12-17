# 00101 R03: files named survival.<system>[.<object>].<Name>.cx, system site

- Status: open
- Version: v8
- Kind: refactor (Synth rules 2026-12-16)
- Rule: R03, files named survival.<system>[.<object>].<Name>.cx. See docs/rules/RULES.md.
- Plan step: 6 of docs/rules/REFACTOR-PLAN.md
- Found by: `scripts/scan.sh v8 R03`
- Count: 6 (line numbers count without the `// task` comments)

## Fix

Move the declarations of the file to survival.<system>[.<object>].<Name>.cx files and delete the old file. Delete this folder and the `// task 00101` comments in the commit that fixes the last line below, and update tasks/INDEX.md.

## Violations

- `base.cx:1` `base.cx`: not project.system[.object].Name.cx
- `clues.cx:1` `clues.cx`: not project.system[.object].Name.cx
- `coast.cx:1` `coast.cx`: not project.system[.object].Name.cx
- `farm.cx:1` `farm.cx`: not project.system[.object].Name.cx
- `hall.cx:1` `hall.cx`: not project.system[.object].Name.cx
- `under.cx:1` `under.cx`: not project.system[.object].Name.cx
