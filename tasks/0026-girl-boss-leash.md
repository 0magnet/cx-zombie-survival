# 0026 Girl boss charges by distance, not by the player's view

- Status: done
- Version: v5
- Kind: improvement

## Problem or area

6620 says she charges zombies "only if in player view". The game uses
distance leashes (35 m from the player, 26 m from home).

## Plan

Use the player's view cone with a line of sight check instead.

## Result

Done in v5 (0339d72). girlBossSpot charges a zombie past 5 m only when playerSees it (within 45 m, inside the view cone, clear line from the eye). The 26 m home leash is gone. Test `v5/tests/girlboss-view` (scene 71) checks that she charges the zombie the player sees first, not the nearer one behind.
