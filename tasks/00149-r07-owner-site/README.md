# 00149 R07: each noun owned and written by one system, system site

- Status: open
- Version: v8
- Kind: refactor (Synth rules 2026-12-16)
- Rule: R07, each noun owned and written by one system. See docs/rules/RULES.md.
- Plan step: 6 of docs/rules/REFACTOR-PLAN.md
- Found by: `scripts/scan.sh v8 R07`
- Count: 6 (line numbers count without the `// task` comments)

## Fix

Only the owning system writes the noun; other systems call a Fon of the owner. Delete this folder and the `// task 00149` comments in the commit that fixes the last line below, and update tasks/INDEX.md.

## Violations

- `base.cx:51` `soldierCount`: written by systems site survival
- `clues.cx:28` `manholeWait`: written by systems site survival
- `coast.cx:147` `boat`: written by systems site invasion
- `farm.cx:35` `farm`: written by systems site survival invasion
- `farm.cx:36` `farmTankHp`: written by systems site invasion
- `under.cx:24` `generator`: written by systems combat survival invasion site
