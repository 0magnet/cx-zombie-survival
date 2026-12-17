# 00206 R14: inline functions with one or two uses, system world

- Status: open
- Version: v8
- Kind: refactor (Synth rules 2026-12-16)
- Rule: R14, inline functions with one or two uses. See docs/rules/RULES.md.
- Plan step: 2 of docs/rules/REFACTOR-PLAN.md
- Found by: `scripts/scan.sh v8 R14`
- Count: 15 (line numbers count without the `// task` comments)

## Fix

Write the function into its callers and delete it. Delete this folder and the `// task 00206` comments in the commit that fixes the last line below, and update tasks/INDEX.md.

## Violations

- `outskirts.cx:10` `gableAdd`: 2 use(s), inline
- `vertical.cx:155` `ladderFor`: 2 use(s), inline
- `vertical.cx:174` `ladderGrabTry`: 1 use(s), inline
- `vertical.cx:201` `ladderDownNear`: 1 use(s), inline
- `vertical.cx:212` `ladderDownStart`: 1 use(s), inline
- `vertical.cx:229` `ladderMove`: 1 use(s), inline
- `vertical.cx:280` `ledgeGrabTry`: 1 use(s), inline
- `vertical.cx:349` `hangMove`: 1 use(s), inline
- `vertical.cx:413` `solidUnder`: 1 use(s), inline
- `vertical.cx:431` `surfaceCheck`: 1 use(s), inline
- `vertical.cx:455` `zombieLadderClimb`: 1 use(s), inline
- `vertical.cx:472` `survivorLadderClimb`: 1 use(s), inline
- `vertical.cx:492` `survivorUpward`: 1 use(s), inline
- `world.cx:108` `parapetAdd`: 1 use(s), inline
- `world.cx:445` `rayBoxDistance`: 1 use(s), inline
