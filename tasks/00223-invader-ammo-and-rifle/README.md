# 00223 Invaders drop too little ammo and never a rifle

- Status: open
- Version: v8
- Kind: bug (Synth, 2026-12-16)

## Problem

Synth: the Leninist invaders do not drop enough ammo and never drop
rifles.

From the code: a dead trooper's loot in `troopersUpdate` (`v8/invasion.cx`)
gives the player 4 pistol rounds (`player.ammo + 4`, `@ev loot ammo`) and
nothing else. There is no rifle: the weapons are fists, knife, axe and
pistol (`WeaponFists` to `WeaponPistol` in `v8/player.cx`). The troopers
and soldiers carry rifles only as drawn models and a sound.

Repro: the `troopers` test (scene 63); kill a trooper and walk over him,
the log shows `@ev loot ammo` with 4 more rounds and no rifle.

## Plan

- Raise the ammo a dead trooper leaves (for example 12 rounds instead of
  4; the number goes to Synth with the fix).
- Add a rifle: a weapon slot (key 5), its view model, rate of fire,
  damage and range, its own rounds, and a rifle that a dead trooper drops
  now and then (for example one in three) as a pickup.
- A play test: scene 63, kill troopers until a rifle drops, pick it up,
  fire it and check `@ev loot ammo` with the new count, `@ev loot rifle`
  and a hit.
- In the refactor the rifle is built to the rules from the start (item
  and combat systems, Fof/Fon names), as plan step 1b.
