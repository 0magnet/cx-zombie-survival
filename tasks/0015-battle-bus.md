# 0015 The battle bus and its first upgrade

- Status: done
- Version: v4
- Kind: feature

## Problem or area

v4 scope: the battle bus with its first upgrade.

## Plan

A school bus parked in the motor pool. E at the door gets in, W S A D
drive, it runs zombies down. Standing still, zombies reach in through the
windows and hurt the driver. The first upgrade, window plates crafted at
a workbench from two steel sheets and bolts, stops that.

## Result

`v4/bus.cx`, recipe in `v4/craft.cx`. Scenes 43 to 46, 56. Tests `bus`,
`bus-window`, `bus-plates`, `base-bench`, `bus-view`. Commit: see CHANGELOG.
