# 0046 The invasion has no goal or end

- Status: needs Synth
- Version: v6
- Kind: design question

## Problem or area

Once the farm falls the waves come forever. v5 counts invaders down on
the HUD but nothing changes with the count, and nothing points the
player toward the coast and the oil rig, which are v6.

## Plan

Ask Synth how the invasion leads on: a count, a time, an event such as
a radio call, or reaching a place. Until then the waves go on.

## Placeholder in v6

Still open. v6 carries a placeholder so the game reaches its end: once
six invaders are down, or after 90 s of the invasion on the street, a
radio call (`storyLines[0]` in `v6/coast.cx`) sends the player to the
marina, and a goal line leads on to the rig, the secret base and the
Lenin figure. Synth decides the real trigger and the words.
