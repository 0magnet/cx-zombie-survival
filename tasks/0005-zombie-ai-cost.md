# 0005 Zombie AI takes most of the frame in the city

- Status: open
- Version: v5
- Kind: improvement

## Problem or area

`@perf` lines in city scenes show the zombie update at 8 to 19 ms a
frame, more than drawing. Frame rates in the test runs are 18 to 40.

## Plan

Measure per function, then cut the work for zombies far from the player
(update every other frame past 40 m, cheaper stuck checks), keeping the
behavior tests green.
