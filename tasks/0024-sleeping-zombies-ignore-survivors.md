# 0024 Sleeping zombies ignore survivors and soldiers

- Status: open
- Version: v5
- Kind: improvement

## Problem or area

An idle zombie more than 60 m from the player returns early in
`zombieUpdate`, even with a survivor next to it (review-findings
section 2). In v4 the same holds for soldiers: zombies never attack them.

## Plan

Let zombies near survivors or soldiers wake, and let them attack
soldiers, without paying for every zombie each frame (see 0005).
