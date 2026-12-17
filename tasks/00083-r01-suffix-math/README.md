# 00083 R01: Fof and Fon suffix on every function and its file, system math

- Status: open
- Version: v8
- Kind: refactor (Synth rules 2026-12-16)
- Rule: R01, Fof and Fon suffix on every function and its file. See docs/rules/RULES.md.
- Plan step: 6 of docs/rules/REFACTOR-PLAN.md
- Found by: `scripts/scan.sh v8 R01`
- Count: 13 (line numbers count without the `// task` comments)

## Fix

Rename each function with the suffix the scan asks for (Fon writes state, draws, prints or calls a Fon; Fof does none of these). Delete this folder and the `// task 00083` comments in the commit that fixes the last line below, and update tasks/INDEX.md.

## Violations

- `math.cx:101` `boolF`: no suffix, wants Fof
- `math.cx:109` `fractOf`: no suffix, wants Fof
- `math.cx:10` `random01`: no suffix, wants Fon
- `math.cx:16` `randomBetween`: no suffix, wants Fon
- `math.cx:20` `clampF`: no suffix, wants Fof
- `math.cx:30` `mixF`: no suffix, wants Fof
- `math.cx:35` `easeF`: no suffix, wants Fof
- `math.cx:40` `angleWrap`: no suffix, wants Fof
- `math.cx:52` `arcTangentUnit`: no suffix, wants Fof
- `math.cx:57` `angleOfVector`: no suffix, wants Fof
- `math.cx:80` `yawToward`: no suffix, wants Fof
- `math.cx:84` `lengthXZ`: no suffix, wants Fof
- `math.cx:89` `turnToward`: no suffix, wants Fof
