# 00220 The camera glitches with the gun, aiming and some weapons

- Status: open
- Version: v8
- Kind: bug (Synth, 2026-12-16)

## Problem

Synth: the camera glitches when using the gun, when aiming, and with
certain weapons. No cause found yet in phase 1.

Places to check, from the code: the pistol recoil (`player.muzzle` in
`viewDraw`, `v8/view.cx`), the weapon swing poses that set a yaw and pitch
(`swingPose` in `v8/view.cx`), the mouse look (`playerLook`,
`v8/player.cx`) and the pointer lock offsets in `v8/game.js`, which sum
`movementX` into `offsetX`; a jump there turns the view at once.

Repro to build: scene 13 (pistol) with `?slow=4`, fire with the mouse held
and moving, screenshot every frame, and log `player.yaw` and
`player.pitch` per frame; then the same with the axe (scene 35) and the
knife (scene 33).

## Plan

Find the frame where the view jumps, fix the cause, and add a play test
that fires and swings while turning and checks that yaw and pitch change
smoothly.
