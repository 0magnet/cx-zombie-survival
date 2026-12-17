# 00099 R02: one function, type, enum or constant group per file, system radio

- Status: open
- Version: v8
- Kind: refactor (Synth rules 2026-12-16)
- Rule: R02, one function, type, enum or constant group per file. See docs/rules/RULES.md.
- Plan step: 6 of docs/rules/REFACTOR-PLAN.md
- Found by: `scripts/scan.sh v8 R02`
- Count: 6 (line numbers count without the `// task` comments)

## Fix

Split each declaration into its own file, named as in docs/rules/NAMING.md. Delete this folder and the `// task 00099` comments in the commit that fixes the last line below, and update tasks/INDEX.md.

## Violations

- `radio.cx:11` `type Radio`: declaration 3 of 7 in the file
- `radio.cx:19` `var radio`: declaration 4 of 7 in the file
- `radio.cx:21` `func radioReset`: declaration 5 of 7 in the file
- `radio.cx:28` `func radioSignal`: declaration 6 of 7 in the file
- `radio.cx:51` `func radioUpdate`: declaration 7 of 7 in the file
- `radio.cx:9` `enum RadioSurvivor`: declaration 2 of 7 in the file
