# 0048 The battle track has no volume control

- Status: done
- Version: v6
- Kind: improvement

## Problem or area

The v5 rock track starts when the farm falls and loops forever. There is
no key to mute it or turn it down, and it never changes with the fight.

## Plan

Add a music key (M) that steps the music through full, half and off, and
show it in the controls. Let the track drop to bass and drums when no
invader is near.

## Result

M steps the music through full, half and off (`game.js`), and the
cover lists the key. The program tells the page once a second whether an
invader is near (`@music near`); in a lull or below the street the
guitars drop out. Test `v6/tests/music-level` presses M three times in
the secret base and checks the three levels and `@music near 0`.
