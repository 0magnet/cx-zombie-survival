# 0013 The clue trail through the city and outskirts

- Status: done
- Version: v4
- Kind: feature

## Problem or area

The v4 scope (6712, stage plan): clues that lead the player from the
city to the outskirts, the base and below the street, to where the
zombies come from.

## Plan

Five clues read with E: a burst manhole in the city that zombies climb
out of, a sunken lawn in the outskirts that shakes, the base's
seismograph, a bore hole in the metro station and the plate on the
zombie generator. Texts are placeholders (task 0016).

## Result

`v4/clues.cx`. Scenes 40, 41, 42, 50. Tests `seismograph`, `manhole`,
`tremor`, `clue-trail` (walks the whole trail and breaks the generator).
Commit: see CHANGELOG.
