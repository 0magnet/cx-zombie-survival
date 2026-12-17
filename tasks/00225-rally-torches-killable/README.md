# 00225 The torch marchers cannot be killed

- Status: open
- Version: v8
- Kind: bug (Synth, 2026-12-16)

## Problem

Synth: the Leninists with torches (the rally marchers) cannot be killed, which is confusing. The rally crowd and the torch procession are baked models drawn by `rallyCrowdDraw` and `rallyDraw` in `v8/rally.cx`; shots and blows pass through them.

## Plan

A torch marcher that is hit turns into a trooper at its place (and takes the hit), so it fights and dies like a trooper and leaves loot; the baked figure is no longer drawn. Play test: scene 88 (the rally), shoot a torch marcher, `@ev rally hit` and a trooper kill.
