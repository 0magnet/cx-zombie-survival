# 0018 The first metro station, the sewer and the zombie generator

- Status: done
- Version: v4
- Kind: feature

## Problem or area

v4 scope: the first metro station and a stretch of sewer, dark, with the
flashlight, and one zombie generator the player can break.

## Plan

A kiosk stair in the city leads down (needs the flashlight). The station
has a platform, a stopped train and a bore hole; a corridor leads to a
sewer with a channel and walkways, and a chamber with the generator. It
spawns a zombie every 9 s while it runs and stops the manhole zombies
when broken. Melee or the pistol break it.

## Result

`v4/under.cx`, dark lighting and the flashlight beam in `v4/render.cx`.
Scenes 47 to 49, 54, 55. Tests `metro`, `metro-dark`, `generator`,
`generator-spawn`, `station-view`. Commit: see CHANGELOG.
