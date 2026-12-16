# 0043 Draw each model with one call, not one call per part

- Status: open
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
