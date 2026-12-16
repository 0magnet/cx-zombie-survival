# CX Zombie Survival

A first-person zombie survival game written in [CX](https://github.com/skycoin/skycoin-cx)
and drawn with WebGL in the browser. The name is a working title.

Play it at https://0magnet.github.io/cx-zombie-survival/

Each version is kept in its own folder and stays playable. `v1/CHANGES.md`
says what v1 has, and `v2/CHANGES.md` what v2 changed and why.

## Running it locally

Serve the repository folder with any static file server and open `v2/`.
With the skywire CLI:

    skywire cli util serve -a 127.0.0.1:8080 .

Then open http://localhost:8080/v2/. `?fps` shows the frame rate in the
log. `?scene=N` starts a test scene:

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

v1 has scenes 0 to 7.

## Tests

`v2/tests/` holds a test per scene for the browser test driver in the
[CX playground](https://github.com/skycoin/skycoin-cx-playground)
(`browsertest`). Each test drives the scene with key presses and checks the
events the game prints.

`cx.wasm` and the scripts next to it come from the CX playground. The game
is the `.cx` files.

## Sign texts

The protest signs show placeholder text. The texts are one marked list at
the top of `v2/signs.cx`.

## Screenshots

The `shots/` folder holds screenshots taken in headless Brave, `v2-*.png`
for v2.
