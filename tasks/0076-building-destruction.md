# 0076 Buildings that break, collapse and leave rubble

- Status: open
- Version: v8
- Kind: feature (Synth 6746)

## Problem or area

The giant robot of the late game (task 0075) levels buildings. The city
is one static captured mesh; no building can change.

## Plan

- Keep each building that can fall as its own baked model instead of
  part of the world mesh, so it can be hidden and replaced.
- On a hit past its health, swap it for a few baked chunk models that
  fall with simple gravity and spin, a dust burst from the particle
  pool, and leave a baked rubble pile as a solid of lower height.
- The collision grid updates the cells under the building.
- Budget: within the invasion scene's frame rate, about 10% (measure as
  in task 0070); chunks are a fixed small pool, one draw each.
