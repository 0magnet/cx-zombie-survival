# 00087 R01: Fof and Fon suffix on every function and its file, system radio

- Status: open
- Version: v8
- Kind: refactor (Synth rules 2026-12-16)
- Rule: R01, Fof and Fon suffix on every function and its file. See docs/rules/RULES.md.
- Plan step: 6 of docs/rules/REFACTOR-PLAN.md
- Found by: `scripts/scan.sh v8 R01`
- Count: 3 (line numbers count without the `// task` comments)

## Fix

Rename each function with the suffix the scan asks for (Fon writes state, draws, prints or calls a Fon; Fof does none of these). Delete this folder and the `// task 00087` comments in the commit that fixes the last line below, and update tasks/INDEX.md.

## Violations

- `radio.cx:21` `radioReset`: no suffix, wants Fon
- `radio.cx:28` `radioSignal`: no suffix, wants Fof
- `radio.cx:51` `radioUpdate`: no suffix, wants Fon
