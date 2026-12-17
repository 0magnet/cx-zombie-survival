# 00229 The player cannot leave the oil rig

- Status: open
- Version: v8
- Kind: bug (Synth, 2026-12-16)

## Problem

Synth: leaving the oil rig does not work. The way back is the cargo lift down to the rig dock (`coastInteract`, `v8/coast.cx`) and the speed boat tied up there. Repro: the `rig-leave` test (scene 96) starts on the deck at the lift with the boat at the rig dock, presses E for the lift and E for the boat.

## Plan

Find which step fails from the test, fix it, keep the test.
