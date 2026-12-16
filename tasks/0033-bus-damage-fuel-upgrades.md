# 0033 The bus takes no damage and needs no fuel

- Status: in progress
- Version: v5
- Kind: design question

## Problem or area

The v4 bus has one upgrade and is otherwise unbreakable and runs
forever. The glider has fuel; the bus does not.

## Plan

Decide with task 0021 (Synth) before adding bus health, fuel and the
next upgrades (ram plow, roof hatch).

## Result

Damage done in v5 (0339d72): the bus has 100 health, the window plates halve damage, and a wrecked bus (`@ev bus wrecked`) throws the driver out and cannot be mounted. Test `v5/tests/bus-bomb` (72). Fuel and further upgrades stay open until Synth answers task 0021.
