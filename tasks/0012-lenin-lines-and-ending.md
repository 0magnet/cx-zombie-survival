# 0012 Lenin figure, his lines and the ending

- Status: needs Synth
- Version: v6
- Kind: design question

## Problem or area

v6 holds the Lenin figure and the ending. His look, his lines and whether
the game ends in a fight with him or another way are Synth's call.

## Plan

Wait for the answer before v6.

## Placeholder in v6

Still open. v6 has a working placeholder: a big cartoon figure in a
grey coat with a red armband and a cap, one arm thrown forward, on a
podium in the command room under the bay (`leninParts` in
`v6/coast.cx`), with signs that say it is a placeholder. His three
lines are `[LENIN LINE n, NEEDS SYNTH 0012]` (`leninLines`). E in front
of the podium shows a placeholder ending card with the player's counts
(`endingShow` in `v6/game.js`). Synth decides the look, the lines and
how the game ends: a fight, a talk, or something else.
