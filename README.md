# CX Zombie Survival

A first-person zombie survival game written in [CX](https://github.com/skycoin/skycoin-cx)
and drawn with WebGL in the browser. The name is a working title.

Play it at https://0magnet.github.io/cx-zombie-survival/

Each version is kept in its own folder and stays playable. `v1/CHANGES.md`
says what v1 has, and later versions do the same.

## Running it locally

Serve the repository folder with any static file server and open `v1/`.
For example:

    python3 -m http.server -d . 8080

Then open http://localhost:8080/v1/. `?scene=N` starts a test scene: 0 the
roof, 2 the glider, 3 to 5 the finishers, 6 the radio, 7 the survivor.
`?fps` shows the frame rate in the log.

`cx.wasm` and the scripts next to it come from the
[CX playground](https://github.com/skycoin/skycoin-cx-playground). The game
is the `.cx` files.

## Screenshots

The `shots/` folder holds screenshots of v1 taken in headless Brave.
