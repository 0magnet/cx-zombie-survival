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
