# 0026 Girl boss charges by distance, not by the player's view

- Status: open
- Version: v5
- Kind: improvement

## Problem or area

6620 says she charges zombies "only if in player view". The game uses
distance leashes (35 m from the player, 26 m from home).

## Plan

Use the player's view cone with a line of sight check instead.
