# 0031 Tests lose early events in long scenes

- Status: done
- Version: v5
- Kind: improvement (test)

## Problem or area

`window.gameLines` keeps the last N lines, and the `@hud` lines fill it.
v4 added a fourth `@hud` line and `walkway` lost its first event until
the cap went from 400 to 1600 lines.

## Plan

Keep events and `@hud` lines apart: `gameLines` for events only, and
`gameState` for the HUD, so the cap no longer matters.

## Result

Done in v5 (0339d72). `@hud` lines no longer go to gameLines, `@perf` lines go to window.gamePerfLines, and gameLines holds 4000 lines.
