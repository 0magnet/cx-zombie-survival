# 0002 Slide contact kick hits through walls

- Status: done
- Version: v4
- Kind: bug

## Problem or area

v3 added a wall check to melee swings (`meleeReachClear`, test
`melee-wall`) but the slide's contact kick in `slideKicks` still only
checks distance, so a slide along a thin wall kicks zombies on the other
side.

## Plan

Use `meleeReachClear` in `slideKicks` too. Scene 51 slides at the alley
wall with a zombie just behind it.

## Result

`slideKicks` in `v4/combat.cx`. Test `v4/tests/slide-wall` checks there is
no `@ev slidekick` through the wall. Commit: see CHANGELOG.
