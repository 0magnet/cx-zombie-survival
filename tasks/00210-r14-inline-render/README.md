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

- `render.cx:434` `shaderCompile`: 2 use(s), inline
- `render.cx:471` `meshBytes`: 1 use(s), inline
- `render.cx:593` `lightLocationsFind`: 1 use(s), inline
- `render.cx:604` `lightsPick`: 1 use(s), inline
- `render.cx:711` `meshUpload`: 1 use(s), inline
- `render.cx:760` `viewSpaceBegin`: 1 use(s), inline
- `render.cx:789` `captureBegin`: 2 use(s), inline
- `render.cx:797` `captureObjectSet`: 2 use(s), inline
- `render.cx:832` `capturePart`: 1 use(s), inline
- `render.cx:871` `captureEnd`: 1 use(s), inline
- `render.cx:924` `colorPack`: 1 use(s), inline
- `signs.cx:58` `signGlyph`: 1 use(s), inline
- `view.cx:53` `stompKneeRaise`: 2 use(s), inline
- `view.cx:59` `viewPointShown`: 1 use(s), inline
