# 0031 Tests lose early events in long scenes

- Status: open
- Version: v5
- Kind: improvement (test)

## Problem or area

`window.gameLines` keeps the last N lines, and the `@hud` lines fill it.
v4 added a fourth `@hud` line and `walkway` lost its first event until
the cap went from 400 to 1600 lines.

## Plan

Keep events and `@hud` lines apart: `gameLines` for events only, and
`gameState` for the HUD, so the cap no longer matters.
