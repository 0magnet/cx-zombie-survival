# 00247 Do not gate the sewers on the flashlight

- Status: open
- Version: v8
- Kind: small change (Synth, 2026-12-16)
- When: step 2b, the bug step right after step 2

## Problem

Synth: don't gate the sewers on the flashlight. Today the station stairs refuse the player without a flashlight (PromptKioskDark, player.cx).

## Plan

Let the player take the kiosk stairs (player.cx, the only gate) without the flashlight. The dark stays dark; the flashlight only lights it. The clue trail step 3 (main.cx, "done = inventory[ItemFlashlight] > 0") must not hold the trail back either.
