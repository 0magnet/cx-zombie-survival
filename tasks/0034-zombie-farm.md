# 0034 The zombie farm in the sewers

- Status: done
- Version: v5
- Kind: feature

## Problem or area

Stage plan v5 scope: the zombie farm in the sewers, reached from the v4
underground (6670: "the zombie generators are in the sewers, and the
zombie farm is there too"). The stage plan proposes that the farm sits
behind the generators.

## Plan

A hall south of the v4 sewer behind a blast door at the plank bridge.
The door is sealed while the generator runs and opens when it breaks.
Inside: two rows of glass vats that grow zombies, three red feed tanks
at the far end, and a service shaft with a hatch up to the lawns. While
the farm runs and the player is inside, a vat lets out a zombie every
8 s, up to four. Melee and the pistol break the tanks.

## Result

Done in v5 (0339d72), `v5/farm.cx`. Tests `v5/tests/farm-door` (57: sealed while the generator runs), `farm-walk` (73: opens when it breaks, walk in), `farm-view` (59) and `farm` (58).
