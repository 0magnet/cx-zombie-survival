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
  package name repeats the system; Synth's rule puts the prefix on every
  identifier, so the repeat is kept.

## Locality (Synth 6919, 2026-12-17)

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

One owner per noun (R07). G is global data (singleton, kept across
areas), A is area data (loaded and unloaded with a map or area, R13).

| owning system (verbs in this package, nouns in state) | v7 source | nouns owned | G/A |
|---|---|---|---|
| survival (main) | main.cx | `SurvivalState`, `SurvivalStateGlobal`, `SurvivalStateArea`, `SurvivalSettings` (was `game`), `SurvivalPerf` (`perf`), `SurvivalScene` (scene number and timers), say tables (`soldierLines`, `storyLines`, `leninLines`, `goalLines`, `invaderLines`, `foodNames`) | G |
| input | player.cx | `InputKeys` (`input`, `keyCodes`) | G |
| render | render.cx, view.cx, signs.cx | `RenderRenderer` (`renderer`, shader sources, uniform locations), `RenderModel` pool (`modelFirst`, `modelCount`), `RenderCapture` (`capture`, cube tables), `RenderSignText` (`signTexts`, `neonTexts`, `stationName`, `signFloats`) | G |
| math | math.cx | `MathRandom` (`randomState`) | G |
| world | world.cx, vertical.cx, outskirts.cx, night.cx | `WorldSolid` pool (`solids`, `solidCount`, `solidAdded`), `WorldGrid` (`gridStart`, `gridItems`), `WorldLadder` pool (`ladder*`), `WorldNeon` pool (`neon*`), `WorldLight` pool (`light*` positions and colors) | A |
| player | player.cx | `PlayerPlayer` (`player`) | G |
| combat | combat.cx | `CombatParticle` pool (`particles`, `particleNext`, `particleLive`, `particleLast`) | A |
| npc | zombie.cx, survivor.cx, protest.cx, base.cx | `NpcZombie` pool (`zombies`, `zombieCount`, `groanWait`), `NpcPrey` (`prey*`), `NpcSurvivor` pool, `NpcSoldier` pool (`soldiers`, `soldierCount`, `soldierLine*`, `soldierCandidate*`), `NpcMarcher` pool, `NpcProtestGroup` pool (`protestScattered`) | A |
| vehicle | glider.cx, bus.cx, coast.cx | `VehicleGlider`, `VehicleBus`, `VehicleBoat` | A |
| item | craft.cx, clues.cx (food) | `ItemPickup` pool (`pickups`, `pickupCount`, `axeTaken`, `ammoTaken`), `ItemBench` pool (`bench*`), `ItemFood` (`foodNext`) | A; `ItemInventory` (`inventory`, `recipeChoice`) G |
| radio | radio.cx | `RadioRadio` (`radio`) | G |
| invasion | invasion.cx, rally.cx | `InvasionInvasion` (`invasion`), `InvasionTrooper`, `InvasionMole`, `InvasionZeppelin`, `InvasionBomb` pools, `InvasionRallyLight` pool (`rallyLight*`), `InvasionEmblem` pool (`emblem*`), `InvasionBanner` (`banner*`) | A; the rally bake buffers (`rallyArray`, `rallyBuffer`, `rallyBakeNext`, `rallyReady`, `bannerCheap`) G |
| site | clues.cx, farm.cx, under.cx, hall.cx, base.cx, coast.cx | `SiteClue` pool (`clue*`, `cluesFound`, `tremorDone`, `manholeWait`), `SiteFarm` (`farm`, `farmTank*`, `farmVat*`), `SiteGenerator` (`generator`), `SiteStory` (`story`), the base, coast, rig and hall layouts | A |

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
