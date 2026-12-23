# v11 changes

v11 is v10 on a faster CX runtime. The game itself is the same. The changes
of the versions before it are in `game/CHANGES.md` of their tags, `v0.0.1`
to `v0.0.10`.

## The whole game on the fast vm

CX has two loops that run a program, an old one and a fast one, the vm. One
function the vm cannot run keeps the whole program on the old loop. The
save and load code used `sys/reflect` and `os.Open`, so all of v10 ran on
the old loop. skycoin-cx #914 lets the vm run them, so all of v11 runs on
the vm.

Medians of three runs in headless Brave at 1024 by 768, on a machine with
an old built in GPU. CPU time is that of all browser processes. The GPU
limits the frame rate there, so it rises less than the CPU time falls.

| scene | CPU ms per frame, v10 | v11 | frames per second, v10 | v11 | seconds to load, v10 | v11 |
|---:|---:|---:|---:|---:|---:|---:|
| 0 | 32.9 | 10.5 | 34.2 | 35.9 | 26.4 | 19.1 |
| 60 | 38.5 | 13.6 | 30.2 | 32.7 | 38.3 | 20.2 |
| 68 | 39.7 | 11.8 | 29.9 | 33.6 | 37.1 | 20.3 |
| 75 | 48.1 | 19.7 | 22.9 | 23.6 | 37.2 | 21.1 |

## Pointer events

The new runtime listens to pointer events in place of mouse events, so
`game.js` corrects the position of those while the pointer is locked. The
test `mouse-look` clicks and moves with real mouse input.
