# 00097 R02: one function, type, enum or constant group per file, system player

- Status: open
- Version: v8
- Kind: refactor (Synth rules 2026-12-16)
- Rule: R02, one function, type, enum or constant group per file. See docs/rules/RULES.md.
- Plan step: 6 of docs/rules/REFACTOR-PLAN.md
- Found by: `scripts/scan.sh v8 R02`
- Count: 41 (line numbers count without the `// task` comments)

## Fix

Split each declaration into its own file, named as in docs/rules/NAMING.md. Delete this folder and the `// task 00097` comments in the commit that fixes the last line below, and update tasks/INDEX.md.

## Violations

- `player.cx:133` `var player`: declaration 12 of 42 in the file
- `player.cx:135` `func mouseButtonEvent`: declaration 13 of 42 in the file
- `player.cx:147` `func inputRead`: declaration 14 of 42 in the file
- `player.cx:173` `func keyDown`: declaration 15 of 42 in the file
- `player.cx:1762` `func weaponSelect`: declaration 42 of 42 in the file
- `player.cx:178` `func keyPressed`: declaration 16 of 42 in the file
- `player.cx:17` `enum Weapon`: declaration 3 of 42 in the file
- `player.cx:183` `func keyAxis`: declaration 17 of 42 in the file
- `player.cx:194` `func playerReset`: declaration 18 of 42 in the file
- `player.cx:222` `func forwardX`: declaration 19 of 42 in the file
- `player.cx:227` `func forwardZ`: declaration 20 of 42 in the file
- `player.cx:232` `func playerHurt`: declaration 21 of 42 in the file
- `player.cx:260` `func playerHeal`: declaration 22 of 42 in the file
- `player.cx:265` `func playerUpdate`: declaration 23 of 42 in the file
- `player.cx:27` `enum Key`: declaration 4 of 42 in the file
- `player.cx:51` `enum `: declaration 5 of 42 in the file
- `player.cx:52` `enum Body`: declaration 6 of 42 in the file
- `player.cx:54` `enum Step`: declaration 7 of 42 in the file
- `player.cx:56` `type Input`: declaration 8 of 42 in the file
- `player.cx:69` `var input`: declaration 9 of 42 in the file
- `player.cx:70` `var keyCodes`: declaration 10 of 42 in the file
- `player.cx:72` `type Player`: declaration 11 of 42 in the file
- `player.cx:834` `func bodyStep`: declaration 24 of 42 in the file
- `player.cx:869` `enum Prompt`: declaration 25 of 42 in the file
- `player.cx:876` `enum PromptNo`: declaration 26 of 42 in the file
- `player.cx:878` `enum PromptBench`: declaration 27 of 42 in the file
- `player.cx:879` `enum PromptLadder`: declaration 28 of 42 in the file
- `player.cx:881` `enum PromptBus`: declaration 29 of 42 in the file
- `player.cx:884` `enum PromptKiosk`: declaration 30 of 42 in the file
- `player.cx:885` `enum PromptStation`: declaration 31 of 42 in the file
- `player.cx:887` `enum PromptFarm`: declaration 32 of 42 in the file
- `player.cx:888` `enum PromptShaft`: declaration 33 of 42 in the file
- `player.cx:894` `func promptShow`: declaration 34 of 42 in the file
- `player.cx:8` `enum StateWall`: declaration 2 of 42 in the file
- `player.cx:978` `var axeTaken`: declaration 35 of 42 in the file
- `player.cx:979` `var ammoTaken`: declaration 36 of 42 in the file
- `player.cx:980` `enum Axe`: declaration 37 of 42 in the file
- `player.cx:982` `enum Ammo`: declaration 38 of 42 in the file
- `player.cx:984` `enum Stairs`: declaration 39 of 42 in the file
- `player.cx:987` `func nearPoint`: declaration 40 of 42 in the file
- `player.cx:993` `func interact`: declaration 41 of 42 in the file
