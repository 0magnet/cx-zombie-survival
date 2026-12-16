# 0044 A near blast floods the whole view red

- Status: open
- Version: v6
- Kind: bug

## Problem or area

In the v5 invasion test (`v5/tests/invasion`, screenshot battle.png) a
bomb landing near the player turns the whole screen dark red for a
moment, with a mole tank close in front: nothing can be read. The blast
light is a strong red point light, and the player's hurt tint adds to it.

## Plan

Make the blast light orange and shorter, cap its power near the camera,
and keep the hurt tint to the screen edges.
