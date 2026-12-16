# 0023 HUD positions truncate toward zero

- Status: open
- Version: v5
- Kind: improvement

## Problem or area

`hudSend` casts positions with `f32.i32`, so -33.9 shows as -33
(review-findings section 2). Tests read it fine; it is cosmetic.

## Plan

Round instead of truncating, and check the tests that read px pz.
