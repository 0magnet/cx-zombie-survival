# 00218 R16: no string passing on the frame path, system npc

- Status: open
- Version: v8
- Kind: refactor (Synth rules 2026-12-16)
- Rule: R16, no string passing on the frame path. See docs/rules/RULES.md.
- Plan step: 5 of docs/rules/REFACTOR-PLAN.md
- Found by: `scripts/scan.sh v8 R16`
- Count: 3 (line numbers count without the `// task` comments)

## Fix

Pass a table index instead of a str; format text only in SurvivalSayFon. Delete this folder and the `// task 00218` comments in the commit that fixes the last line below, and update tasks/INDEX.md.

## Violations

- `survivor.cx:178` `survivorsOrder`: str value formatted on the frame path
- `survivor.cx:92` `survivorSay`: str parameter on the frame path
- `survivor.cx:92` `survivorSay`: str value formatted on the frame path
