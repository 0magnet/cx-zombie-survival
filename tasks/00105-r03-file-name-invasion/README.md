# 00105 R03: files named survival.<system>[.<object>].<Name>.cx, system invasion

- Status: open
- Version: v8
- Kind: refactor (Synth rules 2026-12-16)
- Rule: R03, files named survival.<system>[.<object>].<Name>.cx. See docs/rules/RULES.md.
- Plan step: 6 of docs/rules/REFACTOR-PLAN.md
- Found by: `scripts/scan.sh v8 R03`
- Count: 2 (line numbers count without the `// task` comments)

## Fix

Move the declarations of the file to survival.<system>[.<object>].<Name>.cx files and delete the old file. Delete this folder and the `// task 00105` comments in the commit that fixes the last line below, and update tasks/INDEX.md.

## Violations

- `invasion.cx:1` `invasion.cx`: not project.system[.object].Name.cx
- `rally.cx:1` `rally.cx`: not project.system[.object].Name.cx
