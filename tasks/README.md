# Tasks

The improvement loop of the game. Synth asked for it in 6712:

> /goal continue on updated versions 3,4,5,6 and improvement loop
> recursive; with change list and identify problem, or area for
> improvement, create task folder; execute, etc

Each round goes: review the newest version (play it with the browser test
driver, read the code, measure the frame rate), file a task for every
problem or area for improvement found, then execute the open tasks in the
newest version folder. Saved versions (v1, v2, v3, ...) are never edited
again once the next one is copied; fixes go into the newest folder.

## One file per task

`NNNN-short-name.md`, a four digit number that is never reused, even when
a task is dropped. Each file holds:

- **Status**: open, in progress, done, or needs Synth (a design question
  only Synth answers; the game carries a placeholder until then).
- **Version**: the version the task belongs to.
- **Kind**: bug, improvement, feature, or design question.
- **Problem or area**: what is wrong or missing, with evidence: a test, a
  frame, a measurement, a message number.
- **Plan**: what to change.
- **Result**: when done, what changed, the commit, and the test that
  proves it.

## Change list

`CHANGELOG.md` has one dated line per completed task or version step,
newest first. Each version folder also keeps its own `CHANGES.md`.

## From 00077 on: one folder per issue

Synth, 2026-12-16: "create one task folder per issue", folders named
`NNNNN-name/` with five digits, a code comment over each thing a task
covers, and "delete tasks when done". New tasks are folders
`NNNNN-<name>/README.md`; rule violations are one folder per rule and
system, made by `scripts/tasks-from-scan.sh`, and listed with counts in
`INDEX.md`. A fix deletes its folder and its `// task` comments in the
same commit and adds a line here to `CHANGELOG.md`. See `AGENTS.md` and
`docs/rules/RULES.md` (R17). The four digit files above stay as they are.
