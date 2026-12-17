# 00259 Soldiers warn the player about communists

- Status: open
- Version: v8
- Kind: small change (Synth, 2026-12-16)
- When: step 2b, the bug step right after step 2

## Problem

Synth: soldiers on patrol and at the base warn the player, with these lines verbatim: 'watch out for communists', 'i know the communists are behind this', 'keep your eyes out for communists', 'i cant prove the zombies are communists but I know they are behind this somehow', 'if i were communist. I would be poisoning our precious bodily fluids'. They also tell the player to check the water plant and the sewers for communists.

## Plan

Add the five lines verbatim to the soldier say table, plus a line sending the player to the water plant and the sewers. Soldiers say one when the player comes near, with a wait between lines.
