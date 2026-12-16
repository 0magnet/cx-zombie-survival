# CX Zombie Survival

A first-person zombie survival game written in [CX](https://github.com/skycoin/skycoin-cx)
and drawn with WebGL in the browser. The name is a working title.

Play it at https://0magnet.github.io/cx-zombie-survival/

Each version is kept in its own folder and stays playable. `v1/CHANGES.md`
says what v1 has, and `v2/CHANGES.md`, `v3/CHANGES.md` and `v4/CHANGES.md` what v2, v3 and v4
changed and why.

## Running it locally

Serve the repository folder with any static file server and open `v4/`.
With the skywire CLI:

    skywire cli util serve -a 127.0.0.1:8080 .

Then open http://localhost:8080/v4/. `?fps` shows the frame rate in the
log. `?slow=N` runs the game N times slower, for frame by frame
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

v1 has scenes 0 to 7, v2 scenes 0 to 23, v3 scenes 0 to 36, v4 scenes 0 to 56.

## Tests

`v4/tests/` holds a test per scene for the browser test driver in the
[CX playground](https://github.com/skycoin/skycoin-cx-playground)
(`browsertest`). Each test drives the scene with key presses and checks the
events the game prints.

`cx.wasm` and the scripts next to it come from the CX playground. The game
is the `.cx` files.

## Sign texts

The protest signs show placeholder text. The texts are one marked list at
the top of `v4/signs.cx`. The made up neon sign names are listed below it.

## Screenshots

The `shots/` folder holds screenshots taken in headless Brave, `v2-*.png`
for v2, `v3-*.png` for v3 and `v4-*.png` for v4.

## Tasks

`tasks/` holds the improvement loop Synth asked for in 6712: a file per
problem or area for improvement found in a review, its status and its
result, and `tasks/CHANGELOG.md`, the change list.

## Design documents

`docs/` holds the prompt export, the world design, the stage plan and
the review findings. `patches/` holds fixes for the saved versions, to
apply to the version in progress.
