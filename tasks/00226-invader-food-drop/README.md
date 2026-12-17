# 00226 Invaders should drop food

- Status: open
- Version: v8
- Kind: bug (Synth, 2026-12-16)

## Problem

Synth: the Leninists should drop health food items a set percentage of the time. A dead trooper now leaves only pistol rounds (`troopersUpdate` in `v8/invasion.cx`).

## Plan

A dead trooper leaves a can of food 25 percent of the time (`TrooperFoodDropPercent`, for Synth to tune), with the other loot. Play test: kill troopers in a seeded scene until a can drops, `@ev loot food`.
