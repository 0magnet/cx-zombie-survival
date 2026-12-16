# 0049 The particle update scans all 120 slots every frame

- Status: done
- Version: v6
- Kind: improvement

## Problem or area

particlesUpdate and particlesDraw walk all 120 slots whenever any
particle lives. In the invasion some particle is nearly always alive,
so the walk runs every frame at a few CX operations per empty slot.

## Plan

Keep the live particles packed at the front of the array (swap the last
live one into a dead slot) and loop only over the live count.

## Result

Live particles are packed at the front of the array; update and draw
loop over the live count only and a dead slot takes the last live one
(`v6/combat.cx`). Measured with 0043 (same table). The finisher, blast
and farm tests that make particles pass.
