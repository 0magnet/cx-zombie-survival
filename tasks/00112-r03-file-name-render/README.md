# 00112 R03: files named survival.<system>[.<object>].<Name>.cx, system render

- Status: open
- Version: v8
- Kind: refactor (Synth rules 2026-12-16)
- Rule: R03, files named survival.<system>[.<object>].<Name>.cx. See docs/rules/RULES.md.
- Plan step: 6 of docs/rules/REFACTOR-PLAN.md
- Found by: `scripts/scan.sh v8 R03`
- Count: 3 (line numbers count without the `// task` comments)

## Fix

Move the declarations of the file to survival.<system>[.<object>].<Name>.cx files and delete the old file. Delete this folder and the `// task 00112` comments in the commit that fixes the last line below, and update tasks/INDEX.md.

## Violations

- `render.cx:1` `render.cx`: not project.system[.object].Name.cx
- `signs.cx:1` `signs.cx`: not project.system[.object].Name.cx
- `view.cx:1` `view.cx`: not project.system[.object].Name.cx
