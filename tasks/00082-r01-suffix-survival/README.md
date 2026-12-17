# 00082 R01: Fof and Fon suffix on every function and its file, system survival

- Status: open
- Version: v8
- Kind: refactor (Synth rules 2026-12-16)
- Rule: R01, Fof and Fon suffix on every function and its file. See docs/rules/RULES.md.
- Plan step: 6 of docs/rules/REFACTOR-PLAN.md
- Found by: `scripts/scan.sh v8 R01`
- Count: 18 (line numbers count without the `// task` comments)

## Fix

Rename each function with the suffix the scan asks for (Fon writes state, draws, prints or calls a Fon; Fof does none of these). Delete this folder and the `// task 00082` comments in the commit that fixes the last line below, and update tasks/INDEX.md.

## Violations

- `main.cx:1007` `sceneUnderPlace`: no suffix, wants Fon
- `main.cx:1021` `trailUpdate`: no suffix, wants Fon
- `main.cx:1079` `meleeDummyAdd`: no suffix, wants Fon
- `main.cx:1090` `sceneUpdate`: no suffix, wants Fon
- `main.cx:109` `argumentNumber`: no suffix, wants Fof
- `main.cx:1166` `regionUpdate`: no suffix, wants Fon
- `main.cx:1192` `boolNumber`: no suffix, wants Fof
- `main.cx:1199` `hudSend`: no suffix, wants Fon
- `main.cx:123` `worldReset`: no suffix, wants Fon
- `main.cx:1375` `pickupsDraw`: no suffix, wants Fon
- `main.cx:1411` `perfAdd`: no suffix, wants Fon
- `main.cx:1435` `roundI`: no suffix, wants Fof
- `main.cx:1444` `invasionSceneStart`: no suffix, wants Fon
- `main.cx:1466` `invasionStage`: no suffix, wants Fon
- `main.cx:221` `zombiesClear`: no suffix, wants Fon
- `main.cx:233` `playerPlace`: no suffix, wants Fon
- `main.cx:242` `survivorPlace`: no suffix, wants Fon
- `main.cx:253` `sceneSetup`: no suffix, wants Fon
