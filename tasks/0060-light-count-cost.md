# 0060 v6 lights fill the old light table

- Status: open
- Version: v7
- Kind: improvement

## Problem or area

The coast, the rig and the base brought the light count past the old
cap of 96 (`@ev world ... lights 96` with the cap), so v6 raised
`LightMax` to 160. The light pick loops over every light; its cost with
the bigger table was not measured on its own.

## Plan

Measure the pick with 96 and 160 lights in scenes 7, 60 and 68 over
several runs, and skip lights below the street when the player is on it
and the other way round.
