# 00261 The rally view is blocked

- Status: open
- Version: v8
- Kind: bug (Synth, 2026-12-16)
- When: step 2b, the bug step right after step 2

## Problem

Synth: the rally view is blocked. He is sending the angles. The rally scene's default camera (scene 88, SceneRally in rally.cx) must have a clear view of the torch march.

## Plan

Move the scene 88 camera to Synth's angles once they arrive (until then a spot with a clear line to the march), and add a play test that the march fills the frame.
