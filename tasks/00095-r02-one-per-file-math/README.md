# 00095 R02: one function, type, enum or constant group per file, system math

- Status: open
- Version: v8
- Kind: refactor (Synth rules 2026-12-16)
- Rule: R02, one function, type, enum or constant group per file. See docs/rules/RULES.md.
- Plan step: 6 of docs/rules/REFACTOR-PLAN.md
- Found by: `scripts/scan.sh v8 R02`
- Count: 15 (line numbers count without the `// task` comments)

## Fix

Split each declaration into its own file, named as in docs/rules/NAMING.md. Delete this folder and the `// task 00095` comments in the commit that fixes the last line below, and update tasks/INDEX.md.

## Violations

- `math.cx:101` `func boolF`: declaration 15 of 16 in the file
- `math.cx:109` `func fractOf`: declaration 16 of 16 in the file
- `math.cx:10` `func random01`: declaration 4 of 16 in the file
- `math.cx:16` `func randomBetween`: declaration 5 of 16 in the file
- `math.cx:20` `func clampF`: declaration 6 of 16 in the file
- `math.cx:30` `func mixF`: declaration 7 of 16 in the file
- `math.cx:35` `func easeF`: declaration 8 of 16 in the file
- `math.cx:40` `func angleWrap`: declaration 9 of 16 in the file
- `math.cx:4` `enum Two`: declaration 2 of 16 in the file
- `math.cx:52` `func arcTangentUnit`: declaration 10 of 16 in the file
- `math.cx:57` `func angleOfVector`: declaration 11 of 16 in the file
- `math.cx:80` `func yawToward`: declaration 12 of 16 in the file
- `math.cx:84` `func lengthXZ`: declaration 13 of 16 in the file
- `math.cx:89` `func turnToward`: declaration 14 of 16 in the file
- `math.cx:8` `var randomState`: declaration 3 of 16 in the file
