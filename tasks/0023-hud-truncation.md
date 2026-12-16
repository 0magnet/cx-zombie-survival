# 0023 HUD positions truncate toward zero

- Status: done
- Version: v5
- Kind: improvement

## Problem or area

`hudSend` casts positions with `f32.i32`, so -33.9 shows as -33
(review-findings section 2). Tests read it fine; it is cosmetic.

## Plan

Round instead of truncating, and check the tests that read px pz.

## Result

Done in v5 (0339d72). hudSend rounds px, py and pz with roundI. Test `v5/tests/hud-round` checks that scene 24 reports px -29.
