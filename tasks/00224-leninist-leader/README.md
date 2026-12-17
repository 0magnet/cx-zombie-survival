# 00224 No Leninist leader, no way to find and defeat Lenin

- Status: in progress
- Version: v8
- Kind: bug (Synth, 2026-12-16)

## Problem

Synth: there is no Leninist leader, and "no way to find and defeat
lenin". Lenin is the invaders' leader. In v7 the Lenin figure in the
secret base command room is a static model, and E in front of him shows
a placeholder ending card (`storyEnd`, `v8/coast.cx`).

## Plan

- Lenin is a live figure on his podium in the command room, spawned with
  his four guards when the player enters the secret base: 15 times a
  trooper's health, shots that hurt more than a trooper's, troopers fire
  sooner while he lives, and every 12 s he calls two more guards.
- Findable: the existing trail leads to him (the radio call once the
  invasion is on, the marina, the boat to the rig, the drill log, the
  shaft lift); the last goal line now says "find Lenin in the command
  room under the rig and defeat him".
- Defeat ends the invasion in the world (no more squads, mole tanks or
  airships) and does not end the game: the placeholder ending card is
  gone (task 0074, open world).
- Play test `lenin-fight` (scene 86): shoot Lenin with the rifle until
  `@ev lenin down`; the play-through test reaches him (`@ev lenin spawn`).
