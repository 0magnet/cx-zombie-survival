# 00227 Companions left behind at transitions

- Status: open
- Version: v8
- Kind: bug (Synth, 2026-12-16)

## Problem

Synth: companions must come along when the player goes above or below ground (manhole, metro, farm shaft, drill shaft). `companionsBring` in `v8/survivor.cx` brings only companions within 16 m of the entry, and only the metro stairs and the farm shaft call it; the drill shaft lift on the rig (`v8/coast.cx`) does not.

## Plan

Bring every following companion from the one place every transition passes, `undergroundSet`, and set them beside the player. Play test: a companion 30 m away when the player takes the stairs arrives beside the player (`@ev companion under`), and the same up the farm shaft.
