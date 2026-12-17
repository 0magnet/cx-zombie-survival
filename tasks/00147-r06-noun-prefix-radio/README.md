# 00147 R06: nouns named <System>[<Object>]<Noun>, system radio

- Status: open
- Version: v8
- Kind: refactor (Synth rules 2026-12-16)
- Rule: R06, nouns named <System>[<Object>]<Noun>. See docs/rules/RULES.md.
- Plan step: 6 of docs/rules/REFACTOR-PLAN.md
- Found by: `scripts/scan.sh v8 R06`
- Count: 1 (line numbers count without the `// task` comments)

## Fix

Rename each noun to <System>[<Object>]<Noun> with its owning system, and move it to that system's package. Delete this folder and the `// task 00147` comments in the commit that fixes the last line below, and update tasks/INDEX.md.

## Violations

- `radio.cx:19` `radio`: var lacks system prefix Radio
