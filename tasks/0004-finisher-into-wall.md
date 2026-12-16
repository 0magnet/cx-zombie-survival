# 0004 Finisher can push the zombie and the player into a wall

- Status: done
- Version: v4
- Kind: bug

## Problem or area

`finisherStart` places the zombie 1.1 m ahead and the stomp steps the
player 1.3 m forward, both without a wall check. Next to a wall the
zombie ends up inside it and the player walks into it (found reading
v3 `combat.cx`).

## Plan

Cast a ray ahead at the start. Hold the zombie short of the wall and
stop the stomp step short of it.

## Result

`player.finisherRoom` in `v4/combat.cx`. Scene 52, test
`v4/tests/finisher-wall` checks the player is not inside a solid after
the stomp. Commit: see CHANGELOG.
