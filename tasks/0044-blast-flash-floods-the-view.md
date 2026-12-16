# 0044 A near blast floods the whole view red

- Status: done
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

## Result

The blast light is orange, lasts 0.28 s and its power falls to 0.33 of
full when the blast is within 4 m of the player (`invasionBlast`). The
hurt tint in the fragment shader is strong at the screen edges and
light in the middle. Scene 76 drops a shell 3 m from the player; test
`v6/tests/blast-near` checks the light power line `@ev blast light 33`
and saves the frame.
