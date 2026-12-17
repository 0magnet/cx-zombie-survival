# 00234 Calls between systems in both directions

- Status: open
- Version: v8
- Kind: refactor (rule R18)

## Problem

With the systems of docs/rules/NAMING.md, 22 pairs of systems call each other in both directions today (calls one way / the other): combat-invasion 3/10, combat-npc 22/3, combat-player 8/2, combat-render 9/2, combat-site 4/5, combat-survival 2/7, invasion-render 230/3, invasion-site 11/47, invasion-survival 15/29, item-player 7/7, npc-player 13/2, npc-render 140/5, npc-site 3/29, npc-vehicle 4/4, npc-world 18/2, player-site 5/39, player-vehicle 5/8, player-world 16/12, render-site 2/315, site-survival 46/25, site-world 231/9, survival-vehicle 10/2.

## Plan

In the split step every call from a lower to a higher system number goes: reads become field reads of the state, writes go through the owner's outbox pool, model building moves to the owning system.
