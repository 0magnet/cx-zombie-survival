# 0024 Sleeping zombies ignore survivors and soldiers

- Status: done
- Version: v5
- Kind: improvement

## Problem or area

An idle zombie more than 60 m from the player returns early in
`zombieUpdate`, even with a survivor next to it (review-findings
section 2). In v4 the same holds for soldiers: zombies never attack them.

## Plan

Let zombies near survivors or soldiers wake, and let them attack
soldiers, without paying for every zombie each frame (see 0005).

## Result

Done in v5 (0339d72). A sleeper wakes (`@ev zombie wake i`) when a survivor is within 14 m of it or a soldier near the base is. Test `v5/tests/zombie-wake` (scene 70).
