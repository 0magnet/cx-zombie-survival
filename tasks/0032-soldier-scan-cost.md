# 0032 Soldiers cost about 3 ms a frame near the base

- Status: open
- Version: v5
- Kind: improvement

## Problem or area

The `people` time in `@perf` rises from about 1.2 ms in the city to about
4 ms looking over the base (scene 53), from the soldiers' scans and line
checks.

## Plan

Scan only zombies in the base's grid cells, and skip soldiers far from
the player more often.
