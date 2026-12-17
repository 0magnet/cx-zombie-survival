Tasks

The improvement loop of the game. Synth asked for it in 6712:

    /goal continue on updated versions 3,4,5,6 and improvement loop
    recursive; with change list and identify problem, or area for
    improvement, create task folder; execute, etc

Each round goes: review the newest version (play it with the browser test
driver, read the code, measure the frame rate), file a task for every
problem or area for improvement found, then execute the open tasks in the
newest version folder. Saved versions (v1, v2, v3, ...) are never edited
again once the next one is copied; fixes go into the newest folder.

One folder per task

Every task is a folder yymmdd-NNNNN-name holding task.txt (Synth 6888).
yymmdd is the day the task was filed, in UTC. NNNNN is a five digit
number that is never reused, even when a task is dropped; tasks 00001 to
00076 were four digit files before 6888 and keep their numbers. name is
lowercase words joined by dashes. Task files are plain text, never
markdown. A task.txt holds:

- Status: open, in progress, done, or needs Synth (a design question
  only Synth answers; the game carries a placeholder until then).
- Version: the version the task belongs to.
- Kind: bug, improvement, feature, design question or refactor.
- Problem or area: what is wrong or missing, with evidence: a test, a
  frame, a measurement, a message number.
- Plan: what to change.
- Result: when done, what changed, the commit, and the test that
  proves it.

Rule violations are one folder per rule and system,
yymmdd-NNNNN-rNN-rule-system, made by scripts/tasks-from-scan.sh and
listed with counts in INDEX.txt. The code a task covers carries a
comment, // task NNNNN RNN for a rule task or // task NNNNN: what for
any other. When a task is done, its folder and its comments go in the
commit with the fix (Synth, 2026-12-16: "delete tasks when done"), and
CHANGELOG.txt gets a line. The done tasks 00001 to 00076 stay as the
record of v1 to v7. scripts/scan-tasks.sh checks the layout (R21).

Change list

CHANGELOG.txt has one dated line per completed task or version step,
newest first. Each version folder also keeps its own CHANGES.md.
