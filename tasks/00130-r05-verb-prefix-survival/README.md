# 00130 R05: verbs named <System>[<Object>]<Verb>Fof|Fon, system survival

- Status: open
- Version: v8
- Kind: refactor (Synth rules 2026-12-16)
- Rule: R05, verbs named <System>[<Object>]<Verb>Fof|Fon. See docs/rules/RULES.md.
- Plan step: 6 of docs/rules/REFACTOR-PLAN.md
- Found by: `scripts/scan.sh v8 R05`
- Count: 18 (line numbers count without the `// task` comments)

## Fix

Rename each verb to <System>[<Object>]<Verb>Fof|Fon with the owning system of docs/rules/NAMING.md, and move it to that system's package. Delete this folder and the `// task 00130` comments in the commit that fixes the last line below, and update tasks/INDEX.md.

## Violations

- `main.cx:1007` `sceneUnderPlace`: verb lacks system prefix Survival
- `main.cx:1021` `trailUpdate`: verb lacks system prefix Survival
- `main.cx:1079` `meleeDummyAdd`: verb lacks system prefix Survival
- `main.cx:1090` `sceneUpdate`: verb lacks system prefix Survival
- `main.cx:109` `argumentNumber`: verb lacks system prefix Survival
- `main.cx:1166` `regionUpdate`: verb lacks system prefix Survival
- `main.cx:1192` `boolNumber`: verb lacks system prefix Survival
- `main.cx:1199` `hudSend`: verb lacks system prefix Survival
- `main.cx:123` `worldReset`: verb lacks system prefix Survival
- `main.cx:1375` `pickupsDraw`: verb lacks system prefix Survival
- `main.cx:1411` `perfAdd`: verb lacks system prefix Survival
- `main.cx:1435` `roundI`: verb lacks system prefix Survival
- `main.cx:1444` `invasionSceneStart`: verb lacks system prefix Survival
- `main.cx:1466` `invasionStage`: verb lacks system prefix Survival
- `main.cx:221` `zombiesClear`: verb lacks system prefix Survival
- `main.cx:233` `playerPlace`: verb lacks system prefix Survival
- `main.cx:242` `survivorPlace`: verb lacks system prefix Survival
- `main.cx:253` `sceneSetup`: verb lacks system prefix Survival
