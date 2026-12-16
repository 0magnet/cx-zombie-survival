# 0030 finisher-death checks a fixed zombie index

- Status: done
- Version: v5
- Kind: improvement (test)

## Problem or area

`finisher-death` expects `@ev release 51`. The number is the slot of the
scene's zombie, so every version that spawns more zombies breaks it (it
was 41 in v3).

## Plan

Have the scene print the held zombie's index and check the release
against it.

## Result

Done in v5 (0339d72). The finisher scene prints `@ev finisher target N` and `v5/tests/finisher-death` checks the release of that index.
