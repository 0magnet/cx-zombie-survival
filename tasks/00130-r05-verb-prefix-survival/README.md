# 00130 R05: verbs named <System>[<Object>]<Verb>Fof|Fon, system survival

- Status: open
- Version: v8
- Kind: refactor (Synth rules 2026-12-16)
- Rule: R05, verbs named <System>[<Object>]<Verb>Fof|Fon. See docs/rules/RULES.md.
- Plan step: 6 of docs/rules/REFACTOR-PLAN.md
- Found by: `scripts/scan.sh v8 R05`
- Count: 23 (line numbers count without the `// task` comments)

## Fix

Rename each verb to <System>[<Object>]<Verb>Fof|Fon with the owning system of docs/rules/NAMING.md, and move it to that system's package. Delete this folder and the `// task 00130` comments in the commit that fixes the last line below, and update tasks/INDEX.md.

## Violations

- `main.cx:109` `argumentNumber`: verb lacks system prefix Survival
- `main.cx:1106` `invasionSceneStart`: verb lacks system prefix Survival
- `main.cx:1118` `invasionStage`: verb lacks system prefix Survival
- `main.cx:1140` `sceneUpdateV5`: verb lacks system prefix Survival
- `main.cx:123` `worldReset`: verb lacks system prefix Survival
- `main.cx:150` `zombiesClear`: verb lacks system prefix Survival
- `main.cx:162` `playerPlace`: verb lacks system prefix Survival
- `main.cx:171` `survivorPlace`: verb lacks system prefix Survival
- `main.cx:182` `sceneSetup`: verb lacks system prefix Survival
- `main.cx:441` `sceneUnderPlace`: verb lacks system prefix Survival
- `main.cx:450` `sceneSetupV4`: verb lacks system prefix Survival
- `main.cx:575` `trailUpdate`: verb lacks system prefix Survival
- `main.cx:633` `meleeDummyAdd`: verb lacks system prefix Survival
- `main.cx:644` `sceneUpdate`: verb lacks system prefix Survival
- `main.cx:668` `regionUpdate`: verb lacks system prefix Survival
- `main.cx:694` `boolNumber`: verb lacks system prefix Survival
- `main.cx:701` `hudSend`: verb lacks system prefix Survival
- `main.cx:726` `hudSendV4`: verb lacks system prefix Survival
- `main.cx:861` `pickupsDraw`: verb lacks system prefix Survival
- `main.cx:897` `perfAdd`: verb lacks system prefix Survival
- `main.cx:921` `roundI`: verb lacks system prefix Survival
- `main.cx:930` `hudSendV5`: verb lacks system prefix Survival
- `main.cx:938` `sceneSetupV5`: verb lacks system prefix Survival
