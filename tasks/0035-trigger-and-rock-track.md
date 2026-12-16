# 0035 The trigger and the rock battle track

- Status: done
- Version: v5
- Kind: feature

## Problem or area

6670: when the player destroys the zombie farm, a rock battle track
starts and the Soviet invasion begins. CX has no audio in the browser,
so the track has to be made in game.js with WebAudio, and it has to be
original.

## Plan

Breaking the third feed tank destroys the farm: the vats go dark, the
lights turn to a red alarm flicker, the hall shakes, the game prints
`@music battle` and the invasion starts. game.js plays an original
track made in code: a distorted power chord riff in E minor at 152
beats a minute, a bass, drums and a lead, 16 bars that loop.

## Result

Done in v5 (0339d72). Test `v5/tests/farm` (58) breaks the three tanks with the axe and checks `@ev farm destroyed`, `@music battle`, `@ev invasion start`, that the track is playing (window.gameMusic and bars scheduled), and that climbing the shaft brings `@ev invasion surface`. Test `v5/tests/music` renders 8 s of the track offline and checks it is loud, never silent and under full scale. Nobody has listened to it through speakers yet.
