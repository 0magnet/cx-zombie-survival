# Naming scheme and systems

How the rules of `RULES.md` map onto CX. Everything here was checked
against the CX build the game runs on (the playground's `cx.wasm`,
skycoin-cx v0.9.0-alpha2 at 3d38910d7c32), see "What CX allows" below.

## Files

    survival.<Name>.cx                     project level, package main
    survival.<system>.<Name>.cx            system level, package <system>
    survival.<system>.<object>.<Name>.cx   object level, package <system>

`<system>` and `<object>` are lower case single words. `<Name>` is the
rest of the identifier the file declares, so the identifier is
`<System><Name>` and, at object level, `<Name>` starts with `<Object>`.
One file, one declaration (R02).

| file | declares |
|---|---|
| `survival.main.cx` | `func main` |
| `survival.State.cx` | `type SurvivalState` |
| `survival.StateInstance.cx` | `var survivalState SurvivalState` |
| `survival.SayFon.cx` | `func SurvivalSayFon` |
| `survival.npc.AreaLoadFon.cx` | `func NpcAreaLoadFon` |
| `survival.npc.zombie.Zombie.cx` | `type NpcZombie` |
| `survival.npc.zombie.ZombiePool.cx` | `type NpcZombiePool` |
| `survival.npc.zombie.ZombieStateEnum.cx` | `const NpcZombieStateIdle` and the rest of the enum |
| `survival.npc.zombie.ZombieTuning.cx` | `const NpcZombieWeakHealth` and the other zombie constants |
| `survival.npc.zombie.ZombiesUpdateFon.cx` | `func NpcZombiesUpdateFon` |
| `survival.npc.zombie.ZombieSlotFreeFof.cx` | `func NpcZombieSlotFreeFof` |

All files of a version sit flat in one folder, so `ls` lists them
grouped by project, system and object.

## Identifiers

- Verbs: `<System>[<Object>]<Verb>Fof|Fon`, with the verb as a plain
  English verb phrase: `NpcZombieChaseStartFon`, `WorldLineOfSightOpenFof`.
- Nouns: `<System>[<Object>]<Noun>`: `NpcZombie`, `NpcZombiePool`,
  `VehicleBusDoorOpen` (a field reads `bus.doorOpen` inside the type).
- Enum values: `<System><Object><Enum><Value>`: `NpcZombieStateChase`.
- The state: `SurvivalState`, `SurvivalStateGlobal`, `SurvivalStateArea`,
  and the one instance `survivalState` in package main.
- Struct fields stay short lower case words; the type already carries the
  prefix.
- Calls from another package read `npc.NpcZombiesUpdateFon(dt)`. The
  package name repeats the system; Synth's rule puts the prefix on every
  identifier, so the repeat is kept.

## Systems and the nouns each owns

One owner per noun (R07). G is global data (singleton, kept across
areas), A is area data (loaded and unloaded with a map or area, R13).

| system (package) | v7 source | nouns owned | G/A |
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
skycoin-cx as `v7/cx.wasm`) and in the browser with `v7/cx.wasm`:

- Dots in file names: allowed (`d.npc.zombie.NpcZombieMoveFon.cx` built).
- Dots or slashes in package names: not allowed (`package npc.zombie` is a
  syntax error). Underscores are allowed. So system = package, object =
  name prefix.
- Several packages, each over many files, with imports between them:
  works, including cyclic imports (`pa` imports `pb` imports `pa`) and a
  system package importing `main` to reach `main.survivalState`.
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
