# 00210 R14: inline functions with one or two uses, system render

- Status: open
- Version: v8
- Kind: refactor (Synth rules 2026-12-16)
- Rule: R14, inline functions with one or two uses. See docs/rules/RULES.md.
- Plan step: 2 of docs/rules/REFACTOR-PLAN.md
- Found by: `scripts/scan.sh v8 R14`
- Count: 14 (line numbers count without the `// task` comments)

## Fix

Write the function into its callers and delete it. Delete this folder and the `// task 00210` comments in the commit that fixes the last line below, and update tasks/INDEX.md.

## Violations

- `render.cx:435` `shaderCompile`: 2 use(s), inline
- `render.cx:472` `meshBytes`: 1 use(s), inline
- `render.cx:594` `lightLocationsFind`: 1 use(s), inline
- `render.cx:605` `lightsPick`: 1 use(s), inline
- `render.cx:712` `meshUpload`: 1 use(s), inline
- `render.cx:761` `viewSpaceBegin`: 1 use(s), inline
- `render.cx:790` `captureBegin`: 2 use(s), inline
- `render.cx:798` `captureObjectSet`: 2 use(s), inline
- `render.cx:833` `capturePart`: 1 use(s), inline
- `render.cx:872` `captureEnd`: 1 use(s), inline
- `render.cx:925` `colorPack`: 1 use(s), inline
- `signs.cx:58` `signGlyph`: 1 use(s), inline
- `view.cx:53` `stompKneeRaise`: 2 use(s), inline
- `view.cx:59` `viewPointShown`: 1 use(s), inline
