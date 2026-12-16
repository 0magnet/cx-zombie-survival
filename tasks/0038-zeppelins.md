# 0038 Zeppelins that drop bombs

- Status: done
- Version: v5
- Kind: feature

## Problem or area

6670 and 6672: zeppelins that carry the hammer and sickle and drop
bombs.

## Plan

A zeppelin flies across over where the player is, 30 to 40 m up, and
drops a bomb every 1.4 s while within 16 m of the player. Original
look: a red octagonal envelope lit by its own lamps, yellow tail fins,
a gondola with lit windows, two propellers, and the hammer and sickle
on its sides. Five pistol hits set it on fire; it comes down burning
and blows up where it lands.

## Result

Done in v5 (0339d72). Tests `v5/tests/zeppelin` (62: one pistol shot sets a damaged zeppelin burning, it comes down, a second one bombs) and `bus-bomb` (72).
