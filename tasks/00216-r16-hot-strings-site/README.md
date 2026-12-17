# 00216 R16: no string passing on the frame path, system site

- Status: open
- Version: v8
- Kind: refactor (Synth rules 2026-12-16)
- Rule: R16, no string passing on the frame path. See docs/rules/RULES.md.
- Plan step: 5 of docs/rules/REFACTOR-PLAN.md
- Found by: `scripts/scan.sh v8 R16`
- Count: 5 (line numbers count without the `// task` comments)

## Fix

Pass a table index instead of a str; format text only in SurvivalSayFon. Delete this folder and the `// task 00216` comments in the commit that fixes the last line below, and update tasks/INDEX.md.

## Violations

- `base.cx:366` `soldierSay`: str value formatted on the frame path
- `clues.cx:269` `foodSay`: str value formatted on the frame path
- `coast.cx:447` `coastUpdate`: str value formatted on the frame path
- `coast.cx:515` `storySay`: str value formatted on the frame path
- `coast.cx:521` `goalSet`: str value formatted on the frame path
