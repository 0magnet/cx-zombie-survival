# 00130 R05: verbs named <System>[<Object>]<Verb>Fof|Fon, system survival

- Status: open
- Version: v8
- Kind: refactor (Synth rules 2026-12-16)
- Rule: R05, verbs named <System>[<Object>]<Verb>Fof|Fon. See docs/rules/RULES.md.
- Plan step: 6 of docs/rules/REFACTOR-PLAN.md
- Found by: `scripts/scan.sh v8 R05`
- Count: 21 (line numbers count without the `// task` comments)

## Fix

Rename each verb to <System>[<Object>]<Verb>Fof|Fon with the owning system of docs/rules/NAMING.md, and move it to that system's package. Delete this folder and the `// task 00130` comments in the commit that fixes the last line below, and update tasks/INDEX.md.

## Violations

- `main.cx:1092` `invasionSceneStart`: verb lacks system prefix Survival
- `main.cx:109` `argumentNumber`: verb lacks system prefix Survival
- `main.cx:1104` `invasionStage`: verb lacks system prefix Survival
- `main.cx:1126` `sceneUpdateV5`: verb lacks system prefix Survival
- `main.cx:123` `worldReset`: verb lacks system prefix Survival
- `main.cx:152` `zombiesClear`: verb lacks system prefix Survival
- `main.cx:164` `playerPlace`: verb lacks system prefix Survival
- `main.cx:173` `survivorPlace`: verb lacks system prefix Survival
- `main.cx:184` `sceneSetup`: verb lacks system prefix Survival
- `main.cx:443` `sceneUnderPlace`: verb lacks system prefix Survival
- `main.cx:452` `sceneSetupV4`: verb lacks system prefix Survival
- `main.cx:577` `trailUpdate`: verb lacks system prefix Survival
- `main.cx:635` `meleeDummyAdd`: verb lacks system prefix Survival
- `main.cx:646` `sceneUpdate`: verb lacks system prefix Survival
- `main.cx:670` `regionUpdate`: verb lacks system prefix Survival
- `main.cx:696` `boolNumber`: verb lacks system prefix Survival
- `main.cx:703` `hudSend`: verb lacks system prefix Survival
- `main.cx:855` `pickupsDraw`: verb lacks system prefix Survival
- `main.cx:891` `perfAdd`: verb lacks system prefix Survival
- `main.cx:915` `roundI`: verb lacks system prefix Survival
- `main.cx:924` `sceneSetupV5`: verb lacks system prefix Survival
