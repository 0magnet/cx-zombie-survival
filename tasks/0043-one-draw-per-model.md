# 0043 Draw each model with one call, not one call per part

- Status: done
- Version: v6
- Kind: improvement

## Problem or area

The invasion scenes run well below the rest of the game (see the v5 perf
table in task 0039). Each part of a model is its own draw call with four
uniforms set from CX, and a test that skipped the uniform calls cut the
draw time of scene 60 from 28.7 ms to 18.8 ms at the same draw count, so
the CX side of each part, not the GPU, is the cost.

## Plan

Bake each model kind (trooper, soldier, zombie body, mole tank,
zeppelin) into its own mesh once, as the static world already is, and
draw it with one call and one transform. Animated limbs stay separate
parts. Measure scenes 7, 60 and 68 before and after over several runs.

## Result

Troopers, mole tanks, zeppelins, zombie bodies and Army soldiers are
baked into the shared vertex buffer at start and drawn with one call
each (`modelsBake`, `modelDraw` in `v6/render.cx`). Parts that move on
their own stay parts. With it, troopers think less often when far, and
the collision grid has 5 m cells.

Headless Brave on the real GPU (gl-egl), three rounds with v4, v5 and v6
alternated in each round, load average 2.8 to 3.8. Median fps of the
three runs, and draws per frame:

| place | v4 scene | v4 | v5 scene | v5 | v6 | draws v4 / v5 / v6 |
| --- | --- | --- | --- | --- | --- | --- |
| outskirts invasion | 21 | 29 | 60 | 22 | 28 | 216 / 302 / 127 |
| city invasion | 29 | 25 | 68 | 19 | 25 | 217 / 334 / 164 |
| survivor street | 7 | 20 | 7 | 21 | 23 | 256 / 266 / 165 |
| roof | 0 | 39 | 0 | 41 | 42 | 67 / 67 / 67 |

The city invasion matches v4 and the outskirts invasion is within one
frame of it (28 against 29, the runs spread 28 to 31), although v6 draws
a whole invasion there that v4 does not have.
