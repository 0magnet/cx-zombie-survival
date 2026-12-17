# 00232 Mole tanks: a fuel tank that burns and explodes

- Status: open
- Version: v8
- Kind: feature (Synth, 2026-12-16)

## Problem

Synth: mole tanks get a visible fuel tank. When a mole is shot or hit with any weapon it starts burning (flames on it) and explodes after a short delay, killing or hurting invaders and the player in range.

## Plan

Add the tank to the mole model, a burning state with a fuse time and flames, then a blast through `invasionBlast` that hurts troopers, moles and the player in range. Play test: shoot a mole, `@ev mole burn`, then `@ev mole blast` and a nearby invader down.
