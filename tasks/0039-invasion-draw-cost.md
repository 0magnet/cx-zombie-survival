# 0039 The invasion has to stay playable

- Status: done
- Version: v5
- Kind: improvement

## Problem or area

The first v5 run of scene 60 (three soldiers, two mole tanks and a
zeppelin) ran at 18 fps: 34 ms of drawing at about 450 draws and 20 ms
of update. Each part is its own draw call, and in CX each one costs
tens of microseconds.

## Plan

Near and far looks for every invader, fewer parts per model, the
emblem only on the side the camera sees, far soldiers thinking every
other frame, and measure.

## Result

Done in v5 (0339d72), as far as cheaper models go. Soldiers draw 12 parts
near and 3 to 4 past 15 m, mole tanks 13 near and 3 past 40 m, the
zeppelin about 20 with the emblem only on the side the camera sees,
blasts throw fewer bits, and soldiers past 26 m think every other frame.
Scene 60 went from about 450 draws to about 300. The `@perf` line now
also reports the invasion's own update time.

Frames a second in headless Brave on the real GPU, the mean of two
interleaved runs (v4 then v5 for each scene), with other work loading
the machine (load 3 to 11), so single numbers move by a third:

| Scene | v4 | v5 |
| --- | --- | --- |
| 0 roof | 36.7 | 37.1 |
| 7 horde | 15.1 | 13.5 |
| 21 outskirts | 24.2 | 18.6 |
| 29 | 16.7 | 19.7 |
| 53 base | 21.9 | 22.0 |
| 54 station | 43.6 | 35.7 |
| 56 plated bus | 39.0 | 39.3 |
| 59 farm | | 31.7 |
| 60 invasion, outskirts | | 18.3 |
| 68 invasion, city | | 15.4 |

Outside the invasion v5 is level with v4 within the noise. The invasion
runs about a quarter below the same places in v4: 300 to 330 draws
against about 210, and 4 to 6 ms of invasion update. Task 0043 is the
next step.
