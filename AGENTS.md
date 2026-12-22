# AGENTS.md

Guidance for agents and people working on this repository.

## Versions

`game/` holds the source of the newest version and is the only folder to
work in. Each release is a tag, `v0.0.N` for version N, and the last
number always goes up by one. The Pages workflow puts `game/` of every
tag at `/vN/`, so every version stays playable. A tag is never moved or
deleted, and a released version is never edited. The README has the
release steps. `game/CHANGES.md` says what the version changes.

## Code rules (v8 on)

The designer set the code rules on 2026-12-16. Read them before changing code:

- `docs/rules/RULES.md`: the rules R01 to R17, with the designer's words.
- `docs/rules/NAMING.md`: file and identifier names, the systems and the
  nouns each owns, global and area data, and what CX allows.
- `docs/rules/CHECKLIST.md`: one line per rule with the scan that finds
  its violations.
- `docs/rules/REFACTOR-PLAN.md`: the order in which v8 is brought to the
  rules.

In short: one function, type or enum per file; files named
`survival.<system>[.<object>].<Name>.cx`; verbs end in `Fof` (modifies no
data) or `Fon` (modifies data); every name starts with its system; nouns
and verbs apart; every noun in a pool held by `SurvivalState`, whose one
instance main holds; global data apart from area data; init, update and
teardown called only from main, never chained; one and two use functions
inlined; no strings passed on the frame path; files numbered `SS-FF-` in
import and dependency order with no import or call cycles (R18).

## Tasks

- Every task is a folder `tasks/yymmdd-NNNNN-<name>/` holding a plain
  text `task.txt`: status, version, kind, the problem with its evidence
  or repro, the plan. `yymmdd` is the day it was filed (UTC), `NNNNN` a
  five digit number never reused, `<name>` lowercase words and dashes.
  No markdown and no loose files in `tasks/` (message 6888, R21). Rule
  violations are one folder per rule and system,
  `tasks/yymmdd-NNNNN-rNN-<rule>-<system>/`.
- `scripts/scan.sh game` runs the rule scans. `scripts/tasks-from-scan.sh
  game` makes a folder for each new rule and system it finds, puts a
  `// task NNNNN RNN` comment above each violating declaration, and
  rewrites `tasks/INDEX.txt`. Run it again whenever code changes.
- Other issues (bugs, features) get a folder by hand, dated and numbered
  the same way, and a comment `// task NNNNN: what` above the code
  concerned.
- Add a task as soon as a problem is found, during a scan, a review or a
  refactor step.
- When a task is done, delete its folder (`git rm -r`) and its code
  comments in the commit with the fix, add a line to
  `tasks/CHANGELOG.txt`, and rewrite the index. Git history keeps the
  record. The done tasks 00001 to 00076 stay as the record of v1 to v7.
- `scripts/scan-tasks.sh` checks the layout; `scripts/sweep.sh` runs it.

## Testing

Tests are integration and functional only (R19): each folder of `game/tests/`
opens the real game, plays it and checks the screen and the `@ev` lines.
Unit tests are banned; `scripts/scan.sh game R19` fails on one.

`game/tests/` holds a browser test per scene for `browsertest` of the CX
playground (skycoin-cx-playground/browsertest). Run it with the
repository as the site:

    browsertest -site . -tests game/tests -run 'bus,pistol'

Every change runs the tests it touches. Before every push to main the
quality run passes: the full suite, `scripts/sweep.sh game` (R20, all rule
scans, a task folder per new violation), the frame rate of scenes 60 and
75 against v7, and screenshots of what changed. Every push to main goes
live at `/game/` on the pages site, so work in progress stays on a branch
and main is fast-forwarded only after a passing quality run. Frame rate:
`?fps` on the scenes, median of several runs.

From v8 on, `game.js` loads the sources that `files.txt` lists and hands
cx their folder (one argument, so hundreds of files fit under the argv
cap of `wasm_exec.js`). After adding, removing or renaming a source file,
run `ls *.cx > files.txt` in `game/`. `?files=a.cx,b.cx` runs
only the files named.

## Commits

Direct to main, no pull requests. The subject is `vN: summary` or
`tasks: summary`. No tool attribution lines.
