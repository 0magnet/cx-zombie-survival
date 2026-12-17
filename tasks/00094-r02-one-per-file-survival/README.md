# 00094 R02: one function, type, enum or constant group per file, system survival

- Status: open
- Version: v8
- Kind: refactor (Synth rules 2026-12-16)
- Rule: R02, one function, type, enum or constant group per file. See docs/rules/RULES.md.
- Plan step: 6 of docs/rules/REFACTOR-PLAN.md
- Found by: `scripts/scan.sh v8 R02`
- Count: 52 (line numbers count without the `// task` comments)

## Fix

Split each declaration into its own file, named as in docs/rules/NAMING.md. Delete this folder and the `// task 00094` comments in the commit that fixes the last line below, and update tasks/INDEX.md.

## Violations

- `main.cx:107` `var game`: declaration 26 of 53 in the file
- `main.cx:109` `func argumentNumber`: declaration 27 of 53 in the file
- `main.cx:1106` `func invasionSceneStart`: declaration 51 of 53 in the file
- `main.cx:1118` `func invasionStage`: declaration 52 of 53 in the file
- `main.cx:1140` `func sceneUpdateV5`: declaration 53 of 53 in the file
- `main.cx:123` `func worldReset`: declaration 28 of 53 in the file
- `main.cx:14` `enum SceneFinisher`: declaration 2 of 53 in the file
- `main.cx:150` `func zombiesClear`: declaration 29 of 53 in the file
- `main.cx:162` `func playerPlace`: declaration 30 of 53 in the file
- `main.cx:171` `func survivorPlace`: declaration 31 of 53 in the file
- `main.cx:182` `func sceneSetup`: declaration 32 of 53 in the file
- `main.cx:19` `enum SceneGliderNo`: declaration 3 of 53 in the file
- `main.cx:20` `enum SceneGlider`: declaration 4 of 53 in the file
- `main.cx:22` `enum SceneWall`: declaration 5 of 53 in the file
- `main.cx:25` `enum SceneGirl`: declaration 6 of 53 in the file
- `main.cx:33` `enum SceneGirlBoss`: declaration 7 of 53 in the file
- `main.cx:34` `enum ScenePan`: declaration 8 of 53 in the file
- `main.cx:38` `enum SceneZombie`: declaration 9 of 53 in the file
- `main.cx:39` `enum SceneCompanion`: declaration 10 of 53 in the file
- `main.cx:40` `enum SceneNight`: declaration 11 of 53 in the file
- `main.cx:43` `enum SceneFinisherLate`: declaration 12 of 53 in the file
- `main.cx:441` `func sceneUnderPlace`: declaration 33 of 53 in the file
- `main.cx:450` `func sceneSetupV4`: declaration 34 of 53 in the file
- `main.cx:45` `enum SceneMelee`: declaration 13 of 53 in the file
- `main.cx:49` `enum SceneBase`: declaration 14 of 53 in the file
- `main.cx:56` `enum SceneBus`: declaration 15 of 53 in the file
- `main.cx:573` `enum Trail`: declaration 35 of 53 in the file
- `main.cx:575` `func trailUpdate`: declaration 36 of 53 in the file
- `main.cx:60` `enum SceneMetro`: declaration 16 of 53 in the file
- `main.cx:62` `enum SceneClue`: declaration 17 of 53 in the file
- `main.cx:633` `func meleeDummyAdd`: declaration 37 of 53 in the file
- `main.cx:63` `enum SceneSlide`: declaration 18 of 53 in the file
- `main.cx:644` `func sceneUpdate`: declaration 38 of 53 in the file
- `main.cx:668` `func regionUpdate`: declaration 39 of 53 in the file
- `main.cx:66` `enum SceneStation`: declaration 19 of 53 in the file
- `main.cx:67` `enum SceneGenerator`: declaration 20 of 53 in the file
- `main.cx:694` `func boolNumber`: declaration 40 of 53 in the file
- `main.cx:701` `func hudSend`: declaration 41 of 53 in the file
- `main.cx:70` `enum SceneFarm`: declaration 21 of 53 in the file
- `main.cx:726` `func hudSendV4`: declaration 42 of 53 in the file
- `main.cx:731` `func main`: declaration 43 of 53 in the file
- `main.cx:78` `enum SceneTower`: declaration 22 of 53 in the file
- `main.cx:81` `enum SceneInvasion`: declaration 23 of 53 in the file
- `main.cx:861` `func pickupsDraw`: declaration 44 of 53 in the file
- `main.cx:87` `enum SceneMole`: declaration 24 of 53 in the file
- `main.cx:885` `type Perf`: declaration 45 of 53 in the file
- `main.cx:895` `var perf`: declaration 46 of 53 in the file
- `main.cx:897` `func perfAdd`: declaration 47 of 53 in the file
- `main.cx:91` `type Game`: declaration 25 of 53 in the file
- `main.cx:921` `func roundI`: declaration 48 of 53 in the file
- `main.cx:930` `func hudSendV5`: declaration 49 of 53 in the file
- `main.cx:938` `func sceneSetupV5`: declaration 50 of 53 in the file
