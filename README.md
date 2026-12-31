# Untitled Zombie Game

Untitled Zombie Game is a first-person zombie survival game written in [CX](https://github.com/skycoin/skycoin-cx)
and drawn with WebGL in the browser. The title stands until the game gets a name.

Play it at https://0magnet.github.io/cx-zombie-survival/

The source of the newest version is in `game/`. Each version is a git tag,
`v0.0.1` for v1 to `v0.0.12` for v12, and stays playable at its own address,
such as https://0magnet.github.io/cx-zombie-survival/v1/. `CHANGES.md` in
`game/` says what the version changed and why.

## Running it locally

Serve the repository folder with any static file server and open `game/` in
the browser, for example http://localhost:8080/game/. `?fps` shows the frame
rate in the log. `?slow=N` runs the game N times slower, for frame by frame
screenshots. `?scene=N` starts a test scene:

| N | scene |
|---|---|
| 0 | the roof |
| 2 | the glider |
| 3, 4, 5 | finishers: head, heart, arm |
| 6 | the radio |
| 7 | the panicky survivor |
| 8 | the glider runs out of fuel and lands |
| 9 | the glider flies into a tower |
| 10 | vault |
| 11 | wall run |
| 12 | slide and slide kick |
| 13 | the pistol and the box of rounds |
| 14 | the girl boss, red hair |
| 15 | orders to the girl boss |
| 16 | the workbench, with every part in hand |
| 17 | giving a pan to a companion |
| 18 | the street protest |
| 19, 20 | finishers: stomp, jaw |
| 21 | the outskirts |
| 22 | the girl boss, blue hair |
| 23 | the three pan tiers side by side |
| 24 | v3: hang from the alley wall, shimmy and climb over |
| 25 | v3: up the fire escape ladder, down again and jump off |
| 26 | v3: the catwalk, the hotel ledge and the ladder to its roof |
| 27 | v3: a zombie follows up the fire escape ladder |
| 28 | v3: the panicky survivor follows up the garage ladder |
| 29, 30 | v3: the night street and the rooftops, for screenshots |
| 31 | v3: death interrupts a finisher |
| 32 | v3: death after the finisher's own kill |
| 33 | v3: still zombies in front, behind, beside and out of reach, for melee swings |
| 34 | v3: a zombie behind the alley wall, within reach |
| 35 | v3: an axe swing at the foot of a ladder |
| 36 | v3: the girl boss swinging her pan, seen from the side |
| 37 | v4: the Army base gate, a zombie inside comes at the soldiers |
| 38, 39 | v4: canned food in the mess tent, the flashlight in the supply hut |
| 40, 41, 42 | v4: clues, the seismograph, the burst manhole, the shaking lawn |
| 43, 44, 45 | v4: the battle bus, with and without window plates |
| 46 | v4: crafting the window plates at the base workbench |
| 47, 48 | v4: the metro kiosk with and without a flashlight |
| 49, 55 | v4: breaking the zombie generator, the generator making a zombie |
| 50 | v4: the whole clue trail to the broken generator |
| 51, 52 | v4: slide kick and stomp finisher at a wall |
| 53, 54, 56 | v4: the base, the metro station and the plated bus, for screenshots |
| 57, 73 | v5: the sealed farm door, the walk into the farm after the generator breaks |
| 58, 59 | v5: breaking the farm tanks and climbing out, a view of the farm |
| 60, 68, 69 | v5: the invasion on the outskirts, in the city and at the Army base |
| 61 | v5: a mole tank digging up |
| 62, 63 | v5: shooting down a zeppelin, a squad of invading soldiers |
| 64 | v5: the farm shaft after the farm has blown |
| 65 | v5: the view from the guard tower |
| 66, 67 | v5: a companion rides the bus, a companion takes the stairs |
| 70, 71, 72 | v5: a sleeper wakes for a companion, the girl boss and the player's view, the bus under bombs |
| 74, 75 | v5: an axe against a mole tank, the whole invasion in view for screenshots |
| 76, 77, 78 | v6: a shell lands beside the player, a zeppelin right overhead, the protest scatters |
| 79, 80, 81 | v6: the promenade and the bay, the marina pier and the speed boat, the boat ride to the rig |
| 82, 83 | v6: the oil rig deck, the drill log and the lift down the drill shaft |
| 84, 85, 86 | v6: the secret base tunnel, the command room and the Lenin figure, the ending |
| 87 | v6: a play-through from the invasion to the ending |
| 88, 89 | v7: the rally on the lawn, the wolf standard and its guard |
| 90, 91 | v7: banners over the city avenue, a squad with its wolf officer |
| 92 | v7: the farm the moment it blows |
| 93, 94 | v7: the Lenin hall from the door, the statue and the rostrum |
| 95, 96 | v8: companions on the metro kiosk stairs, the rig lift leaving the player at the boat |
| 97, 98 | v8: rounds and a rifle from a dead invader, torch marchers in a fight |
| 99, 100, 101 | v8: a mole tank in view, a soldier's warning, a companion against an invader |
| 102 to 105 | v8: the torch march from high, from the side, close and wide |
| 106, 107 | v8: the road signs to the base on the avenue and at the metro kiosk |
| 108 | v8: save, unload the area and load it back |
| 109 | v9: an invader up the road whose rounds fly and hit, with the hit marker |
| 110 | v9: one invader firing at the player at 5, 15 and 25 m |
| 111 | v9: save at the park booth, die, wake at the booth |
| 112 | v9: two zeppelins low and flying apart, one side of each in view, for the emblems |
| 113 | v9: on the glider 5 m from the rally backdrop crown, the emblem square on, for its geometry |
| 114 | v10: dropping onto a flying zeppelin, with a loaded pistol |
| 115 | v10: under a keel, and a gondola on the street ahead |
| 116 | v10: the glider comes down on a zeppelin |
| 117 | v10: on the roof edge, a zeppelin going by |

v1 has scenes 0 to 7, v2 scenes 0 to 23, v3 scenes 0 to 36, v4 scenes 0 to 56, v5 scenes 0 to 75, v6 scenes 0 to 87, v7 scenes 0 to 94, v8 scenes 0 to 108, v9 scenes 0 to 113, v10 to v12 scenes 0 to 117.

## Releasing a version

1. Finish the work in `game/`, run the tests, and put the version number in
   `game/index.html`, `game/CHANGES.md` and the save key of `game/game.js`.
2. Add the version to `index.html`, put the output of `scripts/size.sh` under
   Size below, run `scripts/size.sh graph`, and commit.
3. Tag the commit with the next last number, `git tag -a v0.0.N -m "Untitled
   Zombie Game vN"`, and push both, `git push origin main v0.0.N`.

The workflow `.github/workflows/pages.yml` then builds the site with
`scripts/site.sh`: the top page, `game/` of main at `/game/`, and every tag
`v0.0.N` at `/vN/`. Tags are never moved or deleted.

## Tests

`game/tests/` holds a test per scene for the browser test driver in the
[CX playground](https://github.com/skycoin/skycoin-cx-playground)
(`browsertest`). Each test drives the scene with key presses and checks the
events the game prints.

`cx.wasm` and the scripts that run it come from the CX playground and live
in `runtime/cx/`. v1 to v7 load `sha1-d6d4e8abd0/`, and v8 to v10 load
`sha1-0c0c9010c4/`, built with the CX fix of skycoin-cx #874. v11 loads
`sha1-8149afe627/`, whose vm runs the whole game (skycoin-cx #914). v12 loads
`sha1-85d2cbb005/`, built from skycoin-cx 78848e77e3e8, which takes the new names
of the CX library functions. The game is the `.cx` files.

## Sign texts

The protest sign texts, the made up neon sign names, the story texts, the
Lenin lines and the goal lines are marked lists in
`game/00-005-survival.state.SurvivalStateInitFon.cx`. The ones that await
decisions are placeholders.

## Screenshots

The `shots/` folder holds screenshots taken in headless Brave, `v2-*.png`
for v2, `v3-*.png` for v3, `v4-*.png` for v4, `v5-*.png` for v5, `v6-*.png` for v6, `v7-*.png` for v7 and `v10-*.png` for v10 (`v7-r1-*` to `v7-r3-*` and `v7-hall-r1-*` to `v7-hall-r3-*` are the revision rounds).

## Tasks

`tasks/` holds the improvement loop requested in 6712: a folder per
problem or area for improvement found in a review, its status and its
result in a plain text `task.txt`, named `yymmdd-NNNNN-name`, and
`tasks/CHANGELOG.txt`, the change list.

## Design documents

`docs/` holds the prompt export, the world design, the stage plan and
the review findings. `patches/` holds fixes for the saved versions, to
apply to the version in progress.

## Code rules

From v8 on the code follows the designer's rules in `docs/rules/` (rules,
naming, checklist, refactor plan); `AGENTS.md` sums them up.
`scripts/scan.sh game` finds the violations and `tasks/INDEX.txt` lists the
task folder for each.

## Size

The CX code of `game/` per package, from `scripts/size.sh`. One function, type
or enum has a file of its own.

| package | files | functions | code | comment | blank |
|---|---:|---:|---:|---:|---:|
| invasion | 72 | 72 | 2542 | 226 | 155 |
| npc | 66 | 66 | 2274 | 141 | 131 |
| player | 62 | 62 | 1902 | 80 | 124 |
| state | 54 | 7 | 1825 | 310 | 135 |
| site | 67 | 67 | 1753 | 159 | 145 |
| main | 15 | 15 | 1717 | 130 | 33 |
| world | 55 | 55 | 1463 | 131 | 128 |
| render | 59 | 59 | 1193 | 116 | 126 |
| combat | 15 | 15 | 831 | 59 | 29 |
| vehicle | 25 | 25 | 704 | 47 | 50 |
| item | 12 | 12 | 256 | 16 | 24 |
| math | 13 | 13 | 106 | 8 | 17 |
| radio | 4 | 4 | 66 | 3 | 8 |
| **total** | 519 | 472 | 16632 | 1426 | 1105 |

Which package imports which, from `scripts/size.sh graph`. The number is how many
files import it. All packages import `state`, so those arrows are left out.

![Package graph](docs/package-graph.svg)
