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
- `main.cx:1107` `invasionSceneStart`: no suffix, wants Fon
- `main.cx:1119` `invasionStage`: no suffix, wants Fon
- `main.cx:1141` `sceneUpdateV5`: no suffix, wants Fon
- `main.cx:123` `worldReset`: no suffix, wants Fon
- `main.cx:152` `zombiesClear`: no suffix, wants Fon
- `main.cx:164` `playerPlace`: no suffix, wants Fon
- `main.cx:173` `survivorPlace`: no suffix, wants Fon
- `main.cx:184` `sceneSetup`: no suffix, wants Fon
- `main.cx:443` `sceneUnderPlace`: no suffix, wants Fon
- `main.cx:452` `sceneSetupV4`: no suffix, wants Fon
- `main.cx:577` `trailUpdate`: no suffix, wants Fon
- `main.cx:635` `meleeDummyAdd`: no suffix, wants Fon
- `main.cx:646` `sceneUpdate`: no suffix, wants Fon
- `main.cx:670` `regionUpdate`: no suffix, wants Fon
- `main.cx:696` `boolNumber`: no suffix, wants Fof
- `main.cx:703` `hudSend`: no suffix, wants Fon
- `main.cx:728` `hudSendV4`: no suffix, wants Fon
- `main.cx:862` `pickupsDraw`: no suffix, wants Fon
- `main.cx:898` `perfAdd`: no suffix, wants Fon
- `main.cx:922` `roundI`: no suffix, wants Fof
- `main.cx:931` `hudSendV5`: no suffix, wants Fon
- `main.cx:939` `sceneSetupV5`: no suffix, wants Fon
