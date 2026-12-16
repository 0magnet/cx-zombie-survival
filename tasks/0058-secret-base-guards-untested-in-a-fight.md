# 0058 The secret base guards are never tested in a fight

- Status: open
- Version: v7
- Kind: improvement

## Problem or area

v6 lets invaders think and draw below the street while the player is in
the secret base (`story.inBase` in `v6/invasion.cx`), and adds a height
check so a soldier only sees a player on its own level. The base scenes
hold the guards' fire for the screenshots, so no test shows the guards
shooting, taking hits or dying 40 m down.

## Plan

A scene in the command room with the guards awake, and a test that
fights them with the pistol.
