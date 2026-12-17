# 00143 R06: nouns named <System>[<Object>]<Noun>, system math

- Status: open
- Version: v8
- Kind: refactor (Synth rules 2026-12-16)
- Rule: R06, nouns named <System>[<Object>]<Noun>. See docs/rules/RULES.md.
- Plan step: 6 of docs/rules/REFACTOR-PLAN.md
- Found by: `scripts/scan.sh v8 R06`
- Count: 3 (line numbers count without the `// task` comments)

## Fix

Rename each noun to <System>[<Object>]<Noun> with its owning system, and move it to that system's package. Delete this folder and the `// task 00143` comments in the commit that fixes the last line below, and update tasks/INDEX.md.

## Violations

- `math.cx:3` `Pi`: const lacks system prefix Math
- `math.cx:4` `TwoPi`: const lacks system prefix Math
- `math.cx:8` `randomState`: var lacks system prefix Math
