# 00082 R01: Fof and Fon suffix on every function and its file, system survival

- Status: open
- Version: v8
- Kind: refactor (Synth rules 2026-12-16)
- Rule: R01, Fof and Fon suffix on every function and its file. See docs/rules/RULES.md.
- Plan step: 6 of docs/rules/REFACTOR-PLAN.md
- Found by: `scripts/scan.sh v8 R01`
- Count: 23 (line numbers count without the `// task` comments)

## Fix

Rename each function with the suffix the scan asks for (Fon writes state, draws, prints or calls a Fon; Fof does none of these). Delete this folder and the `// task 00082` comments in the commit that fixes the last line below, and update tasks/INDEX.md.

## Violations

- `main.cx:109` `argumentNumber`: no suffix, wants Fof
- `main.cx:1106` `invasionSceneStart`: no suffix, wants Fon
- `main.cx:1118` `invasionStage`: no suffix, wants Fon
- `main.cx:1140` `sceneUpdateV5`: no suffix, wants Fon
- `main.cx:123` `worldReset`: no suffix, wants Fon
- `main.cx:150` `zombiesClear`: no suffix, wants Fon
- `main.cx:162` `playerPlace`: no suffix, wants Fon
- `main.cx:171` `survivorPlace`: no suffix, wants Fon
- `main.cx:182` `sceneSetup`: no suffix, wants Fon
- `main.cx:441` `sceneUnderPlace`: no suffix, wants Fon
- `main.cx:450` `sceneSetupV4`: no suffix, wants Fon
- `main.cx:575` `trailUpdate`: no suffix, wants Fon
- `main.cx:633` `meleeDummyAdd`: no suffix, wants Fon
- `main.cx:644` `sceneUpdate`: no suffix, wants Fon
- `main.cx:668` `regionUpdate`: no suffix, wants Fon
- `main.cx:694` `boolNumber`: no suffix, wants Fof
- `main.cx:701` `hudSend`: no suffix, wants Fon
- `main.cx:726` `hudSendV4`: no suffix, wants Fon
- `main.cx:861` `pickupsDraw`: no suffix, wants Fon
- `main.cx:897` `perfAdd`: no suffix, wants Fon
- `main.cx:921` `roundI`: no suffix, wants Fof
- `main.cx:930` `hudSendV5`: no suffix, wants Fon
- `main.cx:938` `sceneSetupV5`: no suffix, wants Fon
