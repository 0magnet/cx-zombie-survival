# Rule checklist

One line per rule of `RULES.md`. Each scan prints one violation per
line, `rule  file:line  name  what is wrong`; no output means the rule
holds. Run all of them with `scripts/scan.sh game`, one with
`scripts/scan.sh game R01`. The scans are shell and awk over
`scripts/scan-inventory.sh`, which lists every top level declaration with
the globals it declares and writes, the functions it calls and a few
flags.

The scans are progressive: each step of `REFACTOR-PLAN.md` runs them all
and its own rules must reach zero before the step is done. Until the
files are split (plan step 6), the system of a declaration comes from a
table of v1 to v8 file names in `scan.sh`, which puts a whole file in
one system; after the split it comes from the file name.

- [ ] R01 Fof/Fon suffix right on every function: `scripts/scan.sh game R01`
  (Fon is computed: writes a global, draws, prints, takes a pointer, or
  calls a Fon)
- [ ] R02 one function, type, enum or constant group per file:
  `scripts/scan.sh game R02`
- [ ] R03 file named `survival.<system>[.<object>].<Name>.cx`:
  `scripts/scan.sh game R03`
- [ ] R04 no file holds both nouns and verbs, no methods:
  `scripts/scan.sh game R04` and `grep -n '^func (' game/*.cx`
- [ ] R05 every verb starts with its owning system: `scripts/scan.sh game R05`
- [ ] R06 every noun starts with its owning system: `scripts/scan.sh game R06`
- [ ] R07 each state field is written by one system only: `scripts/scan.sh game R07`
- [ ] R08 init verbs called only from main: `scripts/scan.sh game R08`
- [ ] R09 update verbs called only from main: `scripts/scan.sh game R09`
- [ ] R10 teardown verbs called only from main, and every area system has
  one: `scripts/scan.sh game R10` and
  `grep -L AreaUnloadFon` over the systems' files
- [ ] R11 no global but the state, no local noun instance:
  `scripts/scan.sh game R11` and `grep -n 'append(' game/*.cx`
- [ ] R12 `SurvivalState` exists and main holds `survivalState`:
  `scripts/scan.sh game R12`
- [ ] R13 every global is in `SurvivalStateGlobal` or `SurvivalStateArea`,
  area load and unload and state save and load exist:
  `scripts/scan.sh game R13`
- [ ] R14 no function with one or two call sites but the main level entry
  verbs: `scripts/scan.sh game R14`
- [ ] R15 no abbreviated or one word names: `scripts/scan.sh game R15`
  (catches one letter tails and banned words; a reviewer reads the rest)
- [ ] R16 no `str` parameter and no `%s` on the frame path but
  `SurvivalRequestsRunFon`: `scripts/scan.sh game R16`
- [ ] R17 every open violation has a task folder and a `// task` comment,
  and no folder is left for a fixed one: `ls tasks/ | grep -E '^[0-9]{6}-[0-9]{5}-'`
  against `tasks/INDEX.txt`, and
  `grep -c '// task [0-9]\{5\}' game/*.cx`
- [ ] Every step: the browser tests pass,
  `browsertest -site . -tests game/tests` from the playground, and the frame
  rate of scenes 0, 60 and 75 is within 5% of v7 (`?fps`)
- [ ] R18 files numbered `SS-FF-`, every import goes to a lower system,
  no function in a call cycle: `scripts/scan.sh game R18` (the order of
  calls between files inside a system is checked by the split step's
  build: a file only uses lower `FF`)
- [ ] R19 no unit tests, every test folder opens the game:
  `scripts/scan.sh game R19`
- [ ] R20 the sweep after every step and before every merge to main:
  `scripts/sweep.sh game` (files a task folder per new violation, fails on
  R19, R21, R22 and on a stale `files.txt`)
- [ ] R21 every task is a folder `yymmdd-NNNNN-name` with a plain text
  `task.txt`, no `.md` in `tasks/`: `scripts/scan-tasks.sh`
- [ ] R22 no `.wasm` or CX runtime script in a version folder, the page
  loads them from `runtime/cx/<version>/`: `scripts/scan.sh game R22`
- [ ] `files.txt` lists every source (`cd game && ls *.cx | diff - files.txt`)
