# 0028 Companions cannot ride the bus or follow below the street

- Status: done
- Version: v5
- Kind: improvement

## Problem or area

Found in the v4 review. Survivors who follow the player stay behind
when the player drives off in the bus or takes the metro stairs: the bus
has no seats for them and the stairs teleport only the player.

## Plan

Seat following companions in the bus (drawn in the rows) and bring them
down and up the station stairs with the player.

## Result

Done in v5 (0339d72). Following companions within 16 m take seats in the bus when the player mounts, ride in their rows and get out after the player (`@ev companion seat`, `unseat`). They come along down and up the station stairs and the farm shaft (`@ev companion under`, `up`). Tests `v5/tests/companion-bus` (66) and `v5/tests/companion-stairs` (67).
