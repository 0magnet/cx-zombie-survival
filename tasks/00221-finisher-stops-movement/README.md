# 00221 A finisher should not stop the player's movement

- Status: open
- Version: v8
- Kind: bug (Synth, 2026-12-16)

## Problem

Synth: a finisher should not stop the player's movement.

Cause, read from the code: `playerUpdate` in `v8/player.cx` returns early
while `player.state == StateFinisher`, before the mouse look and the walk,
and `interact` ignores E in that state, so the player stands still and
cannot look around until the finisher ends.

Repro: scene 3, 4 or 5 (a finisher), hold W and move the mouse during the
finisher; the position and the view do not change.

## Plan

Keep the look and the walk running during a finisher (the held zombie
moves with the player, or the finisher lets go when the player moves too
far from it). A play test: scene 3, hold W during the finisher, the
player's position changes and the finisher still ends with `@ev` kill.
