# 00135 R05: verbs named <System>[<Object>]<Verb>Fof|Fon, system radio

- Status: open
- Version: v8
- Kind: refactor (Synth rules 2026-12-16)
- Rule: R05, verbs named <System>[<Object>]<Verb>Fof|Fon. See docs/rules/RULES.md.
- Plan step: 6 of docs/rules/REFACTOR-PLAN.md
- Found by: `scripts/scan.sh v8 R05`
- Count: 3 (line numbers count without the `// task` comments)

## Fix

Rename each verb to <System>[<Object>]<Verb>Fof|Fon with the owning system of docs/rules/NAMING.md, and move it to that system's package. Delete this folder and the `// task 00135` comments in the commit that fixes the last line below, and update tasks/INDEX.md.

## Violations

- `radio.cx:21` `radioReset`: verb lacks system prefix Radio
- `radio.cx:28` `radioSignal`: verb lacks system prefix Radio
- `radio.cx:51` `radioUpdate`: verb lacks system prefix Radio
