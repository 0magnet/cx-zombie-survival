# 0003 finisher-death test fails under load

- Status: done
- Version: v4
- Kind: bug (test)

## Problem or area

`finisher-death` and `finisher-late-death` wait fixed wall clock times.
The game clamps a frame to 50 ms, so when the machine is busy the game
runs slower than the clock and the checks read the state too early.

## Plan

Wait on the game's own state (`wait-eval` on the event or state) instead
of fixed times.

## Result

Both tests in `v4/tests` wait on conditions. Passed in the full v4 runs.
Commit: see CHANGELOG.
