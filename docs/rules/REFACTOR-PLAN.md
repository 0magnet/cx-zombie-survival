# Refactor plan for v8

This plan and its paths are the record of how v8 was made. The files of v8
are now in `game/` of the tag `v0.0.8`.

v8 starts as a copy of v7 (468 functions, 26 types, 142 globals and 527
constants in 26 files, one package). Each step below is one or more
commits that each build and pass every test in `v8/tests`, and the frame
rate of scenes 0, 60 and 75 stays within 5% of v7. A step is done when
its rules scan to zero with `scripts/scan.sh v8 <rules>`; it then deletes
the task folders of those rules and their `// task` comments (R17).

The counts after each step are what the scans and a count of the
inlined functions give today; they are targets, and each step records
the real numbers in `v8/CHANGES.md`.

## Step 0 (done in phase 1): rules, scans, tasks

v8 copied from v7. `docs/rules/` written, `scripts/scan.sh` and
`scripts/scan-inventory.sh` added, one task folder per rule and system
under `tasks/`, a `// task` comment above each violating declaration in
v8. No code change; the tests run as in v7. 142 rule task folders
(00077 to 00218) and 5 bug task folders (00219 to 00223), listed in
`tasks/INDEX.txt`.

## Step 1: load the sources as a folder

`game.js` writes the sources to `/home/cx/src/` and passes that one
folder to cx, and reads the file list from `v8/files.txt`, made by
`ls *.cx`. This lifts the browser's 8 KB argv cap that stops at about
200 files (see `NAMING.md`). Test: all tests, plus the 501 file
experiment of phase 1. Counts unchanged.

## Step 1b: the designer's gameplay bugs

Fixed before the refactor, each with a new play test in `v8/tests`, so
the tests then guard the refactor against bringing them back:

- 00219 girl bosses invisible in the sewer: the frame loop draws no
  survivors underground. Trivial, one call moved.
- 00221 a finisher stops the player: `playerUpdate` returns early in the
  finisher state. Small.
- 00220 camera glitch with the gun, aiming and some weapons: cause not
  found yet; first a frame by frame repro, then the fix.
- 00222 streets too dark: fog color, ambient and lamp reach, with a
  brightness floor checked on screenshots of the repro scenes and the
  frame rate measured.
- 00223 invaders drop too little ammo and never a rifle: more rounds per
  dead trooper, and a new rifle weapon that troopers drop now and then.
  The rifle is new code, so it follows the rules from the start.
- 00224 Lenin, the leader of the invaders, is a live boss in the command
  room under the rig (15 times a trooper's health, his guards, harder
  shots, calls more guards); defeating him stops the invasion's waves and
  does not end the game (task 00074).
- 00225 the torch marchers of the rally turn into troopers when shot or
  approached, so they can be killed.
- 00226 a dead invader leaves a can of food 25 percent of the time.
- 00227 companions come along at every above and below ground transition.
- 00228 the metro door draw bug, found on screenshots.
- 00229 leaving the oil rig.
- 00231 zeppelins drop no bombs. 00232 mole tanks with a fuel tank that
  burns and explodes when hit.
- 00230 (what the rig is for) awaits a decision.

## Step 2 (done): inline the one and two use functions (R14)

Inline the 174 functions that `R14` lists into their callers, one
source file per commit. Functions 468 to about 294. Doing this first
means the later renames and splits touch fewer functions.

## Step 2b (done): the designer's second bug batch

The designer, 2026-12-16: bugs and small changes from his second batch, one task
folder each: 00247 (no flashlight gate on the sewers), 00248 (the base is
hard to find), 00252 (companions fight invaders), 00254 (the glider
sticks), 00259 (the soldiers' communist lines, verbatim), 00261 (the rally
camera). His features from the same batch (00249 to 00251, 00253, 00255
to 00258, 00260) are built after step 8.

## Step 2c (done): task folders and the runtime folder (R21, R22)

Message 6888: every task is a folder `tasks/yymmdd-NNNNN-name/` with a
plain text `task.txt`; the old four digit files became folders 00001 to
00076. Message 6884: `cx.wasm` and the runtime scripts moved out of the
version folders into `runtime/cx/sha1-d6d4e8abd0/`, which v1 to v8 all
load. `scripts/scan-tasks.sh` and `scripts/scan.sh v8 R22` keep it so,
and the sweep fails on either.

## Step 2d (done): split v8 into numbered files, one declaration each (R02, R03, R04, R18)

Message 6886: "the files should be prefixed with NN-NN etc scheme for
project.system and import order; for all; even retroactively and max
of one object per file". `scripts/split.sh v8` put each declaration (a
const group counts as one) in its own file
`SS-FF-survival[.<system>[.<object>]].<Name>.cx`, systems numbered as in
`NAMING.md`, and inside a system the constants, types and globals first,
then the functions with every callee before its callers. The two call
cycles were broken first with outboxes: `playerHurt` no longer calls
`gliderLeave` (the glider update lets a dead pilot go), and `moleDamage`
no longer calls `invasionBlast` (a destroyed mole's blast goes off in
its next update). 26 files became 710: math 14, render 73, world 84,
player 41, item 20, radio 6, vehicle 20, npc 74, combat 22, invasion
139, site 169, survival 48. R02, R03, R04 and R18 are at 0 and their
48 task folders are gone. The names inside are unchanged until step 6.
The calls that go from a lower system to a higher one (task 00234) are
not import cycles while every file is package main; step 6 removes them
when the systems become packages.

## Step 2e (done): v1 to v7 split the same way

First each of v1 to v7 gets the `files.txt` folder loader of v8 step 1,
then the same split. Each version must still pass its own suite; one
that cannot is left as it is and reported to the designer. Done: all seven
pass their suites (v1 has no tests and passed a load check); their old
call cycles stay, since breaking them would change the saved versions.

## Step 3 (calls done, areas and scene table open): main calls init, update and teardown (R08, R09, R10)

Done: R08, R09 and R10 are at 0. `main` calls every bake, build and
reset in the old order, then each system update; per object updates are
inlined into their system update; the respawn and the rally bake moved
to `main`; `invasionUpdate` split so `main` calls bombs, troopers, moles
and zeppelins between it and `invasionWavesUpdate`; `bodyStep`,
`survivorStep` and `zombiesClear` were helpers, now `bodyFall`,
`survivorWalkTo` and `zombiesKillNear`.

Scene table (done after step 4, the designer's default): `sceneStartsInit`
writes a `SceneStart` row (place, weapon, health) for 75 of the 107
scenes, and `sceneLoad` applies the row and then runs the rest of the
scene as code. A line stayed code when something before it moves or
reads the player, or when it uses a local of its scene. 12 placements
stay code that way.

Open, no scan counts it yet: split each `Reset` into `AreaUnload` and
`AreaLoad` verbs of its system.

Violations R08 37, R09 22, R10 6 to 0 (done).

## Step 4 (state done, area loads open): the state class (R11, R12, R13)

Done: every global is a field of `survivalState.shared`
(`SurvivalStateGlobal`) or `survivalState.area` (`SurvivalStateArea`),
split by the G and A columns of `NAMING.md`. Initial values moved to
`survivalStateInit`, which main calls first. The draw functions point
into the pools instead of copying a slot. R11 and R12 at 0, R13 down to
its two open items. The types stay in package main with file numbers
00 until step 6. Reads of the state use `var x T =`, never `:=` (see
the CX notes in `NAMING.md`). Open: the area loads that write the
static tables, with the step 3 load and unload split.

Add `SurvivalState`, `SurvivalStateGlobal` and `SurvivalStateArea`, and
`var survivalState SurvivalState`, in package main until step 6 moves
them to system 00 `state` (R18). Move the globals into them,
one system per commit in the order math, input, render, world, player,
combat, item, radio, vehicle, npc, invasion, site, survival. Each global
becomes a field of a pool or a singleton (the G and A columns of
`NAMING.md`); the static tables of an area (`clueX`, `benchX`,
`farmTankX` and the like) are written by that system's area load. Local
noun instances become pool slots. Globals 142 to 1; R11 159, R12 2 and
R13 144 to 0 except the save and load, which is step 7.

## Step 5 (done): no strings on the frame path (R16)

Done: `survivalSay(table, line)` is the one function that formats a
table text, with the `Say` table constants. The survivor lines are a
table indexed by the `SurvivorLine` constants, the soldier warnings
moved to the global part of the state, and the "Follow me!" and "Stay
here!" lines are fixed text in their formats. R16 9 to 0. The scan
exempts `survivalSay` and its step 6 name `SurvivalSayFon`.

Text tables go to `SurvivalStateGlobal`; `SurvivalSayFon(table, line)`
is the one place that formats them. `survivorSay` and the other say
verbs pass indexes. R16 9 to 0.

## Step 6: packages and names (R01, R04 to R07, R15)

One system per commit, same order as step 4:

1. move its functions to `package <system>` and its nouns to `package state`,
2. rename them to the `NAMING.md` scheme with the Fof or Fon suffix,
3. rename their files to match (the split itself is step 2d),
4. update every caller and `files.txt`,
5. remove its calls into higher systems (task 00234): reads become
   reads of the state, writes go through an outbox pool.

Target after step 2d: about 300 verb files, 55 type files (26 types,
about 25 pools, the 3 state types) and about 80 enum and constant
group files, so about 435 files in all.
Step 6 takes R01, R04 to R07 and R15 to 0.

Step 6b (done): 28 helpers that a lower system called moved down to
that system, and every other call up the system order became a request
in an outbox in the state (`SurvivalStateRequestPushFon`, 17 kinds).
Main runs the outbox after each update with `SurvivalRequestsRunFon`,
which applies each request with the verb of the system that owns what it
changes. An effect now lands after the function that asked for it
returns, in the same frame. The say formatter and the companions move
had one caller left, the runner, so they live in it (R14), and the
runner is the one place that formats a text (R16).

Step 6 locality (done, message 6919): the 241 constant files (128 with one
constant) became one `GlobalSettings<System>` file per system, 12 in
all. 66 constants with one reader became locals of it, 2 unused ones
were deleted, the 32 scene ids of systems 11 and 12 moved to the scene
list in survival, and `MathFractOfFof` moved to invasion, its only
caller. 568 files to 339. The rule is in `NAMING.md` (Locality), the
review in `LOCALITY.md`.

Step 6c (done): one CX package per system. Every noun (the types, the
`GlobalSettings` files and the state) is in package `state`, system 00,
with its owner system after `state` in the file name
(`00-028-survival.state.npc.zombie.NpcZombie.cx`). Verbs are in package
`math`, `render`, `world`, `player`, `item`, `radio`, `vehicle`, `npc`,
`combat`, `invasion` and `site`; survival stays package `main`. Calls
only go down the system order, so no package imports a higher one.
The constants went to `state` too, because 210 reads of a constant went
up the order (player reads site constants, for one). The mouse callback
moved to main as `SurvivalMouseButtonEventFon`, because glfw calls it
there. 166 `:=` declarations that name another package became typed `var` (see NAMING.md, What CX
allows).

Step 6d took R07 to 0. The scan reads a write to the state as a write
to its field (`survivalState.area.zombies`), and each of the 150 fields
now has one writer system, listed in NAMING.md. A write from a system
above the owner became a call of an owner verb, for example
`RenderLightPowerSetFon`, `NpcZombieRiseFon` or `PlayerPoseSetFon`. A
write from a system below the owner became an outbox request, and the
outbox now has 38 kinds: combat hitting a feed tank, the generator or a
zeppelin, and the player using the boat, the bus, the bench or a
pickup. Copies of the same code in combat, invasion and the player
became one owner verb each (`SiteFarmTankDamageFon`,
`VehicleBusDamageFon`). The test scenes of `SurvivalSceneLoadFon` set
fields through one line setters of the owners. R14 no longer asks to
inline a verb that another system calls (RULES.md, R14). The state init
wrote its long literals with the closing brace in column 0, which hid
its later writes from the scan. They are indented now.

## Step 7: save and load (R13)

`SurvivalStateSaveFon` writes `survivalState` to the browser's local
storage and `SurvivalStateLoadFon` reads it back; with the area load and
unload of step 3 that gives a clean save, load, init and teardown.
Test: a new scene that saves, unloads, loads and checks the player, the
zombie pool and a site.

Step 7 took R13 to 0, and with it the whole scan. `SurvivalStateSaveFon`
copies the area and the player, the inventory, the radio and the recipe
choice into `SurvivalStateSave`, encodes it with the CX serialize
library (244 KB) and writes `survival-save.bin`. The page copies that
file to local storage on the `@save` line and puts it back before the
next start. A load is asked with `game.loadWanted` and run by main at
the end of the frame. `SurvivalStateLoadFon` reads and decodes the file
first, so a missing save leaves the area as it is. Then each system
empties its area fields with `<System>AreaUnloadFon` and copies its
saved fields back with `<System>StateLoadFon`, so R07 stays at 0. The
page now runs cx with `--enable=graphics,reflect,serialize,file`.
Scene 108 and the test `save-load` save, move the player off, unload,
load, and check that the player, the zombie pool, the solids and a
farm tank are as they were. `tasks-from-scan.sh` no longer empties
every source when the scan is clean.

## Step 8: v8 live

Full scan at zero, every task folder of R01 to R16 deleted, all tests
pass, frame rate within 5% of v7, `v8/CHANGES.md` written, v8 linked from
the top page.

Step 8 linked v8 from the top page. The scan is at zero and the suite
passes. The frame rate is not within 5% of v7: on scene 0 on a shared
machine (load 2.5 to 3.9), v8 has a median of 33 fps against 36.5 for v7,
about 10% slower. The performance step found no single cause. A call
costs about 10 us in the browser cx and more for a big callee, and the
refactor added calls and frame size in many places. 090e4e5 and 9938c2e
took back what could be found without breaking a rule, with one R14
exception for the capture branches (message 6987). The user asked to put
v8 live with the gap stated.
