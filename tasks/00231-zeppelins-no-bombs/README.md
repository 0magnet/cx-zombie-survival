# 00231 Zeppelins stop dropping bombs

- Status: open
- Version: v8
- Kind: change (Synth, 2026-12-16)

## Problem

Synth: the zeppelins (blimps) should stop dropping bombs and just stay in the sky. `zeppelinsUpdate` in `v8/invasion.cx` calls `bombDrop`.

## Plan

Remove the bomb drops; the zeppelins keep flying and stay shootable. Update the tests that expect bombs (bus-bomb, blast-near, zeppelin) to the new behavior; blasts from mole tanks stay.
