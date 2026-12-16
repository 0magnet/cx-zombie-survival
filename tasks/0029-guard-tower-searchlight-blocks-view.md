# 0029 The guard tower searchlight fills the view from the tower

- Status: done
- Version: v5
- Kind: bug

## Problem or area

Found in the v4 review. Standing on the guard tower platform the
searchlight housing sits in front of the eye and fills half the screen
(the first v4 base view shot, from (134.5, 4, -36)).

## Plan

Move the searchlight to the tower's outer corner, lower it, and add a
scene that looks out from the tower.

## Result

Done in v5 (0339d72). The searchlight hangs at the platform corner below the eye. Test `v5/tests/tower-view` (65) checks the light sits 17 tenths of a metre below the eye.
