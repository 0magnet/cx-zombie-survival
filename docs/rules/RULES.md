# Code rules

The designer set these rules on 2026-12-16 for the game's code from v8 on. Each
rule quotes his words, then says how it applies in CX. `NAMING.md` has
the naming scheme and the systems, `CHECKLIST.md` the scan for each rule,
and `REFACTOR-PLAN.md` the order in which v8 is brought to the rules.

The designer's message, as sent:

> add VerbFof, VerbFon post fix to files with functions; one function per
> file; and split out; each file can contain only one function, object,
> enum, etc
> and Fof are functions that modify no data; function of. Fon are
> functions that modify data
> then sort achitecture to project / project.system /
> project.system.object
> and seperate strictly the NOUNS and the VERBS. Nouns are data. VERBs
> are operations on data.
> Verbs are project level, system leve or object level and so
> ObjectVerbFof <-- etc [scope]VerbFof etc as postfix then go
> And each thing needs system, system.project, prefix etc. lexigraphical,
> java style prefixing; make refactoring plan; and incremental
> refactoring plan and send and /goal execute
> and each NOUN can only belong to one system (etc npc/enemy system etc);
> single owning system;
> push all init calls to main system level. push all update calls to main
> system level
> Add guidelines: no init chaining, no update call chaining
> find all violations with progressive scans and comment, then fix
> document rules. make a rule check list
> All nouns need manager /pool to hold the instance; no new; no state
> outside of pool. And all pools/managers held by a state class. state
> class instance held by main
> Flatten/inline single use functions or functions with 2 uses;
> standardize on java type lexigraphic verbose prefix naming; with clear
> names
> string passing in functions in main/hot loop is banned

and later the same day:

> Seperate out global data (singleton, shared between all words) And
> instance data (Specific to a single map, area, etc loaded/unloaded,
> etc) and ensure instances have managers and owners encapilated in a
> state class, etc for clean save/load and init/teardown. no init
> chaining or teardown chaining; do from main level system, etc

> create one task folder per issue

> update agent.md and add more tasks as they are found and put comment
> over things in code referencing the task

> delete tasks when done

> name all files NN-NN, where the first NN is the system number and the
> second NN is the file within the system. System number is import
> order. File NN is in order within the system. Cycles banned, between
> systems/modules and within systems.

## R01 Fof and Fon suffix

"add VerbFof, VerbFon post fix to files with functions ... Fof are
functions that modify no data; function of. Fon are functions that modify
data".

Every function name and its file name end in `Fof` or `Fon`. A function
is Fon when it writes any field of the state, draws (calls `gl.`), prints
to the page (`printf`, the `@` line protocol) or calls a Fon. Everything
else is Fof. `main` keeps its name, as CX requires it.

## R02 One thing per file

"one function per file; and split out; each file can contain only one
function, object, enum, etc".

A file holds exactly one function or one struct type. A pool type is its
own file. Constants are the exception (message 6919, 2026-12-17): the
global constants of a system live together in its one
`GlobalSettings<System>` file, sorted by category, an enum sorted by
value. No file holds a single constant. A constant read by one function
is a local of that function, not a global. See `LOCALITY.md`.

## R03 Project, system, object layout

"sort achitecture to project / project.system / project.system.object".

The project is `survival`. File names are `survival.<Name>.cx` for the
project level, `survival.<system>.<Name>.cx` for a system and
`survival.<system>.<object>.<Name>.cx` for an object, so a plain sort of
the folder groups them, with the `SS-FF-` prefix of R18 in front. CX
allows dots in file names but not in package
names, so the system is a CX package named `<system>` (see `NAMING.md`).

## R04 Nouns and verbs apart

"seperate strictly the NOUNS and the VERBS. Nouns are data. VERBs are
operations on data."

A file holds a noun (type, enum, constant group) or a verb (function),
never both. No methods on types. A noun file has no code and a verb file
declares no data of its own.

## R05 Verb scope prefix

"Verbs are project level, system leve or object level and so
ObjectVerbFof <-- etc [scope]VerbFof etc as postfix".

A verb is named `<System><Object><Verb>Fof|Fon` at object level,
`<System><Verb>Fof|Fon` at system level and `Survival<Verb>Fof|Fon` at
project level.

## R06 Prefix on every name

"each thing needs system, system.project, prefix etc. lexigraphical,
java style prefixing ... standardize on java type lexigraphic verbose
prefix naming; with clear names".

Every noun is named the same way, general to specific:
`NpcZombie`, `NpcZombiePool`, `NpcZombieStateChase`. Related names then
share a prefix and sort together.

## R07 One owning system per noun

"each NOUN can only belong to one system (etc npc/enemy system etc);
single owning system".

Each noun is declared in one system, and only that system's Fon verbs
write it. Another system reads it through a Fof or asks the owner to
change it through the owner's Fon.

The state is one noun with many fields, so R07 holds field by field:
`scripts/scan.sh game R07` reports a field of `survivalState` that
functions of two systems write. A system above the owner calls the
owner's verb. A system below it pushes a request to the outbox, and the
request runner in main calls the owner's verb (step 6d).

## R08 Init only from main, no init chaining

"push all init calls to main system level ... no init chaining".

Only `main` (the project level) calls an init verb (`Init`, `Setup`,
`Build`, `Bake`, `Prepare`, `Load`, `Reset`). An init verb does its own
system's work and calls no other init verb.

## R09 Update only from main, no update chaining

"push all update calls to main system level ... no update call
chaining".

Only the frame loop in `main` calls an update verb (`Update`, `Step`). A
system's update loops over its own pool inline and calls no other update
verb, including a per-object update of its own system.

## R10 Teardown only from main, no teardown chaining

"no init chaining or teardown chaining; do from main level system".

Every system that inits area data has a teardown verb (`Unload`,
`Teardown`) and only `main` calls it. A `Reset` that both clears and
fills is split into an unload and a load.

## R11 Every noun in a pool

"All nouns need manager /pool to hold the instance; no new; no state
outside of pool."

Every instance of a noun lives in a slot of a fixed size pool
(`items [N]<Noun>` and `count i32`). Spawning takes a free slot and
killing frees it. No global outside the state, no local variable of a
noun type ("no new"), no `append` growth of a noun slice.

## R12 One state class, held by main

"all pools/managers held by a state class. state class instance held by
main".

The type `SurvivalState` holds every pool and singleton, and its one
instance is `survivalState`. Both are declared in the lowest system,
00 `state` (see R18 for why not in `main`). Main owns the instance: only
main initializes, loads, unloads, saves and tears it down, through the
systems' main level verbs. Systems reach it with
`global state.survivalState`, which CX makes every function declare, so
the global statement lists exactly what a verb touches.

## R13 Global data apart from instance data

"Seperate out global data (singleton, shared between all words) And
instance data (Specific to a single map, area, etc loaded/unloaded, etc)
and ensure instances have managers and owners encapilated in a state
class, etc for clean save/load and init/teardown."

`SurvivalState` has two parts. `SurvivalStateGlobal` holds what is
shared by every area: settings, input, renderer and baked models, the
random state, the player, the radio, the inventory and the text tables.
`SurvivalStateArea` holds what one area loads and unloads: the world
geometry and every pool of people, vehicles, pickups and sites. Each
system that owns area fields has `AreaUnloadFon`, each system that owns
saved fields has `StateLoadFon`, and the state
has `SurvivalStateSaveFon` and `SurvivalStateLoadFon`. Main calls them
all (R08, R10).

## R14 Inline functions with one or two uses

"Flatten/inline single use functions or functions with 2 uses".

A function called from one or two places is written into its callers.
The main level entry verbs (init, load, update, draw, unload, teardown,
R08 to R10) are not inlined into `main`, because each of them is called
once by design and inlining them all would put the whole game in one
function.

A verb that another system calls stays a function even with one use: it
is the owner's verb that R07 asks for, and inlining it would put the
write back in the caller's system.

Exceptions (message 6987, 2026-12-18, his default as he did not answer):
a call costs about 10 us in the browser cx, and more when the callee has
a big frame, because every call sets up the whole frame. So a cold branch
of a function that runs many times a frame stays a function of its own,
and the hot function keeps a small frame. `scripts/r14-exceptions.txt`
lists each one and why, and the scan skips them. Inlining code that runs
on every call stays the rule, as it saves the call.

## R15 Clear verbose names

"standardize on java type lexigraphic verbose prefix naming; with clear
names".

Whole words, no abbreviations but the usual ones (`X`, `Y`, `Z` and `R`,
`G`, `B` for axes and colors, `Fof`, `Fon`). No one letter tails like
`roundI` or `mixF`, no `Tmp`, `Data`, `Info`, `Util` or `Misc`.

## R16 No strings on the frame path

"string passing in functions in main/hot loop is banned".

A function reached from the frame loop takes and returns no `str` and
formats no `str` value. Text the game shows is kept in tables in the
global state and sent by a Say request, which `SurvivalRequestsRunFon`
runs; it is the only place that formats a table text with
`%s`. The `@hud` and `@ev` lines carry numbers only.

## R17 Rule work goes through tasks

"find all violations with progressive scans and comment, then fix ...
create one task folder per issue ... put comment over things in code
referencing the task ... delete tasks when done".

`scripts/scan.sh <dir>` runs the scans. Each issue, one rule in one
system, is a folder `tasks/yymmdd-NNNNN-rNN-<rule>-<system>/` with a
`task.txt` (R21).
The code it covers carries a one line comment above each declaration,
`// task NNNNN R01 Fon, NNNNN R02`, naming its tasks. A fix deletes the
task folder and its comments in the same commit and updates
`tasks/INDEX.txt`. New violations found later get new folders.

## R18 Numbered files, import order, no cycles

Requested: "name all files NN-NN, where the first NN is the system number and
the second NN is the file within the system. System number is import
order. File NN is in order within the system. Cycles banned, between
systems/modules and within systems."

- Every file name starts with `SS-FF-`:
  `09-14-survival.npc.zombie.ZombiesUpdateFon.cx`. `SS` is the system
  number, `FF` the file's place in its system. `FF` has three digits
  in a system of more than 99 files (site and invasion in v8).
- A system imports only systems with a lower number, so the numbers are
  the import order and the systems form no cycle.
- Inside a system a file uses only files with a lower `FF`: types before
  the verbs that use them, a verb after every verb it calls. So no
  function calls itself or a later one, and there is no recursion.
- When a lower system needs something done by a higher one, it does not
  call it. It writes a request into a pool it owns (an outbox), and the
  higher system reads that pool in its own update, called from main.

The state goes in system 00 `state`, with every noun of the game, not in
`main`. Main imports every system, so a state held in `main` and reached
as `main.survivalState` is a cycle (main imports npc, npc imports main).
In system 00 every system imports it and it imports nothing. A noun still
belongs to one system (R07): its name says which (`NpcZombie` belongs to
npc) and only that system's verbs write it. Reaching the state in another
package costs nothing measurable: 20000 updates of a 64 slot pool took
61 to 67 ms through a global of an imported package and 65 to 77 ms
through a global of the same package.

## R19 Integration and functional tests only, no unit tests

Request (6873): "Integration tests. Functional testing. Unit tests banned."

Every test is a play test in `game/tests/<name>/`: its `steps.txt` opens
the real game (`open /game/index.html?scene=...`), drives it with keys and
the mouse, and its `expect.txt` checks what the player sees (screenshots)
and the `@ev` lines the game prints. No test calls a single function on
its own: no `*_test.cx` or `test*.cx` source, no `test...` or `...Test`
function, no test folder that does not open the game. The scan
`scripts/scan.sh game R19` lists any, and `scripts/sweep.sh` fails on them.

## R20 The periodic sweep

Request (6873): "Periodic sweeps to enforce code structuring and
architecture rules."

`scripts/sweep.sh game` runs every scan of `CHECKLIST.md`, files a task
folder for each new violation (R17), and prints the count per rule. It
runs after every step and before every merge to main, as part of the
quality run: the full play test suite, the sweep, the frame rate of scenes
60 and 75 against v7, and screenshots of what changed. Main and the pages
site only get builds that passed the quality run; work in progress stays
on a branch.

## R21 Task folders

Request (6888): "all tasks need folder; and yymmdd-NNNNN- etc and rename,
and move the md to folders; and use .txt for tasks; not md as format".

- Every task is a folder `tasks/yymmdd-NNNNN-<name>/`. `yymmdd` is the
  day the task was filed, in UTC (for an old task, the day git first
  saw its file). `NNNNN` is five digits and never reused. `<name>` is
  lowercase words joined by dashes.
- The folder holds `task.txt`, plain text with no markdown. Nothing in
  `tasks/` is a `.md` file; the index and change list are `INDEX.txt`
  and `CHANGELOG.txt`.
- Code comments name a task by its number, `// task NNNNN`.

`scripts/scan-tasks.sh` fails on a task that is a file, a folder whose
name breaks the pattern, a folder without `task.txt`, a number used
twice, or a `.md` file in `tasks/`. `scripts/sweep.sh` runs it.

## R22 The CX runtime lives apart from the game sources

Request (6884): "standardize the wasm should go somewhere; and not in cx
folders/files".

- `cx.wasm` and the scripts that run it in the page (`wasm_exec.js`,
  `jsfs.js`, `fsbridge.js`, `proc.js`) live in `runtime/cx/<version>/`,
  one folder per build. `<version>` is the CX release or commit when it
  is known, else `sha1-` and the first ten hex digits of the sha1 of
  `cx.wasm`.
- A version folder holds only its `.cx` files, `files.txt`, its page
  (`index.html`, `game.js`), its `CHANGES.md` and its tests. The page
  loads the runtime by a relative path, `../runtime/cx/<version>/`.

`scripts/scan.sh game R22` reports a `.wasm` file or a runtime script in a
version folder, and `scripts/sweep.sh` fails on one.

## Where the rules conflict, and the choice made

- One function per file (R02) and inlining (R14) agree: inlining removes
  files. Inlining and main level calls (R08 to R10) do not: the entry
  verbs main calls once each are kept, see R14.
- Inlining (R14) and one owner per field (R07) also conflict: a verb
  called once from another system is kept, see R14. Step 6d added such
  verbs, many of them one line setters for the test scenes.
- No strings in the hot loop (R16) and the `printf` line protocol to the
  page: `printf` with a literal format and numbers is not string
  passing. Said lines go through a Say request by table and index,
  formatted only in `SurvivalRequestsRunFon`.
- No state outside a pool (R11) and CX's `global` statement: the state
  is the only global, owned by main and declared in system 00 (R12, R18). Passing a pointer to the state
  into every verb was measured and is about twice as slow in the CX VM
  (20000 updates of a 64 slot pool: 65 to 77 ms through the global,
  132 to 137 ms through a pointer parameter), so verbs use the global.
- Package names in CX cannot hold dots, so the system level is a
  package and the object level is a name prefix inside it (R03, R05).
- One thing per file (R02) and locality (message 6919): split one per
  file, constants became 241 files, 128 of them with one constant. A
  system's constants are now one `GlobalSettings<System>` file, and a
  constant with one reader is a local of that reader. CX has no `const`
  inside a function, so it is a `var`; where that function runs many
  times a frame the constant stays global (`MathTwoPi`), see
  `LOCALITY.md`.
- `Reset` is both init and teardown; R10 splits it.
