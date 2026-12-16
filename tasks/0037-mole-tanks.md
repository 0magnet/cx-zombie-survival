# 0037 Mole tanks that come up through the ground

- Status: done
- Version: v5
- Kind: feature

## Problem or area

6668 and 6670: Soviet mole tanks come up through the ground.

## Plan

Every 24 s a mole tank digs up 16 to 26 m from the player: the ground
heaves and throws dirt and shakes the view for two seconds, then the
tank noses up out of the hole, two soldiers climb out, and it drives at
the player and lobs a shell every 5 s from up to 42 m. Original look:
a squat hull on tracks with a huge striped drill that turns, a stubby
turret and red stars. 280 health; melee, the pistol and blasts hurt it.

## Result

Done in v5 (0339d72). Tests `v5/tests/mole` (61: digs, surfaces, two soldiers climb out, it shells) and `mole-kill` (74: the axe breaks one).
