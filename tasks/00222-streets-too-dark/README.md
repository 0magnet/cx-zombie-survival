# 00222 Streets too dark, some areas unreadable

- Status: open
- Version: v8
- Kind: bug (Synth, 2026-12-16)

## Problem

Synth: the streets are too dark to see and some areas are unreadable.

From the code: v3 made the city a night scene. The fog is near black
(`FogR`, `FogG`, `FogB` at about 0.07 and `FogDensity` 0.0145 in
`v8/render.cx`), the underground uses a darker fog still, and the light
comes from the sodium lamps, neon signs and a few point lights picked per
frame (`lightPickWait` and the light pool in `v8/render.cx`).

Repro: scenes 29 and 30 (the night street and the rooftops), 37 (the base
gate), 47 and 54 (the metro); take screenshots and measure the mean brightness
of each frame.

## Plan

Raise the ambient light and the fog color, give the lamps a wider reach,
and check each repro scene's screenshot against a brightness floor so a
later change cannot make it unreadable again. Measure the frame rate of
scenes 0, 60 and 75 before and after.
