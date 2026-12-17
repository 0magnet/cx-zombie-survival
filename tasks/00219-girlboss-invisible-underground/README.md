# 00219 Girl bosses are invisible in the sewer

- Status: open
- Version: v8
- Kind: bug (Synth, 2026-12-16)

## Problem

Synth: the girl bosses are invisible in the sewer.

Cause, read from the code: the frame loop in `v8/main.cx` draws the
survivors (`survivorsDraw`) only in the branch for above ground. When
`player.under` is set it draws the underground, the farm, the hall and the
invasion, but no survivors, so companions who follow the player down are
not drawn. Pickups, marchers and soldiers are skipped the same way.

Repro: the `companion-stairs` test (scene 67) takes a companion down the
stairs; with the girl boss of scene 14 as companion (G to follow), walk down
into the metro; she is gone from view while `@ev` lines show her following.

## Plan

Draw the survivors in both branches (they are culled by distance and view
already). A play test: a companion follows the player into the metro and
a screenshot shows her. Trivial in the current structure, so it is done in
plan step 1 before the refactor moves the draw calls.
