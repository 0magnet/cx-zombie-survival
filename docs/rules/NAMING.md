# Naming scheme and systems

How the rules of `RULES.md` map onto CX. Everything here was checked
against the CX build the game runs on (the playground's `cx.wasm`,
skycoin-cx v0.9.0-alpha2 at 3d38910d7c32), see "What CX allows" below.

## Files

    SS-FF-survival.<Name>.cx                     project level, package main
    SS-FF-survival.<system>.<Name>.cx            system level, package <system>
    SS-FF-survival.<system>.<object>.<Name>.cx   object level, package <system>

`SS` is the system number (import order, R18) and `FF` the file's place
in its system (dependency order). `<system>` and `<object>` are lower
case single words. `<Name>` is the rest of the identifier the file
declares, so the identifier is `<System><Name>` and, at object level,
`<Name>` starts with `<Object>`. One file, one declaration (R02).

Every noun lives in system 00 `state` (R18), with its owner's name after
`state`: `00-31-survival.state.npc.zombie.Zombie.cx` declares
`type NpcZombie` in package state, owned by npc.

| file | declares |
|---|---|
| `00-01-survival.state.State.cx` | `type SurvivalState` |
| `00-02-survival.state.StateInstance.cx` | `var survivalState SurvivalState` |
| `00-31-survival.state.npc.zombie.Zombie.cx` | `type NpcZombie` |
| `00-32-survival.state.npc.zombie.ZombiePool.cx` | `type NpcZombiePool` |
| `00-024-survival.state.npc.GlobalSettingsNpc.cx` | every global constant of npc: enums by value, then settings by category |
| `09-02-survival.npc.AreaLoadFon.cx` | `func NpcAreaLoadFon` |
| `09-05-survival.npc.zombie.ZombieSlotFreeFof.cx` | `func NpcZombieSlotFreeFof` |
| `09-14-survival.npc.zombie.ZombiesUpdateFon.cx` | `func NpcZombiesUpdateFon` |
| `13-53-survival.SurvivalRequestsRunFon.cx` | `func SurvivalRequestsRunFon` |
| `13-40-survival.main.cx` | `func main` |

(The numbers in the table are examples; the split step gives the real
ones.) All files of a version sit flat in one folder, so `ls` lists them
in import and dependency order.

## System numbers

| SS | system | imports |
|---|---|---|
| 00 | state | nothing (every noun, the state type and its instance) |
| 01 | math | state |
| 02 | input | state |
| 03 | render | state, math |
| 04 | world | 00 to 03 |
| 05 | player | 00 to 04 |
| 06 | item | 00 to 05 |
| 07 | radio | 00 to 06 |
| 08 | vehicle | 00 to 07 |
| 09 | npc | 00 to 08 |
| 10 | combat | 00 to 09 |
| 11 | invasion | 00 to 10 |
| 12 | site | 00 to 11 |
| 13 | survival (main) | all |

The order follows the direction most v8 calls already take (scan of
2026-12-17: for example 140 calls from npc to render against 5 back).
Every call that goes the other way today is listed in task 00234 and is
removed in step 6, when the systems become packages and these calls
become imports: a read becomes a field read of the state, a
write goes to the owner through an outbox pool (R18), and model building
moves to the system that owns the model.

## Identifiers

- Verbs: `<System>[<Object>]<Verb>Fof|Fon`, with the verb as a plain
  English verb phrase: `NpcZombieChaseStartFon`, `WorldLineOfSightOpenFof`.
- Nouns: `<System>[<Object>]<Noun>`: `NpcZombie`, `NpcZombiePool`,
  `VehicleBusDoorOpen` (a field reads `bus.doorOpen` inside the type).
- Enum values: `<System><Object><Enum><Value>`: `NpcZombieStateChase`.
- The state: `SurvivalState`, `SurvivalStateGlobal`, `SurvivalStateArea`,
  and the one instance `survivalState`, all in system 00 `state`.
- Struct fields stay short lower case words; the type already carries the
  prefix.
- Calls from another package read `npc.NpcZombiesUpdateFon(dt)`. The
  package name repeats the system; the designer's rule puts the prefix on every
  identifier, so the repeat is kept.

## Locality (message 6919, 2026-12-17)

Code and data used together live together; a thing is global only when
it is shared. The full review and the list of moved files is
`LOCALITY.md`.

- A constant read by one function is a local at the top of that
  function, `var fogDensity f32 = 0.0115`, named without the system
  prefix. CX has no `const` inside a function.
- A constant read by two or more functions is global, in the one
  `00-NNN-survival.state.<system>.GlobalSettings<System>.cx` of its system (package state since step 6c),
  sorted by category, an enum sorted by value. It keeps its full
  `<System>...` name. No file holds a single constant.
- An enum member, an array size that mirrors a state array literal, and
  one part of a point or colour whose other parts are shared stay global
  even with one reader.
- A function whose callers all sit in one other system moves there,
  unless it uses what its own system owns.

## Systems and the nouns each owns

One owner per state field (R07). Only the owner's verbs write a field.
Another system calls the owner's verb when it sits higher in the system
order, and pushes a request to the outbox when it sits lower. The
request runner in main then calls the owner's verb. G fields are global
data (`shared`, kept across areas), A fields are area data (`area`,
loaded and unloaded with an area, R13). The table is the result of step
6d and `scripts/scan.sh game R07` keeps it true.

| owning system | G fields | A fields |
|---|---|---|
| state (first values set by `SurvivalStateInitFon`, the outbox, the save) | `cubeCornerPacked`, `cubeCorners`, `foodNames`, `fragmentShaderSource`, `goalLines`, `invaderLines`, `keyCodes`, `leninLines`, `neonTexts`, `requestCount`, `requests`, `save`, `saveBytes`, `saveLoaded`, `signTexts`, `soldierLines`, `soldierWarnings`, `stationName`, `storyLines`, `survivorLines`, `vertexShaderSource` | `benchX`, `benchY`, `benchZ`, `clueX`, `clueY`, `clueZ`, `farmTankX`, `farmTankZ`, `farmVatX`, `farmVatZ` |
| math | `randomState` | - |
| render | `capture`, `captureFaceCount`, `captureFaceFirst`, `lightColorLocations`, `lightPositionLocations`, `modelCount`, `modelFirst`, `renderer`, `signFloats` | `emblemCp`, `emblemCy`, `emblemPitch`, `emblemSize`, `emblemSp`, `emblemSy`, `emblemX`, `emblemY`, `emblemYaw`, `emblemZ`, `lightB`, `lightCount`, `lightG`, `lightPickWait`, `lightPower`, `lightR`, `lightRadius`, `lightX`, `lightY`, `lightZ` |
| world | - | `gridItems`, `gridStart`, `ladderBottom`, `ladderCount`, `ladderExitX`, `ladderExitZ`, `ladderFaceX`, `ladderFaceZ`, `ladderTop`, `ladderX`, `ladderZ`, `neonB`, `neonCount`, `neonG`, `neonH`, `neonR`, `neonW`, `neonX`, `neonY`, `neonYaw`, `neonZ`, `solidAdded`, `solidCount`, `solids` |
| player | `input`, `player`, `recipeChoice` | `ammoTaken`, `axeTaken`, `foodNext` |
| item | `inventory` | `pickupCount`, `pickups` |
| radio | `radio` | - |
| vehicle | - | `bus`, `glider` |
| npc | - | `groanWait`, `marchers`, `preyCount`, `preyIndex`, `preyX`, `preyY`, `preyZ`, `protestGroups`, `protestScattered`, `survivorCount`, `survivors`, `zombieCount`, `zombies` |
| combat | - | `particleLast`, `particleLive`, `particleNext`, `particles` |
| invasion | `bannerCheap`, `rallyArray`, `rallyBakeNext`, `rallyBuffer`, `rallyReady` | `bannerSides`, `bombs`, `invasion`, `moles`, `rallyLightFirst`, `rallyLightOn`, `rallyLightPower`, `rallyLightX`, `rallyLightY`, `rallyNear`, `rallyRankGone`, `rallyTorchGone`, `troopers`, `zeppelins` |
| site | - | `boat`, `clueFound`, `cluesFound`, `farm`, `farmTankHp`, `generator`, `manholeWait`, `soldierCandidateCount`, `soldierCandidateWait`, `soldierCandidates`, `soldierCount`, `soldierLineLast`, `soldierLineWait`, `soldierWarningNext`, `soldiers`, `story`, `tremorDone` |
| survival | `game`, `perf`, `sceneStarts` | - |

The baked models of every system go to render's model pool, which is
global: an area load picks which models it draws, it does not rebake.

## What CX allows (measured 2026-12-16)

Experiments in native cx built from the playground's `web` module (same
skycoin-cx as `runtime/cx/sha1-d6d4e8abd0/cx.wasm`) and in the browser with that `cx.wasm`:

- Dots in file names: allowed (`d.npc.zombie.NpcZombieMoveFon.cx` built).
- Dots or slashes in package names: not allowed (`package npc.zombie` is a
  syntax error). Underscores are allowed. So system = package, object =
  name prefix.
- Several packages, each over many files, with imports between them:
  works, including cyclic imports (`pa` imports `pb` imports `pa`) and a
  system package importing `main` (which R18 now bans as a cycle; the
  state goes in system 00 instead).
- Cross package struct types, pools of them in the state, consts used as
  enums from another package, and `&state.pool.items[i]` into a verb of
  another package: all work.
- Identifier length: a 267 character function and global name built and
  ran.
- Many files: 501 files (20 packages, 25 one function files each) build
  natively in 0.12 s. In the browser 100 files run, 200 and 500 do not,
  because each file is one argv entry and Go's `wasm_exec.js` caps argv
  plus environment at about 8 KB ("total length of command line and
  environment variables exceeds limit"). Passing one folder instead
  (`cx ... /home/cx/src`, cx reads folders recursively) runs all 501
  files in the browser. v8's `game.js` must switch to that (plan step 1).
- 501 files print `warning: object model CXArgumentDebugMng grew from Cap
  4096 to 5121` on stderr; harmless, the page already ignores those lines.
- `x := expr` copies the whole state when `expr` reads `survivalState`
  directly, even a scalar field. 20000 such reads took 3.3 s natively
  instead of 20 ms, and v8 scene 0 fell from 39 to 14 fps (2026-12-17).
  Write `var x T = expr`. A read inside call arguments (`x := f(...)`) is
  not affected, and `var x = expr` without a type is just as slow.
  skycoin-cx #874 (36fffdda) fixes it, and v8 runs on that build
  (`runtime/cx/sha1-0c0c9010c4`), but `x := s.p` with a pointer field is
  still broken there, so the game keeps writing `var x T = expr`.
- `:=` from a call into another user package breaks in three ways
  (2026-12-17, both runtimes): a name declared again with `:=` in a later
  block "does not exist", a multi value `a, b := pkg.F()` gives every
  variable type UNUSED, and `x := pkg.F() - y` leaves `x` undeclared. A
  plain `x := pkg.F()` compiles, but in the game it still went wrong:
  `ground := world.WorldGroundAtFof(...)` left the player standing 0.5 m
  under the street, and 29 tests failed. Step 6c therefore writes every
  declaration that names another package with its type, 166 in all:
  `var x T = ...`, and `var a T` then `a, b = pkg.F()`. A minimal repro
  of the three compile errors went to the coordinator for skycoin-cx.
- Reading the state from another package costs nothing: 2000 updates of
  a 64 zombie pool took 15 to 18 ms through `state.survivalState` and 16
  to 22 ms in one package (2026-12-17).
