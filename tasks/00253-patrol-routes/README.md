# 00253 Enemies patrol, zombies wander

- Status: open
- Version: v8
- Kind: feature (Synth, 2026-12-16)
- When: after the refactor (step 8)

## Problem

Synth: enemies that don't see the player patrol or wander on patrol routes. Zombies wander randomly.

## Plan

Route points per patrol (troopers, soldiers, the 3 soldier squads of 00250); an enemy that has not seen the player walks its route. Idle zombies pick random nearby points instead of standing.
