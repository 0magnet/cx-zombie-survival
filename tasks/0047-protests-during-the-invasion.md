# 0047 Street protests carry on during the invasion

- Status: done
- Version: v6
- Kind: bug

## Problem or area

In `v5/tests/mole` (surfaced.png) the outskirts protest marches between
the player and a mole tank that has just come up, signs raised as if
nothing were happening.

## Plan

When the invasion starts the protesters scatter and run home, and the
marches stop. Check with Synth whether some should join the fight.

## Result

When the invasion is on and the player is on the street, the marchers
drop their signs, run away from the player at 4.2 m/s, turn at walls
and leave after 7 to 9 s (`marchersFlee` in `v6/protest.cx`). Scene 78
starts the invasion beside the outskirts march; test
`v6/tests/protest-scatter` checks `@ev protest scatter` and
`@ev marcher home`. Whether some join the fight is task 0050.
