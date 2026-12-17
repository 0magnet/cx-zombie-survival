# 00131 R05: verbs named <System>[<Object>]<Verb>Fof|Fon, system math

- Status: open
- Version: v8
- Kind: refactor (Synth rules 2026-12-16)
- Rule: R05, verbs named <System>[<Object>]<Verb>Fof|Fon. See docs/rules/RULES.md.
- Plan step: 6 of docs/rules/REFACTOR-PLAN.md
- Found by: `scripts/scan.sh v8 R05`
- Count: 13 (line numbers count without the `// task` comments)

## Fix

Rename each verb to <System>[<Object>]<Verb>Fof|Fon with the owning system of docs/rules/NAMING.md, and move it to that system's package. Delete this folder and the `// task 00131` comments in the commit that fixes the last line below, and update tasks/INDEX.md.

## Violations

- `math.cx:101` `boolF`: verb lacks system prefix Math
- `math.cx:109` `fractOf`: verb lacks system prefix Math
- `math.cx:10` `random01`: verb lacks system prefix Math
- `math.cx:16` `randomBetween`: verb lacks system prefix Math
- `math.cx:20` `clampF`: verb lacks system prefix Math
- `math.cx:30` `mixF`: verb lacks system prefix Math
- `math.cx:35` `easeF`: verb lacks system prefix Math
- `math.cx:40` `angleWrap`: verb lacks system prefix Math
- `math.cx:52` `arcTangentUnit`: verb lacks system prefix Math
- `math.cx:57` `angleOfVector`: verb lacks system prefix Math
- `math.cx:80` `yawToward`: verb lacks system prefix Math
- `math.cx:84` `lengthXZ`: verb lacks system prefix Math
- `math.cx:89` `turnToward`: verb lacks system prefix Math
