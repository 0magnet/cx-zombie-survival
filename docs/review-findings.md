# CX Zombie Survival — review findings

Review of the game code at `a898e02` (v2), the prompt export (19 messages,
6609 to 6696) and the design files. By the qwen bot, 2026-12-16. v3 was
being built by the Claude agent at the same time; it landed at `a86e22d`
during the review. v1 and v2 are saved versions and stay unchanged: the
fixes ship as `patches/v2-death-fixes.patch` for the record, and are
applied to v3, the version in progress, on this branch.

## 1. Fixes in the patch

`patches/v2-death-fixes.patch` carries both fixes, the two test scenes
for the finisher bug, and the README/CHANGES lines.

### B1. Dying mid-finisher freezes the grabbed zombie forever

- Symptom: start a finisher at low health, let another zombie kill you
  during it. The grabbed zombie stays held in the air for the rest of
  the run: it never moves, never dies, and cannot be hit.
- Cause: `finisherStart` sets the zombie `ZombieHeld`; only
  `finisherUpdate` releases it, and that stops running when the player
  dies. `zombieUpdate` skips `ZombieHeld` (`v2/zombie.cx`).
- Fix: the death branch of `playerHurt` releases the held zombie
  (`ZombieDown`, stateTime 0) and prints `@ev release`, but only while
  the target is still `ZombieHeld`. Late in the finisher the target is
  already `ZombieDying` (the finisher's own kill lands before the
  animation ends), and an unconditional release would stand a dead
  zombie back up: the review's first round caught exactly that, and
  scene 26 now pins it.
- Tests: scene 25, `tests/finisher-death` — a second zombie lands one
  killing hit 1.3 s in, while the first is held. It checks the finisher
  event, the release event with its index (`@ev release 41`), the dead
  state and the respawn. Scene 26, `tests/finisher-late-death` — the
  killing hit lands at 2.2 s, after the finisher's own kill at ~2.0 s;
  it checks that no release fires and the player still dies and
  respawns. Verified: 25 fails without the release, 26 fails without
  the held-only guard. In v3 the same scenes are 31 and 32.

### B2. gliderLeave would stand a dead pilot back up (latent)

- `gliderLeave` sets `player.state = StateWalk` unconditionally. The
  death branch of `playerHurt` calls it while mounted, so death from a
  source other than the glider's own damage would be overwritten with
  StateWalk at 0 hp.
- In the current code the crash and landing paths assign StateWalk
  before calling `playerHurt`, so death overwrites it back and the run
  ends correctly; a zombie hit on a moving glider is practically
  impossible (0.45 s windup versus the pass-by time). The hazard is
  latent, not a visible symptom today.
- Fix: `gliderLeave` leaves `StateDead` alone. A guard for any future
  damage source, with no behavior change in the current paths. No test
  scene: the current paths cannot reach it, and a scene that fakes it
  would test the setup, not the game.

## 2. Observations, not patched

- **Hits through thin walls.** Neither melee (`meleeHit`) nor the zombie
  attack (`zombieUpdate`) checks line of sight. Across a 0.4 m wall two
  bodies can stand about 1.0 m apart, inside the 1.25 m attack reach, so
  hits land through walls and fences. A `lineClear` check on the attack
  would fix it, but it changes combat feel, so it is left for v3 with
  the rest of the combat work.
- **Sleeping zombies ignore nearby survivors.** An idle zombie more than
  60 m from the player returns early (`zombieUpdate`) even when a
  survivor stands next to it. It wakes when hit, so girl boss fights
  still work; this is a performance trade-off, noted for completeness.
- **Solid list overflow would corrupt collision.** `decorAdd` and
  `gableAdd` flip `.solid` on `solids[solidCount - 1]` assuming
  `solidAdd` succeeded. At `SolidMax` (420) they would silently make the
  previous last solid non-solid. The current map holds 216 solids
  (measured), so there is room, but v3 and later should guard this.
- **HUD coordinates truncate toward zero.** `hudSend` casts positions
  with `f32.i32`, so -33.9 shows as -33. Cosmetic; tests read it fine.
- **Refuel before fly.** With a fuel can in hand and fuel under 95, E at
  the glider refuels instead of mounting (`interact`). Probably intended;
  noted so it is a decision, not an accident.
- **Girl boss charge range is a leash, not the player's view.** 6620 says
  she charges zombies "only if in player view". v2 approximates this with
  distance leashes: she waits beyond 35 m from the player, and while
  unfound she ignores zombies more than 26 m from her home. Close enough
  in practice, but it is an approximation, noted for fidelity.

## 3. Prompt export review

The export is consistent. The supersede chains are marked correctly:

- 6620 (survivor types) → the reply was overruled by 6624 (the designer sets the
  creative direction) → 6626 (girl boss from 1950s propaganda posters,
  not a modern stereotype) → 6628 (red or blue hair, not pink).
- 6670 "hammer and cross" → 6672 confirms hammer and sickle.
- 6612 (v1/v2/v3 recursive improvement, each saved) still holds.
- 6692 makes the late-1990s low poly look and the vertical traversal v3,
  and moves the underground and the invasion to v4. The version scopes
  in `stage-plan.txt` predate this and need a pass to match.

Open items for the designer (the design files carry the full lists):

1. "dsm mstic" in 6672 — still unanswered. Systematic, or something else?
2. The protest sign texts. v2 shows placeholders from the marked list in
   `v2/signs.cx`; the designer writes them.
3. The game's name. The designer left the game unnamed, and since 2026-12-18 it is called "Untitled Zombie Game" (trading chat 6992).
4. The Lenin figure: look, lines, and whether the game ends in a fight
   with him or another way.
5. The version scopes after 6692: v4 = underground + invasion, v5 =
   coast, oil rig, secret base, ending — does that split hold?
6. The city and state names, the year, and a day/night cycle or not.

## 4. Coverage of the decided design

| Decided (message) | Where |
|---|---|
| Roof start, knife, pistol, axe on roof (6609) | v1 |
| Motorized glider, limited fuel (6609) | v1 |
| Radio, channels, survivor calls (6609) | v1 |
| Radio shows no direction; facing and distance (6614) | v1 |
| Parkour: vault, climb, wall run, slide (6616) | v1, tested in v2 |
| Punches, jump kicks, slide kicks (6616) | v1 |
| E finishers heal; head, heart, arm (6616) | v1 |
| Finishers: stomp, jaw (6616 style) | v2 |
| Panicky survivor, 1950s dress, pan, follow (6620/6624) | v1 |
| Girl boss, red and blue, cry, charge, opposite orders (6620/6624/6626/6628) | v2 |
| Three pan tiers, equip companions (6620) | v2 |
| Protest groups with signs (6630) | v2, texts pending |
| Crafting (6609) | v2 workbenches |
| Suburban outskirts stretch (6666) | v2 |
| Saved versions v1/v2/v3 (6612) | v1, v2 saved; v3 in progress |
| Late-90s low poly, ledges, ladders, catwalks (6692) | v3, in progress |
| Military base, four soldier lines (6668) | pending, replan after 6692 |
| Underground: base, mole tanks, metro, sewers, generators, farm (6668/6670) | v4 planned |
| Invasion: rock track, troops, mole tanks, hammer and sickle zeppelins, Lenin figure (6670/6672) | v4 planned |
| Battle bus, coves, oil rig PMC, speed boats, food, items (6666) | named, proposed, not built |
| Countryside (6609) | pending |

## 5. Test and performance baseline

- Baseline at `a898e02`: all 16 v2 scenes pass the browser tests
  (`browsertest` from the CX playground, headless Brave, same machine).
- With the patch: 18 scenes, the 16 above plus finisher-death and
  finisher-late-death. All pass.
- Mutation checks: without the release block, finisher-death fails on
  the missing `@ev release 41`; without the held-only guard,
  finisher-late-death fails on a spurious release. Each test pins its
  half of the fix.
- Frame rate is as `v2/CHANGES.md` reports: roof 39 to 41 fps, survivor
  scene 25 to 30. Scene 7 draws outskirts zombies hidden behind a wall;
  culling is already left for v3 there. The patch adds no per-frame work
  outside the death paths.

## 6. Review round 2 — findings and dispositions

An 8-agent review pass (issue fidelity, correctness, security, quality,
performance, test coverage) over the PR diff, cross-repo lightweight
mode. One Critical, fixed; the rest disposed as follows.

- **Critical — late-death revival (fixed).** The first release was
  unconditional: death in the finisher's last ~0.6 s, after
  `finisherUpdate` had already killed the target, set the dying zombie
  back to `ZombieDown`, which stands up and chases at 0 hp and counts a
  second kill. Fixed with the `ZombieHeld` guard and scene 26.
- **Suggestion — export date (fixed).** `docs/README.md` said the
  export was sent on 2026-12-16; 13 of the 19 prompts carry 2026-12-15
  UTC timestamps. Now says both days.
- **Suggestion — companion file names (fixed).** The design files refer
  to each other as `zombie-*.txt`; the copies land as `docs/*.txt`.
  `docs/README.md` now carries the name mapping; the copies stay
  verbatim.
- **Suggestion — test pins mechanism, not effect (partly fixed).** The
  release check now pins the index (`@ev release 41`), and scene 26
  asserts the absence of a release for the already-killed target.
  `gameState` carries exactly one `state` field (the player's), so the
  state substrings are effectively anchored. Asserting the released
  zombie's own state would need a bridge change (zombie fields in
  `@hud`); left out of this patch as beyond its scope.
- **Suggestion — central finisher cancel (noted for v3).** A single
  release at every exit from `StateFinisher`, or a fail-closed check in
  `zombieUpdate`, would close the class for future interrupts. Death is
  the only interrupt in v2 today; the guarded death-branch fix is the
  surgical change, and the centralization is v3 material.
- **Suggestion — hand-listed scene disjunction (kept).** Extending the
  shared trigger line is the file's established pattern; a registry
  would be a refactor addressing no current defect.
- **Low confidence — zombiesAlert clobbering the killer (dismissed).**
  `zombiesAlert` only flips `ZombieIdle` to `ZombieChase`
  (`v2/zombie.cx`); it touches neither `attackWind` nor `speed`, and the
  killer is already `Chase`. The timed hit is safe.
- **Low confidence — stale finisherTarget index (dismissed).**
  `finisherStart` sets the target before entering `StateFinisher`, and
  the guard keys on `ZombieHeld`, which only the current finisher's
  target can carry. A stale index cannot release an unrelated zombie.

Security, performance and reuse passes found nothing: no secrets in the
export (message 6696 asked for it to be published), no per-frame cost,
no duplication beyond the deliberate verbatim records.

## 7. Review round 3 — the v3 port

v3 landed at `a86e22d` (night look, ledges, ladders, walkways). Its
`playerHurt` and `gliderLeave` are byte-for-byte the v2 shapes, so both
death bugs carried over. The fixes are applied to v3 on this branch:

- The guarded release in `v3/player.cx`, the `StateDead` guard in
  `v3/glider.cx`.
- Scenes 31 and 32 (v3 uses 24 to 30 for its traversal scenes, so the
  death scenes renumber from the patch's 25 and 26), with tests
  `v3/tests/finisher-death` and `v3/tests/finisher-late-death`. The
  release index is still 41: v3 spawns the same 41 base zombies.
- README table rows and a `v3/CHANGES.md` entry.

Verified in headless Brave: the full v3 suite, 24 tests (22 existing plus
the two death scenes), all pass. The mutation checks repeat on v3:
removing the guard turns scene 32's test red, removing the release turns
scene 31's test red.

## 8. Applying the v2 patch

`patches/v2-death-fixes.patch` targets v2 at `a898e02` and is kept as the
record of the fix for the saved version. v2 stays unchanged on this
branch; the live fixes are in v3. To apply the patch to a v2 copy:

    git apply patches/v2-death-fixes.patch
