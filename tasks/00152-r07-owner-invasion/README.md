# 00152 R07: each noun owned and written by one system, system invasion

- Status: open
- Version: v8
- Kind: refactor (Synth rules 2026-12-16)
- Rule: R07, each noun owned and written by one system. See docs/rules/RULES.md.
- Plan step: 6 of docs/rules/REFACTOR-PLAN.md
- Found by: `scripts/scan.sh v8 R07`
- Count: 4 (line numbers count without the `// task` comments)

## Fix

Only the owning system writes the noun; other systems call a Fon of the owner. Delete this folder and the `// task 00152` comments in the commit that fixes the last line below, and update tasks/INDEX.md.

## Violations

- `invasion.cx:126` `invasion`: written by systems invasion survival
- `invasion.cx:127` `troopers`: written by systems site invasion survival
- `invasion.cx:128` `moles`: written by systems invasion survival
- `invasion.cx:129` `zeppelins`: written by systems site invasion survival
