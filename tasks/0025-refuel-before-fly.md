# 0025 E at the glider refuels before it flies

- Status: done
- Version: v5
- Kind: design question

## Problem or area

With a fuel can and fuel under 95, E at the glider refuels instead of
mounting (review-findings section 2). Probably intended; decide.

## Plan

Keep it unless play shows it gets in the way.

## Result

Done in v5 (0339d72). The prompt now reads "E  pour the fuel can into the glider, then E again to fly". The two step behavior stays. No test: the v4 glider-fuel test still covers the behavior.
